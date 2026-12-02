import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { SITE_INFO } from '../data/siteContent';
import { WavyDivider } from './SectionDivider';
import { triggerSplashReplay } from './SplashScreen';

export function Footer() {
  const { language } = useAccessibility();

  return (
    <div className="relative bg-transparent">
      <WavyDivider fillColor="var(--color-deep)" />
      <footer className="bg-[var(--color-deep)] text-[var(--text-on-deep)] pt-12 pb-44 sm:pb-40">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/20">
            {/* Column 1: NGO Overview & Trust */}
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/aistudio/seniors-single-emblem-removebg-preview_2be849d3.png"
                  alt="Seniors Single official logo"
                  className="w-13 h-13 rounded-2xl bg-white p-1.5 object-contain shrink-0 shadow-xs"
                />
                <h2 className="text-[28px] font-extrabold text-[var(--color-sunshine)]">
                  {SITE_INFO.name[language]}
                </h2>
              </div>
              <p className="text-[19px] text-white/95">
                {language === 'hi'
                  ? 'अकेले रहने वाले वरिष्ठ नागरिकों के लिए सम्मान, सुरक्षा, कानूनी सहायता और स्नेहपूर्ण साथ का पंजीकृत मंच।'
                  : 'A registered welfare community dedicated to dignity, companionship, legal awareness, and practical support for single senior citizens in India.'}
              </p>
              <div className="space-y-1.5 text-[18px] font-bold text-[var(--color-sunshine)]">
                <p>{SITE_INFO.registration.trustNumber}</p>
                <p>{SITE_INFO.registration.section80G}</p>
              </div>
            </div>

            {/* Column 2: NGO Info Links */}
            <div className="space-y-4">
              <h3 className="text-[22px] font-extrabold text-[var(--color-sunshine)]">
                {language === 'hi' ? 'संस्था की जानकारी' : 'NGO Information'}
              </h3>
              <ul className="space-y-2.5 text-[20px]">
                <li>
                  <Link to="/about" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'हमारे बारे में' : 'About Us & Team'}
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'हमारी सेवाएँ' : 'Our Core Services'}
                  </Link>
                </li>
                <li>
                  <Link to="/activities" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'पिछले कार्यक्रम' : 'Past Gatherings'}
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'फोटो गैलरी' : 'Event Photo Gallery'}
                  </Link>
                </li>
                <li>
                  <Link to="/books" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'पुस्तकें एवं पुस्तिकाएँ' : 'Books & Handbooks'}
                  </Link>
                </li>
                <li>
                  <Link to="/legal-awareness" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'कानूनी जागरूकता' : 'Legal Awareness Guides'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links & Guides */}
            <div className="space-y-4">
              <h3 className="text-[22px] font-extrabold text-[var(--color-sunshine)]">
                {language === 'hi' ? 'त्वरित लिंक एवं मार्गदर्शिका' : 'Quick Links & Guides'}
              </h3>
              <ul className="space-y-2.5 text-[20px]">
                <li>
                  <Link
                    to="/donate"
                    className="inline-block py-1 font-extrabold text-[var(--color-sunshine)] hover:underline"
                  >
                    {language === 'hi' ? 'दान करें (Donate Now)' : 'Donate Now'}
                  </Link>
                </li>
                <li>
                  <Link to="/legal-awareness/will" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'वसीयत कैसे लिखें' : 'How to Write a Will'}
                  </Link>
                </li>
                <li>
                  <Link to="/legal-awareness/rti" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'RTI कैसे दाखिल करें' : 'How to File an RTI'}
                  </Link>
                </li>
                <li>
                  <a href={SITE_INFO.phoneHref} className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'जुड़ने के लिए कॉल करें' : 'Call Us to Join'}
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="inline-block py-1 font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {language === 'hi' ? 'संपर्क एवं आपात सहायता' : 'Contact & Urgent Help'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Address, Phone, Email & Map */}
            <div className="space-y-4">
              <h3 className="text-[22px] font-extrabold text-[var(--color-sunshine)]">
                {language === 'hi' ? 'कार्यालय एवं मानचित्र' : 'Visit or Call Us'}
              </h3>

              <div className="space-y-3 text-[18px] text-white/95">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-6 h-6 shrink-0 text-[var(--color-sunshine)] mt-1" aria-hidden="true" />
                  <span>{SITE_INFO.address[language]}</span>
                </p>

                <p className="flex items-center gap-2.5">
                  <Phone className="w-6 h-6 shrink-0 text-[var(--color-sunshine)]" aria-hidden="true" />
                  <a href={SITE_INFO.phoneHref} className="font-extrabold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {SITE_INFO.phoneDisplay}
                  </a>
                </p>

                <p className="flex items-center gap-2.5">
                  <Mail className="w-6 h-6 shrink-0 text-[var(--color-sunshine)]" aria-hidden="true" />
                  <a href={`mailto:${SITE_INFO.email}`} className="font-bold text-white hover:text-[var(--color-sunshine)] hover:underline">
                    {SITE_INFO.email}
                  </a>
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-white/25 bg-white text-[#1F2933]">
                <iframe
                  title={language === 'hi' ? 'सीनियर्स सिंगल कार्यालय मानचित्र' : 'Seniors Single Office Location Map'}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.2750%2C28.6250%2C77.3150%2C28.6550&layer=mapnik"
                  className="w-full h-40 border-0"
                  loading="lazy"
                />
                <a
                  href="https://www.openstreetmap.org/?mlat=28.6400&mlon=77.2950#map=15/28.6400/77.2950"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 min-h-[48px] px-3 py-2 text-[18px] font-bold text-[#0F4D33] hover:bg-[#E4F5EA]"
                >
                  <span>{language === 'hi' ? 'बड़े मानचित्र में देखें' : 'Open Larger Map'}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[18px] text-white/90">
            <p>
              © {new Date().getFullYear()} Seniors Single Welfare Trust.{' '}
              {language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={triggerSplashReplay}
                className="font-bold text-[var(--color-sunshine)] hover:underline cursor-pointer py-1"
              >
                {language === 'hi' ? 'स्वागत स्क्रीन फिर देखें' : 'Replay Welcome Screen'}
              </button>
              <p>
                {language === 'hi'
                  ? 'गोपनीयता आश्वासन: हम आपकी जानकारी कभी साझा नहीं करते।'
                  : 'Privacy Promise: We never share member information.'}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
