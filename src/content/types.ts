export type ServiceId = 'individual' | 'tests' | 'catalog' | 'lookbook';

/** Prices in USD: `home` for Khmelnytskyi, `other` for every other city. */
export type CityPrice = { home: number; other: number };

export type Price =
  | ({ kind: 'fixed' } & CityPrice)
  | { kind: 'hourly'; tiers: (CityPrice & { label: string })[] };

export type Service = {
  id: ServiceId;
  title: string;
  /** One line under the title. */
  lead: string;
  includes: string[];
  excludes: string[];
  /** Delivery, timing and other practical notes. */
  notes: string[];
  price: Price;
  payment: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    about: string;
    portfolio: string;
    portfolioMenu: string;
    services: string;
    turnkey: string;
    process: string;
    reviews: string;
    faq: string;
    contact: string;
    book: string;
    menu: string;
    close: string;
    switchLanguage: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    tagline: string;
    cities: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    facts: { value: string; label: string }[];
  };
  services: {
    title: string;
    intro: string;
    cityLabel: string;
    homeCity: string;
    otherCities: string;
    otherCitiesHint: string;
    includes: string;
    excludes: string;
    perHour: string;
    book: string;
    photosSoon: string;
    prev: string;
    next: string;
    items: Service[];
    other: {
      title: string;
      text: string;
      tags: string[];
      cta: string;
    };
  };
  turnkey: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    weTitle: string;
    we: string[];
    youTitle: string;
    you: string[];
    facts: { value: string; label: string }[];
    stylistNote: string;
    price: string;
    ctaDeck: string;
    ctaContact: string;
  };
  process: {
    title: string;
    steps: { title: string; text: string }[];
  };
  reviews: {
    title: string;
    text: string;
    alt: (index: number) => string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    title: string;
    text: string;
    instagram: string;
    telegram: string;
    email: string;
    emailSubject: string;
  };
  footer: {
    rights: string;
    location: string;
  };
  notFound: {
    title: string;
    text: string;
    back: string;
  };
  portfolio: {
    title: string;
    intro: string;
    meta: { title: string; description: string };
    categories: Record<
      PortfolioCategory,
      {
        title: string;
        text: string;
        meta: { title: string; description: string };
      }
    >;
    /** Link from the home page blocks to the portfolio. */
    see: string;
    viewAll: string;
    all: string;
    breadcrumbs: string;
    empty: string;
    emptyCta: string;
    otherAlbums: string;
    prevAlbum: string;
    nextAlbum: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    albumMeta: (
      album: string,
      category: string,
      count: number,
    ) => {
      title: string;
      description: string;
    };
    viewer: {
      open: (index: number) => string;
      close: string;
      prev: string;
      next: string;
      thumbnails: string;
      counter: (index: number, total: number) => string;
    };
    photoAlt: (album: string, category: string, index: number) => string;
  };
  photoAlt: (service: string, index: number) => string;
};

export type PortfolioCategory = 'brands' | 'tests' | 'personal';
