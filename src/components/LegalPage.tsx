import type { Locale, PageKind, SiteContent } from '../content/types';
import { ArrowIcon } from './Icons';
import { LanguageSwitch } from './SharedPrimitives';

interface LegalPageProps {
  content: SiteContent;
  locale: Locale;
  page: Exclude<PageKind, 'home'>;
  onSelectLocale: (locale: Locale) => void;
  onBackHome: () => void;
}

export function LegalPage({
  content,
  locale,
  page,
  onSelectLocale,
  onBackHome,
}: LegalPageProps) {
  const { legal } = content;
  const title =
    page === 'privacy'
      ? legal.privacyTitle
      : page === 'cookies'
      ? legal.cookiesTitle
      : legal.termsTitle;
  const paragraphs =
    page === 'privacy'
      ? legal.privacyParagraphs
      : page === 'cookies'
      ? legal.cookiesParagraphs
      : legal.termsParagraphs;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      data-slice-theme="light"
      className="flex-1 bg-cream text-ink pt-32 pb-24 lg:pt-40 lg:pb-32 focus:outline-none"
    >
      <div className="max-w-[760px] mx-auto px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2.5 text-[14px] font-bold text-olive hover:text-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive rounded px-1 py-0.5"
          >
            <ArrowIcon className="w-4 h-4 rotate-180 rtl:rotate-0" />
            <span>{legal.backHome}</span>
          </button>

          <div className="bg-olive-dk rounded-full p-0.5">
            <LanguageSwitch locale={locale} onSelect={onSelectLocale} />
          </div>
        </div>

        <h1 className="font-display-soft font-black text-[36px] leading-[42px] lg:text-[52px] lg:leading-[58px] text-ink">
          {title}
        </h1>

        <div className="mt-8 space-y-5 text-[16px] leading-[28px] lg:text-[18px] lg:leading-[30px] text-ink/90">
          {paragraphs.map((p, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'text-[14px] font-bold text-olive border-s-2 border-gold ps-3.5 py-0.5'
                  : undefined
              }
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}
