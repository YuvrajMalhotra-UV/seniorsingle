import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  muted?: boolean;
  hoverable?: boolean;
  topAccentColor?: string;
}

/**
 * Single-elevation Card container with hairline border, optional colored top border,
 * and 6px lift + stronger shadow on hover and keyboard focus-within.
 */
export function Card({
  children,
  className = '',
  muted = false,
  hoverable = false,
  topAccentColor,
}: CardProps) {
  return (
    <div
      style={topAccentColor ? { borderTopColor: topAccentColor, borderTopWidth: '5px' } : undefined}
      className={`group rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 ${
        muted
          ? 'bg-[var(--bg-mint)]'
          : 'bg-[var(--bg-surface)] shadow-[var(--shadow-card)]'
      } ${
        hoverable
          ? 'senior-card-interactive hover:border-[var(--color-primary)] focus-within:border-[var(--color-primary)]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
