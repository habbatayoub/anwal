import type { Locale } from '../content/types';
import { ArrowIcon } from './Icons';

interface LanguageSwitchProps {
  locale: Locale;
  onSelect: (locale: Locale) => void;
  className?: string;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'عربية' },
];

export function LanguageSwitch({ locale, onSelect, className = '' }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex rounded-full border border-cream/30 bg-cream/5 backdrop-blur-sm p-1 ${className}`}
    >
      {LOCALES.map((item) => {
        const active = item.code === locale;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onSelect(item.code)}
            aria-pressed={active}
            lang={item.code}
            className={`px-3.5 py-1.5 rounded-full eyebrow transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              active
                ? 'bg-cream text-olive-dk'
                : 'text-cream/90 hover:text-cream'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function Eyebrow({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`eyebrow inline-flex items-center gap-3.5 ${className}`}>
      <span className="h-px w-7 bg-current opacity-50" aria-hidden="true" />
      <span>{children}</span>
      <span className="h-px w-7 bg-current opacity-50" aria-hidden="true" />
    </span>
  );
}

export function PrimaryButton({
  href,
  onClick,
  children,
  variant = 'default',
  className = '',
}: {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  children: React.ReactNode;
  variant?: 'hero' | 'default';
  className?: string;
}) {
  const hoverStyles =
    variant === 'hero'
      ? 'hover:bg-cream hover:text-ink'
      : 'hover:bg-olive hover:text-cream';

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 bg-gold text-ink px-7 py-3.5 rounded-full font-body font-bold text-base uppercase tracking-[0.05em] rtl:normal-case rtl:tracking-normal transition-all duration-150 ease-snap hover:-translate-y-0.5 hover:gap-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${hoverStyles} ${className}`}
    >
      <span>{children}</span>
      <ArrowIcon className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </a>
  );
}

export function WaveDivider({
  topBgClass,
  fillColor,
  mirrored = false,
  withPattern = true,
  className = '',
}: {
  topBgClass: string;
  fillColor: string;
  mirrored?: boolean;
  withPattern?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`wave-divider relative overflow-hidden -mt-px -mb-px select-none pointer-events-none ${topBgClass} ${className}`}
      aria-hidden="true"
    >
      {withPattern && (
        <div className="absolute inset-0 pattern-cream opacity-[0.06]" />
      )}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={`relative block w-full h-[clamp(36px,5vw,80px)] rtl:-scale-x-100 ${
          mirrored ? '-scale-x-100 rtl:scale-x-100' : ''
        }`}
      >
        <path
          d="M0 0 C 240 110, 480 110, 720 60 C 960 10, 1200 10, 1440 80 L 1440 140 L 0 140 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
