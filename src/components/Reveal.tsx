import React, { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

interface RevealProps {
  children: React.ReactNode;
  variant?: 'fade-up' | 'scale-in';
  delayMs?: number;
  className?: string;
}

/**
 * Scroll-driven appear & disappear reveal wrapper.
 * Elements smoothly fade & slide/scale into view as they enter the active
 * viewport zone, and visibly fade & slide/scale out as they cross near the
 * top or bottom edge—working seamlessly in both scroll directions (up and down).
 * Never hides an element while the user is reading the middle of it.
 * Disabled immediately when Reduce Motion is enabled.
 */
export function Reveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const { reduceMotion } = useAccessibility();
  const [visible, setVisible] = useState(true);
  const [exitDirection, setExitDirection] = useState<'below' | 'above'>('below');
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true);
      return;
    }

    let rafId = 0;

    const updateVisibility = () => {
      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Active inset near top/bottom edges so appear/disappear transitions
      // are clearly visible inside the viewport while scrolling up or down.
      const edgeInset = Math.min(72, vh * 0.1);

      const isAbove = rect.bottom <= edgeInset;
      const isBelow = rect.top >= vh - edgeInset;

      if (isAbove) {
        setExitDirection('above');
        setVisible(false);
      } else if (isBelow) {
        setExitDirection('below');
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [reduceMotion]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const hiddenTransform =
    variant === 'scale-in'
      ? exitDirection === 'above'
        ? '-translate-y-6 scale-[0.94]'
        : 'translate-y-6 scale-[0.94]'
      : exitDirection === 'above'
      ? '-translate-y-8'
      : 'translate-y-8';

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '550ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: visible ? `${Math.min(delayMs, 240)}ms` : '0ms',
      }}
      className={`${
        visible ? 'opacity-100 translate-y-0 scale-100' : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
