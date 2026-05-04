/**
 * Utilitaire de traduction automatique via l'API DeepL
 * Documentation : https://www.deepl.com/fr/docs-api
 *
 * Langues supportées par DeepL : EN, ES, AR, PT
 * Langues non supportées (tigrigna TI, pachto PS) → restent vides → repli FR dans le site
 */

const DEEPL_API_URL = 'https://api-free.deepl.com/v2/translate';

// Mapping langue du site → code DeepL
const DEEPL_LANG_MAP: Record<string, string> = {
  en: 'EN-GB',
  es: 'ES',
  ar: 'AR',
  pt: 'PT-PT',
  // ti (tigrigna) et ps (pachto) ne sont pas supportés par DeepL
};

/**
 * Traduit un texte d'une langue source vers une langue cible via DeepL.
 * Retourne null si la clé API est absente, si la langue n'est pas supportée,
 * ou si une erreur réseau survient.
 */
export async function translateWithDeepl(
  text: string,
  targetLang: string,
  sourceLang = 'FR'
): Promise<string | null> {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey) return null;

  const deeplTarget = DEEPL_LANG_MAP[targetLang];
  if (!deeplTarget) return null; // Langue non supportée

  if (!text || text.trim() === '') return null;

  try {
    const response = await fetch(DEEPL_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `DeepL-Auth-Key ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: [text],
        source_lang: sourceLang,
        target_lang: deeplTarget,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      const err = await response.text();
      console.warn(`[DeepL] Erreur ${response.status} pour ${targetLang}: ${err}`);
      return null;
    }

    const data = await response.json();
    return data.translations?.[0]?.text ?? null;
  } catch (error) {
    console.warn(`[DeepL] Échec traduction vers ${targetLang}:`, error);
    return null;
  }
}

/**
 * Traduit un objet de champs FR vers toutes les langues supportées.
 * Ne traduit que les champs dont la traduction est absente (vide ou null).
 *
 * Exemple :
 *   fields = { Titre: "Festival", Description: "Un bel événement" }
 *   → retourne { Titre_en: "Festival", Description_en: "A great event", Titre_es: ..., ... }
 */
export async function autoTranslateFields(
  fields: Record<string, string>,
  existingTranslations: Record<string, string | null> = {}
): Promise<Record<string, string>> {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey) {
    console.warn('[DeepL] DEEPL_API_KEY non définie — traduction automatique désactivée');
    return {};
  }

  const result: Record<string, string> = {};
  const targetLangs = Object.keys(DEEPL_LANG_MAP); // ['en', 'es', 'ar', 'pt']

  for (const [fieldName, frText] of Object.entries(fields)) {
    if (!frText || frText.trim() === '') continue;

    for (const lang of targetLangs) {
      const translatedKey = `${fieldName}_${lang}`;

      // Ne pas écraser une traduction manuelle déjà saisie
      if (existingTranslations[translatedKey]) continue;

      const translated = await translateWithDeepl(frText, lang);
      if (translated) {
        result[translatedKey] = translated;
        console.log(`[DeepL] ✅ ${translatedKey} traduit`);
      }
    }
  }

  return result;
}
