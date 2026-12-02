import { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

interface CounterProps {
  target: number;
  suffix?: string;
  label: string;
  detail?: string;
  ringColor?: string;
  progressPercent?: number;
}

/**
 * Impact counter with animated circular progress ring and soft gradient surface.
 * Counts up once on scroll and shows final value immediately under Reduce Motion.
 */
export function Counter({
  target,
  suffix = '',
  label,
  detail,
  ringColor = 'var(--color-primary)',
  progressPercent = 85,
}: CounterProps) {
  const { reduceMotion } = useAccessibility();
  const [count, setCount] = useState<number>(() => (reduceMotion ? target : 0));
  const [ringActive, setRingActive] = useState<boolean>(reduceMotion);
  const hasAnimated = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      setCount(target);
      setRingActive(true);
      hasAnimated.current = true;
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setCount(target);
      setRingActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          setRingActive(true);
          const durationMs = 1000;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion, target]);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = ringActive
    ? circumference - (progressPercent / 100) * circumference
    : circumference;

  return (
    <div
      ref={containerRef}
      className="senior-card-interactive rounded-2xl border border-[var(--border-hairline)] bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-mint)] p-6 sm:p-7 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-[42px] sm:text-[48px] font-extrabold text-[var(--stat-number)] tabular-nums leading-none">
          {count}
          {suffix}
        </p>

        {/* Colored SVG progress ring */}
        <svg
          width="88"
          height="88"
          viewBox="0 0 92 92"
          aria-hidden="true"
          className="shrink-0 -rotate-90"
        >
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="8"
            opacity="0.45"
          />
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{
              transition: reduceMotion ? 'none' : 'stroke-dashoffset 1000ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </svg>
      </div>

      <div>
        <p className="text-[21px] font-extrabold text-[var(--text-primary)]">{label}</p>
        {detail && <p className="mt-1 text-[18px] text-[var(--text-secondary)]">{detail}</p>}
      </div>
    </div>
  );
}
