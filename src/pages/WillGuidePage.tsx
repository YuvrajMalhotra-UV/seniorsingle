import {
  AlertTriangle,
  BookOpen,
  CheckSquare,
  HelpCircle,
  ListChecks,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  LegalChecklist,
  LegalFaqAccordion,
  LegalGuideBand,
  LegalGuideShell,
  LegalStepTimeline,
} from '../components/LegalGuideLayout';
import { buildWillGuideDownload, WILL_GUIDE_DATA } from '../content/legal';
import { useAccessibility } from '../context/AccessibilityContext';

export function WillGuidePage() {
  const { language } = useAccessibility();

  return (
    <LegalGuideShell
      breadcrumbTitle={WILL_GUIDE_DATA.title}
      title={WILL_GUIDE_DATA.title}
      summary={WILL_GUIDE_DATA.summary}
      sectionsNav={WILL_GUIDE_DATA.sectionsNav}
      downloadFileName={`seniors-single-how-to-write-a-will-${language}.txt`}
      downloadText={buildWillGuideDownload(language)}
    >
      {/* 1 & 2. What is a will & Why make one */}
      <LegalGuideBand
        id="what-is-will"
        bg="mint"
        Icon={BookOpen}
        iconBg="#0F4D33"
        heading={WILL_GUIDE_DATA.whatIsWill.heading[language]}
      >
        <div className="space-y-4">
          {WILL_GUIDE_DATA.whatIsWill.paragraphs[language].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="pt-4 border-t border-[var(--border-hairline)] space-y-4">
          <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[var(--color-primary)]">
            {WILL_GUIDE_DATA.whyMakeOne.heading[language]}
          </h3>
          {WILL_GUIDE_DATA.whyMakeOne.paragraphs[language].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </LegalGuideBand>

      {/* 3. Who can write a will */}
      <LegalGuideBand
        id="who-can-write"
        bg="peach"
        Icon={Users}
        iconBg="#B44D00"
        heading={WILL_GUIDE_DATA.whoCanWrite.heading[language]}
      >
        <ul className="space-y-3 list-disc pl-6">
          {WILL_GUIDE_DATA.whoCanWrite.bullets[language].map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>

        <div className="rounded-2xl border-2 border-[#0369A1] bg-[var(--bg-sky)] p-5 sm:p-6 space-y-2">
          <h3 className="text-[22px] font-extrabold text-[#0369A1] flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{WILL_GUIDE_DATA.whoCanWrite.religionNoteTitle[language]}</span>
          </h3>
          <p className="text-[20px] text-[var(--text-primary)]">
            {WILL_GUIDE_DATA.whoCanWrite.religionNoteBody[language]}
          </p>
        </div>
      </LegalGuideBand>

      {/* 4. Step-by-step */}
      <LegalGuideBand
        id="will-steps"
        bg="white"
        Icon={ListChecks}
        iconBg="#1E7B4F"
        heading={WILL_GUIDE_DATA.stepsHeading[language]}
      >
        <LegalStepTimeline steps={WILL_GUIDE_DATA.steps} accentColor="#1E7B4F" />
      </LegalGuideBand>

      {/* 5. Keep these ready */}
      <LegalGuideBand
        id="will-ready"
        bg="sky"
        Icon={CheckSquare}
        iconBg="#0369A1"
        heading={WILL_GUIDE_DATA.checklistHeading[language]}
      >
        <LegalChecklist items={WILL_GUIDE_DATA.checklist} idPrefix="will" />
      </LegalGuideBand>

      {/* 6. Common mistakes */}
      <LegalGuideBand
        id="will-mistakes"
        bg="peach"
        Icon={AlertTriangle}
        iconBg="#B44D00"
        heading={WILL_GUIDE_DATA.mistakesHeading[language]}
      >
        <ul className="space-y-3 list-disc pl-6">
          {WILL_GUIDE_DATA.mistakes[language].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </LegalGuideBand>

      {/* 7. FAQ */}
      <LegalGuideBand
        id="will-faq"
        bg="mint"
        Icon={HelpCircle}
        iconBg="#0F4D33"
        heading={WILL_GUIDE_DATA.faqHeading[language]}
      >
        <LegalFaqAccordion faqs={WILL_GUIDE_DATA.faqs} />
      </LegalGuideBand>
    </LegalGuideShell>
  );
}
