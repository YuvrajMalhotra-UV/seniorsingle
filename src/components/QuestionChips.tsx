import { ChevronRight } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { QA } from '../data/chatbot';

interface QuestionChipsProps {
  questions: QA[];
  onSelect: (qa: QA) => void;
  heading?: string;
}

/**
 * Full-width senior-friendly question buttons (>= 56px height, high-contrast green outline).
 */
export function QuestionChips({ questions, onSelect, heading }: QuestionChipsProps) {
  const { language } = useAccessibility();

  return (
    <div className="space-y-2.5 pt-1">
      {heading && (
        <p className="text-[18px] font-extrabold text-[#0F4D33] px-1">
          {heading}
        </p>
      )}
      <div className="flex flex-col gap-2.5">
        {questions.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            className="senior-transition w-full min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#0F4D33] bg-white hover:bg-[#E4F5EA] text-[#1F2933] text-left text-[18px] sm:text-[19px] font-bold leading-snug flex items-center justify-between gap-3 cursor-pointer shadow-xs focus-visible:outline-[3px] focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-[2px]"
          >
            <span className="line-clamp-2 flex-1">{item.q[language]}</span>
            <ChevronRight className="w-5 h-5 shrink-0 text-[#0F4D33]" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
