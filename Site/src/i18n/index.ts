import fr from './locales/fr.json';
import en from './locales/en.json';
import ar from './locales/ar.json';
import es from './locales/es.json';
import pt from './locales/pt.json';
import ti from './locales/ti.json';
import ps from './locales/ps.json';

export const locales = { fr, en, ar, es, pt, ti, ps } as const;

export type Locale = keyof typeof locales;

export const SUPPORTED_LOCALES: { code: Locale; name: string; flag: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'pt', name: 'Português', flag: '🇵🇹', dir: 'ltr' },
  { code: 'ti', name: 'ትግርኛ', flag: '🇪🇷', dir: 'ltr' },
  { code: 'ps', name: 'پښتو', flag: '🇦🇫', dir: 'rtl' },
];

export const DEFAULT_LOCALE: Locale = 'fr';

export type TranslationKeys = typeof fr;
