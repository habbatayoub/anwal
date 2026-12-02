import type { SiteContent } from '../content/types';
import { ASSETS } from '../lib/assets';
import { Eyebrow } from './SharedPrimitives';

interface ChefStorySectionProps {
  content: SiteContent;
}

export function ChefStorySection({ content }: ChefStorySectionProps) {
  const { chef } = content;

  return (
    <section
      id="chef"
      data-slice-theme="light"
      className="relative bg-cream text-ink py-24 lg:py-32 overflow-hidden"
    >
      {/* Subtle 8-point star pattern */}
      <div
        className="absolute inset-0 pattern-olive opacity-[0.06] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1040px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[360px_1fr] gap-12 lg:gap-16 items-center">
          {/* Portrait with arch-top radius echoing the logo arch */}
          <div className="reveal w-full max-w-[320px] lg:max-w-none mx-auto">
            <div className="relative aspect-3/4 rounded-t-full rounded-b-[28px] overflow-hidden shadow-dish-card bg-parchment">
              <img
                src={ASSETS.chefPortrait}
                alt={chef.portraitAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* House story text */}
          <div>
            <div className="reveal text-olive">
              <Eyebrow>{chef.eyebrow}</Eyebrow>
            </div>

            <h2 className="reveal d1 mt-5 font-display-soft font-black text-[36px] leading-[40px] md:text-[44px] md:leading-[48px] lg:text-[56px] lg:leading-[60px] tracking-[-0.5px] rtl:text-[42px] rtl:leading-[1.4] md:rtl:text-[50px] lg:rtl:text-[64px] text-ink [text-wrap:balance]">
              <span className="block text-stroke">{chef.h2Line1}</span>
              <span className="block display-fill text-red">{chef.h2Line2}</span>
            </h2>

            <div className="reveal d2 mt-7 space-y-5 text-[16px] leading-[26px] lg:text-[18px] lg:leading-[29.25px] rtl:text-[18px] rtl:leading-[32px] text-ink/90">
              <p>{chef.p1}</p>
              <p>{chef.p2}</p>
            </div>

            <p className="reveal d3 mt-8 font-display-soft font-bold text-[24px] leading-[30px] rtl:text-[28px] text-olive-dk">
              {chef.signature}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
