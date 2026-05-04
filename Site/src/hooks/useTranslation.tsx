'use client';

import { useContext, createContext, ReactNode, useMemo, useState } from 'react';
import { translations } from '@/lib/translations';

// Create context for language and translations
interface TranslationContextType {
  lang: string;
  setLang: (lang: string) => void;
  t: (key: string) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function useTranslation() {
  const context = useContext(TranslationContext);
  
  if (!context) {
    // Fallback: return English or first available language
    return {
      t: (key: string) => {
        const keys = key.split('.');
        let result: any = translations.en || translations.fr;
        
        for (const k of keys) {
          if (result && typeof result === 'object' && k in result) {
            result = result[k];
          } else {
            return key;
          }
        }
        
        return typeof result === 'string' ? result : key;
      },
      lang: 'en',
      setLang: () => {},
    };
  }
  
  return context;
}

interface TranslationProviderProps {
  children: ReactNode;
  defaultLang?: string;
}

export function TranslationProvider({
  children,
  defaultLang = 'fr',
}: TranslationProviderProps) {
  const [lang, setLang] = useState(defaultLang);
  
  const value: TranslationContextType = useMemo(
    () => ({
      lang,
      setLang,
      t: (key: string) => {
        const currentTranslations = (translations as any)[lang] || (translations as any).fr || {};
        const keys = key.split('.');
        let result: any = currentTranslations;
        
        for (const k of keys) {
          if (result && typeof result === 'object' && k in result) {
            result = result[k];
          } else {
            return key;
          }
        }
        
        return typeof result === 'string' ? result : key;
      },
    }),
    [lang]
  );
  
  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}
