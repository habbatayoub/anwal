import { useCallback, useEffect, useState } from 'react';
import { CONTENT } from '../content/locales';
import type { Locale, PageKind } from '../content/types';

function parseLocation(pathname: string): { locale: Locale; page: PageKind } {
  const parts = pathname.split('/').filter(Boolean);
  const first = parts[0];
  const locale: Locale = first === 'en' || first === 'ar' || first === 'fr' ? first : 'fr';
  const second = parts[1];
  const page: PageKind =
    second === 'privacy' || second === 'cookies' || second === 'terms' ? second : 'home';
  return { locale, page };
}

export function useLocaleRoute() {
  const [route, setRoute] = useState<{ locale: Locale; page: PageKind }>(() => {
    if (typeof window === 'undefined') {
      return { locale: 'fr', page: 'home' };
    }
    return parseLocation(window.location.pathname);
  });

  // Redirect `/` -> `/fr` while preserving any hash
  useEffect(() => {
    const pathname = window.location.pathname;
    if (pathname === '/' || pathname === '') {
      window.history.replaceState(null, '', `/fr${window.location.hash}`);
      setRoute({ locale: 'fr', page: 'home' });
    }
  }, []);

  // Sync <html lang>, <html dir>, title & meta description
  useEffect(() => {
    const content = CONTENT[route.locale];
    document.documentElement.lang = route.locale;
    document.documentElement.dir = content.dir;
    document.title = content.meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', content.meta.description);
    }
  }, [route.locale]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateLocale = useCallback(
    (nextLocale: Locale) => {
      const hash = route.page === 'home' ? window.location.hash : '';
      const target =
        route.page === 'home' ? `/${nextLocale}${hash}` : `/${nextLocale}/${route.page}`;
      window.history.pushState(null, '', target);
      setRoute({ locale: nextLocale, page: route.page });
    },
    [route.page]
  );

  const navigatePage = useCallback(
    (nextPage: PageKind, hash?: string) => {
      const target =
        nextPage === 'home'
          ? `/${route.locale}${hash ?? ''}`
          : `/${route.locale}/${nextPage}`;
      window.history.pushState(null, '', target);
      setRoute({ locale: route.locale, page: nextPage });
      if (nextPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (hash) {
        requestAnimationFrame(() => {
          const el = document.querySelector(hash);
          el?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    },
    [route.locale]
  );

  return {
    locale: route.locale,
    page: route.page,
    content: CONTENT[route.locale],
    navigateLocale,
    navigatePage,
  };
}
