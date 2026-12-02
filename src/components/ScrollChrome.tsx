import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

/**
 * Renders:
 * 1. Thin saffron-orange reading progress bar fixed at the top of the viewport.
 * 2. Accessible "Back to Top" button appearing after 600px of scroll.
 */
export function ScrollChrome() {
  const { language, reduceMotion } = useAccessibility();
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(ratio);
      setShowBackToTop(scrollTop > 600);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      {/* Top thin saffron scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-1.5 z-50 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[var(--color-saffron)]"
          style={{ width: `${progress}%`, transition: reduceMotion ? 'none' : 'width 100ms linear' }}
        />
      </div>

      {/* Back to Top button (bottom-left so it never overlaps bottom-right Mitra/WhatsApp buttons) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          style={{ bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))' }}
          className="senior-transition fixed left-4 z-30 inline-flex items-center gap-2 min-h-[56px] px-5 py-3 rounded-xl bg-[var(--color-deep)] text-[var(--text-on-deep)] hover:bg-[var(--color-primary)] font-bold text-[18px] shadow-lg border-2 border-white/80 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{language === 'hi' ? 'ऊपर जाएँ' : 'Back to Top'}</span>
        </button>
      )}
    </>
  );
}
