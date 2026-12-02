import type { Locale, SiteContent } from '../content/types';
import { ASSETS } from '../lib/assets';
import { DownArrowIcon } from './Icons';
import { LanguageSwitch, PrimaryButton } from './SharedPrimitives';

interface HeroSectionProps {
  content: SiteContent;
  locale: Locale;
  onSelectLocale: (locale: Locale) => void;
}

export function HeroSection({ content, locale, onSelectLocale }: HeroSectionProps) {
  const { hero } = content;
  const isArabic = locale === 'ar';

  return (
    <section
      id="hero"
      data-slice-theme="dark"
      className="p-2.5 sm:p-5 bg-cream"
    >
      <div className="relative h-[calc(100svh-1.25rem)] sm:h-[calc(100svh-2.5rem)] rounded-[16px] lg:rounded-[28px] overflow-hidden bg-olive-dk transition-all duration-700 ease-snap">
        {/* Hero photography */}
        <img
          src={ASSETS.heroDesktop}
          alt={hero.imageAlt}
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[42%_60%] sm:object-center"
        />

        {/* Diagonal & bottom scrims for >=4.5:1 contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(35,43,32,.82) 0%, rgba(35,43,32,.56) 38%, rgba(35,43,32,.38) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-linear-to-tr from-black/85 via-black/40 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 grain" aria-hidden="true" />

        {/* Language switch: cleanly below TopBar on mobile (< sm), top inline-end from sm+ */}
        <div className="absolute top-[72px] end-4 sm:top-7 sm:end-7 scale-95 sm:scale-100 origin-top-end z-10">
          <LanguageSwitch locale={locale} onSelect={onSelectLocale} />
        </div>

        {/* Hero text block */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 lg:px-16 lg:pb-16 text-cream z-10">
          <div className="max-w-[760px]">
            <h1 className="font-display-soft font-black text-[44px] leading-[48px] sm:text-[56px] sm:leading-[60px] lg:text-[68px] lg:leading-[72px] tracking-[-0.5px] rtl:text-[50px] rtl:leading-[1.45] sm:rtl:text-[64px] lg:rtl:text-[78px] [text-wrap:balance]">
              <span
                className="block text-stroke hero-in"
                style={{ animationDelay: '80ms' }}
              >
                {hero.h1Line1}
              </span>
              <span
                className="block display-fill text-gold hero-in"
                style={{ animationDelay: '160ms' }}
              >
                {hero.h1Line2}
              </span>
            </h1>

            <p
              className="mt-5 max-w-[540px] text-[16px] leading-[26px] lg:text-[18px] lg:leading-[29.25px] rtl:text-[18px] rtl:leading-[32px] text-cream/90 hero-in"
              style={{ animationDelay: '240ms' }}
            >
              {hero.paragraph}
            </p>

            <div className="mt-7 hero-in" style={{ animationDelay: '320ms' }}>
              <PrimaryButton href="#menu" variant="hero">
                {hero.cta}
              </PrimaryButton>
            </div>
          </div>
        </div>

        {/* Scroll badge bottom end */}
        <a
          href="#chef"
          aria-label={hero.scrollDownLabel}
          style={{ animationDelay: '320ms' }}
          className="group hero-in hidden sm:grid absolute bottom-8 end-8 lg:bottom-12 lg:end-14 w-36 h-36 place-items-center z-10 transition-transform duration-700 ease-snap hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
        >
          <svg
            viewBox="0 0 144 144"
            className="w-full h-full spin-slow text-cream/80 group-hover:text-white transition-colors duration-700"
            aria-hidden="true"
          >
            <defs>
              <path
                id="heroBadgeCircle"
                d="M 72, 72 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
              />
            </defs>
            <circle
              cx="72"
              cy="72"
              r="52"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
            {!isArabic && (
              <text
                fill="currentColor"
                className="eyebrow"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="2.4"
              >
                <textPath href="#heroBadgeCircle" startOffset="0%">
                  {hero.badgeRingText.repeat(3)}
                </textPath>
              </text>
            )}
          </svg>
          <span className="absolute inset-0 grid place-items-center text-cream transition-transform duration-700 ease-snap group-hover:scale-110">
            <DownArrowIcon className="w-6 h-6" />
          </span>
        </a>
      </div>
    </section>
  );
}
