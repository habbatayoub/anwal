import type { SiteContent } from '../content/types';
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  NavigationIcon,
  PhoneIcon,
} from './Icons';
import { Eyebrow } from './SharedPrimitives';

interface VisitSectionProps {
  content: SiteContent;
  mapEnabled: boolean;
  onEnableMap: () => void;
}

const OSM_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=-10.0715%2C28.9860%2C-10.0570%2C28.9945&layer=mapnik&marker=28.990287%2C-10.0642443';

export function VisitSection({ content, mapEnabled, onEnableMap }: VisitSectionProps) {
  const { visit } = content;

  return (
    <section
      id="visit"
      data-slice-theme="dark"
      className="relative bg-linear-to-b from-olive to-olive-dk text-cream py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 grain" aria-hidden="true" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="reveal text-gold">
          <Eyebrow>{visit.eyebrow}</Eyebrow>
        </div>

        <h2 className="reveal d1 mt-5 font-display-soft font-black text-[36px] leading-[40px] md:text-[44px] md:leading-[48px] lg:text-[56px] lg:leading-[60px] tracking-[-0.5px] rtl:text-[42px] rtl:leading-[1.4] md:rtl:text-[50px] lg:rtl:text-[64px] [text-wrap:balance]">
          <span className="block text-stroke">{visit.h2Line1}</span>
          <span className="block display-fill text-gold">{visit.h2Line2}</span>
        </h2>

        <div className="mt-12 grid lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-8">
          {/* Interactive Street Map (blocked until consent or click-to-load) + Directions Bar */}
          <div className="reveal d1 relative rounded-[24px] overflow-hidden aspect-[4/4.2] sm:aspect-4/3 lg:aspect-auto lg:min-h-[540px] bg-olive-dk border border-cream/20 shadow-contact-card flex flex-col">
            {mapEnabled ? (
              <iframe
                title={`Anwal de Rome — ${visit.addressValue}`}
                src={OSM_EMBED_URL}
                loading="lazy"
                className="w-full h-full min-h-[380px] lg:min-h-[540px] border-0 block bg-parchment"
              />
            ) : (
              <div className="relative flex-1 min-h-[380px] lg:min-h-[540px] flex flex-col items-center justify-center text-center px-6 pb-24 pt-10 bg-olive-dk/95">
                <div
                  className="absolute inset-0 pattern-cream opacity-[0.07] pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10 max-w-md flex flex-col items-center">
                  <span className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 text-gold grid place-items-center">
                    <MapPinIcon className="w-6 h-6" />
                  </span>
                  <h3 className="mt-4 font-display-soft font-bold text-[22px] leading-snug text-cream">
                    {visit.mapLoadTitle}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[22px] text-cream/90">
                    {visit.mapLoadNotice}
                  </p>
                  <button
                    type="button"
                    onClick={onEnableMap}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold text-ink px-6 py-2.5 text-[14px] font-bold hover:bg-cream transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-olive-dk"
                  >
                    <NavigationIcon className="w-4 h-4" />
                    <span>{visit.mapLoadButton}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Floating Location & Navigation Bar */}
            <div className="absolute bottom-3 inset-x-3 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-black/10 px-4 py-3 text-ink shadow-map-pill flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-olive-dk text-gold grid place-items-center shrink-0">
                  <MapPinIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-[14px] leading-tight text-ink truncate">
                    Anwal de Rome · {visit.addressValue}
                  </p>
                  <p dir="ltr" className="text-[12px] text-ink/80 tabular-nums mt-0.5 text-start">
                    {visit.coordinatesLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={visit.appleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-olive-dk text-cream px-3.5 py-2 text-[12px] font-bold hover:bg-olive transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
                >
                  <NavigationIcon className="w-3.5 h-3.5 text-gold" />
                  <span>{visit.appleMapsLabel}</span>
                </a>
                <a
                  href={visit.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-olive/35 bg-cream text-olive-dk px-3.5 py-2 text-[12px] font-bold hover:bg-parchment/70 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
                >
                  <span>{visit.googleMapsLabel}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Info Card: Reservation Phone, Email, Address, Hours, Instagram & Facebook */}
          <div className="reveal d2 rounded-[24px] bg-olive-dk/65 border border-cream/20 p-7 lg:p-9 shadow-contact-card flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* Reservation Click-to-Call Block */}
              <div className="rounded-2xl bg-olive-dk/85 border border-cream/20 p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow text-gold">{visit.reservationLabel}</p>
                  <a
                    href={visit.phoneHref}
                    dir="ltr"
                    className="mt-1.5 inline-block font-display-soft font-bold text-[24px] sm:text-[26px] leading-tight text-cream hover:text-gold transition-colors tabular-nums text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                  >
                    {visit.phoneDisplay}
                  </a>
                  <p className="mt-1 text-[13px] text-cream/90">{visit.callAction}</p>
                </div>
                <a
                  href={visit.phoneHref}
                  aria-label={`${visit.callAction} — ${visit.phoneDisplay}`}
                  className="w-12 h-12 rounded-full bg-gold text-ink grid place-items-center shrink-0 transition-all duration-150 hover:bg-cream hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <PhoneIcon className="w-5 h-5" />
                </a>
              </div>

              {/* Email */}
              <div>
                <p className="eyebrow text-gold">{visit.emailLabel}</p>
                <a
                  href={`mailto:${visit.emailTodo}`}
                  className="mt-1.5 inline-block text-[15px] font-medium text-cream/95 hover:text-gold underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  {visit.emailTodo}
                </a>
              </div>

              {/* Address (linked to map) */}
              <div>
                <p className="eyebrow text-gold">{visit.cityLabel}</p>
                <a
                  href={visit.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-start gap-2.5 text-[16px] font-bold text-cream hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  <MapPinIcon className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span>{visit.streetAddressTodo}</span>
                </a>
              </div>

              {/* Service & Hours */}
              <div>
                <p className="eyebrow text-gold inline-flex items-center gap-2">
                  <ClockIcon className="w-4 h-4" />
                  <span>{visit.hoursLabel}</span>
                </p>
                <p className="mt-2 text-[14px] font-medium text-gold-lt">
                  {visit.openingHoursTodo}
                </p>
                <ul className="mt-3 space-y-2 text-[15px] leading-[24px] rtl:text-[16px] rtl:leading-[28px] text-cream/90">
                  {visit.hoursLines.map((line, i) => (
                    <li key={i} className="pb-2 border-b border-cream/15 last:border-b-0 last:pb-0">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Follow row: Instagram + Facebook */}
            <div className="pt-6 border-t border-cream/15 flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow text-cream/85">{visit.followLabel}</p>
                <p className="mt-1 font-display-soft font-bold text-[19px] text-cream">
                  {visit.instagramHandle}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={visit.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${visit.instagramHandle}`}
                  className="w-11 h-11 rounded-full bg-gold text-ink grid place-items-center transition-all duration-150 hover:bg-cream hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href={visit.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${visit.facebookLabel} Anwal de Rome`}
                  className="w-11 h-11 rounded-full overflow-hidden grid place-items-center transition-transform duration-150 hover:scale-105 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]"
                >
                  <FacebookIcon className="w-11 h-11" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
