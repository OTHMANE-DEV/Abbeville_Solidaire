'use client';

import React, { useCallback, useRef, useState } from 'react';
import { useTranslation } from '../lib/i18n-context';
import { Volume2, VolumeX } from 'lucide-react';

interface SpeakableTextProps {
  children: React.ReactNode;
  /** Override the text to speak (defaults to children text content) */
  speakText?: string;
  /** Override the language for TTS */
  speakLang?: string;
  /** HTML tag to render (default: span) */
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}

/**
 * Wrap any text with this component.
 * When TTS is enabled and the user hovers (or taps on mobile), 
 * it reads the text aloud in the current language.
 * A small speaker icon appears on hover.
 */
const SpeakableText: React.FC<SpeakableTextProps> = ({
  children,
  speakText,
  speakLang,
  as: Tag = 'span',
  className = '',
}) => {
  const { ttsEnabled, speak, stopSpeaking, isSpeaking } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  const getTextContent = useCallback((): string => {
    if (speakText) return speakText;
    if (containerRef.current) {
      return containerRef.current.textContent || '';
    }
    return typeof children === 'string' ? children : '';
  }, [speakText, children]);

  const handleMouseEnter = useCallback(() => {
    if (!ttsEnabled) return;
    setIsHovered(true);
    // Small delay to avoid speaking on quick mouse passes
    hoverTimerRef.current = setTimeout(() => {
      const text = getTextContent();
      if (text.trim()) {
        speak(text, speakLang);
      }
    }, 400);
  }, [ttsEnabled, speak, speakLang, getTextContent]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    stopSpeaking();
  }, [stopSpeaking]);

  // On mobile: tap to speak
  const handleClick = useCallback(() => {
    if (!ttsEnabled) return;
    const text = getTextContent();
    if (text.trim()) {
      if (isSpeaking) {
        stopSpeaking();
      } else {
        speak(text, speakLang);
      }
    }
  }, [ttsEnabled, speak, stopSpeaking, isSpeaking, speakLang, getTextContent]);

  const TagComponent = Tag as any;

  if (!ttsEnabled) {
    return <TagComponent className={className} ref={containerRef}>{children}</TagComponent>;
  }

  return (
    <TagComponent
      ref={containerRef}
      className={`speakable-text ${isHovered ? 'speakable-hover' : ''} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Cliquer ou survoler pour écouter"
    >
      {children}
      {isHovered && (
        <span className="speakable-icon" aria-hidden="true">
          {isSpeaking ? <Volume2 size={14} /> : <Volume2 size={14} />}
        </span>
      )}
    </TagComponent>
  );
};

export default SpeakableText;
