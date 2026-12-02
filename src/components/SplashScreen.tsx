import { useCallback, useEffect, useRef, useState } from 'react';
import './SplashScreen.css';

const SPLASH_STORAGE_KEY = 'ss_splash_seen_v3';
const EMBLEM_SRC = '/assets/aistudio/seniors-single-emblem-removebg-preview_2be849d3.png';

const TAGLINE_SEGMENTS = [
  { text: 'Care', wordIndex: 0 },
  { text: '•', wordIndex: 0 },
  { text: 'Welfare', wordIndex: 1 },
  { text: '•', wordIndex: 1 },
  { text: 'Empowerment', wordIndex: 2 },
  { text: '•', wordIndex: 2 },
  { text: 'Entertainment', wordIndex: 3 },
];

function clearInitialBackdrop() {
  document.documentElement.classList.remove('ss-splash-pending');
  const backdrop = document.getElementById('ss-initial-backdrop');
  if (backdrop && backdrop.parentNode) {
    backdrop.parentNode.removeChild(backdrop);
  }
}

export function shouldShowSplashOnLoad(): boolean {
  try {
    if (typeof window !== 'undefined' && window.location.search.includes('splash=1')) {
      return true;
    }
    return sessionStorage.getItem(SPLASH_STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

function markSplashSeenThisSession() {
  try {
    sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
  } catch {
    // Ignore storage access errors in restricted modes
  }
}

export function clearSplashSeenThisSession() {
  try {
    sessionStorage.removeItem(SPLASH_STORAGE_KEY);
  } catch {
    // Ignore storage access errors in restricted modes
  }
}

export function triggerSplashReplay() {
  clearSplashSeenThisSession();
  window.dispatchEvent(new CustomEvent('ss:replay-splash'));
}

interface SplashScreenProps {
  onBeforeExit?: () => void;
  onComplete?: () => void;
}

export function SplashScreen({ onBeforeExit, onComplete }: SplashScreenProps) {
  const [shouldShow, setShouldShow] = useState<boolean>(() => shouldShowSplashOnLoad());
  const [isExiting, setIsExiting] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const isExitingRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const onBeforeExitRef = useRef(onBeforeExit);
  onBeforeExitRef.current = onBeforeExit;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const restoreScrollAndFocus = useCallback(() => {
    clearInitialBackdrop();
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
      return;
    }
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';

    // Return focus gently to the top of the page without scrolling or triggering skip-link popup
    const topAnchor = document.getElementById('ss-page-top');
    const mainEl = document.getElementById('main-content');
    if (topAnchor) {
      topAnchor.focus({ preventScroll: true });
    } else if (mainEl) {
      mainEl.focus({ preventScroll: true });
    }
  }, []);

  const beginExit = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    markSplashSeenThisSession();
    onBeforeExitRef.current?.();
    setIsExiting(true);

    const exitDuration = prefersReducedMotion ? 420 : 620;
    exitTimerRef.current = window.setTimeout(() => {
      setShouldShow(false);
      restoreScrollAndFocus();
      onCompleteRef.current?.();
    }, exitDuration);
  }, [prefersReducedMotion, restoreScrollAndFocus]);

  // Listen for explicit replay requests (e.g. from footer link)
  useEffect(() => {
    const onReplay = () => {
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      isExitingRef.current = false;
      setIsExiting(false);
      setRunKey((k) => k + 1);
      setShouldShow(true);
    };
    window.addEventListener('ss:replay-splash', onReplay);
    return () => window.removeEventListener('ss:replay-splash', onReplay);
  }, []);

  useEffect(() => {
    if (!shouldShow) {
      clearInitialBackdrop();
      return;
    }

    // Lock background scrolling while splash is visible
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // React overlay has mounted at z-index 9999; remove pre-paint backdrop cleanly
    const preBackdrop = document.getElementById('ss-initial-backdrop');
    if (preBackdrop && preBackdrop.parentNode) {
      preBackdrop.parentNode.removeChild(preBackdrop);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        beginExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Reduced-motion path: +1s gentler hold before fade out (2600ms)
    if (prefersReducedMotion) {
      const rmTimer = window.setTimeout(beginExit, 2600);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.clearTimeout(rmTimer);
        if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
        restoreScrollAndFocus();
      };
    }

    // Standard gentle sequence (~4.2s) + page-ready sync + 4.4s cap
    let minSequenceDone = false;
    let pageReady = document.readyState === 'complete';

    const tryComplete = () => {
      if (minSequenceDone && pageReady) {
        beginExit();
      }
    };

    const onWindowLoad = () => {
      pageReady = true;
      tryComplete();
    };
    if (!pageReady) {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    const sequenceTimer = window.setTimeout(() => {
      minSequenceDone = true;
      tryComplete();
    }, 4200);

    // Never keep splash visible longer than ~5 seconds even on slow networks
    const maxCapTimer = window.setTimeout(() => {
      beginExit();
    }, 4400);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('load', onWindowLoad);
      window.clearTimeout(sequenceTimer);
      window.clearTimeout(maxCapTimer);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      document.documentElement.classList.remove('ss-splash-pending');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [beginExit, prefersReducedMotion, restoreScrollAndFocus, runKey, shouldShow]);

  if (!shouldShow) {
    return null;
  }

  return (
    <div
      key={runKey}
      role="status"
      aria-live="polite"
      aria-label="Loading Seniors Single"
      className={`ss-splash-overlay ${isExiting ? 'is-exiting' : ''}`}
    >
      {/* Subtle drifting warm orbs */}
      <div aria-hidden="true" className="ss-splash-orb ss-splash-orb--mint-one" />
      <div aria-hidden="true" className="ss-splash-orb ss-splash-orb--sunshine" />
      <div aria-hidden="true" className="ss-splash-orb ss-splash-orb--mint-two" />

      {/* Skip button: first focusable element in DOM order, positioned bottom-right */}
      <button
        type="button"
        onClick={beginExit}
        aria-label="Skip welcome screen"
        className="ss-splash-skip"
      >
        Skip
      </button>

      <div className="ss-splash-content">
        <div className="ss-splash-logo-wrap">
          <img
            src={EMBLEM_SRC}
            alt="Seniors Single logo"
            className="ss-splash-logo"
            decoding="sync"
            loading="eager"
          />
          <span aria-hidden="true" className="ss-splash-heart-glow" />
        </div>

        <p className="ss-splash-wordmark" aria-label="Seniors Single">
          <span className="ss-splash-wordmark-seniors">Seniors </span>
          <span className="ss-splash-wordmark-single">Single</span>
        </p>

        <p className="ss-splash-tagline">
          {TAGLINE_SEGMENTS.map((seg, index) => (
            <span
              key={`${seg.text}-${index}`}
              className="ss-splash-word"
              style={{ ['--word-index' as string]: seg.wordIndex }}
            >
              {seg.text}
            </span>
          ))}
        </p>

        <p className="ss-splash-welcome">
          You are not alone. You belong to a family.
        </p>
      </div>
    </div>
  );
}
