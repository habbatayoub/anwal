import { useEffect, useRef, useState } from 'react';
import { MENU_TABS } from '../content/menuData';
import type { Locale, MenuGroupData, MenuItemEntry, SiteContent } from '../content/types';
import { Eyebrow } from './SharedPrimitives';

interface MenuSectionProps {
  content: SiteContent;
  locale: Locale;
}

function getTabLabel(tab: (typeof MENU_TABS)[number], locale: Locale) {
  if (locale === 'en') return tab.labelEn;
  if (locale === 'ar') return tab.labelAr;
  return tab.labelFr;
}

function getGroupTitle(group: MenuGroupData, locale: Locale) {
  if (locale === 'en') return group.titleEn;
  if (locale === 'ar') return group.titleAr;
  return group.titleFr;
}

function getGroupSubtitle(group: MenuGroupData, locale: Locale) {
  if (locale === 'en') return group.subtitleEn;
  if (locale === 'ar') return group.subtitleAr;
  return group.subtitleFr;
}

function getItemPrimaryName(item: MenuItemEntry, locale: Locale) {
  if (locale === 'en') return item.enName;
  if (locale === 'ar') return item.arName;
  return item.frName;
}

function getItemSecondaryName(item: MenuItemEntry, locale: Locale) {
  if (locale === 'ar') {
    return { text: item.frName, lang: 'fr', dir: 'ltr' as const };
  }
  return { text: item.arName, lang: 'ar', dir: 'rtl' as const };
}

function getItemDescription(item: MenuItemEntry, locale: Locale) {
  if (locale === 'en') return item.descriptionEn;
  if (locale === 'ar') return item.descriptionAr;
  return item.descriptionFr;
}

function getItemTag(item: MenuItemEntry, locale: Locale) {
  if (locale === 'en') return item.tagEn;
  if (locale === 'ar') return item.tagAr;
  return item.tagFr;
}

