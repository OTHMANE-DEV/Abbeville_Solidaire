/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Actualite lifecycle hooks.
 *
 * afterCreate  → new article: translate immediately (runs once)
 * afterUpdate  → only re-translate if Titre/Description changed
 *                OR if admin manually set translations_done = false
 */
import { translateActualite } from '../../../../lib/translate';

// `strapi` is a global injected by the Strapi framework at runtime
declare const strapi: any;

export default {
  async afterCreate(event: any) {
    const { result } = event;

    if (!result.Titre && !result.Description) return;

    console.log(`[lifecycle] Translating new article #${result.id}: "${result.Titre}"`);

    try {
      const translations = await translateActualite(
        result.Titre || '',
        result.Description || ''
      );

      await strapi.db.query('api::actualite.actualite').update({
        where: { id: result.id },
        data: { ...translations, translations_done: true },
      });

      console.log(`[lifecycle] ✅ Translations saved for article #${result.id}`);
    } catch (err) {
      console.error(`[lifecycle] ❌ Translation failed for article #${result.id}:`, err);
    }
  },

  async afterUpdate(event: any) {
    const { result, params } = event;

    // Skip if we are the ones writing translations (prevents infinite loop)
    if (params?.data?.translations_done === true) return;

    const titreChanged     = params?.data?.Titre       !== undefined;
    const descChanged      = params?.data?.Description !== undefined;
    const forceRetranslate = result.translations_done === false || result.translations_done === null;

    if (!titreChanged && !descChanged && !forceRetranslate) return;
    if (!result.Titre && !result.Description) return;

    console.log(`[lifecycle] Re-translating article #${result.id}: "${result.Titre}"`);

    try {
      const translations = await translateActualite(
        result.Titre || '',
        result.Description || ''
      );

      await strapi.db.query('api::actualite.actualite').update({
        where: { id: result.id },
        data: { ...translations, translations_done: true },
      });

      console.log(`[lifecycle] ✅ Re-translations saved for article #${result.id}`);
    } catch (err) {
      console.error(`[lifecycle] ❌ Re-translation failed for article #${result.id}:`, err);
    }
  },
};
