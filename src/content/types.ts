export type Locale = 'fr' | 'en' | 'ar';

export type PageKind = 'home' | 'privacy' | 'cookies' | 'terms';

export interface DishCardItem {
  id: string;
  image: string;
  imageAlt: string;
  name: string;
  description: string;
  regionName: string;
  regionLine: string;
}

export interface MenuItemEntry {
  id: string;
  frName: string;
  enName: string;
  arName: string;
  descriptionFr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  tagFr?: string;
  tagEn?: string;
  tagAr?: string;
  price: number;
  allergens?: string[];
}

export interface MenuGroupData {
  id: string;
  titleFr: string;
  titleEn: string;
  titleAr: string;
  subtitleFr?: string;
  subtitleEn?: string;
  subtitleAr?: string;
  items: MenuItemEntry[];
  offer?: {
    price: number;
    labelFr: string;
    labelEn: string;
    labelAr: string;
  };
}

export interface MenuTabData {
  id: 'marocain' | 'italien' | 'grill' | 'douceurs';
  labelFr: string;
  labelEn: string;
  labelAr: string;
  image: string | null;
  groups: MenuGroupData[];
}

export interface SiteContent {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  brand: string;
  skipToContent: string;
  hero: {
    rating?: {
      value: string;
      states: [string, string];
    };
    h1Line1: string;
    h1Line2: string;
    paragraph: string;
    cta: string;
    scrollDownLabel: string;
    imageAlt: string;
    badgeRingText: string;
  };
  meta: {
    title: string;
    description: string;
  };
  chef: {
    eyebrow: string;
    h2Line1: string;
    h2Line2: string;
    p1: string;
    p2: string;
    signature: string;
    portraitAlt: string;
  };
  plates: {
    eyebrow: string;
    h2Line1: string;
    h2Line2: string;
    dragHint: string;
    flipHint: string;
    prevLabel: string;
    nextLabel: string;
    flipAriaHint: string;
    items: DishCardItem[];
  };
  menu: {
    eyebrow: string;
    h2Line1: string;
    h2Line2: string;
    intro: string;
    currency: string;
    notePrices: string;
    allergenNote: string;
    sweetsBannerEyebrow: string;
    sweetsBannerTitle: string;
    tabBannerAlts: {
      marocain: string;
      italien: string;
      grill: string;
    };
  };
  visit: {
    eyebrow: string;
    h2Line1: string;
    h2Line2: string;
    cityLabel: string;
    addressValue: string;
    streetAddressTodo: string;
    coordinatesLabel: string;
    reservationLabel: string;
    phoneDisplay: string;
    phoneHref: string;
    callAction: string;
    emailLabel: string;
    emailTodo: string;
    hoursLabel: string;
    openingHoursTodo: string;
    hoursLines: string[];
    followLabel: string;
    instagramHandle: string;
    instagramUrl: string;
    facebookLabel: string;
    facebookUrl: string;
    appleMapsLabel: string;
    appleMapsUrl: string;
    googleMapsLabel: string;
    googleMapsUrl: string;
    mapZoomIn: string;
    mapZoomOut: string;
    mapReset: string;
    mapHint: string;
    mapLoadTitle: string;
    mapLoadNotice: string;
    mapLoadButton: string;
  };
  overlay: {
    navLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    contactLabel: string;
    findUsLabel: string;
    links: {
      id: 'menu' | 'chef' | 'visit';
      href: string;
      label: string;
      caption: string;
    }[];
  };
  footer: {
    copyright: string;
    legalNameTodo: string;
    taxIdTodo: string;
    cookieSettingsLabel: string;
    links: { label: string; href: string; page?: PageKind }[];
  };
  cookies: {
    regionLabel: string;
    message: string;
    policyLinkLabel: string;
    acceptLabel: string;
    rejectLabel: string;
  };
  legal: {
    backHome: string;
    privacyTitle: string;
    privacyParagraphs: string[];
    cookiesTitle: string;
    cookiesParagraphs: string[];
    termsTitle: string;
    termsParagraphs: string[];
  };
}
