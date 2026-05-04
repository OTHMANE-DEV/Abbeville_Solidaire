import frJson from '@/i18n/locales/fr.json';
import enJson from '@/i18n/locales/en.json';

export const translations = {
  fr: frJson,
  en: enJson,
};

export function getTranslation(key: string, lang: string = 'fr'): string {
  const trans = translations[lang as keyof typeof translations] || translations.fr;
  
  const keys = key.split('.');
  let result: any = trans;
  
  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    } else {
      return key;
    }
  }
  
  return typeof result === 'string' ? result : key;
}
