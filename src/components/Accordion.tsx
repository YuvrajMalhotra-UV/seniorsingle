import React, { useId, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

interface AccordionProps {
  title: string;
  summary?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

/**
 * Accessible Accordion with minimum 56px trigger height and clear text labels.
 */
export function Accordion({ title, summary, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();
  const { language } = useAccessibility();

  const toggleLabel = isOpen
    ? language === 'hi'
      ? 'छुपाएँ'
      : 'Hide'
    : language === 'hi'
      ? 'पढ़ें'
      : 'Read';

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] overflow-hidden">
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="senior-transition w-full min-h-[64px] px-6 py-5 flex items-center justify-between gap-4 text-left bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
      >
        <div className="space-y-1">
          <h3 className="text-[22px] sm:text-[24px] font-bold text-[var(--text-primary)]">{title}</h3>
          {summary && <p className="text-[18px] text-[var(--text-secondary)] font-normal">{summary}</p>}
        </div>
        <span className="shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[18px] font-bold text-[var(--color-primary)]">
          <span>{toggleLabel}</span>
          {isOpen ? (
            <ChevronUp className="w-5 h-5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-5 h-5" aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="px-6 pb-6 pt-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          {children}
        </div>
      )}
    </div>
  );
}
