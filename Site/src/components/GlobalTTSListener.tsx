'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from '../lib/i18n-context';

// Elements whose text content should be spoken on hover
const SPEAKABLE_SELECTORS = 'h1, h2, h3, h4, h5, h6, p, li, a, span, td, th, label, button, .sidebar-nav-btn, .sidebar-action-btn';

// Elements to SKIP (interactive/structural elements where TTS would be annoying)
const SKIP_CLASSES = ['language-switcher', 'tts-toggle-btn', 'language-switcher-dropdown', 'speakable-icon', 'mobile-overlay'];

/**
 * Global TTS listener.
 * When TTS is enabled, hovering over any text element on the page
 * will read it aloud. No need to wrap individual elements.
 */
export default function GlobalTTSListener() {
  const { ttsEnabled, speak, stopSpeaking, locale } = useTranslation();
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentElementRef = useRef<HTMLElement | null>(null);
  const speakingIndicatorRef = useRef<HTMLDivElement | null>(null);

  const clearTimer = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const removeIndicator = useCallback(() => {
    if (currentElementRef.current) {
      currentElementRef.current.classList.remove('tts-active');
    }
    if (speakingIndicatorRef.current) {
      speakingIndicatorRef.current.remove();
      speakingIndicatorRef.current = null;
    }
  }, []);

  const showIndicator = useCallback((el: HTMLElement) => {
    el.classList.add('tts-active');

    // Add small speaker icon near the element
    const indicator = document.createElement('div');
    indicator.className = 'tts-speaking-indicator';
    indicator.innerHTML = '🔊';
    indicator.setAttribute('aria-hidden', 'true');

    // Position it at the start of the element
    const rect = el.getBoundingClientRect();
    indicator.style.position = 'fixed';
    indicator.style.left = `${rect.left - 28}px`;
    indicator.style.top = `${rect.top + (rect.height / 2) - 10}px`;
    indicator.style.zIndex = '9999';

    document.body.appendChild(indicator);
    speakingIndicatorRef.current = indicator;
  }, []);

  useEffect(() => {
    if (!ttsEnabled) {
      removeIndicator();
      return;
    }

    const shouldSkip = (el: HTMLElement): boolean => {
      // Check if element or any parent has a skip class
      let current: HTMLElement | null = el;
      while (current) {
        if (SKIP_CLASSES.some(cls => current!.classList.contains(cls))) return true;
        current = current.parentElement;
      }
      return false;
    };

    const getTextFromElement = (el: HTMLElement): string => {
      // Get direct text content, not deeply nested children text
      const text = el.textContent?.trim() || '';
      // Skip very short text (single chars, icons) and very long blocks
      if (text.length < 2 || text.length > 500) return '';
      return text;
    };

    const findSpeakableElement = (target: HTMLElement): HTMLElement | null => {
      // Check if the target itself matches
      if (target.matches(SPEAKABLE_SELECTORS)) return target;
      // Check closest matching parent
      const closest = target.closest(SPEAKABLE_SELECTORS);
      return closest as HTMLElement | null;
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target || shouldSkip(target)) return;

      const speakableEl = findSpeakableElement(target);
      if (!speakableEl) return;

      // Don't re-trigger on same element
      if (speakableEl === currentElementRef.current) return;

      // Clean up previous
      clearTimer();
      stopSpeaking();
      removeIndicator();

      currentElementRef.current = speakableEl;

      // Delay to avoid speaking on quick mouse passes
      hoverTimerRef.current = setTimeout(() => {
        const text = getTextFromElement(speakableEl);
        if (text) {
          showIndicator(speakableEl);
          speak(text);
        }
      }, 500);
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const speakableEl = findSpeakableElement(target);

      if (speakableEl && speakableEl === currentElementRef.current) {
        clearTimer();
        stopSpeaking();
        removeIndicator();
        currentElementRef.current = null;
      }
    };

    // Mobile: tap to speak
    const handleTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      if (!target || shouldSkip(target)) return;

      const speakableEl = findSpeakableElement(target);
      if (!speakableEl) return;

      const text = getTextFromElement(speakableEl);
      if (text) {
        stopSpeaking();
        removeIndicator();
        currentElementRef.current = speakableEl;
        showIndicator(speakableEl);
        speak(text);

        // Auto-remove indicator after a delay
        setTimeout(() => {
          removeIndicator();
          currentElementRef.current = null;
        }, 3000);
      }
    };

    document.addEventListener('mouseover', handleMouseEnter, true);
    document.addEventListener('mouseout', handleMouseLeave, true);
    document.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      document.removeEventListener('mouseover', handleMouseEnter, true);
      document.removeEventListener('mouseout', handleMouseLeave, true);
      document.removeEventListener('touchstart', handleTouchStart);
      clearTimer();
      removeIndicator();
    };
  }, [ttsEnabled, speak, stopSpeaking, locale, clearTimer, removeIndicator, showIndicator]);

  // This component renders nothing — it's just a global event listener
  return null;
}
