import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  hasChosenLanguageThisSession,
  LanguageChoiceScreen,
} from './components/LanguageChoiceScreen';
import { ScrollChrome } from './components/ScrollChrome';
import { shouldShowSplashOnLoad, SplashScreen } from './components/SplashScreen';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { BooksPage } from './pages/BooksPage';
import { ContactPage } from './pages/ContactPage';
import { DonatePage } from './pages/DonatePage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LegalAwarenessPage } from './pages/LegalAwarenessPage';
import { RtiGuidePage } from './pages/RtiGuidePage';
import { ServicesPage } from './pages/ServicesPage';
import { WillGuidePage } from './pages/WillGuidePage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Seniors Single – Care, Welfare & Community for Single Seniors',
  '/about': 'About Us – Seniors Single NGO',
  '/services': 'Our Services – Seniors Single NGO',
  '/activities': 'Past Activities & Gatherings – Seniors Single NGO',
  '/gallery': 'Photo Gallery – Seniors Single NGO',
  '/books': 'Books & Large-Print Guides – Seniors Single NGO',
  '/legal-awareness': 'Legal Awareness Guides – Seniors Single NGO',
  '/legal-awareness/will': 'How to Write a Will (Vasiyatnama) – Seniors Single NGO',
  '/legal-awareness/rti': 'How to File an RTI – Seniors Single NGO',
  '/contact': 'Contact Us & Urgent Help – Seniors Single NGO',
  '/donate': 'Donate Now – Seniors Single NGO',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      ROUTE_TITLES[pathname] || 'Seniors Single – Care, Welfare & Community for Single Seniors';
  }, [pathname]);

  return null;
}

export default function App() {
  const [isSplashActive, setIsSplashActive] = useState(() => shouldShowSplashOnLoad());
  const [showLanguageChoice, setShowLanguageChoice] = useState(
    () => !shouldShowSplashOnLoad() && !hasChosenLanguageThisSession()
  );
  const [langAfterSplash, setLangAfterSplash] = useState(false);

  const handleSplashBeforeExit = useCallback(() => {
    if (!hasChosenLanguageThisSession()) {
      setLangAfterSplash(true);
      setShowLanguageChoice(true);
    }
  }, []);

  const handleSplashComplete = useCallback(() => {
    setIsSplashActive(false);
  }, []);

  useEffect(() => {
    const onReplaySplash = () => setIsSplashActive(true);
    window.addEventListener('ss:replay-splash', onReplaySplash);
    return () => {
      window.removeEventListener('ss:replay-splash', onReplaySplash);
    };
  }, []);

  return (
    <AccessibilityProvider>
      <SplashScreen onBeforeExit={handleSplashBeforeExit} onComplete={handleSplashComplete} />
      <LanguageChoiceScreen
        isOpen={showLanguageChoice}
        afterSplash={langAfterSplash}
        onClose={() => {
          setShowLanguageChoice(false);
          setLangAfterSplash(false);
        }}
      />
      <BrowserRouter>
        <RouteEffects />
        <ScrollChrome />
        <div id="ss-page-top" tabIndex={-1} className="focus:outline-none" />
        <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/books" element={<BooksPage />} />
              <Route path="/legal-awareness" element={<LegalAwarenessPage />} />
              <Route path="/legal-awareness/will" element={<WillGuidePage />} />
              <Route path="/legal-awareness/rti" element={<RtiGuidePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/donate" element={<DonatePage />} />
              <Route path="/forms/membership" element={<Navigate to="/contact" replace />} />
              <Route path="/forms/will" element={<Navigate to="/legal-awareness/will" replace />} />
              <Route path="/forms/rti" element={<Navigate to="/legal-awareness/rti" replace />} />
              <Route path="/forms/grievances" element={<Navigate to="/legal-awareness" replace />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <FloatingActions hidden={isSplashActive || showLanguageChoice} />
        </div>
      </BrowserRouter>
    </AccessibilityProvider>
  );
}
