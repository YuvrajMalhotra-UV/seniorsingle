import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { EyebrowBadge, SectionHeading, WavyDivider } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { IMAGES } from '../data/images';
import { SITE_INFO, TEAM_MEMBERS } from '../data/siteContent';

const MILESTONES = [
  {
    date: 'October 2022',
    color: '#1E7B4F',
    title: { en: 'Five Friends Start a Tea Circle', hi: 'पांच मित्रों द्वारा चाय मिलन की शुरुआत' },
    desc: {
      en: 'Shri Raghavendra Joshi and four neighbours in East Delhi began meeting every Sunday morning so single seniors had a safe, warm place to talk and look out for one another.',
      hi: 'पूर्वी दिल्ली में पांच अकेले वरिष्ठ मित्रों ने हर रविवार मिलना शुरू किया ताकि एक-दूसरे का हाल-चाल पूछ सकें।',
    },
  },
  {
    date: 'March 2023',
    color: '#F58220',
    title: { en: 'Official Registration as a Welfare Trust', hi: 'कल्याण ट्रस्ट के रूप में आधिकारिक पंजीकरण' },
    desc: {
      en: 'Seniors Single was formally registered as a non-profit public welfare trust, launching free monthly health camps and our first legal Will-writing clinic.',
      hi: 'सीनियर्स सिंगल का औपचारिक पंजीकरण हुआ और निःशुल्क स्वास्थ्य शिविर व वसीयत परामर्श शुरू किए गए।',
    },
  },
  {
    date: '2024 – 2026',
    color: '#0369A1',
    title: { en: 'Growth from 5 to 420+ Members', hi: '5 से बढ़कर 420+ सदस्यों का परिवार' },
    desc: {
      en: 'Today, over 420 single seniors across Delhi-NCR participate in music evenings, poetry circles, legal & health awareness sessions, day picnics, and mutual medical support.',
      hi: 'आज 420 से अधिक वरिष्ठ सदस्य संगीत संध्या, कविता गोष्ठी, कानूनी व स्वास्थ्य जागरूकता सत्रों, पिकनिक और स्वास्थ्य सहायता से जुड़े हैं।',
    },
  },
];

