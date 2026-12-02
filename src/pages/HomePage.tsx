import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  Images,
  MessageCircle,
  Music,
  Phone,
  Quote,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserPlus,
  Users,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Counter } from '../components/Counter';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { EyebrowBadge, SectionHeading, WavyDivider } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { IMAGES } from '../data/images';
import {
  ACTIVITIES_DATA,
  GALLERY_PHOTOS,
  IMPACT_STATS,
  MEMBER_STORIES,
  QUICK_HELP_OPTIONS,
  SERVICES_DATA,
  SITE_INFO,
} from '../data/siteContent';

const SERVICE_VISUALS = [
  { Icon: ScrollText, color: '#1E7B4F', badgeFg: '#FFFFFF', iconBg: '#E4F5EA', iconFg: '#0F4D33' }, // Will = Green
  { Icon: FileText, color: '#F58220', badgeFg: '#1F2933', iconBg: '#FFF1E3', iconFg: '#9A3412' }, // RTI = Orange
  { Icon: Stethoscope, color: '#BE185D', badgeFg: '#FFFFFF', iconBg: '#FCE7F3', iconFg: '#9D174D' }, // Medical = Rose Pink
  { Icon: Music, color: '#B45309', badgeFg: '#FFFFFF', iconBg: '#FEF3C7', iconFg: '#92400E' }, // Entertainment = Sunshine
];

const QUICK_HELP_VISUALS: Record<string, { Icon: typeof ScrollText; accent: string; activeFg: string }> = {
  will: { Icon: ScrollText, accent: '#1E7B4F', activeFg: '#FFFFFF' },
  rti: { Icon: FileText, accent: '#D96A00', activeFg: '#FFFFFF' },
  lonely: { Icon: Heart, accent: '#BE185D', activeFg: '#FFFFFF' },
  medical: { Icon: Stethoscope, accent: '#0369A1', activeFg: '#FFFFFF' },
  join: { Icon: UserPlus, accent: '#0F4D33', activeFg: '#FFFFFF' },
};

const STAT_RINGS = [
  { color: '#1E7B4F', percent: 88 },
  { color: '#F58220', percent: 80 },
  { color: '#0284C7', percent: 92 },
  { color: '#DB2777', percent: 85 },
];

const WHO_WE_ARE_SLIDES = [
  {
    src: IMAGES.aboutPicnic,
    alt: {
      en: 'Smiling Indian senior citizens walking together on a sunlit shaded park path',
      hi: 'पार्क में सुबह साथ टहलते खुश वरिष्ठ नागरिक',
    },
    caption: {
      en: 'Morning Park Walks & Tea Circles',
      hi: 'सुबह की सैर और चाय मिलन',
    },
  },
  {
    src: IMAGES.heroCommunity,
    alt: {
      en: 'Seniors Single members celebrating Foundation Day together with smiles',
      hi: 'स्थापना दिवस समारोह में मुस्कुराते वरिष्ठ सदस्य',
    },
    caption: {
      en: '420+ Members Strong Across Delhi-NCR',
      hi: '420+ वरिष्ठ सदस्यों का स्नेहपूर्ण परिवार',
    },
  },
  {
    src: IMAGES.activityMusic,
    alt: {
      en: 'Senior members singing classic songs together around a harmonium',
      hi: 'हारमोनियम के साथ पुराने गीत गाते वरिष्ठ सदस्य',
    },
    caption: {
      en: 'Monthly Music & Poetry Evenings',
      hi: 'मासिक संगीत और कविता संध्या',
    },
  },
  {
    src: IMAGES.teamLeader,
    alt: {
      en: 'Senior community coordinator welcoming guests warmly',
      hi: 'सदस्यों का स्वागत करते वरिष्ठ समन्वयक',
    },
    caption: {
      en: 'Senior-Led Care & Legal Guidance',
      hi: 'वरिष्ठों द्वारा संचालित मार्गदर्शन एवं सहायता',
    },
  },
];

