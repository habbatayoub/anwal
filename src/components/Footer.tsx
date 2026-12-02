import type { PageKind, SiteContent } from '../content/types';
import { ASSETS } from '../lib/assets';

interface FooterProps {
  content: SiteContent;
  onNavigatePage: (page: PageKind, hash?: string) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ content, onNavigatePage, onOpenCookieSettings }: FooterProps) {
  const { footer, visit } = content;

  return (
    <footer
      data-slice-theme="dark"
      className="bg-olive-dk text-cream py-12 border-t border-cream/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col items-center text-center gap-7">
        <img
          src={ASSETS.logoFooter}
          alt={content.brand}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-[120px] w-auto object-contain"
        />

        {/* Business Details */}
        <div className="max-w-[780px] text-[13px] leading-[22px] text-cream/85 space-y-1.5">
          <p className="font-bold text-cream">
            {content.brand} · {footer.legalNameTodo}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <a
              href={visit.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
            >
              {visit.streetAddressTodo}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={visit.phoneHref}
              dir="ltr"
              className="hover:text-gold transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
            >
              {visit.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${visit.emailTodo}`}
              className="hover:text-gold underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
            >
              {visit.emailTodo}
            </a>
          </p>
          <p className="text-cream/80">
            {visit.openingHoursTodo} · {footer.taxIdTodo}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                if (link.page) {
                  onNavigatePage(link.page);
                } else {
                  onNavigatePage('home', link.href);
                }
              }}
              className="text-[14px] font-medium text-cream/90 hover:text-gold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="text-[14px] font-medium text-cream/90 hover:text-gold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          >
            {footer.cookieSettingsLabel}
          </button>
        </nav>

        <p className="text-[13px] text-cream/80">{footer.copyright}</p>
      </div>
    </footer>
  );
}
