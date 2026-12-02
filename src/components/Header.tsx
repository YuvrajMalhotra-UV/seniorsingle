import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Mail, Menu, Phone, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { SITE_INFO } from '../data/siteContent';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { clearLanguageChosenThisSession } from './LanguageChoiceScreen';
import { clearSplashSeenThisSession } from './SplashScreen';

const NAV_LINKS = [
  { to: '/', label: { en: 'Home', hi: 'मुख्य पृष्ठ' } },
  { to: '/about', label: { en: 'About Us', hi: 'हमारे बारे में' } },
  { to: '/services', label: { en: 'Services', hi: 'सेवाएँ' } },
  { to: '/activities', label: { en: 'Activities', hi: 'गतिविधियाँ' } },
  { to: '/gallery', label: { en: 'Gallery', hi: 'फोटो गैलरी' } },
  { to: '/books', label: { en: 'Books', hi: 'पुस्तकें' } },
  { to: '/legal-awareness', label: { en: 'Legal Awareness', hi: 'कानूनी जानकारी' } },
  { to: '/contact', label: { en: 'Contact Us', hi: 'संपर्क करें' } },
];

const LEGAL_SUBMENU_LINKS = [
  {
    to: '/legal-awareness',
    end: true,
    label: { en: 'All Legal Guides', hi: 'सभी कानूनी जानकारियाँ' },
  },
  {
    to: '/legal-awareness/will',
    end: false,
    label: { en: 'How to Write a Will', hi: 'वसीयत कैसे लिखें' },
  },
  {
    to: '/legal-awareness/rti',
    end: false,
    label: { en: 'How to File an RTI', hi: 'RTI कैसे दाखिल करें' },
  },
];

const OFFICIAL_EMBLEM_SRC = '/assets/aistudio/seniors-single-emblem-removebg-preview_2be849d3.png';

function SeniorsSingleLogo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      src={OFFICIAL_EMBLEM_SRC}
      alt=""
      aria-hidden="true"
      className={
        compact
          ? 'w-9 h-9 sm:w-12 sm:h-12 object-contain shrink-0'
          : 'w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0'
      }
    />
  );
}

