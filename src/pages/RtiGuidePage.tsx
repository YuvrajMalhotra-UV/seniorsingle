import { useState } from 'react';
import {
  Check,
  CheckSquare,
  Copy,
  ExternalLink,
  FileText,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Scale,
  Users,
} from 'lucide-react';
import {
  LegalChecklist,
  LegalFaqAccordion,
  LegalGuideBand,
  LegalGuideShell,
  LegalStepTimeline,
} from '../components/LegalGuideLayout';
import { buildRtiGuideDownload, RTI_GUIDE_DATA } from '../content/legal';
import { useAccessibility } from '../context/AccessibilityContext';

export function RtiGuidePage() {
  const { language } = useAccessibility();
  const [copied, setCopied] = useState(false);

  const handleCopySample = async () => {
    const sample = RTI_GUIDE_DATA.sampleLetter[language];
    try {
      await navigator.clipboard.writeText(sample);
    } catch {
      // Clipboard API unavailable fallback: select nothing, still show feedback carefully
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <LegalGuideShell
      breadcrumbTitle={RTI_GUIDE_DATA.title}
      title={RTI_GUIDE_DATA.title}
      summary={RTI_GUIDE_DATA.summary}
      sectionsNav={RTI_GUIDE_DATA.sectionsNav}
      downloadFileName={`seniors-single-how-to-file-an-rti-${language}.txt`}
      downloadText={buildRtiGuideDownload(language)}
    >
      {/* 1 & 2. What is RTI & Who can file */}
      <LegalGuideBand
        id="what-is-rti"
        bg="mint"
        Icon={Scale}
        iconBg="#0F4D33"
        heading={RTI_GUIDE_DATA.whatIsRti.heading[language]}
      >
        <p>{RTI_GUIDE_DATA.whatIsRti.body[language]}</p>

        <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
          <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[var(--color-primary)] flex items-center gap-2.5">
            <Users className="w-7 h-7 shrink-0" aria-hidden="true" />
            <span>{RTI_GUIDE_DATA.whoCanFile.heading[language]}</span>
          </h3>
          <p>{RTI_GUIDE_DATA.whoCanFile.body[language]}</p>
        </div>
      </LegalGuideBand>

      {/* 3. What you can and cannot ask */}
      <LegalGuideBand
        id="what-you-can-ask"
        bg="peach"
        Icon={FileText}
        iconBg="#B44D00"
        heading={RTI_GUIDE_DATA.whatToAsk.heading[language]}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border-2 border-[#1E7B4F] bg-[var(--bg-mint)] p-5 sm:p-6 space-y-2">
            <h3 className="text-[22px] font-extrabold text-[#0F4D33]">
              {RTI_GUIDE_DATA.whatToAsk.canAskTitle[language]}
            </h3>
            <p className="text-[20px] text-[var(--text-primary)]">
              {RTI_GUIDE_DATA.whatToAsk.canAskText[language]}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#B44D00] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-2">
            <h3 className="text-[22px] font-extrabold text-[#B44D00]">
              {RTI_GUIDE_DATA.whatToAsk.cannotAskTitle[language]}
            </h3>
            <p className="text-[20px] text-[var(--text-primary)]">
              {RTI_GUIDE_DATA.whatToAsk.cannotAskText[language]}
            </p>
          </div>
        </div>
      </LegalGuideBand>

      {/* 4. Step by step */}
      <LegalGuideBand
        id="rti-steps"
        bg="white"
        Icon={ListChecks}
        iconBg="#1E7B4F"
        heading={RTI_GUIDE_DATA.stepsHeading[language]}
      >
        <LegalStepTimeline steps={RTI_GUIDE_DATA.steps} accentColor="#B44D00" />
      </LegalGuideBand>

      {/* 5. Copy-ready Sample RTI Letter */}
      <LegalGuideBand
        id="rti-sample"
        bg="sky"
        Icon={FileText}
        iconBg="#0369A1"
        heading={RTI_GUIDE_DATA.sampleHeading[language]}
      >
        <p className="text-[19px] font-bold text-[var(--text-secondary)]">
          {RTI_GUIDE_DATA.sampleHint[language]}
        </p>

        <div className="rounded-2xl border-2 border-[#0F4D33] bg-[var(--bg-canvas)] p-5 sm:p-8 space-y-5">
          <pre className="whitespace-pre-wrap font-sans text-[20px] leading-relaxed text-[var(--text-primary)]">
            {RTI_GUIDE_DATA.sampleLetter[language]}
          </pre>

          <div className="no-print pt-2">
            <button
              type="button"
              onClick={handleCopySample}
              className={`senior-transition inline-flex items-center justify-center gap-2.5 min-h-[56px] px-6 py-3 rounded-xl font-extrabold text-[19px] cursor-pointer ${
                copied
                  ? 'bg-[#1E7B4F] text-white border-2 border-[#1E7B4F]'
                  : 'bg-[var(--color-saffron)] hover:bg-[var(--color-saffron-hover)] text-[#1F2933] border-2 border-[var(--color-saffron)]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{language === 'hi' ? 'कॉपी हो गया!' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{language === 'hi' ? 'पत्र का पाठ कॉपी करें' : 'Copy text'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </LegalGuideBand>

      {/* 6. Keep these ready */}
      <LegalGuideBand
        id="rti-ready"
        bg="mint"
        Icon={CheckSquare}
        iconBg="#0F4D33"
        heading={RTI_GUIDE_DATA.checklistHeading[language]}
      >
        <LegalChecklist items={RTI_GUIDE_DATA.checklist} idPrefix="rti" />
      </LegalGuideBand>

      {/* 7. Official Links & 8. Helpful Tips */}
      <LegalGuideBand
        id="rti-links"
        bg="peach"
        Icon={Lightbulb}
        iconBg="#B44D00"
        heading={RTI_GUIDE_DATA.officialLinksHeading[language]}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {RTI_GUIDE_DATA.officialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="senior-card-interactive block rounded-2xl border-2 border-[#0F4D33] bg-[var(--bg-canvas)] p-6 space-y-2 no-underline"
            >
              <span className="inline-flex items-center gap-2 text-[21px] font-extrabold text-[#0F4D33] underline underline-offset-4">
                <span>{link.label[language]}</span>
                <ExternalLink className="w-5 h-5 shrink-0" aria-hidden="true" />
              </span>
              <p className="text-[19px] text-[var(--text-secondary)]">
                {link.description[language]}
              </p>
            </a>
          ))}
        </div>

        <div className="pt-5 border-t border-[var(--border-hairline)] space-y-3">
          <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[var(--text-primary)]">
            {RTI_GUIDE_DATA.tipsHeading[language]}
          </h3>
          <ul className="space-y-2.5 list-disc pl-6">
            {RTI_GUIDE_DATA.tips[language].map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </LegalGuideBand>

      {/* 9. FAQ */}
      <LegalGuideBand
        id="rti-faq"
        bg="white"
        Icon={HelpCircle}
        iconBg="#0369A1"
        heading={RTI_GUIDE_DATA.faqHeading[language]}
      >
        <LegalFaqAccordion faqs={RTI_GUIDE_DATA.faqs} />
      </LegalGuideBand>
    </LegalGuideShell>
  );
}
