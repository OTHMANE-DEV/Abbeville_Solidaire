/**
 * Migration script — writes translations directly to SQLite (published rows).
 * Bypasses Strapi API entirely. SQLite must NOT be locked (Strapi can be running).
 *
 * USAGE:  node migrate-sqlite.js
 */

const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '.tmp/data.db');

const LANG_MAP = { en: 'en', es: 'es', ar: 'ar', pt: 'pt', ti: 'ti', ps: 'ps' };
const TARGET_LOCALES = Object.keys(LANG_MAP);

// ── helpers ────────────────────────────────────────────────────────────────

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function splitIntoChunks(text, maxLen = 490) {
  if (!text || text.length <= maxLen) return [text || ''];
  const chunks = [];
  const sentences = text.split(/(?<=[.!?])\s+/);
  let current = '';
  for (const s of sentences) {
    const candidate = current ? `${current} ${s}` : s;
    if (candidate.length <= maxLen) {
      current = candidate;
    } else {
      if (current) chunks.push(current.trim());
      if (s.length > maxLen) {
        for (let i = 0; i < s.length; i += maxLen) chunks.push(s.slice(i, i + maxLen));
        current = '';
      } else {
        current = s;
      }
    }
  }
  if (current) chunks.push(current.trim());
  return chunks;
}

/**
 * Translate using the unofficial Google Translate API (no key, no rate limit for normal use).
 * Falls back to original text on error.
 */
async function translateChunk(chunk, targetLang, retries = 2) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(chunk)}`;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      if (!res.ok) { await sleep(1200); continue; }
      const data = await res.json();
      // Google returns: [[[translated, original, ...], ...], ...]
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const parts = data[0]
          .filter(part => Array.isArray(part) && part[0])
          .map(part => part[0])
          .join('');
        if (parts) return parts;
      }
    } catch { /* ignore */ }
    if (attempt < retries) await sleep(1200);
  }
  return chunk; // fallback: return original
}

async function translateText(text, locale) {
  if (!text?.trim() || locale === 'fr') return text;
  const langCode = LANG_MAP[locale];
  if (!langCode) return text;
  const chunks = splitIntoChunks(text);
  const results = [];
  for (const chunk of chunks) {
    results.push(await translateChunk(chunk, langCode));
    if (chunks.length > 1) await sleep(400);
  }
  return results.join(' ');
}

// ── main ────────────────────────────────────────────────────────────────────

async function main() {
  // Open DB in WAL mode to allow concurrent reads (Strapi can be running)
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');

  // Get all published rows (published_at IS NOT NULL) that need translation
  // Pass --force to re-translate all even if translations_done = 1
  const force = process.argv.includes('--force');
  const articles = db.prepare(`
    SELECT id, document_id, titre, description, translations_done
    FROM actualites
    WHERE published_at IS NOT NULL
    ORDER BY id
  `).all();

  console.log(`📋 Found ${articles.length} published article(s)\n`);

  // Build the UPDATE statement
  const updateStmt = db.prepare(`
    UPDATE actualites SET
      titre_en = @titre_en, titre_es = @titre_es, titre_ar = @titre_ar,
      titre_pt = @titre_pt, titre_ti = @titre_ti, titre_ps = @titre_ps,
      description_en = @description_en, description_es = @description_es,
      description_ar = @description_ar, description_pt = @description_pt,
      description_ti = @description_ti, description_ps = @description_ps,
      translations_done = 1
    WHERE id = @id
  `);

  let translated = 0;
  let skipped = 0;

  for (const article of articles) {
    const { id, titre, description } = article;
    const desc = description || '';

    if (article.translations_done === 1 && !force) {
      console.log(`⏩ Skip (already done): "${titre}"`);
      skipped++;
      continue;
    }

    console.log(`🌍 Translating: "${titre}"`);

    const fields = { id };

    for (const locale of TARGET_LOCALES) {
      process.stdout.write(`   → ${locale} … `);
      const [t, d] = await Promise.all([
        translateText(titre, locale),
        translateText(desc, locale),
      ]);
      fields[`titre_${locale}`] = t;
      fields[`description_${locale}`] = d;
      console.log(`✓  "${t.slice(0, 50)}"`);
      await sleep(400);
    }

    updateStmt.run(fields);
    console.log(`   ✅ Saved to DB\n`);
    translated++;

    await sleep(800);
  }

  db.close();

  console.log('─'.repeat(60));
  console.log(`✅ Done — ${translated} translated, ${skipped} skipped`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
