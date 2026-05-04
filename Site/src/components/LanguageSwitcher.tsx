'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../lib/i18n-context';
import { SUPPORTED_LOCALES, type Locale } from '../i18n';
import { Globe, ChevronDown, Volume2, VolumeX } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale, t, ttsEnabled, setTtsEnabled } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLocale = SUPPORTED_LOCALES.find(l => l.code === locale);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleSelect = (code: Locale) => {
    setLocale(code);
    setIsOpen(false);
  };

  return (
    <div className="language-switcher" ref={dropdownRef}>
      <button
        className="language-switcher-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t.common.selectLanguage}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <Globe size={18} />
        <span className="language-switcher-current">
          {currentLocale?.flag} {currentLocale?.name}
        </span>
        <ChevronDown size={14} className={`language-switcher-chevron ${isOpen ? 'open' : ''}`} />
      </button>

      {isOpen && (
        <ul className="language-switcher-dropdown" role="listbox" aria-label={t.common.selectLanguage}>
          {SUPPORTED_LOCALES.map((loc) => (
            <li key={loc.code} role="option" aria-selected={loc.code === locale}>
              <button
                className={`language-switcher-option ${loc.code === locale ? 'active' : ''}`}
                onClick={() => handleSelect(loc.code)}
                lang={loc.code}
                dir={loc.dir}
              >
                <span className="language-flag">{loc.flag}</span>
                <span className="language-name">{loc.name}</span>
                {loc.code === locale && <span className="language-check">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* TTS toggle button */}
      <button
        className={`tts-toggle-btn ${ttsEnabled ? 'active' : ''}`}
        onClick={() => setTtsEnabled(!ttsEnabled)}
        aria-label={ttsEnabled ? 'Désactiver la lecture audio' : 'Activer la lecture audio'}
        title={ttsEnabled ? 'Audio activé — survolez un texte pour l\'écouter' : 'Activer la lecture audio au survol'}
      >
        {ttsEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        <span className="tts-toggle-label">
          {ttsEnabled ? '🔊 Audio ON' : '🔇 Audio OFF'}
        </span>
      </button>
    </div>
  );
};

export default LanguageSwitcher;
