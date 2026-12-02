import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'hi';

interface AccessibilityContextValue {
  reduceMotion: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  // Web Speech API Page Reader
  speechSupported: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  speakMainContent: () => void;
  pauseOrResumeSpeech: () => void;
  stopSpeech: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('ss_language');
      if (saved === 'en' || saved === 'hi') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

  // Ensure default 20px base font size and clear any stale removed-toggle classes
  useEffect(() => {
    document.documentElement.style.setProperty('--base-font-size', '20px');
    document.documentElement.classList.remove('high-contrast', 'reduce-motion');
    try {
      localStorage.removeItem('ss_font_scale');
      localStorage.removeItem('ss_high_contrast');
      localStorage.removeItem('ss_reduce_motion');
    } catch {
      // Ignore
    }
  }, []);

  // Honor OS prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Apply lang attribute on <html>
  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
    try {
      localStorage.setItem('ss_language', language);
    } catch {
      // Ignore
    }
  }, [language]);

  const stopSpeech = useCallback(() => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  }, [speechSupported]);

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  const speakMainContent = useCallback(() => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();

    const mainElement = document.getElementById('main-content');
    const rawText = mainElement ? mainElement.innerText : document.body.innerText;
    const cleanText = rawText.replace(/\s+/g, ' ').trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [language, speechSupported]);

  const pauseOrResumeSpeech = useCallback(() => {
    if (!speechSupported || !isSpeaking) return;
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isPaused, isSpeaking, speechSupported]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState((prev) => (prev === 'en' ? 'hi' : 'en'));

  return (
    <AccessibilityContext.Provider
      value={{
        reduceMotion,
        language,
        setLanguage,
        toggleLanguage,
        speechSupported,
        isSpeaking,
        isPaused,
        speakMainContent,
        pauseOrResumeSpeech,
        stopSpeech,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return ctx;
}
