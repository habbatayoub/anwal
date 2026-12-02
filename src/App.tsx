import { useCallback, useEffect, useRef, useState } from 'react';
import { ChefStorySection } from './components/ChefStorySection';
import { CookieBanner } from './components/CookieBanner';
import { DishCardsSection } from './components/DishCardsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalPage } from './components/LegalPage';
import { MenuOverlay } from './components/MenuOverlay';
import { MenuSection } from './components/MenuSection';
import { WaveDivider } from './components/SharedPrimitives';
import { TopBar } from './components/TopBar';
import { VisitSection } from './components/VisitSection';
import { useLocaleRoute } from './hooks/useLocaleRoute';
import { useReveal } from './hooks/useReveal';

const CONSENT_STORAGE_KEY = 'anwal_map_consent';
type ConsentState = 'accepted' | 'rejected' | null;

function readInitialConsent(): ConsentState {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'rejected') return val;
  } catch {
    // Ignore storage access restrictions
  }
  return null;
}

export default function App() {
  const { locale, page, content, navigateLocale, navigatePage } = useLocaleRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const [preloadSignal, setPreloadSignal] = useState(0);
  const [consent, setConsent] = useState<ConsentState>(readInitialConsent);
  const [bannerForcedOpen, setBannerForcedOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useReveal(`${locale}-${page}`);

  // Preload overlay images & OGL chunk 2s after load on non-touch devices
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;
    const timer = window.setTimeout(() => {
      setPreloadSignal((s) => (s === 0 ? 1 : s));
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const handlePreloadOverlay = useCallback(() => {
    setPreloadSignal((s) => (s === 0 ? 1 : s));
  }, []);

  const saveConsent = useCallback((next: 'accepted' | 'rejected') => {
    setConsent(next);
    setBannerForcedOpen(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleNavigateAnchor = useCallback(
    (href: string) => {
      setMenuOpen(false);
      if (page !== 'home') {
        navigatePage('home', href);
        return;
      }
      window.setTimeout(() => {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 220);
    },
    [page, navigatePage]
  );

  const showCookieBanner = consent === null || bannerForcedOpen;

  return (
    <>
      {/* Accessible Skip to Main Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-80 focus:rounded-full focus:bg-gold focus:text-ink focus:px-5 focus:py-2.5 focus:font-bold focus:text-sm focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ink"
      >
        {content.skipToContent}
      </a>

      {/* Fixed Top Navigation */}
      <TopBar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onPreloadOverlay={handlePreloadOverlay}
        openLabel={content.overlay.openMenuLabel}
        closeLabel={content.overlay.closeMenuLabel}
        hamburgerRef={hamburgerRef}
        onNavigateHome={() => {
          setMenuOpen(false);
          navigatePage('home', '#hero');
        }}
        forceLightTheme={page !== 'home'}
      />

      {/* Tilting Page Shell behind the falling overlay */}
      <div
        data-menu-open={menuOpen ? 'true' : 'false'}
        inert={menuOpen ? true : undefined}
        className="page-shell min-h-svh flex flex-col bg-cream"
      >
        {page === 'home' ? (
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            <HeroSection
              content={content}
              locale={locale}
              onSelectLocale={navigateLocale}
            />

            <ChefStorySection content={content} />

            <WaveDivider topBgClass="bg-cream" fillColor="#4C5C44" />

            <DishCardsSection content={content} />

            <WaveDivider topBgClass="bg-[#3F4D38]" fillColor="#FCF8EC" mirrored />

            <MenuSection content={content} locale={locale} />

            <WaveDivider topBgClass="bg-cream" fillColor="#4C5C44" />

            <VisitSection
              content={content}
              mapEnabled={consent === 'accepted'}
              onEnableMap={() => saveConsent('accepted')}
            />
          </main>
        ) : (
          <LegalPage
            content={content}
            locale={locale}
            page={page}
            onSelectLocale={navigateLocale}
            onBackHome={() => navigatePage('home')}
          />
        )}

        <Footer
          content={content}
          onNavigatePage={navigatePage}
          onOpenCookieSettings={() => setBannerForcedOpen(true)}
        />
      </div>

      {/* Signature Falling Diagonal Menu Overlay */}
      <MenuOverlay
        open={menuOpen}
        content={content}
        locale={locale}
        preloadSignal={preloadSignal}
        onSelectLocale={navigateLocale}
        onClose={() => setMenuOpen(false)}
        onNavigateAnchor={handleNavigateAnchor}
        hamburgerRef={hamburgerRef}
      />

      {/* Cookie & Third-Party Map Consent Banner */}
      <CookieBanner
        open={showCookieBanner && !menuOpen}
        content={content}
        onAccept={() => saveConsent('accepted')}
        onReject={() => saveConsent('rejected')}
        onOpenPolicy={() => {
          setBannerForcedOpen(false);
          navigatePage('cookies');
        }}
      />
    </>
  );
}
