/**
 * Migration script — translates all existing Strapi articles into 6 locales.
 *
 * REQUIREMENTS:
 *   - Strapi must be running (npm run start or npm run develop)
 *   - Strapi API token with full access OR no auth (see STRAPI_TOKEN below)
 *
 * USAGE:
 *   node migrate-translations.js
 *
 * Set STRAPI_URL and optionally STRAPI_TOKEN if your API requires auth.
 */

const STRAPI_URL = 'http://localhost:1337';

// Admin credentials (used to get a JWT for write access)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@abbevillesolidaire.fr';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'AdminAbbeville2025!';

let authToken = ''; // filled at startup by loginAsAdmin()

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
  for (const sentence of sentences) {
    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxLen) {
      current = candidate;
    } else {
      if (current) chunks.push(current.trim());
      if (sentence.length > maxLen) {
        for (let i = 0; i < sentence.length; i += maxLen) chunks.push(sentence.slice(i, i + maxLen));
        current = '';
      } else {
        current = sentence;
      }
    }
  }
  if (current) chunks.push(current.trim());
  return chunks;
}

async function translateChunk(chunk, targetLang, retries = 2) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=fr|${targetLang}`;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) { await sleep(1500); continue; }
      const data = await res.json();
      if (data?.responseStatus === 200 && data?.responseData?.translatedText) {
        return data.responseData.translatedText;
      }
    } catch { /* ignore */ }
    if (attempt < retries) await sleep(1500);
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
    await sleep(300); // small delay to avoid rate-limiting
  }
  return results.join(' ');
}

// ── Strapi API calls ────────────────────────────────────────────────────────

function authHeaders() {
  const h = { 'Content-Type': 'application/json' };
  if (authToken) h['Authorization'] = `Bearer ${authToken}`;
  return h;
}

async function loginAsAdmin() {
  const res = await fetch(`${STRAPI_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Admin login failed (${res.status}): ${text}`);
  }
  const json = await res.json();
  authToken = json?.data?.token;
  if (!authToken) throw new Error('No token in login response');
  console.log('🔐 Logged in as admin\n');
}

async function fetchAllArticles() {
  let page = 1;
  const all = [];
  while (true) {
    const url = `${STRAPI_URL}/content-manager/collection-types/api::actualite.actualite?page=${page}&pageSize=25&sort=createdAt:DESC`;
    const res = await fetch(url, { headers: authHeaders() });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Failed to fetch articles (${res.status}): ${text}`);
    }
    const json = await res.json();
    const items = json.results || json.data || [];
    all.push(...items);
    const meta = json.pagination;
    if (!meta || page >= meta.pageCount) break;
    page++;
  }
  return all;
}

async function updateArticle(documentId, fields) {
  // Use content-manager admin API (authenticated) for write access
  const url = `${STRAPI_URL}/content-manager/collection-types/api::actualite.actualite/${documentId}`;
  const res = await fetch(url, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(fields),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to update article ${documentId} (${res.status}): ${text}`);
  }
  return res.json();
}

// ── main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🔍 Fetching all articles from Strapi…');
  
  try {
    await loginAsAdmin();
  } catch (err) {
    console.error('❌ Login failed:', err.message);
    process.exit(1);
  }

  let articles;
  try {
    articles = await fetchAllArticles();
  } catch (err) {
    console.error('❌ Cannot connect to Strapi:', err.message);
    console.error('   Make sure Strapi is running at', STRAPI_URL);
    process.exit(1);
  }

  console.log(`📋 Found ${articles.length} article(s)\n`);

  let translated = 0;
  let skipped = 0;
  let errors = 0;

  for (const article of articles) {
    const { documentId } = article;
    const titre = article.Titre;
    const description = article.Description || '';
    const already = article.translations_done === true;

    if (already) {
      console.log(`⏩ Skip (already translated): "${titre}"`);
      skipped++;
      continue;
    }

    if (!titre) {
      console.log(`⚠️  Skip (no Titre): documentId=${documentId}`);
      skipped++;
      continue;
    }

    console.log(`🌍 Translating: "${titre}"`);

    try {
      const fields = { translations_done: true };

      for (const locale of TARGET_LOCALES) {
        process.stdout.write(`   → ${locale} … `);
        const [t, d] = await Promise.all([
          translateText(titre, locale),
          translateText(description, locale),
        ]);
        fields[`Titre_${locale}`] = t;
        fields[`Description_${locale}`] = d;
        console.log('✓');
        await sleep(500); // avoid hammering MyMemory
      }

      await updateArticle(documentId, fields);
      console.log(`   ✅ Saved\n`);
      translated++;
    } catch (err) {
      console.error(`   ❌ Error for "${titre}":`, err.message, '\n');
      errors++;
    }

    await sleep(1000); // pause between articles
  }

  console.log('─'.repeat(50));
  console.log(`✅ Done — ${translated} translated, ${skipped} skipped, ${errors} errors`);
}

main();