export function Header() {
  const { language, stopSpeech } = useAccessibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalMenuOpen, setLegalMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const legalMenuRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const isLegalRoute = location.pathname.startsWith('/legal-awareness');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setLegalMenuOpen(false);
    stopSpeech();
  }, [location.pathname, stopSpeech]);

  useEffect(() => {
    if (!legalMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLegalMenuOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (legalMenuRef.current && !legalMenuRef.current.contains(event.target as Node)) {
        setLegalMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [legalMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    setMobileMenuOpen(false);
    setLegalMenuOpen(false);
    stopSpeech();
    clearSplashSeenThisSession();
    clearLanguageChosenThisSession();
    window.location.assign('/');
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {language === 'hi' ? 'सीधे मुख्य सामग्री पर जाएँ' : 'Skip to main content'}
      </a>

      {/* Top Contact & Accessibility Strip */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-mint)]">
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 py-1.5 sm:py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 sm:gap-3">
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1 text-[15px] sm:text-[18px] font-bold">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[36px] sm:min-h-[44px] text-[var(--color-primary)] hover:underline whitespace-nowrap"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[36px] sm:min-h-[44px] text-[var(--text-primary)] hover:underline break-all sm:break-normal"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>

          <AccessibilityToolbar />
        </div>
      </div>

      {/* Sticky Navigation Header (subtle shrink & shadow on scroll) */}
      <header
        className={`senior-transition sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-sm ${
          isScrolled ? 'shadow-md' : 'shadow-xs'
        }`}
      >
        <div
          className={`senior-transition max-w-[1380px] mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 ${
            isScrolled ? 'py-1.5' : 'py-2 sm:py-3'
          }`}
        >
          <a
            href="/"
            onClick={handleLogoClick}
            aria-label={
              language === 'hi'
                ? `${SITE_INFO.name.hi} — वेबसाइट शुरुआत से लोड करें`
                : `${SITE_INFO.name.en} — Reload website from start`
            }
            className="min-w-0 flex-1 xl:flex-none inline-flex items-center gap-2 sm:gap-3 min-h-[46px] sm:min-h-[56px] text-[var(--text-primary)] no-underline hover:opacity-90 transition-opacity cursor-pointer"
          >
            <SeniorsSingleLogo compact />
            <span className="font-extrabold text-[17px] min-[400px]:text-[19px] sm:text-[25px] tracking-tight truncate">
              {SITE_INFO.name[language]}
            </span>
          </a>

          <nav
            aria-label={language === 'hi' ? 'मुख्य नेविगेशन' : 'Primary Navigation'}
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              if (item.to === '/legal-awareness') {
                return (
                  <div
                    key={item.to}
                    ref={legalMenuRef}
                    className="relative flex items-center"
                    onMouseEnter={() => setLegalMenuOpen(true)}
                    onMouseLeave={() => setLegalMenuOpen(false)}
                  >
                    <div
                      className={`senior-transition inline-flex items-center rounded-xl ${
                        isLegalRoute
                          ? 'bg-[var(--bg-mint)] text-[var(--color-primary)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-mint)]'
                      }`}
                    >
                      <NavLink
                        to={item.to}
                        end
                        className={() =>
                          `inline-flex items-center min-h-[48px] pl-3 pr-1.5 py-2 text-[18px] font-bold whitespace-nowrap ${
                            isLegalRoute ? 'underline underline-offset-4 decoration-2' : 'hover:underline underline-offset-4'
                          }`
                        }
                      >
                        {item.label[language]}
                      </NavLink>
                      <button
                        type="button"
                        aria-expanded={legalMenuOpen}
                        aria-controls="desktop-legal-submenu"
                        aria-label={
                          language === 'hi'
                            ? 'कानूनी जानकारी के विकल्प खोलें'
                            : 'Open Legal Awareness sub-pages'
                        }
                        onClick={() => setLegalMenuOpen((prev) => !prev)}
                        className="inline-flex items-center justify-center min-h-[48px] px-1.5 cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 senior-transition ${legalMenuOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {legalMenuOpen && (
                      <div
                        id="desktop-legal-submenu"
                        className="absolute left-0 top-full pt-1.5 z-50 min-w-[270px]"
                      >
                        <div className="rounded-2xl border-2 border-[var(--color-primary)] bg-[var(--bg-surface)] shadow-xl p-2 flex flex-col gap-1">
                          {LEGAL_SUBMENU_LINKS.map((sub) => (
                            <NavLink
                              key={sub.to}
                              to={sub.to}
                              end={sub.end}
                              onClick={() => setLegalMenuOpen(false)}
                              className={({ isActive }) =>
                                `senior-transition min-h-[52px] px-4 py-2.5 rounded-xl text-[18px] font-bold flex items-center ${
                                  isActive
                                    ? 'bg-[var(--bg-mint)] text-[var(--color-primary)] underline underline-offset-4'
                                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-mint)]'
                                }`
                              }
                            >
                              {sub.label[language]}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `senior-transition inline-flex items-center min-h-[48px] px-3 py-2 rounded-xl text-[18px] font-bold whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[var(--bg-mint)] text-[var(--color-primary)] underline underline-offset-4 decoration-2'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-mint)] hover:underline underline-offset-4'
                    }`
                  }
                >
                  {item.label[language]}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <Link
              to="/donate"
              className="donate-pulse senior-transition inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] sm:min-h-[52px] px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-xl bg-[var(--color-saffron)] hover:bg-[var(--color-saffron-hover)] text-[var(--text-on-saffron)] font-extrabold text-[15px] sm:text-[19px] whitespace-nowrap shrink-0 border-2 border-[var(--color-saffron)] hover:-translate-y-0.5"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{language === 'hi' ? 'दान करें' : 'Donate'}</span>
              <span className="hidden sm:inline">{language === 'hi' ? 'दान करें' : 'Donate Now'}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-fullscreen-menu"
              className="senior-transition xl:hidden inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] sm:min-h-[52px] px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-xl border-2 border-[var(--color-primary)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-mint)] font-bold text-[15px] sm:text-[18px] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'मेनू' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Accessible Mobile/Tablet Menu Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label={language === 'hi' ? 'मोबाइल नेविगेशन मेनू' : 'Mobile Navigation Menu'}
          className="fixed inset-0 z-50 bg-[var(--bg-mint)] text-[var(--text-primary)] flex flex-col overflow-y-auto p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-2 sm:gap-4 pb-4 sm:pb-5 border-b border-[var(--border-hairline)]">
            <a
              href="/"
              onClick={handleLogoClick}
              aria-label={
                language === 'hi'
                  ? `${SITE_INFO.name.hi} — वेबसाइट शुरुआत से लोड करें`
                  : `${SITE_INFO.name.en} — Reload website from start`
              }
              className="min-w-0 inline-flex items-center gap-2.5 sm:gap-3 text-[var(--text-primary)] no-underline cursor-pointer"
            >
              <SeniorsSingleLogo />
              <span className="text-[20px] sm:text-[24px] font-extrabold truncate">{SITE_INFO.name[language]}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[48px] sm:min-h-[56px] px-3.5 sm:px-5 py-2 sm:py-3 rounded-xl border-2 border-[var(--color-primary)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold text-[17px] sm:text-[20px] cursor-pointer whitespace-nowrap"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{language === 'hi' ? 'बंद करें' : 'Close'}</span>
              <span className="hidden sm:inline">{language === 'hi' ? 'मेनू बंद करें' : 'Close Menu'}</span>
            </button>
          </div>

          <nav
            aria-label={language === 'hi' ? 'सभी पृष्ठ' : 'All Pages'}
            className="flex flex-col gap-3 py-6"
          >
            {NAV_LINKS.map((item) => (
              <div key={item.to} className="flex flex-col gap-2">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `min-h-[60px] px-5 py-3.5 rounded-xl border text-[22px] font-bold flex items-center justify-between ${
                      isActive
                        ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)] border-[var(--color-primary)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                    }`
                  }
                >
                  <span>{item.label[language]}</span>
                </NavLink>

                {item.to === '/legal-awareness' && (
                  <div className="pl-5 flex flex-col gap-2">
                    {LEGAL_SUBMENU_LINKS.slice(1).map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `min-h-[56px] px-5 py-3 rounded-xl border text-[20px] font-bold flex items-center ${
                            isActive
                              ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)] border-[var(--color-primary)]'
                              : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                          }`
                        }
                      >
                        <span>→ {sub.label[language]}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              to="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 min-h-[60px] px-5 py-3.5 rounded-xl bg-[var(--color-saffron)] text-[var(--text-on-saffron)] text-[22px] font-extrabold flex items-center justify-center gap-3"
            >
              <Heart className="w-6 h-6" aria-hidden="true" />
              <span>{language === 'hi' ? 'दान करें (Donate Now)' : 'Donate Now'}</span>
            </Link>
          </nav>

          <div className="mt-auto pt-6 border-t border-[var(--border-hairline)] space-y-3 text-[19px]">
            <p className="font-bold">{language === 'hi' ? 'सीधा संपर्क करें:' : 'Contact Phone:'}</p>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-3 min-h-[56px] px-5 py-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] font-bold text-[var(--color-primary)]"
            >
              <Phone className="w-6 h-6" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