export function MenuSection({ content, locale }: MenuSectionProps) {
  const { menu, dir } = content;
  const [activeTab, setActiveTab] = useState(0);
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const activePanel = panelRefs.current[activeTab];
    if (!activePanel) return;

    const measure = () => {
      setPanelHeight(activePanel.scrollHeight);
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(activePanel);
      return () => ro.disconnect();
    }
  }, [activeTab, locale]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = MENU_TABS.length;
    const isRtl = dir === 'rtl';
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = isRtl ? (index - 1 + count) % count : (index + 1) % count;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = isRtl ? (index + 1) % count : (index - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="menu"
      data-slice-theme="light"
      className="relative bg-cream text-ink py-20 lg:py-28 rtl:py-16 lg:rtl:py-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 pattern-olive opacity-[0.05] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-[680px]">
          <div className="reveal text-olive">
            <Eyebrow>{menu.eyebrow}</Eyebrow>
          </div>
          <h2 className="reveal d1 mt-5 font-display-soft font-black text-[44px] leading-[48px] md:text-[56px] md:leading-[60px] lg:text-[68px] lg:leading-[72px] tracking-[-0.5px] rtl:text-[46px] rtl:leading-[1.35] md:rtl:text-[60px] lg:rtl:text-[74px] [text-wrap:balance]">
            <span className="block text-stroke">{menu.h2Line1}</span>
            <span className="block display-fill text-red">{menu.h2Line2}</span>
          </h2>
          <p className="reveal d2 mt-4 text-[16px] leading-[26px] lg:text-[18px] lg:leading-[29.25px] rtl:text-[17px] rtl:leading-[28px] text-ink/85">
            {menu.intro}
          </p>
        </div>

        {/* 4 Category Tab Pills — wrap cleanly so all tabs are visible with zero horizontal scroll */}
        <div
          role="tablist"
          aria-label={menu.eyebrow}
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {MENU_TABS.map((tab, index) => {
            const selected = index === activeTab;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`menu-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`menu-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border eyebrow shrink-0 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive ${
                  selected
                    ? 'bg-gold text-ink border-gold'
                    : 'border-olive/30 text-olive hover:border-gold hover:bg-gold/20'
                }`}
              >
                {getTabLabel(tab, locale)}
              </button>
            );
          })}
        </div>

        {/* Panel Viewport with animated height and sliding track */}
        <div
          className="mt-10 overflow-hidden transition-[height] duration-[650ms] ease-tabs"
          style={{ height: panelHeight ? `${panelHeight}px` : 'auto' }}
        >
          <div
            className="menu-track flex items-start"
            style={{ '--i': activeTab } as React.CSSProperties}
          >
            {MENU_TABS.map((tab, tabIndex) => {
              const showImage = Boolean(tab.image) && !failedImages[tab.id];
              return (
                <div
                  key={tab.id}
                  ref={(el) => {
                    panelRefs.current[tabIndex] = el;
                  }}
                  id={`menu-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`menu-tab-${tab.id}`}
                  aria-hidden={tabIndex !== activeTab}
                  inert={tabIndex !== activeTab ? true : undefined}
                  className="w-full shrink-0"
                >
                  {/* Feature Banner with .tile backing */}
                  <div className="relative aspect-[21/8] min-h-[140px] rounded-[24px] overflow-hidden tile mb-9 lg:mb-11 border border-olive/15">
                    {showImage && tab.image ? (
                      <>
                        <img
                          src={tab.image}
                          alt={
                            tab.id === 'marocain'
                              ? menu.tabBannerAlts.marocain
                              : tab.id === 'italien'
                              ? menu.tabBannerAlts.italien
                              : menu.tabBannerAlts.grill
                          }
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [tab.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-linear-to-t from-olive-dk/90 via-olive-dk/35 to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute bottom-4 start-6 sm:bottom-6 sm:start-8 text-cream">
                          <span className="font-display-soft font-bold text-[24px] sm:text-[32px] leading-tight">
                            {getTabLabel(tab, locale)}
                          </span>
                        </div>
                      </>
                    ) : (
                      /* Bespoke geometric botanical vignette on .tile for Sweets & Drinks */
                      <div className="absolute inset-0 flex items-center justify-between px-6 sm:px-12 bg-linear-to-r from-parchment/90 via-parchment/70 to-olive/15">
                        <div className="max-w-lg">
                          <span className="eyebrow text-olive">
                            {menu.sweetsBannerEyebrow}
                          </span>
                          <p className="mt-2 font-display-soft font-bold text-[22px] sm:text-[30px] leading-tight text-olive-dk">
                            {menu.sweetsBannerTitle}
                          </p>
                        </div>
                        <svg
                          viewBox="0 0 120 120"
                          className="hidden sm:block w-24 h-24 text-olive-dk/80 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden="true"
                        >
                          <circle cx="60" cy="60" r="46" strokeDasharray="4 4" strokeOpacity="0.4" />
                          <path d="M44 42h32l-4 44a12 12 0 0 1-24 0L44 42Z" fill="#F8B010" fillOpacity="0.18" />
                          <path d="M56 26l18 46" stroke="#108028" strokeWidth="2" />
                          <circle cx="72" cy="40" r="9" fill="#F8B010" fillOpacity="0.35" />
                          <path d="M36 52c8-8 16-4 18 2" stroke="#108028" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Menu Groups Grid */}
                  <div className="grid gap-x-10 gap-y-8 lg:gap-x-12 lg:gap-y-10 lg:grid-cols-2">
                    {tab.groups.map((group) => {
                      const subtitle = getGroupSubtitle(group, locale);
                      const countStr = String(group.items.length).padStart(2, '0');

                      return (
                        <div key={group.id}>
                          {/* Group Heading + Count */}
                          <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-olive/20">
                            <div>
                              <h3 className="font-display-soft font-bold text-[20px] leading-[26px] lg:text-[24px] lg:leading-[30px] rtl:text-[21px] lg:rtl:text-[25px] text-olive-dk">
                                {getGroupTitle(group, locale)}
                              </h3>
                              {subtitle && (
                                <p className="text-[13px] text-olive mt-0.5">{subtitle}</p>
                              )}
                            </div>
                            <span className="eyebrow text-olive tabular-nums shrink-0">
                              {countStr}
                            </span>
                          </div>

                          {/* Group Items */}
                          <ul className="mt-3 divide-y divide-olive/10">
                            {group.items.map((item) => {
                              const primaryName = getItemPrimaryName(item, locale);
                              const secondary = getItemSecondaryName(item, locale);
                              const description = getItemDescription(item, locale);
                              const tag = getItemTag(item, locale);

                              return (
                                <li key={item.id} className="py-2.5 rtl:py-2">
                                  <div className="flex items-baseline justify-between gap-3 sm:gap-4">
                                    <div className="min-w-0 flex-1">
                                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                        <span className="font-bold text-[16px] leading-[22px] lg:text-[17px] lg:leading-[24px] rtl:text-[16px] rtl:leading-[22px] text-ink">
                                          {primaryName}
                                        </span>
                                        {tag && (
                                          <span className="text-[13px] font-medium text-green">
                                            · {tag}
                                          </span>
                                        )}
                                      </div>

                                      {/* Secondary language line */}
                                      {secondary.text && (
                                        <p
                                          lang={secondary.lang}
                                          dir={secondary.dir}
                                          className={`mt-0.5 text-[13px] sm:text-[14px] leading-[20px] text-olive ${
                                            secondary.lang === 'ar'
                                              ? 'font-[Cairo] font-medium text-start'
                                              : 'text-start'
                                          }`}
                                        >
                                          {secondary.text}
                                        </p>
                                      )}

                                      {/* Ingredients / description */}
                                      {description && (
                                        <p className="mt-0.5 text-[13px] sm:text-[14px] leading-[20px] rtl:text-[13px] rtl:leading-[21px] text-ink/80">
                                          {description}
                                        </p>
                                      )}
                                    </div>

                                    {/* Dotted leader from sm */}
                                    <span
                                      className="hidden sm:block flex-1 max-w-[80px] border-b border-dotted border-olive/30 self-baseline mb-1.5"
                                      aria-hidden="true"
                                    />

                                    {/* Price block (never wraps under description at 390px) */}
                                    <div className="shrink-0 text-end tabular-nums whitespace-nowrap">
                                      <span className="font-black text-[20px] leading-[28px] text-olive-dk">
                                        {item.price}
                                      </span>{' '}
                                      <span className="font-bold text-[14px] leading-[20px] text-olive">
                                        {menu.currency}
                                      </span>
                                    </div>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>

                          {/* Offer Pill (299 DH for 3 whole grilled chickens) */}
                          {group.offer && (
                            <div className="mt-5 rounded-2xl bg-olive-dk text-cream px-5 py-4 flex items-center gap-4">
                              <div className="shrink-0 tabular-nums whitespace-nowrap">
                                <span className="font-black text-[32px] leading-[36px] text-gold">
                                  {group.offer.price}
                                </span>{' '}
                                <span className="font-bold text-[14px] leading-[20px] text-gold">
                                  {menu.currency}
                                </span>
                              </div>
                              <p className="text-[16px] leading-[26px] lg:text-[18px] lg:leading-[29.25px] rtl:text-[18px] rtl:leading-[32px] text-cream font-medium">
                                {locale === 'en'
                                  ? group.offer.labelEn
                                  : locale === 'ar'
                                  ? group.offer.labelAr
                                  : group.offer.labelFr}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Prices & Allergens notes */}
        <div className="mt-12 pt-6 border-t border-olive/20 space-y-2 text-[14px] leading-[22.75px] text-olive">
          <p>{menu.notePrices}</p>
          <p className="font-medium text-ink/90">{menu.allergenNote}</p>
        </div>
      </div>
    </section>
  );
}
