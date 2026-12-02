import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAccessibility } from '../context/AccessibilityContext';
import { matchMitraQuery, QA } from '../data/chatbot';
import { ChatEntry } from './ChatMessage';
import { MitraButton } from './MitraButton';
import { MitraPanel } from './MitraPanel';
import { WhatsAppButton } from './WhatsAppButton';

interface FloatingActionsProps {
  hidden?: boolean;
}

const INITIAL_MESSAGES: ChatEntry[] = [
  { id: 'greeting-1', sender: 'mitra', kind: 'greeting' },
];

/**
 * Vertically stacked Mitra and WhatsApp floating actions at bottom-right:
 * - Upper: Mitra button ("Ask Mitra" / "मित्र से पूछें")
 * - Lower: Official WhatsApp button
 * Hidden during splash/language overlays and whenever the Donate page payment section is visible.
 */
export function FloatingActions({ hidden = false }: FloatingActionsProps) {
  const { language, reduceMotion } = useAccessibility();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState<ChatEntry[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [showAllQuestions, setShowAllQuestions] = useState(true);
  const [donatePaymentOverlap, setDonatePaymentOverlap] = useState(false);

  const mitraButtonRef = useRef<HTMLButtonElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const msgCounterRef = useRef(2);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  // Hide floating buttons if overlapping Donate page's payment details section
  useEffect(() => {
    if (location.pathname !== '/donate') {
      setDonatePaymentOverlap(false);
      return;
    }

    const paymentEl = document.getElementById('donate-payment-section');
    if (!paymentEl) {
      setDonatePaymentOverlap(false);
      return;
    }

    const checkOverlap = () => {
      const rect = paymentEl.getBoundingClientRect();
      const overlapsBottomZone = rect.top < window.innerHeight && rect.bottom > window.innerHeight - 200;
      setDonatePaymentOverlap(overlapsBottomZone);
    };

    checkOverlap();
    window.addEventListener('scroll', checkOverlap, { passive: true });
    window.addEventListener('resize', checkOverlap, { passive: true });

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(checkOverlap, { threshold: [0, 0.1, 0.5] });
      observer.observe(paymentEl);
    }

    return () => {
      window.removeEventListener('scroll', checkOverlap);
      window.removeEventListener('resize', checkOverlap);
      observer?.disconnect();
    };
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleRequestClose = useCallback(() => {
    if (!isOpen || isClosing) return;
    if (reduceMotion) {
      setIsOpen(false);
      setIsClosing(false);
      return;
    }
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 250);
  }, [isClosing, isOpen, reduceMotion]);

  const handleToggle = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (isOpen && !isClosing) {
      handleRequestClose();
    } else {
      setIsClosing(false);
      setIsOpen(true);
    }
  }, [handleRequestClose, isClosing, isOpen]);

  const queueMitraReply = useCallback((replyFactory: () => { entries: ChatEntry[]; showQuestions: boolean }) => {
    if (typingTimerRef.current) {
      window.clearTimeout(typingTimerRef.current);
    }
    setIsTyping(true);
    setShowAllQuestions(false);

    typingTimerRef.current = window.setTimeout(() => {
      const { entries, showQuestions } = replyFactory();
      setIsTyping(false);
      setMessages((prev) => [...prev, ...entries]);
      setShowAllQuestions(showQuestions);
    }, 600);
  }, []);

  const handleSelectQuestion = useCallback(
    (qa: QA) => {
      const userEntry: ChatEntry = {
        id: nextId('user-qa'),
        sender: 'user',
        kind: 'qa-question',
        qaId: qa.id,
      };
      setMessages((prev) => [...prev, userEntry]);

      queueMitraReply(() => ({
        entries: [
          {
            id: nextId('mitra-ans'),
            sender: 'mitra',
            kind: 'qa-answer',
            qaId: qa.id,
          },
        ],
        showQuestions: false,
      }));
    },
    [queueMitraReply]
  );

  const handleSubmitText = useCallback(
    (rawText: string) => {
      const userEntry: ChatEntry = {
        id: nextId('user-txt'),
        sender: 'user',
        kind: 'raw-text',
        text: rawText,
      };
      setMessages((prev) => [...prev, userEntry]);

      const match = matchMitraQuery(rawText);

      queueMitraReply(() => {
        switch (match.kind) {
          case 'identity':
            return {
              entries: [{ id: nextId('mitra-id'), sender: 'mitra', kind: 'identity' }],
              showQuestions: false,
            };
          case 'safety-health':
            return {
              entries: [{ id: nextId('mitra-sh'), sender: 'mitra', kind: 'safety-health' }],
              showQuestions: false,
            };
          case 'safety-legal-financial':
            return {
              entries: [{ id: nextId('mitra-slf'), sender: 'mitra', kind: 'safety-legal-financial' }],
              showQuestions: false,
            };
          case 'grievance':
            return {
              entries: [{ id: nextId('mitra-grv'), sender: 'mitra', kind: 'grievance' }],
              showQuestions: false,
            };
          case 'single':
            return {
              entries: [
                {
                  id: nextId('mitra-ans'),
                  sender: 'mitra',
                  kind: 'qa-answer',
                  qaId: match.qa.id,
                },
              ],
              showQuestions: false,
            };
          case 'multi':
            return {
              entries: [
                {
                  id: nextId('mitra-multi'),
                  sender: 'mitra',
                  kind: 'multi-match',
                  qaIds: match.options.map((o) => o.id),
                },
              ],
              showQuestions: false,
            };
          case 'none':
          default:
            return {
              entries: [{ id: nextId('mitra-fb'), sender: 'mitra', kind: 'fallback' }],
              showQuestions: true,
            };
        }
      });
    },
    [queueMitraReply]
  );

  const handleAskAnother = useCallback(() => {
    setShowAllQuestions(true);
  }, []);

  const handleTalkToPerson = useCallback(() => {
    setMessages((prev) => [
      ...prev,
      { id: nextId('mitra-person'), sender: 'mitra', kind: 'talk-to-person' },
    ]);
    setShowAllQuestions(false);
  }, []);

  const handleStartOver = useCallback(() => {
    if (typingTimerRef.current) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    setIsTyping(false);
    setMessages([{ id: nextId('greeting'), sender: 'mitra', kind: 'greeting' }]);
    setShowAllQuestions(true);
  }, []);

  const shouldHideButtons = hidden || donatePaymentOverlap;

  return (
    <>
      {!shouldHideButtons && (
        <div
          role="region"
          aria-label={language === 'hi' ? 'मित्र और व्हाट्सएप विकल्प' : 'Mitra and WhatsApp Actions'}
          style={{ bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))', right: '16px' }}
          className="fixed z-[45] flex flex-col items-end gap-[12px]"
        >
          <MitraButton
            ref={mitraButtonRef}
            isOpen={isOpen && !isClosing}
            canShowTeaser={!shouldHideButtons}
            onToggle={handleToggle}
          />
          <WhatsAppButton />
        </div>
      )}

      {!hidden && (
        <MitraPanel
          isOpen={isOpen}
          isClosing={isClosing}
          messages={messages}
          isTyping={isTyping}
          showAllQuestions={showAllQuestions}
          returnFocusRef={mitraButtonRef}
          onSelectQuestion={handleSelectQuestion}
          onSubmitText={handleSubmitText}
          onAskAnother={handleAskAnother}
          onTalkToPerson={handleTalkToPerson}
          onStartOver={handleStartOver}
          onRequestClose={handleRequestClose}
        />
      )}
    </>
  );
}
