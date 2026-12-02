import { Link } from 'react-router-dom';
import { ArrowRight, Phone, RefreshCw } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { buildWhatsAppUrl, MITRA_COPY, MITRA_QA, QA } from '../data/chatbot';
import { SITE_INFO } from '../data/siteContent';
import { QuestionChips } from './QuestionChips';

export type ChatEntry =
  | { id: string; sender: 'mitra'; kind: 'greeting' }
  | { id: string; sender: 'user'; kind: 'qa-question'; qaId: string }
  | { id: string; sender: 'user'; kind: 'raw-text'; text: string }
  | { id: string; sender: 'mitra'; kind: 'qa-answer'; qaId: string }
  | { id: string; sender: 'mitra'; kind: 'multi-match'; qaIds: string[] }
  | { id: string; sender: 'mitra'; kind: 'fallback' }
  | { id: string; sender: 'mitra'; kind: 'identity' }
  | { id: string; sender: 'mitra'; kind: 'safety-health' }
  | { id: string; sender: 'mitra'; kind: 'safety-legal-financial' }
  | { id: string; sender: 'mitra'; kind: 'grievance' }
  | { id: string; sender: 'mitra'; kind: 'talk-to-person' };

interface ChatMessageProps {
  entry: ChatEntry;
  onSelectQuestion: (qa: QA) => void;
  onAskAnother: () => void;
  onTalkToPerson: () => void;
  onNavigate?: () => void;
}