export function AboutPage() {
  const { language, reduceMotion } = useAccessibility();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [lineProgress, setLineProgress] = useState(reduceMotion ? 100 : 0);

  useEffect(() => {
    if (reduceMotion) {
      setLineProgress(100);
      return;
    }

    const handleScroll = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const total = rect.height + viewportHeight * 0.3;
      const passed = viewportHeight * 0.72 - rect.top;
      const pct = Math.max(0, Math.min(100, (passed / total) * 100));
      setLineProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reduceMotion]);

  return (
    <div>
      {/* 1. HERO / ZIG-ZAG INTRO (White + Dot Pattern) */}
      <section className="bg-[var(--bg-white)] bg-dot-pattern py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <EyebrowBadge tone="green">
              {language === 'hi' ? 'हमारे बारे में' : 'ABOUT SENIORS SINGLE'}
            </EyebrowBadge>
            <h1 className="text-[42px] sm:text-[52px] font-extrabold">
              {language === 'hi'
                ? 'अकेले रहने वाले वरिष्ठों के लिए एक भरोसेमंद परिवार'
                : 'A Trusted Family for Single Seniors'}
            </h1>
            <p className="text-[20px] text-[var(--text-primary)]">
              {language === 'hi'
                ? 'सीनियर्स सिंगल उन सभी वरिष्ठ नागरिकों (60+) का मंच है जो जीवनसाथी के निधन, अलगाव या संतान न होने के कारण अकेले जीवन जी रहे हैं।'
                : 'Seniors Single was created for older adults aged 60 and above who live independently due to widowhood, separation, divorce, or having no children. We believe aging alone should never mean feeling forgotten.'}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href={SITE_INFO.phoneHref} variant="saffron">
                {language === 'hi' ? 'जुड़ने के लिए कॉल करें' : 'Call Us to Join'}
              </Button>
              <Button to="/contact" variant="outline">
                {language === 'hi' ? 'संपर्क विवरण देखें' : 'Contact Details'}
              </Button>
            </div>
          </Reveal>

          <Reveal variant="scale-in" delayMs={120} className="lg:col-span-6">
            <div className="relative sm:pb-8">
              <div className="rounded-3xl overflow-hidden border-2 border-[var(--border-hairline)] shadow-xl aspect-[4/3] bg-[var(--bg-mint)]">
                <SafeImage
                  src={IMAGES.aboutPicnic}
                  alt={
                    language === 'hi'
                      ? 'पार्क में सुबह साथ टहलते वरिष्ठ सदस्य'
                      : 'Senior citizens walking and smiling together along a shaded park pathway'
                  }
                  eager
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-4 rounded-2xl bg-[var(--color-deep)] text-white p-5 shadow-xl border-2 border-[var(--color-sunshine)] max-w-xs">
                <p className="text-[24px] font-extrabold text-[var(--color-sunshine)]">Oct 2022 → Today</p>
                <p className="text-[18px]">5 founding friends to 420+ active members</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-mint)" />

      {/* 2. MISSION & VISION (Mint Band) */}
      <section className="bg-[var(--bg-mint)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={language === 'hi' ? 'हमारा लक्ष्य' : 'PURPOSE'}
              title={language === 'hi' ? 'हमारा उद्देश्य और दृष्टिकोण' : 'Mission & Vision'}
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal delayMs={0}>
              <Card hoverable topAccentColor="#1E7B4F" className="h-full">
                <h3 className="text-[28px] font-extrabold mb-4 text-[var(--color-primary)]">
                  {language === 'hi' ? 'हमारा उद्देश्य (Mission)' : 'Our Mission'}
                </h3>
                <p className="text-[20px] text-[var(--text-primary)]">
                  {language === 'hi'
                    ? 'अकेले रहने वाले वरिष्ठ नागरिकों को सुरक्षित मिलन स्थल, स्पष्ट कानूनी सहायता, स्वास्थ्य मार्गदर्शन और आत्मीय साथ प्रदान करना।'
                    : 'To replace isolation with joyful companionship, clear legal and financial awareness, routine health care access, and caring community support for every single senior citizen.'}
                </p>
              </Card>
            </Reveal>

            <Reveal delayMs={100}>
              <Card hoverable topAccentColor="#F58220" className="h-full">
                <h3 className="text-[28px] font-extrabold mb-4 text-[var(--color-accent)]">
                  {language === 'hi' ? 'हमारा दृष्टिकोण (Vision)' : 'Our Vision'}
                </h3>
                <p className="text-[20px] text-[var(--text-primary)]">
                  {language === 'hi'
                    ? 'एक ऐसा समाज जहाँ हर वरिष्ठ नागरिक सम्मान, सुरक्षा और अपनत्व के साथ आत्मविश्वास से जीवन जिए।'
                    : 'An India where every single elder lives with dignity, warm friendships, clear legal protection, and immediate neighbourhood support.'}
                </p>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-peach)" className="bg-[var(--bg-mint)]" />

      {/* 3. SELF-DRAWING VERTICAL TIMELINE (Peach Band) */}
      <section aria-labelledby="timeline-heading" className="bg-[var(--bg-peach)] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeading
              headingId="timeline-heading"
              eyebrow={language === 'hi' ? 'हमारी यात्रा' : 'OUR TIMELINE'}
              eyebrowColor="var(--color-accent)"
              title={language === 'hi' ? '2022 से अब तक के प्रमुख पड़ाव' : 'How Five Friends Built a Community'}
            />
          </Reveal>

          <div ref={timelineRef} className="relative pl-12 sm:pl-16 space-y-10">
            {/* Background track line */}
            <div
              aria-hidden="true"
              className="absolute left-5 sm:left-6 top-2 bottom-2 w-1.5 rounded-full bg-[var(--border-hairline)]"
            />
            {/* Scroll-driven animated progress line */}
            <div
              aria-hidden="true"
              className="absolute left-5 sm:left-6 top-2 w-1.5 rounded-full bg-[var(--color-primary)]"
              style={{
                height: `${lineProgress}%`,
                maxHeight: 'calc(100% - 16px)',
                transition: reduceMotion ? 'none' : 'height 150ms ease-out',
              }}
            />

            {MILESTONES.map((m, idx) => (
              <Reveal key={m.date} delayMs={idx * 100} className="relative">
                {/* Milestone node dot */}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: m.color }}
                  className="absolute -left-10 sm:-left-[52px] top-6 w-8 h-8 rounded-full border-4 border-white shadow-md flex items-center justify-center"
                />
                <Card hoverable topAccentColor={m.color}>
                  <p className="text-[19px] font-extrabold mb-2" style={{ color: m.color }}>
                    0{idx + 1}. {m.date}
                  </p>
                  <h3 className="text-[26px] font-extrabold mb-3">{m.title[language]}</h3>
                  <p className="text-[19px] text-[var(--text-secondary)]">{m.desc[language]}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-sky)" className="bg-[var(--bg-peach)]" />

      {/* 4. TEAM & OFFICE BEARERS (Sky Band + Scale-in Portraits) */}
      <section aria-labelledby="team-heading" className="bg-[var(--bg-sky)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeading
              headingId="team-heading"
              eyebrow={language === 'hi' ? 'हमारा नेतृत्व' : 'LEADERSHIP & VOLUNTEERS'}
              eyebrowColor="#0369A1"
              title={language === 'hi' ? 'हमारी टीम एवं न्यासी मंडल' : 'Trustees & Coordinators'}
              subtitle={
                language === 'hi'
                  ? 'हमारे संगठन का संचालन स्वयं वरिष्ठ सदस्य और समर्पित स्वयंसेवक मिलकर करते हैं।'
                  : 'Led by senior citizens themselves alongside caring community volunteers.'
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.id} variant="scale-in" delayMs={idx * 100}>
                <Card hoverable className="h-full flex flex-col">
                  <div className="aspect-square rounded-2xl overflow-hidden border-2 border-[var(--border-hairline)] bg-[var(--bg-mint)] mb-5">
                    <SafeImage
                      src={member.photo}
                      alt={member.name}
                      className="senior-transition w-full h-full object-cover group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-[22px] font-extrabold">{member.name}</h3>
                  <p className="text-[18px] font-bold text-[var(--color-primary)] mb-3">
                    {member.role[language]}
                  </p>
                  <p className="text-[18px] text-[var(--text-secondary)]">{member.bio[language]}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider fillColor="var(--bg-white)" className="bg-[var(--bg-sky)]" />

      {/* 5. TRUST & REGISTRATION DETAILS (White Band) */}
      <section aria-labelledby="trust-heading" className="bg-[var(--bg-white)] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <Reveal>
            <Card topAccentColor="#1E7B4F">
              <SectionHeading
                headingId="trust-heading"
                eyebrow={language === 'hi' ? 'पारदर्शिता' : 'TRUST & COMPLIANCE'}
                title={language === 'hi' ? 'पंजीकरण एवं पारदर्शिता विवरण' : 'Registration & Trust Details'}
              />
              <dl className="divide-y divide-[var(--border-hairline)] text-[19px] mt-8">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold">{language === 'hi' ? 'संगठन का नाम' : 'Registered Name'}</dt>
                  <dd className="sm:col-span-2 font-semibold">Seniors Single Welfare Trust</dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold">{language === 'hi' ? 'पंजीकरण संख्या' : 'Trust Registration No.'}</dt>
                  <dd className="sm:col-span-2 tabular-nums">{SITE_INFO.registration.trustNumber}</dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold">{language === 'hi' ? 'स्थापना व पंजीकरण' : 'Founded & Registered'}</dt>
                  <dd className="sm:col-span-2">
                    Founded {SITE_INFO.registration.foundedDate} · Registered {SITE_INFO.registration.registeredDate}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold">{language === 'hi' ? 'कर छूट (80G)' : '80G Exemption'}</dt>
                  <dd className="sm:col-span-2 tabular-nums">{SITE_INFO.registration.section80G}</dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold">{language === 'hi' ? 'नीति आयोग दर्पण' : 'NITI Aayog NGO Darpan'}</dt>
                  <dd className="sm:col-span-2 tabular-nums">{SITE_INFO.registration.nitiDarpan}</dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold">{language === 'hi' ? 'कार्यालय पता' : 'Office Address'}</dt>
                  <dd className="sm:col-span-2">{SITE_INFO.address[language]}</dd>
                </div>
              </dl>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
