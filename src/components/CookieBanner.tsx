import type { SiteContent } from '../content/types';

interface CookieBannerProps {
  open: boolean;
  content: SiteContent;
  onAccept: () => void;
  onReject: () => void;
  onOpenPolicy: () => void;
}

export function CookieBanner({
  open,
  content,
  onAccept,
  onReject,
  onOpenPolicy,
}: CookieBannerProps) {
  if (!open) return null;

  const { cookies } = content;

  return (
    <aside
      role="region"
      aria-label={cookies.regionLabel}
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:end-6 sm:bottom-6 sm:max-w-[440px] z-70 rounded-2xl bg-olive-dk text-cream border border-cream/25 p-5 shadow-contact-card"
    >
      <p className="text-[14px] leading-[22px] text-cream/95">{cookies.message}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenPolicy}
          className="text-[13px] font-medium text-gold underline underline-offset-4 hover:text-cream transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        >
          {cookies.policyLinkLabel}
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReject}
            className="px-4 py-2 rounded-full border border-cream/40 bg-transparent text-cream text-[13px] font-bold hover:bg-cream/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {cookies.rejectLabel}
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="px-4 py-2 rounded-full border border-gold bg-gold text-ink text-[13px] font-bold hover:bg-cream hover:border-cream transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {cookies.acceptLabel}
          </button>
        </div>
      </div>
    </aside>
  );
}
