import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Download,
  Info,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Square,
  Volume2,
  type LucideIcon,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  BilingualText,
  GuideFaq,
  GuideSection,
  GuideStep,
  LEGAL_LAST_CHECKED,
  LEGAL_SHARED_COPY,
} from '../content/legal';
import { buildWhatsAppUrl } from '../data/chatbot';
import { SITE_INFO } from '../data/siteContent';
import { downloadTextFile } from '../utils/calendar';
import { Button } from './Button';
import { Card } from './Card';
import { Reveal } from './Reveal';

interface LegalGuideShellProps {
  breadcrumbTitle: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  sectionsNav: GuideSection[];
  downloadFileName: string;
  downloadText: string;
  children: ReactNode;
}

/**
 * Shared read-only shell for Legal Awareness guides (Will & RTI).
 * Includes deep green header band, breadcrumb, last-checked date, listen & download buttons,
 * "On this page" jump links, Disclaimer card, and "Need someone to explain this in person?" CTA band.
 */
export function LegalGuideShell({
  breadcrumbTitle,
  title,
  summary,
  sectionsNav,
  downloadFileName,
  downloadText,
  children,
}: LegalGuideShellProps) {
  const {
    language,
    reduceMotion,
    speechSupported,
    isSpeaking,
    isPaused,
    speakMainContent,
    pauseOrResumeSpeech,
    stopSpeech,
  } = useAccessibility();
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPage = () => {
    downloadTextFile(downloadFileName, downloadText);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2500);
  };

  const handleJump = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="legal-guide-page overflow-x-hidden">
      {/* Header Band */}
      <section
        className="dark-surface-headings text-white py-12 lg:py-16"
        style={{
          background: 'linear-gradient(135deg, #0A3824 0%, #0F4D33 55%, #1E7B4F 100%)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* Breadcrumb + Last checked */}
            <div className="space-y-2">
              <nav
                aria-label={language === 'hi' ? 'ब्रेडक्रंब' : 'Breadcrumb'}
                className="no-print flex flex-wrap items-center gap-2 text-[18px] font-bold text-white/95"
              >
                <Link to="/" className="hover:underline text-white">
                  {language === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}
                </Link>
                <ChevronRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                <Link to="/legal-awareness" className="hover:underline text-white">
                  {language === 'hi' ? 'कानूनी जानकारी' : 'Legal Awareness'}
                </Link>
                <ChevronRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-[var(--color-sunshine)]">{breadcrumbTitle[language]}</span>
              </nav>

              <p className="text-[18px] font-bold text-[var(--color-sunshine)]">
                {LEGAL_SHARED_COPY.lastCheckedPrefix[language]} {LEGAL_LAST_CHECKED[language]}
              </p>
            </div>

            {/* Top-right Tools Row: Listen, Print, Language toggle */}
            <div
              role="region"
              aria-label={language === 'hi' ? 'गाइड उपकरण' : 'Guide reading tools'}
              className="no-print flex flex-wrap items-center gap-3"
            >
              {speechSupported && (
                !isSpeaking ? (
                  <button
                    type="button"
                    onClick={speakMainContent}
                    className="senior-transition inline-flex items-center gap-2 min-h-[56px] px-4 py-2.5 rounded-xl bg-white text-[#0F4D33] hover:bg-[#E4F5EA] font-extrabold text-[18px] cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{LEGAL_SHARED_COPY.listenBtn[language]}</span>
                  </button>
                ) : (
                  <div className="inline-flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={pauseOrResumeSpeech}
                      className="senior-transition inline-flex items-center gap-2 min-h-[56px] px-4 py-2.5 rounded-xl bg-[var(--color-sunshine)] text-[#1F2933] font-extrabold text-[18px] cursor-pointer"
                    >
                      {isPaused ? (
                        <>
                          <Play className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{language === 'hi' ? 'जारी रखें' : 'Resume'}</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{language === 'hi' ? 'रोकें' : 'Pause'}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={stopSpeech}
                      className="senior-transition inline-flex items-center gap-2 min-h-[56px] px-4 py-2.5 rounded-xl border-2 border-white bg-transparent text-white hover:bg-white/15 font-extrabold text-[18px] cursor-pointer"
                    >
                      <Square className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>{language === 'hi' ? 'बंद करें' : 'Stop'}</span>
                    </button>
                  </div>
                )
              )}

              <button
                type="button"
                onClick={handleDownloadPage}
                className="senior-transition inline-flex items-center gap-2 min-h-[56px] px-4 py-2.5 rounded-xl border-2 border-white bg-white/15 text-white hover:bg-white hover:text-[#0F4D33] font-extrabold text-[18px] cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{LEGAL_SHARED_COPY.downloadedMsg[language]}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{LEGAL_SHARED_COPY.downloadBtn[language]}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="max-w-4xl space-y-4 pt-2">
            <h1 className="text-[38px] sm:text-[50px] font-extrabold text-white leading-tight">
              {title[language]}
            </h1>
            <p className="text-[20px] sm:text-[22px] text-white/95 leading-relaxed">
              {summary[language]}
            </p>
          </div>
        </div>
      </section>

      {/* "On this page" Jump Row */}
      <nav
        aria-label={language === 'hi' ? 'पेज के अनुभाग' : 'On this page'}
        className="no-print border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-5"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex flex-wrap items-center gap-3">
          <span className="text-[19px] font-extrabold text-[var(--text-primary)] mr-1">
            {LEGAL_SHARED_COPY.onThisPage[language]}
          </span>
          {sectionsNav.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => handleJump(sec.id)}
              className="senior-transition inline-flex items-center justify-center min-h-[56px] px-4 py-2.5 rounded-xl border-2 border-[var(--color-primary)] bg-[var(--bg-mint)] text-[#0F4D33] hover:bg-[var(--color-primary)] hover:text-white font-extrabold text-[18px] cursor-pointer"
            >
              {sec.label[language]}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Guide Sections */}
      {children}

      {/* Disclaimer Card Band */}
      <section className="bg-[var(--bg-white)] py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div
              role="note"
              className="rounded-3xl border-2 border-[var(--color-saffron)] bg-[var(--bg-peach)] p-6 sm:p-8 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--color-saffron)] text-[#1F2933] flex items-center justify-center shrink-0 mt-0.5">
                <Info className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-[24px] font-extrabold text-[var(--text-primary)]">
                  {LEGAL_SHARED_COPY.disclaimerTitle[language]}
                </h2>
                <p className="text-[20px] text-[var(--text-primary)] leading-relaxed">
                  {LEGAL_SHARED_COPY.disclaimerBody[language]}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom "Need someone to explain this in person?" Band — NO form */}
      <section className="no-print bg-[var(--bg-mint)] border-t border-[var(--border-hairline)] py-14 lg:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <Reveal>
            <Card topAccentColor="#0F4D33">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl space-y-3">
                  <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[var(--text-primary)]">
                    {LEGAL_SHARED_COPY.inPersonHeading[language]}
                  </h2>
                  <p className="text-[20px] text-[var(--text-secondary)] leading-relaxed">
                    {LEGAL_SHARED_COPY.inPersonBody[language]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <Button href={SITE_INFO.phoneHref} variant="primary" className="w-full sm:w-auto">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    <span>
                      {LEGAL_SHARED_COPY.callUs[language]} ({SITE_INFO.phoneDisplay})
                    </span>
                  </Button>

                  <Button
                    href={buildWhatsAppUrl(language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="saffron"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>{LEGAL_SHARED_COPY.whatsappUs[language]}</span>
                  </Button>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

interface LegalGuideBandProps {
  id: string;
  bg: 'mint' | 'peach' | 'sky' | 'white';
  Icon: LucideIcon;
  iconBg: string;
  iconFg?: string;
  heading: string;
  children: ReactNode;
}

const BG_MAP: Record<LegalGuideBandProps['bg'], string> = {
  mint: 'var(--bg-mint)',
  peach: 'var(--bg-peach)',
  sky: 'var(--bg-sky)',
  white: 'var(--bg-white)',
};

export function LegalGuideBand({
  id,
  bg,
  Icon,
  iconBg,
  iconFg = '#FFFFFF',
  heading,
  children,
}: LegalGuideBandProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      style={{ backgroundColor: BG_MAP[bg] }}
      className="py-12 lg:py-16 scroll-mt-24"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <Reveal>
          <Card topAccentColor={iconBg} className="space-y-6">
            <div className="flex items-start sm:items-center gap-4">
              <div
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: iconBg, color: iconFg }}
              >
                <Icon className="w-8 h-8" aria-hidden="true" />
              </div>
              <h2
                id={`${id}-heading`}
                className="text-[26px] sm:text-[34px] font-extrabold text-[var(--text-primary)] leading-snug"
              >
                {heading}
              </h2>
            </div>

            <div className="text-[20px] leading-relaxed text-[var(--text-primary)] space-y-5">
              {children}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

interface LegalStepTimelineProps {
  steps: GuideStep[];
  accentColor?: string;
}

export function LegalStepTimeline({ steps, accentColor = '#1E7B4F' }: LegalStepTimelineProps) {
  const { language } = useAccessibility();
  const [openSteps, setOpenSteps] = useState<Record<number, boolean>>({});

  const toggleStep = (num: number) => {
    setOpenSteps((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <ol className="relative space-y-6">
      {steps.map((step, index) => {
        const isOpen = Boolean(openSteps[step.number]);
        const hasMore = index < steps.length - 1;

        return (
          <li key={step.number} className="relative flex gap-4 sm:gap-6">
            {/* Number Circle + Connecting Vertical Line */}
            <div className="flex flex-col items-center shrink-0">
              <span
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full font-extrabold text-[22px] text-white flex items-center justify-center shadow-sm tabular-nums z-10"
                style={{ backgroundColor: accentColor }}
              >
                {step.number}
              </span>
              {hasMore && (
                <span
                  aria-hidden="true"
                  className="w-1 flex-1 mt-2 rounded-full opacity-35"
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </div>

            {/* Step Content */}
            <div className="flex-1 pb-2 min-w-0">
              <div className="rounded-2xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3">
                <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[var(--text-primary)]">
                  {step.title[language]}
                </h3>
                <p className="text-[20px] text-[var(--text-primary)] leading-relaxed">
                  {step.summary[language]}
                </p>

                <div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleStep(step.number)}
                    className="no-print senior-transition inline-flex items-center gap-2 min-h-[56px] px-4 py-2 rounded-xl border-2 border-[var(--color-primary)] bg-[var(--bg-mint)] text-[#0F4D33] hover:bg-[var(--color-primary)] hover:text-white font-extrabold text-[18px] cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? LEGAL_SHARED_COPY.hideDetails[language]
                        : LEGAL_SHARED_COPY.moreDetails[language]}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] text-[20px] text-[var(--text-secondary)]">
                      {step.moreDetails[language]}
                    </div>
                  )}

                  {/* Always show details in clean print view even if collapsed on screen */}
                  {!isOpen && (
                    <div className="hidden print:block mt-3 pt-3 border-t border-black/30 text-[13pt]">
                      {step.moreDetails[language]}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

interface LegalChecklistProps {
  items: BilingualText[];
  idPrefix: string;
}

export function LegalChecklist({ items, idPrefix }: LegalChecklistProps) {
  const { language } = useAccessibility();
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggle = (index: number) => {
    setChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="space-y-4">
      <p className="text-[19px] font-bold text-[var(--text-secondary)]">
        {LEGAL_SHARED_COPY.checklistNote[language]}
      </p>
      <ul className="space-y-3">
        {items.map((item, idx) => {
          const inputId = `${idPrefix}-check-${idx}`;
          const isChecked = Boolean(checked[idx]);

          return (
            <li key={idx}>
              <label
                htmlFor={inputId}
                className={`senior-transition flex items-start gap-4 min-h-[56px] p-4 rounded-2xl border-2 cursor-pointer ${
                  isChecked
                    ? 'border-[var(--color-primary)] bg-[var(--bg-mint)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--color-primary)]'
                }`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(idx)}
                  className="mt-1 w-7 h-7 rounded border-2 border-[var(--color-primary)] accent-[#0F4D33] shrink-0 cursor-pointer"
                />
                <span
                  className={`text-[20px] font-bold leading-snug pt-0.5 ${
                    isChecked ? 'line-through text-[var(--text-secondary)]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {item[language]}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface LegalFaqAccordionProps {
  faqs: GuideFaq[];
}

export function LegalFaqAccordion({ faqs }: LegalFaqAccordionProps) {
  const { language } = useAccessibility();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.q.en}
            className="rounded-2xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
              className="w-full min-h-[64px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[var(--bg-mint)] transition-colors cursor-pointer"
            >
              <span className="text-[21px] sm:text-[22px] font-extrabold text-[var(--text-primary)]">
                {faq.q[language]}
              </span>
              <span className="shrink-0 w-10 h-10 rounded-full bg-[var(--bg-mint)] text-[#0F4D33] flex items-center justify-center">
                {isOpen ? (
                  <ChevronUp className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-6 h-6" aria-hidden="true" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-[var(--border-hairline)] text-[20px] text-[var(--text-primary)] leading-relaxed">
                {faq.a[language]}
              </div>
            )}

            {/* Print all FAQ answers cleanly when printing */}
            {!isOpen && (
              <div className="hidden print:block px-5 pb-4 pt-2 border-t border-black/30 text-[13pt]">
                {faq.a[language]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
