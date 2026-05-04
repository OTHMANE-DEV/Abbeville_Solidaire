'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { locales, DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale, type TranslationKeys } from '../i18n';

// Mapping locale code → BCP 47 speech synthesis language tag
const SPEECH_LANG_MAP: Record<string, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  ar: 'ar-SA',
  es: 'es-ES',
  pt: 'pt-PT',
  ti: 'ti-ER',  // may not be available — will fallback gracefully
  ps: 'ps-AF',  // may not be available — will fallback gracefully
};

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: any; // Supports both t('key') and t.nav.home notations
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  ttsEnabled: boolean;
  setTtsEnabled: (enabled: boolean) => void;
  speak: (text: string, lang?: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const STORAGE_KEY = 'abbeville-solidaire-locale';
const TTS_STORAGE_KEY = 'abbeville-solidaire-tts';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [ttsEnabled, setTtsEnabledState] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load saved locale and TTS preference on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved in locales) {
      setLocaleState(saved as Locale);
    }
    const savedTts = localStorage.getItem(TTS_STORAGE_KEY);
    if (savedTts !== null) {
      setTtsEnabledState(savedTts === 'true');
    }
  }, []);

  // Update html dir and lang when locale changes
  useEffect(() => {
    const info = SUPPORTED_LOCALES.find(l => l.code === locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = info?.dir || 'ltr';
  }, [locale]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem(STORAGE_KEY, newLocale);
  }, []);

  const setTtsEnabled = useCallback((enabled: boolean) => {
    setTtsEnabledState(enabled);
    localStorage.setItem(TTS_STORAGE_KEY, String(enabled));
    if (!enabled && typeof window !== 'undefined') {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const speak = useCallback((text: string, lang?: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const langTag = lang || SPEECH_LANG_MAP[locale] || 'fr-FR';
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langTag;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [locale]);

  const tObj = locales[locale] as TranslationKeys;
  const t = tObj;  // Use the translation object directly
  
  const info = SUPPORTED_LOCALES.find(l => l.code === locale);
  const dir = info?.dir || 'ltr';
  const isRTL = dir === 'rtl';

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, dir, isRTL, ttsEnabled, setTtsEnabled, speak, stopSpeaking, isSpeaking }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