export function HomePage() {
  const { language, reduceMotion } = useAccessibility();
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);
  const [selectedHelpId, setSelectedHelpId] = useState<string>(QUICK_HELP_OPTIONS[0].id);
  const [storyIndex, setStoryIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [whoSlideIndex, setWhoSlideIndex] = useState(0);
  const [isWhoHovered, setIsWhoHovered] = useState(false);

  useEffect(() => {
    if (reduceMotion || isWhoHovered) return;
    const timer = window.setInterval(() => {
      setWhoSlideIndex((prev) => (prev + 1) % WHO_WE_ARE_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isWhoHovered, reduceMotion]);

  const selectedHelp =
    QUICK_HELP_OPTIONS.find((item) => item.id === selectedHelpId) || QUICK_HELP_OPTIONS[0];
  const pastHighlights = ACTIVITIES_DATA.slice(0, 3);
  const currentStory = MEMBER_STORIES[storyIndex];

  const lightboxItems = GALLERY_PHOTOS.map((p) => ({
    id: p.id,
    src: p.src,
    title: p.title[language],
    caption: p.caption[language],
    date: p.date,
  }));

  return (
    <div>
      {/* 1. FULL-BLEED 85VH HERO WITH KEN BURNS, GREEN OVERLAY & FLOATING MEMBER CARD */}
      <section
        aria-labelledby="hero-heading"
        className="dark-surface-headings relative min-h-[85vh] flex items-center overflow-hidden bg-[var(--color-deep)] text-white"
      >
        {/* Background Photo with gentle 20s Ken Burns zoom */}
        <div
          className={`absolute inset-0 ${reduceMotion ? '' : 'hero-ken-burns'}`}
          aria-hidden="true"
        >
          <SafeImage
            src={IMAGES.heroCommunity}
            alt=""
            eager
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* High-contrast Deep Green-to-transparent Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A3824]/95 via-[#0F4D33]/86 to-[#0F4D33]/92 lg:bg-gradient-to-r lg:from-[#0A3824]/96 lg:via-[#0F4D33]/84 lg:to-[#0F4D33]/35"
        />

        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Hero Main Copy */}
            <div className="lg:col-span-8 space-y-6">
              <p className="eyebrow-label text-[19px] sm:text-[21px] font-black text-[var(--color-sunshine)] tracking-wide">
                {SITE_INFO.tagline[language]}
              </p>

              <h1
                id="hero-heading"
                className="text-[42px] sm:text-[56px] lg:text-[68px] font-extrabold text-white leading-[1.12] tracking-tight max-w-4xl"
              >
                {language === 'hi' ? (
                  <>
                    आप अकेले नहीं हैं। आप एक{' '}
                    <span className="text-[var(--color-sunshine)]">
                      परिवार
                    </span>{' '}
                    का हिस्सा हैं।
                  </>
                ) : (
                  <>
                    You are not alone. You belong to a{' '}
                    <span className="text-[var(--color-sunshine)]">
                      family.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-[20px] sm:text-[22px] text-white/95 max-w-2xl">
                {language === 'hi'
                  ? 'भारत में अकेले रहने वाले 60+ वरिष्ठ नागरिकों के लिए सम्मान, मित्रता, कानूनी सहायता और स्वास्थ्य देखभाल का स्नेहपूर्ण समुदाय।'
                  : 'A warm welfare community for single senior citizens aged 60+ across India—offering companionship, legal clarity, and caring support.'}
              </p>

              {/* Two Prominent CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href={SITE_INFO.phoneHref} variant="saffron" className="hero-cta-call">
                  <Phone className="cta-icon w-6 h-6" aria-hidden="true" />
                  <span>{language === 'hi' ? 'जुड़ने के लिए कॉल करें' : 'Call Us to Join'}</span>
                </Button>

                <Button to="/services" variant="white-outline" className="hero-cta-join">
                  <span>{language === 'hi' ? 'हमारी सेवाएँ देखें' : 'Explore Services'}</span>
                </Button>
              </div>

              {/* 3 Trust Signals Row */}
              <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4 text-[18px] sm:text-[19px] font-bold text-white">
                <li className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-[var(--color-sunshine)]" aria-hidden="true" />
                  <span>{language === 'hi' ? 'पंजीकृत ट्रस्ट' : 'Registered Trust'}</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-[var(--color-sunshine)]" aria-hidden="true" />
                  <span>{language === 'hi' ? 'अक्टूबर 2022 से सेवा' : 'Since 2022'}</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-[var(--color-sunshine)]" aria-hidden="true" />
                  <span>{language === 'hi' ? 'निःशुल्क मार्गदर्शन' : 'Free Guidance'}</span>
                </li>
              </ul>
            </div>

            {/* Floating Hero Card: 420+ Happy Members with Circular Photo Stack */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-full max-w-[290px] rounded-xl border-2 border-[var(--color-sunshine)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-4 py-3.5 shadow-xl space-y-2.5">
                <div className="flex items-center -space-x-2.5">
                  {[IMAGES.heroCommunity, IMAGES.teamLeader, IMAGES.aboutPicnic, IMAGES.activityMusic].map(
                    (imgSrc, idx) => (
                      <div
                        key={idx}
                        className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-[var(--bg-mint)] shrink-0 shadow-sm"
                      >
                        <SafeImage
                          src={imgSrc}
                          alt={
                            language === 'hi'
                              ? `सीनियर्स सिंगल सदस्य ${idx + 1}`
                              : `Seniors Single happy member ${idx + 1}`
                          }
                          eager
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )
                  )}
                </div>

                <div>
                  <p className="text-[22px] font-extrabold text-[var(--color-primary)] leading-tight tabular-nums">
                    {language === 'hi' ? '420+ खुश सदस्य' : '420+ happy members'}
                  </p>
                  <p className="text-[15px] text-[var(--text-secondary)] leading-snug mt-0.5">
                    {language === 'hi'
                      ? 'हर सप्ताह चाय मिलन, जन्मदिन और सुरक्षित सहायता से जुड़े हुए।'
                      : 'Meeting weekly for tea, music, walks, and lifelong friendship.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE (Full-Coverage Auto-Sliding Photo Section every 3s, Pause on Hover) */}
      <section aria-labelledby="intro-heading" className="relative bg-[var(--bg-white)] bg-dot-pattern overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[580px] lg:min-h-[640px]">
          {/* Left Copy Column */}
          <Reveal className="lg:col-span-5 flex flex-col justify-center space-y-6 px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-1380px)/2+1.5rem))] lg:pr-12 py-14 lg:py-24">
            <SectionHeading
              headingId="intro-heading"
              eyebrow={language === 'hi' ? 'हमारा परिचय' : 'WHO WE ARE'}
              title={
                language === 'hi'
                  ? 'सम्मान, अपनापन और सुरक्षा का संगम'
                  : 'Warmth, Companionship & Practical Care'
              }
            />

            <p className="text-[20px] text-[var(--text-primary)]">
              {language === 'hi'
                ? 'जीवनसाथी के जाने, परिवार से अलग होने या निःसंतान होने के कारण भारत में लाखों वरिष्ठ नागरिक अकेले रहते हैं। घर शांत हो सकता है, लेकिन जीवन अकेला होना ज़रूरी नहीं है।'
                : 'Across India, thousands of senior citizens aged 60+ live alone due to widowhood, separation, or having no children nearby. A quiet home should never mean a lonely life.'}
            </p>
            <p className="text-[20px] text-[var(--text-primary)]">
              {language === 'hi'
                ? 'सीनियर्स सिंगल की शुरुआत अक्टूबर 2022 में पांच मित्रों ने की थी। आज हम 420 से अधिक सदस्यों का एक भरोसेमंद परिवार हैं जो नियमित मिलते हैं और एक-दूसरे के साथ खड़े रहते हैं।'
                : 'Started in October 2022 by five friends, Seniors Single now brings over 420 single elders together for tea mornings, music evenings, legal clinics, and caring phone check-ins.'}
            </p>

            <div className="pt-2">
              <Button to="/about" variant="outline">
                {language === 'hi' ? 'हमारी पूरी कहानी पढ़ें' : 'Read Our Story'}
              </Button>
            </div>
          </Reveal>

          {/* Right Full-Coverage Auto-Sliding Photo Gallery (3s interval, pauses on hover/focus) */}
          <div
            className="lg:col-span-7 relative min-h-[400px] sm:min-h-[480px] lg:min-h-[640px] w-full bg-[var(--bg-mint)] overflow-hidden"
            onMouseEnter={() => setIsWhoHovered(true)}
            onMouseLeave={() => setIsWhoHovered(false)}
            onFocus={() => setIsWhoHovered(true)}
            onBlur={() => setIsWhoHovered(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label={language === 'hi' ? 'समुदाय की झलकियाँ' : 'Community highlights photo slideshow'}
          >
            {WHO_WE_ARE_SLIDES.map((slide, idx) => {
              const active = idx === whoSlideIndex;
              return (
                <div
                  key={slide.caption.en}
                  aria-hidden={!active}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    active ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                  }`}
                >
                  <SafeImage
                    src={slide.src}
                    alt={slide.alt[language]}
                    eager={idx === 0}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0F4D33]/80 via-[#0F4D33]/30 to-transparent pointer-events-none"
                  />
                </div>
              );
            })}

            {/* Bottom Overlay Controls */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 z-20 flex items-end justify-end">
              <div className="flex items-center gap-2 rounded-xl bg-[#0F4D33]/90 backdrop-blur-xs px-3.5 py-2.5 border border-white/25 shadow-lg">
                {WHO_WE_ARE_SLIDES.map((slide, idx) => {
                  const active = idx === whoSlideIndex;
                  return (
                    <button
                      key={slide.caption.en}
                      type="button"
                      onClick={() => setWhoSlideIndex(idx)}
                      aria-label={
                        language === 'hi'
                          ? `स्लाइड ${idx + 1}: ${slide.caption.hi}`
                          : `Show photo ${idx + 1}: ${slide.caption.en}`
                      }
                      aria-current={active ? 'true' : undefined}
                      className={`senior-transition h-4 rounded-sm cursor-pointer ${
                        active
                          ? 'w-9 bg-[var(--color-sunshine)]'
                          : 'w-4 bg-white/55 hover:bg-white'
                      }`}
                    />
                  );
                })}
                <span className="ml-2 text-[18px] font-bold text-white whitespace-nowrap">
                  {isWhoHovered
                    ? language === 'hi'
                      ? 'रुका हुआ'
                      : 'Paused'
                    : `${whoSlideIndex + 1}/${WHO_WE_ARE_SLIDES.length}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-mint)" />

      {/* 4. IMPACT COUNTERS (Mint Background + Progress Rings) */}
      <section aria-labelledby="impact-heading" className="bg-[var(--bg-mint)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeading
              headingId="impact-heading"
              eyebrow={language === 'hi' ? 'हमारा प्रभाव' : 'OUR IMPACT'}
              title={language === 'hi' ? 'संख्याओं में हमारा बढ़ता परिवार' : 'Growing Stronger Together'}
              subtitle={
                language === 'hi'
                  ? 'अक्टूबर 2022 से अब तक हमारे सदस्यों और स्वयंसेवकों द्वारा रची गई खुशियाँ।'
                  : 'Real milestones built with care, trust, and community spirit since October 2022.'
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_STATS.map((stat, idx) => (
              <Reveal key={stat.id} delayMs={idx * 100}>
                <Counter
                  target={stat.value}
                  suffix={stat.suffix}
                  label={stat.label[language]}
                  detail={stat.detail[language]}
                  ringColor={STAT_RINGS[idx % STAT_RINGS.length].color}
                  progressPercent={STAT_RINGS[idx % STAT_RINGS.length].percent}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-peach)" className="bg-[var(--bg-mint)]" />

      {/* 5. KEY SERVICES (Peach Tint + Colored Top Borders + Colored Icon Circles + Smooth Expand) */}
      <section aria-labelledby="services-heading" className="bg-[var(--bg-peach)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                headingId="services-heading"
                eyebrow={language === 'hi' ? 'हमारी सेवाएँ' : 'OUR SERVICES'}
                eyebrowColor="var(--color-accent)"
                title={language === 'hi' ? 'अकेले वरिष्ठों के लिए 4 मुख्य सेवाएँ' : 'Four Ways We Support You'}
                subtitle={
                  language === 'hi'
                    ? 'किसी भी कार्ड पर "और पढ़ें" दबाकर 1-2-3 सहायता चरण देखें।'
                    : 'Select "Read More" on any card to reveal the 1-2-3 steps to get help.'
                }
              />
              <Button to="/services" variant="primary">
                {language === 'hi' ? 'सभी सेवाएँ देखें' : 'Explore All Services'}
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {SERVICES_DATA.map((service, idx) => {
              const visual = SERVICE_VISUALS[idx % SERVICE_VISUALS.length];
              const Icon = visual.Icon;
              const isExpanded = expandedServiceId === service.id;

              return (
                <Reveal key={service.id} delayMs={idx * 100}>
                  <Card hoverable topAccentColor={visual.color} className="h-full flex flex-col justify-between">
                    <div>
                      <div
                        className="icon-bounce-on-hover w-16 h-16 rounded-full flex items-center justify-center mb-5 border border-[var(--border-hairline)]"
                        style={{ backgroundColor: visual.iconBg, color: visual.iconFg }}
                      >
                        <Icon className="w-9 h-9" aria-hidden="true" />
                      </div>

                      <h3 className="text-[24px] font-extrabold mb-2">{service.title[language]}</h3>
                      <p className="text-[19px] text-[var(--text-secondary)] line-clamp-2 mb-5">
                        {service.shortDesc[language]}
                      </p>

                      {/* Smooth animated expand for How to get help steps + Call button */}
                      <div className={`accordion-grid ${isExpanded ? 'is-open' : ''}`}>
                        <div className="accordion-grid-inner">
                          <div className="pt-4 mt-2 mb-5 border-t border-[var(--border-hairline)] space-y-4">
                            <p className="text-[18px] font-bold" style={{ color: visual.iconFg }}>
                              {language === 'hi' ? 'सहायता कैसे लें:' : 'How to get help:'}
                            </p>
                            <ol className="space-y-2 text-[18px] text-[var(--text-primary)]">
                              {service.steps[language].map((step, sIdx) => (
                                <li key={step} className="flex items-start gap-2.5">
                                  <span
                                    className="w-7 h-7 rounded-full font-bold flex items-center justify-center shrink-0 text-[18px] tabular-nums"
                                    style={{ backgroundColor: visual.color, color: visual.badgeFg }}
                                  >
                                    {sIdx + 1}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                            <div className="flex flex-wrap gap-3 pt-2">
                              <Link
                                to={service.actionHref}
                                className="inline-block text-[19px] font-bold text-[var(--color-primary)] underline underline-offset-4 py-1"
                              >
                                {service.actionLabel[language]} →
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button
                        variant={isExpanded ? 'primary' : 'outline'}
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedServiceId((prev) => (prev === service.id ? null : service.id))
                        }
                        className="w-full"
                      >
                        {isExpanded
                          ? language === 'hi'
                            ? 'कम दिखाएँ'
                            : 'Show Less'
                          : language === 'hi'
                          ? 'और पढ़ें'
                          : 'Read More'}
                      </Button>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <WavyDivider fillColor="var(--color-deep)" className="bg-[var(--bg-peach)]" />

      {/* 6. FULL-WIDTH DEEP GREEN MISSION QUOTE BAND */}
      <section aria-labelledby="mission-quote-heading" className="dark-surface-headings relative bg-[var(--color-deep)] text-[var(--text-on-deep)] py-16 lg:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[var(--color-primary)] opacity-45 blur-3xl pointer-events-none"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <Reveal>
            <p className="eyebrow-label text-[19px] font-black tracking-widest uppercase text-[var(--color-sunshine)]">
              {language === 'hi' ? 'हमारा संकल्प' : 'OUR PROMISE'}
            </p>
            <h2
              id="mission-quote-heading"
              className="text-[32px] sm:text-[44px] font-extrabold text-white leading-snug mt-3"
            >
              {language === 'hi'
                ? '“उम्र बढ़ना जीवन की सबसे शांत और गरिमामयी अवस्था होनी चाहिए—अकेलेपन की नहीं।”'
                : '“Growing older should be a season of friendship, dignity, and peace of mind—never silent isolation.”'}
            </h2>
          </Reveal>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-sky)" className="bg-[var(--color-deep)]" />

      {/* 7. HOW CAN WE HELP YOU TODAY? (Sky Tint + Colorful Options + Animated Panel) */}
      <section aria-labelledby="quick-help-heading" className="bg-[var(--bg-sky)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeading
              headingId="quick-help-heading"
              eyebrow={language === 'hi' ? 'त्वरित सहायता' : 'QUICK HELP'}
              eyebrowColor="#0369A1"
              title={
                language === 'hi'
                  ? 'आज हम आपकी किस प्रकार मदद कर सकते हैं?'
                  : 'How can we help you today?'
              }
              subtitle={
                language === 'hi'
                  ? 'नीचे एक रंगीन बटन चुनें और तुरंत स्पष्ट उत्तर व अगला कदम देखें।'
                  : 'Tap the option that matches what you need right now.'
              }
            />
          </Reveal>

          <Reveal>
            <div
              role="group"
              aria-label={language === 'hi' ? 'सहायता विषय चुनें' : 'Select a help topic'}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {QUICK_HELP_OPTIONS.map((opt) => {
                const active = opt.id === selectedHelpId;
                const vis = QUICK_HELP_VISUALS[opt.id] || { Icon: Heart, accent: '#1E7B4F', activeFg: '#FFFFFF' };
                const OptIcon = vis.Icon;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedHelpId(opt.id)}
                    style={{
                      borderColor: active ? vis.accent : 'var(--border-hairline)',
                      backgroundColor: active ? vis.accent : 'var(--bg-surface)',
                      color: active ? vis.activeFg : 'var(--text-primary)',
                    }}
                    className="senior-card-interactive min-h-[84px] p-4 rounded-2xl border-2 font-extrabold text-[19px] text-left flex items-center gap-3.5 shadow-sm cursor-pointer"
                  >
                    <span
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: active
                          ? vis.activeFg === '#1F2933'
                            ? 'rgba(31,41,51,0.14)'
                            : 'rgba(255,255,255,0.22)'
                          : `${vis.accent}1A`,
                        color: active ? vis.activeFg : vis.accent,
                      }}
                    >
                      <OptIcon className="w-7 h-7" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{opt.label[language]}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div
              key={selectedHelp.id}
              role="region"
              aria-live="polite"
              className="animate-panel-reveal rounded-3xl border-2 border-[var(--color-primary)] bg-[var(--bg-surface)] p-6 sm:p-10 shadow-lg space-y-5"
            >
              <h3 className="text-[26px] sm:text-[32px] font-extrabold text-[var(--color-primary)]">
                {selectedHelp.responseTitle[language]}
              </h3>
              <p className="text-[20px] text-[var(--text-primary)] max-w-3xl">
                {selectedHelp.responseBody[language]}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {selectedHelp.primaryCtaHref.startsWith('tel:') ? (
                  <Button href={selectedHelp.primaryCtaHref} variant="saffron">
                    {selectedHelp.primaryCtaLabel[language]}
                  </Button>
                ) : (
                  <Button to={selectedHelp.primaryCtaHref} variant="saffron">
                    {selectedHelp.primaryCtaLabel[language]}
                  </Button>
                )}

                {selectedHelp.secondaryCtaLabel && selectedHelp.secondaryCtaHref && (
                  selectedHelp.secondaryCtaHref.startsWith('tel:') ? (
                    <Button href={selectedHelp.secondaryCtaHref} variant="outline">
                      {selectedHelp.secondaryCtaLabel[language]}
                    </Button>
                  ) : (
                    <Button to={selectedHelp.secondaryCtaHref} variant="outline">
                      {selectedHelp.secondaryCtaLabel[language]}
                    </Button>
                  )
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-white)" className="bg-[var(--bg-sky)]" />

      {/* 8. PAST GATHERINGS SHOWCASE (White Background) */}
      <section aria-labelledby="events-heading" className="bg-[var(--bg-white)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                headingId="events-heading"
                eyebrow={language === 'hi' ? 'स्मृतियाँ एवं आयोजन' : 'PAST GATHERINGS'}
                title={language === 'hi' ? 'हमारे पिछले यादगार कार्यक्रम' : 'Celebrations We Shared Together'}
                subtitle={
                  language === 'hi'
                    ? 'हमारे वरिष्ठ सदस्यों के साथ बिताए गए कुछ खुशनुमा पलों की झलक।'
                    : 'Highlights from recent anniversaries, poetry evenings, and music gatherings.'
                }
              />
              <Button to="/activities" variant="outline">
                {language === 'hi' ? 'सभी पिछले कार्यक्रम देखें' : 'See All Past Events'}
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {pastHighlights.map((event, idx) => (
              <Reveal key={event.id} delayMs={idx * 100}>
                <Card
                  hoverable
                  topAccentColor={idx === 0 ? '#1E7B4F' : idx === 1 ? '#F58220' : '#0369A1'}
                  className="h-full flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <p className="text-[18px] font-extrabold text-[var(--color-primary)]">
                      {event.type} · {event.dateDisplay}
                    </p>
                    <h3 className="text-[24px] font-extrabold">{event.title[language]}</h3>
                    <p className="flex items-center gap-2 text-[19px] font-bold text-[var(--text-primary)]">
                      <Users className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                      <span>{event.attendance[language]}</span>
                    </p>
                    <p className="text-[18px] text-[var(--text-secondary)] line-clamp-2">
                      {event.description[language]}
                    </p>
                  </div>

                  <div className="pt-6">
                    <Button to="/gallery" variant="outline" className="w-full">
                      <Images className="w-5 h-5" aria-hidden="true" />
                      <span>{language === 'hi' ? 'कार्यक्रम की तस्वीरें देखें' : 'View Event Photos'}</span>
                    </Button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-mint)" />

      {/* 9. MEMBER STORIES / TESTIMONIALS (Mint Background + Quote Mark + Photo Ring + Crossfade + Dots) */}
      <section aria-labelledby="stories-heading" className="bg-[var(--bg-mint)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeading
              headingId="stories-heading"
              eyebrow={language === 'hi' ? 'सदस्यों की आवाज़' : 'MEMBER VOICES'}
              title={language === 'hi' ? 'हमारे सदस्यों के अनुभव' : 'Stories from Our Family'}
            />
          </Reveal>

          <Reveal>
            <Card className="p-6 sm:p-10">
              <div key={currentStory.id} className="animate-panel-reveal grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4 flex justify-center">
                  <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full p-2 bg-gradient-to-tr from-[var(--color-saffron)] to-[var(--color-sunshine)] shadow-lg">
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-white bg-[var(--bg-mint)]">
                      <SafeImage
                        src={currentStory.photo}
                        alt={currentStory.photoAlt[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-8 space-y-5">
                  <Quote className="w-12 h-12 text-[var(--color-saffron)]" aria-hidden="true" />

                  <blockquote className="text-[22px] sm:text-[26px] leading-relaxed text-[var(--text-primary)] font-semibold">
                    “{currentStory.quote[language]}”
                  </blockquote>

                  <div>
                    <p className="text-[22px] font-extrabold text-[var(--color-primary)]">
                      {currentStory.name}
                    </p>
                    <p className="text-[18px] font-semibold text-[var(--text-secondary)]">
                      {currentStory.ageAndCity}
                    </p>
                  </div>
                </div>
              </div>

              {/* Manual Controls + Dot Indicators (no auto-sliding) */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-8 mt-8 border-t border-[var(--border-hairline)]">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() =>
                      setStoryIndex((prev) => (prev - 1 + MEMBER_STORIES.length) % MEMBER_STORIES.length)
                    }
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    <span>{language === 'hi' ? 'पिछला अनुभव' : 'Previous Story'}</span>
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => setStoryIndex((prev) => (prev + 1) % MEMBER_STORIES.length)}
                  >
                    <span>{language === 'hi' ? 'अगला अनुभव' : 'Next Story'}</span>
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </Button>
                </div>

                <div className="flex items-center gap-3" role="tablist" aria-label="Choose member story">
                  {MEMBER_STORIES.map((story, idx) => {
                    const active = idx === storyIndex;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Story ${idx + 1}: ${story.name}`}
                        onClick={() => setStoryIndex(idx)}
                        className={`senior-transition h-5 rounded-full cursor-pointer ${
                          active
                            ? 'w-12 bg-[var(--color-primary)]'
                            : 'w-5 bg-[var(--border-strong)] hover:bg-[var(--color-saffron)]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-peach)" className="bg-[var(--bg-mint)]" />

      {/* 10. GALLERY PREVIEW (Peach Background + Scale-In + Hover Zoom + Lightbox) */}
      <section aria-labelledby="gallery-preview-heading" className="bg-[var(--bg-peach)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                headingId="gallery-preview-heading"
                eyebrow={language === 'hi' ? 'फोटो झलकियाँ' : 'MOMENTS TOGETHER'}
                eyebrowColor="var(--color-accent)"
                title={language === 'hi' ? 'हमारे मिलन की यादगार तस्वीरें' : 'Joy Shared Across Every Season'}
                subtitle={
                  language === 'hi'
                    ? 'बड़ी तस्वीर देखने के लिए किसी भी फोटो पर क्लिक करें।'
                    : 'Select any photo to open it in a large, comfortable viewer.'
                }
              />
              <Button to="/gallery" variant="primary">
                {language === 'hi' ? 'सभी फोटो देखें' : 'See All Photos'}
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {GALLERY_PHOTOS.slice(0, 6).map((photo, index) => (
              <Reveal key={photo.id} variant="scale-in" delayMs={index * 90}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="senior-card-interactive group w-full text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-[var(--shadow-card)] hover:border-[var(--color-primary)] cursor-pointer"
                >
                  <div className="aspect-[4/3] bg-[var(--bg-mint)] overflow-hidden">
                    <SafeImage
                      src={photo.src}
                      alt={photo.caption[language]}
                      className="senior-transition w-full h-full object-cover group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[18px] font-bold text-[var(--color-primary)]">
                      {photo.category} · {photo.date}
                    </p>
                    <p className="text-[22px] font-extrabold text-[var(--text-primary)] group-hover:underline mt-1">
                      {photo.title[language]}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. BRIGHT SAFFRON-TO-SUNSHINE "JOIN OUR FAMILY" CTA BAND */}
      <section
        aria-labelledby="cta-family-heading"
        className="py-16 lg:py-24 text-[#1F2933]"
        style={{
          background: 'linear-gradient(120deg, #F58220 0%, #FFC83D 100%)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="rounded-3xl bg-white/90 backdrop-blur-sm border-2 border-[#1F2933]/15 p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <EyebrowBadge tone="green">
                  {language === 'hi' ? 'आज ही जुड़ें' : 'YOU ARE ALWAYS WELCOME'}
                </EyebrowBadge>
                <h2 id="cta-family-heading" className="text-[36px] sm:text-[46px] font-extrabold text-[#1F2933]">
                  {language === 'hi' ? 'हमारे परिवार का हिस्सा बनें' : 'Join our family'}
                </h2>
                <p className="text-[20px] text-[#1F2933]">
                  {language === 'hi'
                    ? 'यदि आप या आपके परिचित कोई वरिष्ठ नागरिक अकेले रहते हैं, तो आज ही हमें कॉल या व्हाट्सएप करें।'
                    : 'Call us or send a WhatsApp greeting—there is no form to fill, just a friendly conversation.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button href={SITE_INFO.phoneHref} variant="primary" className="hero-cta-call">
                  <Phone className="cta-icon w-5 h-5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'जुड़ने के लिए कॉल करें' : 'Call Us to Join'}</span>
                </Button>

                <Button
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="saffron"
                  className="hero-cta-join"
                >
                  <MessageCircle className="cta-icon w-5 h-5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'व्हाट्सएप करें' : 'WhatsApp Us'}</span>
                </Button>

                <Button to="/contact" variant="outline" className="hero-cta-join">
                  <span>{language === 'hi' ? 'कार्यालय विवरण व पता' : 'Office Details & Map'}</span>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Lightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