function TalkToPersonLinks({
  language,
  onNavigate,
}: {
  language: 'en' | 'hi';
  onNavigate?: () => void;
}) {
  const whatsappUrl = buildWhatsAppUrl(language);

  return (
    <div className="mt-3 pt-3 border-t border-[#CBD5E1] flex flex-col gap-2.5">
      <a
        href={SITE_INFO.phoneHref}
        className="senior-transition inline-flex items-center justify-center gap-2.5 min-h-[56px] px-4 py-3 rounded-xl bg-[#0F4D33] hover:bg-[#155E3B] text-white font-extrabold text-[18px] no-underline"
      >
        <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>
          {language === 'hi'
            ? `कॉल करें: ${SITE_INFO.phoneDisplay}`
            : `Call: ${SITE_INFO.phoneDisplay}`}
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="senior-transition inline-flex items-center justify-center gap-2.5 min-h-[56px] px-4 py-3 rounded-xl bg-[#E4F5EA] hover:bg-[#CFEAD9] border-2 border-[#0F4D33] text-[#0B3B1E] font-extrabold text-[18px] no-underline"
      >
        <span>
          {language === 'hi' ? 'व्हाट्सएप पर संदेश भेजें' : 'Message on WhatsApp'}
        </span>
        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>

      <Link
        to="/contact"
        onClick={onNavigate}
        className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-white hover:bg-[#FFF1E3] border-2 border-[#0F4D33] text-[#1F2933] font-extrabold text-[18px] no-underline"
      >
        <span>{language === 'hi' ? 'संपर्क पृष्ठ खोलें' : 'Open Contact page'}</span>
        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
      </Link>
    </div>
  );
}

/**
 * Renders individual Mitra or User chat bubbles strictly from message IDs/keys
 * so changing language updates the full conversation immediately.
 */
export function ChatMessage({
  entry,
  onSelectQuestion,
  onAskAnother,
  onTalkToPerson,
  onNavigate,
}: ChatMessageProps) {
  const { language } = useAccessibility();

  if (entry.sender === 'user') {
    const userText =
      entry.kind === 'qa-question'
        ? MITRA_QA.find((q) => q.id === entry.qaId)?.q[language] ?? ''
        : entry.text;

    return (
      <div className="flex justify-end">
        <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-[#FFE3C4] text-[#1F2933] border border-[#F58220]/40 px-4 py-3 text-[18px] sm:text-[19px] font-bold leading-[1.6] shadow-xs">
          {userText}
        </div>
      </div>
    );
  }

  // Mitra bubbles
  let bodyText = '';
  let qaItem: QA | undefined;
  let matchedOptions: QA[] | undefined;

  switch (entry.kind) {
    case 'greeting':
      bodyText = MITRA_COPY.greeting[language];
      break;
    case 'identity':
      bodyText = MITRA_COPY.identityReply[language];
      break;
    case 'safety-health':
      bodyText = MITRA_COPY.safetyHealthReply[language];
      break;
    case 'safety-legal-financial':
      bodyText = MITRA_COPY.safetyLegalFinancialReply[language];
      break;
    case 'grievance':
      bodyText = MITRA_COPY.grievanceReply[language];
      break;
    case 'fallback':
      bodyText = MITRA_COPY.fallback[language];
      break;
    case 'talk-to-person':
      bodyText = MITRA_COPY.talkToPersonIntro[language];
      break;
    case 'multi-match':
      bodyText = MITRA_COPY.multiMatchIntro[language];
      matchedOptions = entry.qaIds
        .map((id) => MITRA_QA.find((q) => q.id === id))
        .filter((q): q is QA => Boolean(q));
      break;
    case 'qa-answer':
      qaItem = MITRA_QA.find((q) => q.id === entry.qaId);
      bodyText = qaItem ? qaItem.a[language] : MITRA_COPY.fallback[language];
      break;
  }

  const isTalkToPersonQA = entry.kind === 'qa-answer' && qaItem?.id === 'talk-to-person';

  return (
    <div className="flex justify-start">
      <div className="w-full max-w-[94%] rounded-2xl rounded-tl-sm bg-white text-[#1F2933] border border-[#CBD5E1] border-l-4 border-l-[#0F4D33] px-4 py-3.5 text-[18px] sm:text-[19px] leading-[1.6] shadow-xs">
        <p className="whitespace-pre-line font-normal">{bodyText}</p>

        {entry.kind === 'multi-match' && matchedOptions && matchedOptions.length > 0 && (
          <div className="mt-3">
            <QuestionChips questions={matchedOptions} onSelect={onSelectQuestion} />
          </div>
        )}

        {(entry.kind === 'talk-to-person' || entry.kind === 'grievance' || isTalkToPersonQA) && (
          <TalkToPersonLinks language={language} onNavigate={onNavigate} />
        )}

        {(entry.kind === 'identity' || entry.kind === 'safety-legal-financial') && (
          <div className="mt-3 flex flex-col gap-2.5">
            {entry.kind === 'safety-legal-financial' && (
              <Link
                to="/legal-awareness"
                onClick={onNavigate}
                className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-[#0F4D33] hover:bg-[#155E3B] text-white font-extrabold text-[18px] no-underline"
              >
                <span>{language === 'hi' ? 'कानूनी जानकारी पृष्ठ खोलें' : 'Open Legal Awareness page'}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </Link>
            )}
            <button
              type="button"
              onClick={onTalkToPerson}
              className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#0F4D33] bg-[#E4F5EA] hover:bg-[#CFEAD9] text-[#0B3B1E] font-extrabold text-[18px] cursor-pointer"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{MITRA_COPY.talkToPersonBtn[language]}</span>
            </button>
          </div>
        )}

        {entry.kind === 'safety-health' && (
          <div className="mt-3 flex flex-col gap-2.5">
            <a
              href="tel:112"
              className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white font-extrabold text-[18px] no-underline"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'आपातकालीन कॉल: 112' : 'Emergency Call: 112'}</span>
            </a>
            <Link
              to="/contact"
              onClick={onNavigate}
              className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#0F4D33] bg-white hover:bg-[#E4F5EA] text-[#1F2933] font-extrabold text-[18px] no-underline"
            >
              <span>{language === 'hi' ? 'संपर्क और आपात नंबर देखें' : 'View Contact & Emergency Numbers'}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}

        {entry.kind === 'qa-answer' && qaItem && (
          <div className="mt-3.5 pt-3 border-t border-[#E2E8F0] flex flex-col gap-2.5">
            {qaItem.action && !isTalkToPersonQA && (
              <Link
                to={qaItem.action.href}
                onClick={onNavigate}
                className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-[#0F4D33] hover:bg-[#155E3B] text-white font-extrabold text-[18px] no-underline"
              >
                <span>{qaItem.action.label[language]}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </Link>
            )}

            <button
              type="button"
              onClick={onAskAnother}
              className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#0F4D33] bg-white hover:bg-[#E4F5EA] text-[#0F4D33] font-extrabold text-[18px] cursor-pointer"
            >
              <RefreshCw className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{MITRA_COPY.askAnother[language]}</span>
            </button>

            {!isTalkToPersonQA && (
              <button
                type="button"
                onClick={onTalkToPerson}
                className="senior-transition inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#CBD5E1] bg-[#FFF8EE] hover:bg-[#FFE3C4] text-[#1F2933] font-extrabold text-[18px] cursor-pointer"
              >
                <Phone className="w-5 h-5 shrink-0 text-[#0F4D33]" aria-hidden="true" />
                <span>{MITRA_COPY.talkToPersonBtn[language]}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
