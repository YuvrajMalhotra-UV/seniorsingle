import { forwardRef, useEffect, useState } from 'react';
import { MessageCircleQuestion, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { MITRA_COPY } from '../data/chatbot';

const MITRA_TEASER_KEY = 'ss_mitra_teaser_seen_v1';

function hasSeenTeaserThisSession(): boolean {
  try {
    return sessionStorage.getItem(MITRA_TEASER_KEY) === '1';
  } catch {
    return true;
  }
}

function markTeaserSeenThisSession() {
  try {
    sessionStorage.setItem(MITRA_TEASER_KEY, '1');
  } catch {
    // Ignore storage access errors
  }
}

interface MitraButtonProps {
  isOpen: boolean;
  canShowTeaser: boolean;
  onToggle: () => void;
}

/**
 * Floating "Ask Mitra" button anchored above WhatsApp at bottom-right.
 * On first visit of the session, calmly fades in a small greeting bubble after 4s
 * and auto-hides it after 6s (never bouncing, shaking, or pulsing).
 */
export const MitraButton = forwardRef<HTMLButtonElement, MitraButtonProps>(
  function MitraButton({ isOpen, canShowTeaser, onToggle }, ref) {
    const { language, reduceMotion } = useAccessibility();
    const [showTeaser, setShowTeaser] = useState(false);
    const [teaserMounted, setTeaserMounted] = useState(false);

    useEffect(() => {
      if (!canShowTeaser || isOpen || hasSeenTeaserThisSession()) {
        return;
      }

      let hideTimer: number | undefined;
      let unmountTimer: number | undefined;

      const showTimer = window.setTimeout(() => {
        markTeaserSeenThisSession();
        setTeaserMounted(true);
        // Next frame so CSS opacity fades smoothly from 0 to 1
        window.requestAnimationFrame(() => {
          setShowTeaser(true);
        });

        hideTimer = window.setTimeout(() => {
          setShowTeaser(false);
          unmountTimer = window.setTimeout(() => {
            setTeaserMounted(false);
          }, 450);
        }, 6000);
      }, 4000);

      return () => {
        window.clearTimeout(showTimer);
        if (hideTimer) window.clearTimeout(hideTimer);
        if (unmountTimer) window.clearTimeout(unmountTimer);
      };
    }, [canShowTeaser, isOpen]);

    const handleButtonClick = () => {
      markTeaserSeenThisSession();
      setShowTeaser(false);
      setTeaserMounted(false);
      onToggle();
    };

    const dismissTeaser = () => {
      markTeaserSeenThisSession();
      setShowTeaser(false);
      window.setTimeout(() => setTeaserMounted(false), reduceMotion ? 0 : 350);
    };

    return (
      <div className="relative flex flex-col items-end">
        {teaserMounted && !isOpen && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-2 max-w-[270px] rounded-2xl bg-white text-[#1F2933] border-2 border-[#0F4D33] shadow-xl px-4 py-3 text-[18px] font-bold leading-snug flex items-start gap-2.5 ${
              reduceMotion ? '' : 'transition-opacity duration-500 ease-out'
            } ${showTeaser ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <span className="flex-1">{MITRA_COPY.teaser[language]}</span>
            <button
              type="button"
              onClick={dismissTeaser}
              aria-label={language === 'hi' ? 'संदेश बंद करें' : 'Dismiss greeting'}
              className="shrink-0 w-7 h-7 inline-flex items-center justify-center rounded-full text-[#334155] hover:bg-[#E4F5EA] hover:text-[#0F4D33] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <button
          ref={ref}
          type="button"
          onClick={handleButtonClick}
          aria-label={MITRA_COPY.buttonAria[language]}
          aria-expanded={isOpen}
          aria-controls="mitra-panel"
          className="senior-transition inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-2.5 rounded-full bg-[#0F4D33] hover:bg-[#155E3B] text-white font-extrabold text-[18px] sm:text-[19px] shadow-lg border-2 border-white whitespace-nowrap cursor-pointer focus-visible:outline-[3px] focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-[3px]"
        >
          <MessageCircleQuestion className="w-7 h-7 shrink-0 text-white" aria-hidden="true" />
          <span>{MITRA_COPY.buttonLabel[language]}</span>
        </button>
      </div>
    );
  }
);
