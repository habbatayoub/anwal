import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale, SiteContent } from '../content/types';
import { ASSETS } from '../lib/assets';
import { FacebookIcon, InstagramIcon, NavigationIcon, PhoneIcon } from './Icons';
import { OverlayShaderStage } from './OverlayShaderStage';
import { LanguageSwitch } from './SharedPrimitives';

interface MenuOverlayProps {
  open: boolean;
  content: SiteContent;
  locale: Locale;
  preloadSignal: number;
  onSelectLocale: (locale: Locale) => void;
  onClose: () => void;
  onNavigateAnchor: (href: string) => void;
  hamburgerRef: React.RefObject<HTMLButtonElement | null>;
}

const OVERLAY_IMAGES: [string, string, string] = [
  ASSETS.overlayMenu,
  ASSETS.overlayChef,
  ASSETS.overlayVisit,
];

export function MenuOverlay({
  open,
  content,
  locale,
  preloadSignal,
  onSelectLocale,
  onClose,
  onNavigateAnchor,
  hamburgerRef,
}: MenuOverlayProps) {
  const { overlay, visit, footer } = content;
  const [activeIndex, setActiveIndex] = useState(0);
  const [rippleOrigin, setRippleOrigin] = useState<[number, number]>([0.5, 0.5]);
  const [rippleKey, setRippleKey] = useState(0);
  const [shaderReady, setShaderReady] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Move focus to first link on open, restore focus to hamburger on close
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      const id = window.setTimeout(() => {
        firstLinkRef.current?.focus();
      }, 80);
      wasOpenRef.current = true;
      return () => window.clearTimeout(id);
    }
    if (!open && wasOpenRef.current) {
      wasOpenRef.current = false;
      hamburgerRef.current?.focus();
    }
  }, [open, hamburgerRef]);

  // Escape key closes overlay
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleLinkIntent = useCallback(
    (index: number, e?: React.PointerEvent<HTMLAnchorElement> | React.TouchEvent<HTMLAnchorElement>) => {
      setActiveIndex(index);
      if (e && 'clientX' in e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const u = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
        const v = Math.min(
          1,
          Math.max(0, 1 - (e.clientY - rect.top) / Math.max(1, rect.height))
        );
        setRippleOrigin([u, v]);
      } else {
        setRippleOrigin([0.5, 0.5]);
      }
      setRippleKey((k) => k + 1);
    },
    []
  );

  return (
    <div
      id="falling-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={overlay.navLabel}
      data-open={open ? 'true' : 'false'}
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className={`fixed inset-0 z-40 bg-linear-to-b from-olive/95 to-olive-dk/95 backdrop-blur-xs text-cream menu-panel flex flex-col ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Mobile / Tablet (< lg) dimmed WebGL backdrop */}
      {!isDesktop && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              shaderReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <OverlayShaderStage
              images={OVERLAY_IMAGES}
              activeIndex={activeIndex}
              rippleOrigin={rippleOrigin}
              rippleKey={rippleKey}
              open={open}
              preloadSignal={preloadSignal}
              onShaderReady={setShaderReady}
            />
          </div>
          <div className="absolute inset-0 bg-olive-dk/70" aria-hidden="true" />
        </div>
      )}

      {/* Language Switch: below TopBar on mobile (< sm), top inline-end from sm+ */}
      <div className="absolute top-[68px] end-5 sm:top-6 sm:end-7 lg:top-10 lg:end-12 z-20 scale-90 sm:scale-100 origin-top-end">
        <LanguageSwitch locale={locale} onSelect={onSelectLocale} />
      </div>

      {/* Overlay Inner Content */}
      <div className="overlay-content-wrap relative z-10 flex-1 min-h-0 flex flex-col justify-center lg:justify-normal lg:grid lg:grid-cols-2 gap-0 lg:gap-12 px-6 sm:px-8 lg:px-12 pt-[108px] sm:pt-[92px] lg:pt-20 pb-3 sm:pb-6 lg:pb-8 overflow-y-auto">
        {/* Desktop Left Column: Framed Image Stage (WebGL + DOM Stack Fallback) */}
        {isDesktop && (
          <div className="relative w-full max-w-[360px] aspect-3/4 rounded-3xl overflow-hidden border border-cream/10 self-center justify-self-center bg-olive-dk">
            {/* DOM Image Stack Fallback (always present underneath; also serves when WebGL falls back) */}
            <div className="absolute inset-0">
              {OVERLAY_IMAGES.map((src, idx) => {
                const active = idx === activeIndex;
                return (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-snap ${
                      active
                        ? 'opacity-100 scale-100 rotate-0'
                        : 'opacity-0 scale-[1.15] rotate-[6deg]'
                    }`}
                  />
                );
              })}
            </div>

            {/* Desktop WebGL Ripple Canvas */}
            <div
              className={`absolute inset-0 transition-opacity duration-300 ${
                shaderReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <OverlayShaderStage
                images={OVERLAY_IMAGES}
                activeIndex={activeIndex}
                rippleOrigin={rippleOrigin}
                rippleKey={rippleKey}
                open={open}
                preloadSignal={preloadSignal}
                onShaderReady={setShaderReady}
              />
            </div>

            {/* Bottom scrim, grain & caption */}
            <div
              className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-olive-dk/85 via-olive-dk/25 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute inset-0 grain pointer-events-none" aria-hidden="true" />
            <p className="absolute bottom-7 start-7 eyebrow text-gold z-10">
              {overlay.links[activeIndex]?.caption}
            </p>
          </div>
        )}

        {/* Right Column: Navigation Links + Contact Info */}
        <div className="flex flex-col justify-center max-w-[540px]">
          <span className="eyebrow inline-flex items-center gap-3 text-cream/85">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            <span>{overlay.navLabel}</span>
          </span>

          <ul className="mt-2.5 sm:mt-4 flex flex-col gap-1 sm:gap-1.5 rtl:gap-0.5">
            {overlay.links.map((link, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={link.id}>
                  <a
                    ref={idx === 0 ? firstLinkRef : undefined}
                    href={link.href}
                    onPointerEnter={(e) => handleLinkIntent(idx, e)}
                    onFocus={() => handleLinkIntent(idx)}
                    onTouchStart={() => handleLinkIntent(idx)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateAnchor(link.href);
                    }}
                    className={`inline-block font-display-soft font-black text-[30px] leading-[34px] sm:text-[40px] sm:leading-[44px] lg:text-[48px] lg:leading-[52px] rtl:text-[32px] rtl:leading-[1.22] sm:rtl:text-[40px] lg:rtl:text-[48px] tracking-[-0.5px] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-8 focus-visible:decoration-2 ${
                      active ? 'text-gold' : 'text-cream hover:text-gold'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Contact & Find us columns (side-by-side even on mobile for zero-scroll compactness) */}
          <div className="mt-5 sm:mt-8 grid grid-cols-2 gap-4 sm:gap-8 pt-4 sm:pt-6 border-t border-cream/15">
            <div className="min-w-0">
              <p className="eyebrow text-cream/85">{overlay.contactLabel}</p>
              <div className="mt-2 sm:mt-3 flex flex-col gap-2 sm:gap-2.5">
                <a
                  href={visit.phoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-[13px] sm:text-[15px] font-bold text-cream/95 hover:text-gold transition-colors tabular-nums text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  <PhoneIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-gold" />
                  <span>{visit.phoneDisplay}</span>
                </a>
                <a
                  href={visit.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] sm:text-[15px] text-cream/90 hover:text-gold transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-gold" />
                  <span className="truncate">{visit.instagramHandle}</span>
                </a>
                <a
                  href={visit.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] sm:text-[15px] text-cream/90 hover:text-gold transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  <FacebookIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span className="truncate">{visit.facebookLabel}</span>
                </a>
              </div>
            </div>

            <div className="min-w-0">
              <p className="eyebrow text-cream/85">{overlay.findUsLabel}</p>
              <p className="mt-2 sm:mt-3 text-[13px] sm:text-[15px] font-medium text-cream/95">
                {visit.addressValue}
              </p>
              <a
                href={visit.appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 sm:mt-2 inline-flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[14px] font-medium text-gold hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
              >
                <NavigationIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>{visit.appleMapsLabel}</span>
              </a>
              <ul className="mt-1.5 sm:mt-2 space-y-0.5 text-[11px] sm:text-[13px] text-cream/80">
                {visit.hoursLines.map((line, i) => (
                  <li
                    key={i}
                    className={
                      i > 0 && i < visit.hoursLines.length - 1 ? 'hidden sm:block' : undefined
                    }
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright strip */}
      <div className="relative z-10 border-t border-cream/15 px-6 lg:px-12 py-3 sm:py-4 flex items-center justify-between text-[12px] sm:text-[13px] text-cream/85">
        <span>{footer.copyright}</span>
        <span>{visit.addressValue}</span>
      </div>
    </div>
  );
}
