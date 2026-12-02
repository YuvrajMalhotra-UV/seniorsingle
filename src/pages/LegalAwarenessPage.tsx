import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MessageCircle,
  Phone,
  ScrollText,
} from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { buildWhatsAppUrl } from '../data/chatbot';
import { LEGAL_LAST_CHECKED, LEGAL_SHARED_COPY } from '../content/legal';
import { LEGAL_AWARENESS_GUIDES, SITE_INFO } from '../data/siteContent';

export function LegalAwarenessPage() {
  const { language } = useAccessibility();
  const whatsappHref = buildWhatsAppUrl(language);

  // Senior Rights & Maintenance Act accordions stay right below the dedicated Will & RTI guides
  const additionalGuides = LEGAL_AWARENESS_GUIDES.filter(
    (g) => g.id === 'senior-rights-guide' || g.id === 'maintenance-act-guide'
  );

  return (
    <div className="bg-[var(--bg-peach)] py-16 lg:py-24 min-h-[75vh]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow={language === 'hi' ? 'सरल कानूनी ज्ञान' : 'LEGAL AWARENESS'}
            eyebrowColor="var(--color-accent)"
            title={
              language === 'hi'
                ? 'आसान भाषा में अपने कानूनी अधिकार जानें'
                : 'Plain-Language Legal Guides for Seniors'
            }
            subtitle={
              language === 'hi'
                ? 'वसीयत लिखने और RTI दाखिल करने के आसान तरीके, साथ ही पुलिस सुरक्षा व वरिष्ठ नागरिक अधिकारों की स्पष्ट जानकारी।'
                : 'Clear, read-only guides explaining how to write a Will, how to file an RTI, and your everyday legal rights under Indian law.'
            }
          />
        </Reveal>

        {/* Featured Dedicated Read-Only Step-by-Step Guides */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <Card hoverable topAccentColor="#0F4D33" className="h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="w-16 h-16 rounded-full bg-[#E4F5EA] text-[#0F4D33] flex items-center justify-center shrink-0">
                    <ScrollText className="w-9 h-9" aria-hidden="true" />
                  </div>
                  <span className="px-3.5 py-1.5 rounded-lg bg-[var(--bg-mint)] border border-[var(--border-hairline)] text-[17px] font-bold text-[#0F4D33]">
                    {LEGAL_SHARED_COPY.lastCheckedPrefix[language]} {LEGAL_LAST_CHECKED[language]}
                  </span>
                </div>

                <h2 className="text-[28px] sm:text-[32px] font-extrabold text-[var(--text-primary)]">
                  {language === 'hi'
                    ? 'वसीयत (वसीयतनामा) कैसे लिखें'
                    : 'How to Write a Will (Vasiyatnama)'}
                </h2>
                <p className="text-[20px] text-[var(--text-secondary)] leading-relaxed">
                  {language === 'hi'
                    ? 'कौन वसीयत लिख सकता है, क्या-क्या लिखना चाहिए, नॉमिनी बनाम वारिस का अंतर, और दो गवाहों के साथ सही तरीका।'
                    : 'Who can write a Will, why nominee is not the final owner, step-by-step instructions, and common mistakes to avoid.'}
                </p>
              </div>

              <div className="pt-6">
                <Button to="/legal-awareness/will" variant="primary" className="w-full sm:w-auto">
                  <span>{language === 'hi' ? 'मार्गदर्शिका पढ़ें' : 'Read the guide'}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Button>
              </div>
            </Card>

            <Card hoverable topAccentColor="#D96A00" className="h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="w-16 h-16 rounded-full bg-[#FFF1E3] text-[#9A3412] flex items-center justify-center shrink-0">
                    <FileText className="w-9 h-9" aria-hidden="true" />
                  </div>
                  <span className="px-3.5 py-1.5 rounded-lg bg-[#FFF1E3] border border-[#F58220]/40 text-[17px] font-bold text-[#9A3412]">
                    {LEGAL_SHARED_COPY.lastCheckedPrefix[language]} {LEGAL_LAST_CHECKED[language]}
                  </span>
                </div>

                <h2 className="text-[28px] sm:text-[32px] font-extrabold text-[var(--text-primary)]">
                  {language === 'hi'
                    ? 'RTI (सूचना का अधिकार) कैसे दाखिल करें'
                    : 'How to File an RTI'}
                </h2>
                <p className="text-[20px] text-[var(--text-secondary)] leading-relaxed">
                  {language === 'hi'
                    ? 'सरकारी दफ्तर से पेंशन, नगर निगम या अन्य जानकारी पाने का आसान तरीका, ₹10 शुल्क नियम और कॉपी करने योग्य नमूना पत्र।'
                    : 'Who can file an RTI, the 8 simple steps, ₹10 fee & BPL exemptions, official links, and a ready-to-copy sample letter.'}
                </p>
              </div>

              <div className="pt-6">
                <Button to="/legal-awareness/rti" variant="saffron" className="w-full sm:w-auto">
                  <span>{language === 'hi' ? 'मार्गदर्शिका पढ़ें' : 'Read the guide'}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          </div>
        </Reveal>

        <div className="space-y-5">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[var(--text-primary)]">
            {language === 'hi'
              ? 'वरिष्ठ नागरिक अधिकार एवं सुरक्षा कानून'
              : 'Senior Citizen Rights & Safety Laws'}
          </h2>
          {additionalGuides.map((guide, index) => (
            <Reveal key={guide.id} delayMs={index * 80}>
              <Accordion
                title={guide.title[language]}
                summary={guide.summary[language]}
                defaultOpen={index === 0}
              >
                <ul className="space-y-4 text-[20px] text-[var(--text-primary)]">
                  {guide.points[language].map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Accordion>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Card topAccentColor="#1E7B4F">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-[28px] font-extrabold">
                  {LEGAL_SHARED_COPY.inPersonHeading[language]}
                </h2>
                <p className="text-[20px] text-[var(--text-secondary)]">
                  {LEGAL_SHARED_COPY.inPersonBody[language]}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href={SITE_INFO.phoneHref} variant="primary">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>{LEGAL_SHARED_COPY.callUs[language]}</span>
                </Button>
                <Button
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="saffron"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>{LEGAL_SHARED_COPY.whatsappUs[language]}</span>
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
