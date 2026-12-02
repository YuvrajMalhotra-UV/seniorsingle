import { type KeyboardEvent as ReactKeyboardEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { MITRA_COPY, MITRA_QA, QA } from '../data/chatbot';
import { ChatEntry, ChatMessage } from './ChatMessage';
import { QuestionChips } from './QuestionChips';
import './MitraPanel.css';

const EMBLEM_SRC = '/assets/aistudio/seniors-single-emblem-removebg-preview_2be849d3.png';

interface MitraPanelProps {
  isOpen: boolean;
  isClosing: boolean;
  messages: ChatEntry[];
  isTyping: boolean;
  showAllQuestions: boolean;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  onSelectQuestion: (qa: QA) => void;
  onSubmitText: (text: string) => void;
  onAskAnother: () => void;
  onTalkToPerson: () => void;
  onStartOver: () => void;
  onRequestClose: () => void;
}

/**
 * Bilingual rule-based chat panel for "Mitra" / "मित्र".
 * - Desktop (>= 640px): 400px wide, up to 75vh tall, anchored above bottom-right buttons.
 * - Mobile (< 640px): full-width 90vh bottom sheet.
 */
export function MitraPanel({
  isOpen,
  isClosing,
  messages,
  isTyping,
  showAllQuestions,
  returnFocusRef,
  onSelectQuestion,
  onSubmitText,
  onAskAnother,
  onTalkToPerson,
  onStartOver,
  onRequestClose,
}: MitraPanelProps) {
  const { language, reduceMotion } = useAccessibility();
  const [inputValue, setInputValue] = useState('');
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const prevMessageCountRef = useRef(messages.length);

  // Move keyboard focus cleanly to the Mitra heading when opened
  useEffect(() => {
    if (!isOpen || isClosing) return;
    const focusTimer = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 30);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen, isClosing]);

  // Close cleanly on Escape key and return focus to MitraButton
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onRequestClose();
        window.setTimeout(
          () => returnFocusRef.current?.focus({ preventScroll: true }),
          reduceMotion ? 10 : 270
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onRequestClose, reduceMotion, returnFocusRef]);

  // Smoothly scroll to the newest message ONLY (never when reduced motion is on)
  useEffect(() => {
    const hasNewContent =
      messages.length !== prevMessageCountRef.current || isTyping || showAllQuestions;
    prevMessageCountRef.current = messages.length;

    if (!isOpen || !hasNewContent || reduceMotion) {
      return;
    }

    feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [isOpen, isTyping, messages.length, reduceMotion, showAllQuestions]);

  if (!isOpen) {
    return null;
  }

  const handleCloseClick = () => {
    onRequestClose();
    window.setTimeout(
      () => returnFocusRef.current?.focus({ preventScroll: true }),
      reduceMotion ? 10 : 270
    );
  };

  const handleMobileNavigate = () => {
    if (window.innerWidth < 640) {
      onRequestClose();
    }
  };

  const handleSendMessage = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    onSubmitText(trimmed);
    setInputValue('');
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <section
      id="mitra-panel"
      role="dialog"
      aria-modal="false"
      aria-label={MITRA_COPY.name[language]}
      className={`mitra-panel fixed z-[48] flex flex-col overflow-hidden bg-[#FFF8EE] text-[#1F2933] border-2 border-[#0F4D33] shadow-2xl inset-x-0 bottom-0 h-[90dvh] max-h-[90dvh] rounded-t-3xl sm:inset-x-auto sm:w-[400px] sm:h-auto sm:max-h-[min(75vh,calc(100dvh-176px))] sm:rounded-2xl mitra-panel-desktop mitra-panel-mobile-safe ${
        isClosing ? 'mitra-panel-closing' : 'mitra-panel-open'
      }`}
    >
      {/* Header: deep green, white text, 40px emblem, title/subtitle, language switch, Start over, Close */}
      <header className="shrink-0 bg-[#0F4D33] text-white px-4 py-3.5 border-b border-white/20 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={EMBLEM_SRC}
              alt="Seniors Single logo"
              className="w-10 h-10 rounded-full bg-white p-0.5 object-contain shrink-0"
            />
            <div className="min-w-0">
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="text-[22px] sm:text-[24px] font-extrabold text-white leading-tight focus:outline-none"
              >
                {MITRA_COPY.name[language]}
              </h2>
              <p className="text-[16px] text-white/95 font-semibold leading-snug">
                {MITRA_COPY.subtitle[language]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseClick}
            className="senior-transition shrink-0 inline-flex items-center justify-center min-h-[56px] px-4 py-2 rounded-xl border-2 border-white/85 bg-white/15 hover:bg-white hover:text-[#0F4D33] text-white font-extrabold text-[18px] cursor-pointer whitespace-nowrap"
          >
            {MITRA_COPY.close[language]}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onStartOver}
            className="senior-transition inline-flex items-center justify-center min-h-[56px] px-3.5 py-2 rounded-xl border-2 border-white/75 bg-transparent hover:bg-white hover:text-[#0F4D33] text-white font-extrabold text-[17px] cursor-pointer whitespace-nowrap"
          >
            {MITRA_COPY.startOver[language]}
          </button>
        </div>
      </header>

      {/* Scrollable conversation body */}
      <div
        aria-live="polite"
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#FFF8EE]"
      >
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            entry={msg}
            onSelectQuestion={onSelectQuestion}
            onAskAnother={onAskAnother}
            onTalkToPerson={onTalkToPerson}
            onNavigate={handleMobileNavigate}
          />
        ))}

        {isTyping && (
          <div className="flex justify-start" aria-label={language === 'hi' ? 'मित्र उत्तर लिख रहे हैं' : 'Mitra is typing'}>
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm bg-white border border-[#CBD5E1] border-l-4 border-l-[#0F4D33] px-4 py-3.5 shadow-xs">
              <span className="mitra-typing-dot w-2.5 h-2.5 rounded-full bg-[#0F4D33]" />
              <span className="mitra-typing-dot w-2.5 h-2.5 rounded-full bg-[#0F4D33]" />
              <span className="mitra-typing-dot w-2.5 h-2.5 rounded-full bg-[#0F4D33]" />
            </div>
          </div>
        )}

        {showAllQuestions && !isTyping && (
          <QuestionChips
            questions={MITRA_QA}
            heading={MITRA_COPY.allQuestionsHeading[language]}
            onSelect={onSelectQuestion}
          />
        )}

        <div ref={feedEndRef} />
      </div>

      {/* Bottom typing box */}
      <div className="shrink-0 bg-white border-t-2 border-[#CBD5E1] px-3.5 py-3 flex items-center gap-2.5">
        <label htmlFor="mitra-question-input" className="sr-only">
          {MITRA_COPY.inputLabel[language]}
        </label>
        <input
          id="mitra-question-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder={MITRA_COPY.inputPlaceholder[language]}
          className="flex-1 min-w-0 min-h-[56px] px-3.5 py-2.5 rounded-xl border-2 border-[#64748B] bg-white text-[#1F2933] text-[18px] placeholder:text-[#475569] focus:border-[#0F4D33]"
        />
        <button
          type="button"
          onClick={handleSendMessage}
          className="senior-transition shrink-0 inline-flex items-center justify-center gap-2 min-h-[56px] px-4 sm:px-5 py-2.5 rounded-xl bg-[#0F4D33] hover:bg-[#155E3B] text-white font-extrabold text-[18px] cursor-pointer whitespace-nowrap"
        >
          <span>{MITRA_COPY.send[language]}</span>
          <Send className="w-5 h-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
