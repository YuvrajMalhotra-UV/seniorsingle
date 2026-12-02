import { CheckCircle2, FileText, Music, Phone, ScrollText, Stethoscope } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { EyebrowBadge, SectionHeading, WavyDivider } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { IMAGES } from '../data/images';
import { SERVICES_DATA, SITE_INFO } from '../data/siteContent';

const SERVICE_VISUALS = [
  { Icon: ScrollText, color: '#1E7B4F', fg: '#FFFFFF', textAccent: '#1E7B4F', bgBand: 'var(--bg-white)', photo: IMAGES.teamLeader },
  { Icon: FileText, color: '#F58220', fg: '#1F2933', textAccent: '#9A3412', bgBand: 'var(--bg-mint)', photo: IMAGES.heroCommunity },
  { Icon: Stethoscope, color: '#BE185D', fg: '#FFFFFF', textAccent: '#BE185D', bgBand: 'var(--bg-sky)', photo: IMAGES.aboutPicnic },
  { Icon: Music, color: '#B45309', fg: '#FFFFFF', textAccent: '#92400E', bgBand: 'var(--bg-mint)', photo: IMAGES.activityMusic },
];

export function ServicesPage() {
  const { language } = useAccessibility();

  return (
    <div>
      {/* Header Band */}
      <section className="bg-[var(--bg-mint)] py-16 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <EyebrowBadge tone="green">
                {language === 'hi' ? 'हमारी सेवाएँ' : 'OUR CORE SERVICES'}
              </EyebrowBadge>
              <h1 className="text-[42px] sm:text-[52px] font-extrabold">
                {language === 'hi'
                  ? 'अकेले वरिष्ठ नागरिकों के लिए सरल और व्यावहारिक सहायता'
                  : 'Practical, Respectful Help Built for Single Seniors'}
              </h1>
              <p className="text-[20px] text-[var(--text-secondary)]">
                {language === 'hi'
                  ? 'नीचे हमारी चार प्रमुख सेवाओं का विवरण दिया गया है—आपको क्या मिलेगा और सहायता लेने के तीन आसान चरण।'
                  : 'Each service includes plain-language details and clear 1-2-3 steps to get support.'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Alternating Zig-Zag Service Sections */}
      {SERVICES_DATA.map((service, idx) => {
        const visual = SERVICE_VISUALS[idx % SERVICE_VISUALS.length];
        const Icon = visual.Icon;
        const imageLeft = idx % 2 === 1;

        return (
          <div key={service.id}>
            <WavyDivider fillColor={visual.bgBand} />
            <section
              id={service.id}
              aria-labelledby={`svc-${service.id}`}
              style={{ backgroundColor: visual.bgBand }}
              className="py-16 lg:py-24"
            >
              <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Photo Column (Alternates Left/Right) */}
                    <div
                      className={`lg:col-span-5 ${
                        imageLeft ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="rounded-3xl overflow-hidden border-2 border-[var(--border-hairline)] shadow-xl aspect-[4/3] bg-[var(--bg-surface)]">
                        <SafeImage
                          src={visual.photo}
                          alt={service.title[language]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Details Column */}
                    <div
                      className={`lg:col-span-7 space-y-6 ${
                        imageLeft ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 shadow-md"
                          style={{ backgroundColor: visual.color, color: visual.fg }}
                        >
                          <Icon className="w-9 h-9" aria-hidden="true" />
                        </div>
                        <SectionHeading
                          headingId={`svc-${service.id}`}
                          eyebrow={language === 'hi' ? `सेवा 0${idx + 1}` : `SERVICE 0${idx + 1}`}
                          eyebrowColor={visual.textAccent}
                          title={service.title[language]}
                        />
                      </div>

                      <p className="text-[20px] text-[var(--text-primary)]">
                        {service.fullExplanation[language]}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card topAccentColor={visual.color}>
                          <h3 className="text-[22px] font-extrabold mb-3" style={{ color: visual.textAccent }}>
                            {language === 'hi' ? 'आपको क्या सहायता मिलती है:' : 'What you get:'}
                          </h3>
                          <ul className="space-y-3">
                            {service.whatYouGet[language].map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-[18px]">
                                <CheckCircle2
                                  className="w-6 h-6 shrink-0 mt-0.5"
                                  style={{ color: visual.textAccent }}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </Card>

                        <Card topAccentColor={visual.color}>
                          <h3 className="text-[22px] font-extrabold mb-3">
                            {service.id === 'will-writing' || service.id === 'rti-assistance'
                              ? language === 'hi'
                                ? 'उपयोग के 3 आसान कदम:'
                                : 'How to use this guide:'
                              : language === 'hi'
                              ? 'सहायता के 3 चरण:'
                              : 'How to get help:'}
                          </h3>
                          <ol className="space-y-3">
                            {service.steps[language].map((step, sIdx) => (
                              <li key={step} className="flex items-start gap-3 text-[18px]">
                                <span
                                  className="w-8 h-8 rounded-full font-bold flex items-center justify-center shrink-0 tabular-nums"
                                  style={{ backgroundColor: visual.color, color: visual.fg }}
                                >
                                  {sIdx + 1}
                                </span>
                                <span className="pt-0.5">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </Card>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-2">
                        <Button to={service.actionHref} variant="saffron">
                          {service.actionLabel[language]}
                        </Button>
                        <Button href={SITE_INFO.phoneHref} variant="outline">
                          <Phone className="w-5 h-5" aria-hidden="true" />
                          <span>
                            {language === 'hi'
                              ? `कॉल करें: ${SITE_INFO.phoneDisplay}`
                              : `Call us: ${SITE_INFO.phoneDisplay}`}
                          </span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          </div>
        );
      })}
    </div>
  );
}
