import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

/**
 * Resilient image component with no-referrer, lazy loading by default,
 * descriptive alt text, and a styled fallback frame if loading fails.
 */
export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border border-[var(--border-hairline)] ${className}`}
      >
        <ImageIcon className="w-10 h-10 opacity-70" aria-hidden="true" />
        <span className="font-semibold text-[18px]">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
