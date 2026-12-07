import type { Metadata } from 'next';

import { site } from '@/config/site';
import { getDictionary } from '@/content/dictionaries';
import { defaultLocale, locales, ogLocale, type Locale } from '@/lib/i18n';
import { ogImage } from '@/lib/og';
import type { Album } from '@/lib/portfolio';

/** Absolute URL of a page; `path` is relative to the locale, e.g. "portfolio/". */
export const localeUrl = (locale: Locale, path = '') =>
  `${site.url}/${locale}/${path}`;

type PageMeta = {
  /** Path after the locale, with a trailing slash, e.g. "portfolio/brands/". */
  path: string;
  title: string;
  description: string;
  image?: { url: string; width: number; height: number };
  /** Keep the page out of search results (e.g. a category with no albums yet). */
  noindex?: boolean;
};

export function buildMetadata(locale: Locale, page?: PageMeta): Metadata {
  const t = getDictionary(locale);
  const path = page?.path ?? '';
  const title = page?.title ?? t.meta.title;
  const description = page?.description ?? t.meta.description;
  const url = localeUrl(locale, path);
  // The page's own preview, else the hero photo, else the generated /og.png.
  const image = page?.image ??
    ogImage('home') ?? { url: '/og.png', width: 1200, height: 630 };
  const images = [{ ...image, alt: title }];

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    keywords: t.meta.keywords,
    authors: [{ name: t.hero.name }],
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localeUrl(l, path)])),
        'x-default': localeUrl(defaultLocale, path),
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: t.hero.name,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => ogLocale[l]),
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
    robots: { index: !page?.noindex, follow: true },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '32x32 48x48' },
        { url: '/icons/icon-32.png', type: 'image/png', sizes: '32x32' },
        { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
      ],
      apple: '/icons/apple-touch-icon.png',
    },
    ...(site.googleSiteVerification
      ? { verification: { google: site.googleSiteVerification } }
      : {}),
  };
}

/** schema.org data so Google understands who you are and what you offer. */
export function buildJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  const url = localeUrl(locale);

  const offers = t.services.items.map((service) => ({
    '@type': 'Offer',
    name: service.title,
    description: service.lead,
    priceCurrency: 'USD',
    price:
      service.price.kind === 'fixed'
        ? service.price.home
        : Math.min(...service.price.tiers.map((tier) => tier.home)),
    ...(service.price.kind === 'hourly'
      ? {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            unitCode: 'HUR',
          },
        }
      : {}),
  }));

  return [
    websiteJsonLd(locale),
    personJsonLd(locale),
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#business`,
      name: `${t.hero.name} — ${t.hero.eyebrow}`,
      description: t.meta.description,
      url,
      email: site.contacts.email,
      sameAs: [site.contacts.instagram],
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        addressLocality: locale === 'uk' ? 'Хмельницький' : 'Khmelnytskyi',
        addressCountry: 'UA',
      },
      areaServed: cities(locale).map((name) => ({ '@type': 'City', name })),
      image: absolute(ogImage('home')?.url ?? '/og.png'),
      founder: { '@id': PERSON_ID },
      makesOffer: offers,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];
}

// ---------- schema.org for every page ----------

const PERSON_ID = `${site.url}/#person`;
const WEBSITE_ID = `${site.url}/#website`;

const absolute = (url: string) =>
  url.startsWith('http') ? url : `${site.url}${url}`;

const cities = (locale: Locale) =>
  locale === 'uk'
    ? ['Хмельницький', 'Львів', 'Київ', 'Варшава']
    : ['Khmelnytskyi', 'Lviv', 'Kyiv', 'Warsaw'];

/** The photographer: the author of every photo on the site. */
export function personJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: t.hero.name,
    alternateName:
      locale === 'uk' ? 'Valeriia Yarzhemska' : 'Валерія Яржемська',
    jobTitle: t.hero.eyebrow,
    url: localeUrl(locale),
    email: `mailto:${site.contacts.email}`,
    sameAs: [site.contacts.instagram, site.contacts.telegram],
    knowsAbout: t.services.items.map((service) => service.title),
    workLocation: cities(locale).map((name) => ({ '@type': 'City', name })),
  };
}

export function websiteJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: t.hero.name,
    url: localeUrl(locale),
    inLanguage: locales,
    publisher: { '@id': PERSON_ID },
  };
}

/** "Home › Portfolio › Brands": shown by Google instead of the bare URL. */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.url),
    })),
  };
}

/** A page listing albums (portfolio overview or a category). */
export function albumListJsonLd(
  locale: Locale,
  page: { path: string; title: string; description: string },
  albums: { title: string; url: string; cover: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page.title,
    description: page.description,
    url: localeUrl(locale, page.path),
    inLanguage: locale,
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: albums.length,
      itemListElement: albums.map((album, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: album.title,
        url: absolute(album.url),
        image: absolute(album.cover),
      })),
    },
  };
}

/**
 * An album with every photo credited to the photographer, so Google Images
 * shows the author and a "licensable" link to the contacts.
 */
export function albumJsonLd(
  locale: Locale,
  album: Album,
  page: { path: string; title: string; description: string },
  alts: string[],
) {
  const t = getDictionary(locale);
  const credit = t.hero.name;
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: page.title,
    description: page.description,
    url: localeUrl(locale, page.path),
    inLanguage: locale,
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    primaryImageOfPage: absolute(album.cover.srcLarge),
    image: album.photos.map((photo, i) => {
      // Size of the file at contentUrl (srcLarge is at most 1600 px wide).
      const width = Math.min(1600, photo.width);
      return {
        '@type': 'ImageObject',
        contentUrl: absolute(photo.srcLarge),
        thumbnailUrl: absolute(photo.src),
        width,
        height: Math.round((photo.height * width) / photo.width),
        caption: alts[i],
        creator: { '@type': 'Person', '@id': PERSON_ID, name: credit },
        creditText: credit,
        copyrightNotice: `© ${credit}`,
        copyrightHolder: { '@id': PERSON_ID },
        acquireLicensePage: `${localeUrl(locale)}#contact`,
      };
    }),
  };
}
