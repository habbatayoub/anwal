import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../lib/assets';

interface TopBarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onPreloadOverlay: () => void;
  openLabel: string;
  closeLabel: string;
  hamburgerRef: React.RefObject<HTMLButtonElement | null>;
  onNavigateHome: () => void;
  forceLightTheme?: boolean;
}

export function TopBar({
  menuOpen,
  onToggleMenu,
  onPreloadOverlay,
  openLabel,
  closeLabel,
  hamburgerRef,
  onNavigateHome,
  forceLightTheme = false,
}: TopBarProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>(forceLightTheme ? 'light' : 'dark');
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [scrolledPastTop, setScrolledPastTop] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY || 0);

    const handleScrollDirection = () => {
      const currentY = Math.max(0, window.scrollY || 0);
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;

      setScrolledPastTop(currentY > 64);

      if (currentY <= 48) {
        setHiddenOnScroll(false);
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 8 && currentY > 80) {
        setHiddenOnScroll(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setHiddenOnScroll(false);
        lastScrollYRef.current = currentY;
      }
    };

    handleScrollDirection();
    window.addEventListener('scroll', handleScrollDirection, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollDirection);
  }, []);

  useEffect(() => {
    if (forceLightTheme) {
      setTheme('light');
      return;
    }

    const updateThemeFromScroll = () => {
      const navEl = navRef.current;
      if (!navEl) return;
      const rect = navEl.getBoundingClientRect();
      const centerY = Math.max(24, rect.top + rect.height / 2);

      const slices = Array.from(
        document.querySelectorAll<HTMLElement>('[data-slice-theme]')
      );
      for (const slice of slices) {
        const sRect = slice.getBoundingClientRect();
        if (sRect.top <= centerY && sRect.bottom >= centerY) {
          const sliceTheme = slice.dataset.sliceTheme === 'light' ? 'light' : 'dark';
          setTheme(sliceTheme);
          return;
        }
      }
    };

    updateThemeFromScroll();

    const slices = Array.from(
      document.querySelectorAll<HTMLElement>('[data-slice-theme]')
    );
    const observer = new IntersectionObserver(
      () => {
        updateThemeFromScroll();
      },
      {
        rootMargin: '-40px 0px -85% 0px',
        threshold: [0, 0.1, 0.5, 1],
      }
    );

    slices.forEach((s) => observer.observe(s));
    window.addEventListener('scroll', updateThemeFromScroll, { passive: true });
    window.addEventListener('resize', updateThemeFromScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateThemeFromScroll);
      window.removeEventListener('resize', updateThemeFromScroll);
    };
  }, [forceLightTheme]);

  const effectiveTheme = menuOpen ? 'dark' : theme;
  const colorClass = effectiveTheme === 'dark' ? 'text-cream' : 'text-olive';
  const isHidden = hiddenOnScroll && !menuOpen;
  const showLogo = !scrolledPastTop || menuOpen;
  const showBackdrop = scrolledPastTop && !menuOpen;

  const pillSurfaceClass = showBackdrop
    ? effectiveTheme === 'dark'
      ? 'bg-olive-dk/90 backdrop-blur-md border border-cream/15 shadow-sm'
      : 'bg-cream/92 backdrop-blur-md border border-olive/15 shadow-sm'
    : 'border border-transparent';

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      aria-hidden={isHidden || undefined}
      className={`fixed top-0 start-3 pt-4 sm:start-7 sm:pt-7 lg:pt-10 w-auto z-60 transition-[transform,opacity,color] duration-300 ease-snap ${colorClass} ${
        isHidden
          ? '-translate-y-[130%] opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div
        className={`rounded-full flex items-center transition-[background-color,border-color,box-shadow,padding] duration-200 ${pillSurfaceClass} ${
          showLogo ? 'px-3 py-1.5 sm:px-4 sm:py-2 gap-2.5 sm:gap-5' : 'p-1.5'
        }`}
      >
        <button
          ref={hamburgerRef}
          type="button"
          onClick={onToggleMenu}
          onPointerEnter={onPreloadOverlay}
          onFocus={onPreloadOverlay}
          onTouchStart={onPreloadOverlay}
          aria-expanded={menuOpen}
          aria-controls="falling-menu-overlay"
          aria-label={menuOpen ? closeLabel : openLabel}
          tabIndex={isHidden ? -1 : undefined}
          className={`w-9 h-9 rounded-full grid place-items-center hover:bg-current/10 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 ${
            showLogo ? '-ms-1' : ''
          }`}
        >
          <span className="relative w-5 h-3.5 block" aria-hidden="true">
            <span
              className={`absolute inset-x-0 h-[1.8px] bg-current rounded-full transition-transform duration-300 ease-snap ${
                menuOpen ? 'top-[6px] rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute inset-x-0 h-[1.8px] bg-current rounded-full transition-transform duration-300 ease-snap ${
                menuOpen ? 'top-[6px] -rotate-45' : 'bottom-0'
              }`}
            />
          </span>
        </button>

        {showLogo && (
          <a
            href="#hero"
            tabIndex={isHidden ? -1 : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-2 sm:gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 rounded-lg pe-1"
          >
            <img
              src={ASSETS.logoMark}
              alt=""
              className="h-7 sm:h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-display-soft font-bold text-[18px] leading-[22px] sm:text-[20px] sm:leading-[24px] tracking-tight rtl:tracking-normal">
              Anwal de Rome
            </span>
          </a>
        )}
      </div>
    </nav>
  );
}
