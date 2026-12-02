import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from './Button';
import { SafeImage } from './SafeImage';
import { useAccessibility } from '../context/AccessibilityContext';

export interface LightboxItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  date?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

/**
 * Accessible Lightbox modal with large labelled Previous, Next, and Close buttons,
 * Escape / Left / Right keyboard support, and focus management.
 */
export function Lightbox({ items, currentIndex, onClose, onSelectIndex }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { language } = useAccessibility();

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((currentIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Move focus into dialog
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, isOpen, items.length, onClose, onSelectIndex]);

  if (!isOpen || !currentItem || currentIndex === null) {
    return null;
  }

  const handlePrev = () => onSelectIndex((currentIndex - 1 + items.length) % items.length);
  const handleNext = () => onSelectIndex((currentIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 overflow-y-auto"
    >
      <div className="w-full max-w-4xl rounded-2xl border-2 border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] p-5 sm:p-8 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <p className="text-[18px] text-[var(--text-secondary)]">
              {language === 'hi' ? 'फोटो' : 'Photo'} {currentIndex + 1} / {items.length}
              {currentItem.date ? ` · ${currentItem.date}` : ''}
            </p>
            <h2 className="text-[24px] sm:text-[28px] font-bold">{currentItem.title}</h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-5 py-3 rounded-xl border-2 border-[var(--color-primary)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] font-bold text-[19px] cursor-pointer"
          >
            <X className="w-6 h-6" aria-hidden="true" />
            <span>{language === 'hi' ? 'बंद करें' : 'Close'}</span>
          </button>
        </div>

        <div className="my-6 rounded-xl overflow-hidden bg-[var(--bg-surface-muted)] aspect-[4/3] max-h-[58vh] flex items-center justify-center">
          <SafeImage
            src={currentItem.src}
            alt={currentItem.caption}
            eager
            className="w-full h-full object-contain"
          />
        </div>

        <p className="text-[20px] text-[var(--text-primary)] mb-6">{currentItem.caption}</p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button variant="outline" onClick={handlePrev}>
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            <span>{language === 'hi' ? 'पिछली फोटो' : 'Previous Photo'}</span>
          </Button>

          <Button variant="primary" onClick={handleNext}>
            <span>{language === 'hi' ? 'अगली फोटो' : 'Next Photo'}</span>
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
