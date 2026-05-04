/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Translation utility — MyMemory API (free, no key required).
 * Translates Titre + Description into all 6 target locales.
 * Called once on article create/update, results stored in DB permanently.
 */

// MyMemory language pair codes for fr → target
const LANG_MAP: Record<string, string> = {
  en: 'en',
  es: 'es',
  ar: 'ar',
  pt: 'pt',
  ti: 'ti',
  ps: 'ps',
};

/**
 * Split text into chunks ≤ 490 chars, breaking at sentence boundaries.
 */
function splitIntoChunks(text: string, maxLen = 490): string[] {
  if (text.length <= maxLen) return [text];

  const chunks: string[] = [];
  const sentences = text.split(/(?<=[.!?])\s+/);
  let current = '';

  for (const sentence of sentences) {
    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxLen) {
      current = candidate;
    } else {
      if (current) chunks.push(current.trim());
      if (sentence.length > maxLen) {
        for (let i = 0; i < sentence.length; i += maxLen) {
          chunks.push(sentence.slice(i, i + maxLen));
        }
        current = '';
      } else {
        current = sentence;
      }
    }
  }
  if (current) chunks.push(current.trim());
  return chunks;
}

/**
 * Translate one chunk of text from fr → targetLang using the unofficial Google Translate API.
 * No API key required, no hard rate limits for normal usage.
 */
const MYMEMORY_EMAIL = 'abbeville.solidaire@gmail.com'; // kept for reference

async function translateChunk(chunk: string, targetLang: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(chunk)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return chunk;
    const data: any = await res.json();
    // Google returns: [[[translated, original, ...], ...], ...]
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const parts = (data[0] as any[])
        .filter((part: any) => Array.isArray(part) && part[0])
        .map((part: any) => part[0] as string)
        .join('');
      if (parts) return parts;
    }
    return chunk;
  } catch {
    return chunk;
  }
}

/**
 * Translate a full text from French to the given locale.
 * Returns original text if locale is 'fr' or translation fails.
 */
export async function translateText(text: string, locale: string): Promise<string> {
  if (!text?.trim() || locale === 'fr') return text;

  const langCode = LANG_MAP[locale];
  if (!langCode) return text;

  const chunks = splitIntoChunks(text);
  const results = await Promise.all(chunks.map((c) => translateChunk(c, langCode)));
  return results.join(' ');
}

/**
 * Translate Titre + Description into all 6 target locales in parallel.
 * Returns a flat object ready to update in DB:
 * { Titre_en, Description_en, Titre_ar, Description_ar, ... , translations_done: true }
 */
export async function translateActualite(
  titre: string,
  description: string
): Promise<Record<string, string | boolean>> {
  const locales = ['en', 'es', 'ar', 'pt', 'ti', 'ps'];
  const result: Record<string, string | boolean> = {};

  await Promise.all(
    locales.map(async (locale) => {
      const [t, d] = await Promise.all([
        translateText(titre || '', locale),
        translateText(description || '', locale),
      ]);
      result[`Titre_${locale}`] = t;
      result[`Description_${locale}`] = d;
    })
  );

  result.translations_done = true;
  return result;
}
