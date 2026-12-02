import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Language, useAccessibility } from '../context/AccessibilityContext';
import './LanguageChoiceScreen.css';

const LANGUAGE_CHOSEN_KEY = 'ss_language_chosen_v1';
const EMBLEM_SRC = '/assets/aistudio/seniors-single-emblem-removebg-preview_2be849d3.png';

export function hasChosenLanguageThisSession(): boolean {
  try {
    return sessionStorage.getItem(LANGUAGE_CHOSEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function markLanguageChosenThisSession() {
  try {
    sessionStorage.setItem(LANGUAGE_CHOSEN_KEY, '1');
  } catch {
    // Ignore storage access errors
  }
}

export function clearLanguageChosenThisSession() {
  try {
    sessionStorage.removeItem(LANGUAGE_CHOSEN_KEY);
  } catch {
    // Ignore storage access errors
  }
}

interface LanguageChoiceScreenProps {
  isOpen: boolean;
  afterSplash?: boolean;
  onClose: () => void;
}

/**
 * Calm, smoothly animated bilingual screen shown right after the welcome splash
 * so seniors can choose English or Hindi before reading the site.
 */
export function LanguageChoiceScreen({
  isOpen,
  afterSplash = false,
  onClose,
}: LanguageChoiceScreenProps) {
  const { language, setLanguage, reduceMotion } = useAccessibility();
  const [isClosing, setIsClosing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const finishClose = useCallback(() => {
    markLanguageChosenThisSession();
    setIsClosing(true);

    const delay = reduceMotion ? 320 : 500;
    closeTimerRef.current = window.setTimeout(() => {
      setIsClosing(false);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      onClose();
      const topAnchor = document.getElementById('ss-page-top');
      topAnchor?.focus({ preventScroll: true });
    }, delay);
  }, [onClose, reduceMotion]);

  const handleSelect = useCallback(
    (chosen: Language) => {
      setLanguage(chosen);
      finishClose();
    },
    [finishClose, setLanguage]
  );

  useEffect(() => {
    if (!isOpen) return;

    setIsClosing(false);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // Focus heading silently for screen readers/keyboard order without flashing a focus ring mid-entrance
    const focusTimer = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 120);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [finishClose, isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-choice-heading"
      className={`ss-lang-overlay ${afterSplash ? 'ss-lang-after-splash' : ''} ${
        isClosing ? 'is-closing' : ''
      }`}
    >
      <div aria-hidden="true" className="ss-lang-orb ss-lang-orb--mint" />
      <div aria-hidden="true" className="ss-lang-orb ss-lang-orb--sunshine" />

      <div className="ss-lang-card space-y-7">
        <div className="ss-lang-stagger-1 flex flex-col items-center gap-3">
          <img
            src={EMBLEM_SRC}
            alt="Seniors Single logo"
            className="w-20 h-20 object-contain"
          />
          <p className="text-[19px] font-black tracking-wide uppercase text-[var(--color-primary)]">
            Seniors Single · सीनियर्स सिंगल
          </p>
        </div>

        <div className="ss-lang-stagger-2 space-y-3">
          <h2
            ref={headingRef}
            tabIndex={-1}
            id="language-choice-heading"
            className="mx-auto text-[30px] sm:text-[38px] font-extrabold text-[#1F2933] leading-tight focus:outline-none"
          >
            Choose Your Preferred Language
            <span className="block text-[26px] sm:text-[32px] text-[#0F4D33] mt-1">
              अपनी पसंदीदा भाषा चुनें
            </span>
          </h2>
          <p className="text-[19px] sm:text-[20px] text-[#334155] max-w-xl mx-auto">
            Select how you would like to view our website.
            <span className="block mt-0.5">आप वेबसाइट किस भाषा में देखना पसंद करेंगे?</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 text-left">
          <button
            type="button"
            onClick={() => handleSelect('en')}
            className={`ss-lang-stagger-3 senior-card-interactive group relative rounded-2xl border-2 p-6 sm:p-7 flex flex-col justify-between gap-4 min-h-[168px] cursor-pointer transition-colors ${
              language === 'en'
                ? 'border-[#1E7B4F] bg-[#E4F5EA]'
                : 'border-[#CBD5E1] bg-white hover:border-[#1E7B4F] hover:bg-[#E4F5EA]/60'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#0F4D33] text-white text-[18px] font-extrabold">
                EN
              </span>
              {language === 'en' && (
                <span className="inline-flex items-center gap-1 text-[18px] font-extrabold text-[#0F4D33]">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>Selected</span>
                </span>
              )}
            </div>

            <div>
              <p className="text-[28px] font-extrabold text-[#1F2933] leading-snug">English</p>
              <p className="text-[19px] text-[#334155] mt-1">
                Read all guides and services in clear English.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 text-[19px] font-extrabold text-[#0F4D33] group-hover:translate-x-1 transition-transform">
              <span>Continue in English</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('hi')}
            className={`ss-lang-stagger-4 senior-card-interactive group relative rounded-2xl border-2 p-6 sm:p-7 flex flex-col justify-between gap-4 min-h-[168px] cursor-pointer transition-colors ${
              language === 'hi'
                ? 'border-[#D96A00] bg-[#FFF1E3]'
                : 'border-[#CBD5E1] bg-white hover:border-[#D96A00] hover:bg-[#FFF1E3]/60'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#B44D00] text-white text-[18px] font-extrabold">
                हिं
              </span>
              {language === 'hi' && (
                <span className="inline-flex items-center gap-1 text-[18px] font-extrabold text-[#B44D00]">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>चयनित</span>
                </span>
              )}
            </div>

            <div>
              <p className="text-[28px] font-extrabold text-[#1F2933] leading-snug">हिंदी (Hindi)</p>
              <p className="text-[19px] text-[#334155] mt-1">
                सभी सेवाएँ और जानकारी सरल हिंदी में पढ़ें।
              </p>
            </div>

            <span className="inline-flex items-center gap-2 text-[19px] font-extrabold text-[#B44D00] group-hover:translate-x-1 transition-transform">
              <span>हिंदी में जारी रखें</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
