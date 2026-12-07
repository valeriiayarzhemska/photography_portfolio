import type { Dictionary } from './types';

const paymentHourly =
  'Payment: 100% before the shoot, or 50% before and 50% after. 20% of the deposit is non-refundable. You can reschedule once, no later than 2 days before the date.';
const paymentFixed =
  'Payment: 100% upfront, or in two parts before the shoot day. Prices are in USD; UAH at the current exchange rate.';

export const en: Dictionary = {
  meta: {
    title:
      'Valeriia Yarzhemska — Photographer | Khmelnytskyi, Lviv, Kyiv, Warsaw',
    description:
      'Commercial photographer since 2018: catalogs, lookbooks and campaigns for brands, model tests, personal shoots and events. Khmelnytskyi, Lviv, Kyiv and Warsaw.',
    keywords: [
      'photographer Ukraine',
      'fashion photographer Ukraine',
      'catalog photography',
      'lookbook photographer',
      'model tests',
      'photographer Lviv',
      'photographer Kyiv',
      'photographer Warsaw',
      'Ukrainian photographer Warsaw',
      'fotograf Warszawa',
      'photographer Khmelnytskyi',
    ],
  },
  nav: {
    about: 'About',
    portfolio: 'Portfolio',
    portfolioMenu: 'Portfolio sections',
    services: 'Services',
    turnkey: 'Full production',
    process: 'Process',
    reviews: 'Reviews',
    faq: 'FAQ',
    contact: 'Contact',
    book: 'Book',
    menu: 'Menu',
    close: 'Close',
    switchLanguage: 'Українська версія',
  },
  hero: {
    eyebrow: 'Photographer',
    name: 'Valeriia Yarzhemska',
    tagline: 'Photography for brands, model tests and personal shoots',
    cities: 'Khmelnytskyi · Lviv · Kyiv · Warsaw',
    ctaPrimary: 'Book a shoot',
    ctaSecondary: 'Services & prices',
  },
  about: {
    title: 'About',
    paragraphs: [
      'Hi! I’m Valeriia, a photographer from Khmelnytskyi, Ukraine. I’ve been shooting commercially since 2018: catalogs, lookbooks and campaigns for brands, model tests and personal shoots. I also take on other formats on request, such as corporate or private events.',
      'Every shoot gets its own signature edit, and the retouching stays natural: skin stays skin, fabric stays fabric.',
      'On set I’m responsible for more than the camera. I art-direct and set the light myself as a photographer-gaffer, so one vision carries the picture from idea to final frame.',
    ],
    facts: [
      { value: '2018', label: 'shooting commercially' },
      { value: '20+', label: 'Ukrainian brands' },
      {
        value: '8+',
        label:
          'publications in New York’s Vanguard Magazine and other magazines',
      },
      { value: '4', label: 'cities: Khmelnytskyi, Lviv, Kyiv, Warsaw' },
    ],
  },
  services: {
    title: 'Services',
    intro: 'Types of shoots and what the price includes.',
    cityLabel: 'Shoot location',
    homeCity: 'Khmelnytskyi',
    otherCities: 'Other cities',
    otherCitiesHint: 'Lviv, Kyiv, Warsaw and others',
    includes: 'Included',
    excludes: 'Not included',
    perHour: '/ hr',
    book: 'Book',
    photosSoon: 'Photos coming soon',
    prev: 'Previous photo',
    next: 'Next photo',
    items: [
      {
        id: 'individual',
        title: 'Personal shoot',
        lead: 'For you: a portrait, social media, a special day, or just some lovely photos of yourself.',
        includes: [
          'We choose the look and location together',
          'We talk through the mood; I put together references and a moodboard',
          'Every good shot, not a fixed number — usually 20–25 colour-graded and retouched photos',
          'Natural retouching that keeps skin texture — we agree on details beforehand',
        ],
        excludes: [
          'Studio rent',
          'Stylist, make-up artist, hairstylist',
          'RAW files — only by separate agreement',
        ],
        notes: [
          'Final photos in 2–3 weeks; timing is open to discussion',
          'Delivered via Google Drive',
        ],
        price: { kind: 'fixed', home: 130, other: 160 },
        payment: paymentFixed,
      },
      {
        id: 'tests',
        title: 'Model tests',
        lead: 'Clean images for a model’s book and agencies.',
        includes: [
          'We choose the look and location together',
          'We talk through the mood; I put together references and a moodboard',
          'Up to 15 retouched photos — if you like, I’ll send all originals so you can pick',
          'Retouching agreed in advance',
        ],
        excludes: ['Studio rent', 'Stylist, make-up artist, hairstylist'],
        notes: [
          'Final photos within 2 weeks; timing is open to discussion',
          'Delivered via Google Drive',
        ],
        price: { kind: 'fixed', home: 110, other: 140 },
        payment: paymentFixed,
      },
      {
        id: 'catalog',
        title: 'Catalog',
        lead: 'Products on a model for your website and marketplaces.',
        includes: [
          'We agree on the result; I put together references and a moodboard',
          'Help finding a studio and a model, plus a stylist, make-up artist or hairstylist if needed',
          'Light exposure and colour correction, basic clean-up (e.g. dust on the cyclorama)',
          '4–6 items on a model per hour',
        ],
        excludes: [
          'Studio rent',
          'Stylist, make-up artist and hairstylist fees',
          'Full retouching — $4–5 per photo',
        ],
        notes: [
          'Minimum booking: 2 hours',
          'Unedited photos on Google Drive within 2–3 days',
        ],
        price: {
          kind: 'hourly',
          tiers: [
            { home: 70, other: 90, label: '2 hours' },
            { home: 60, other: 80, label: '3+ hours' },
          ],
        },
        payment: paymentHourly,
      },
      {
        id: 'lookbook',
        title: 'Lookbook / Campaign',
        lead: 'The story of a collection: looks, mood and light that make the brand recognisable.',
        includes: [
          'We develop the concept; I put together references and a moodboard',
          'Help finding a studio and a model, plus a stylist, make-up artist or hairstylist if needed',
          'Exposure and colour correction',
          'Retouching of up to 5 photos per look',
        ],
        excludes: [
          'Studio rent',
          'Stylist, make-up artist and hairstylist fees',
          'Retouching beyond 5 photos per look — $4–5 per photo',
        ],
        notes: ['Unedited photos on Google Drive within 2–3 days'],
        price: {
          kind: 'hourly',
          tiers: [
            { home: 150, other: 170, label: '1–2 hours' },
            { home: 130, other: 150, label: '3+ hours' },
          ],
        },
        payment: paymentHourly,
      },
    ],
    other: {
      title: 'Have a different shoot in mind?',
      text: 'Message me and we’ll shape it together. Team portraits for a brand, an event or an idea that doesn’t fit any price list: tell me what you have in mind, and I’ll suggest how to shoot it and quote a price for your task.',
      tags: ['Team portraits', 'Events', 'Your idea'],
      cta: 'Message me',
    },
  },
  turnkey: {
    eyebrow: 'For fashion brands',
    title: 'Full production',
    paragraphs: [
      'Together with stylist Oleksandra Tertychna I create lookbooks and catalogs for Ukrainian fashion brands, from concept to final photos.',
      'We don’t just show the clothes. We reveal their character through styling, light and composition, while keeping the brand recognisable.',
    ],
    weTitle: 'We handle',
    we: [
      'Concept and moodboard',
      'The team: models, make-up, hair',
      'Styling of every look',
      'Studio or location',
      'Shooting, selection and retouching',
    ],
    youTitle: 'From you',
    you: ['The collection', 'Your vision of how to present it'],
    facts: [
      { value: '20+', label: 'Ukrainian brands we’ve worked with' },
      {
        value: '8+',
        label:
          'publications in New York’s Vanguard Magazine and other magazines',
      },
    ],
    stylistNote: 'Stylist',
    price:
      'The price depends on the size of the collection and the team. We’ll quote it for your brief.',
    ctaDeck: 'Deck & case studies',
    ctaContact: 'Discuss a shoot',
  },
  process: {
    title: 'How it works',
    steps: [
      {
        title: 'Message me',
        text: 'On Instagram or Telegram: the type of shoot, the city and a rough date.',
      },
      {
        title: 'We shape the idea',
        text: 'Looks, studio or location. You know what the photos will look like before we start.',
      },
      {
        title: 'Book the date',
        text: 'A deposit holds the shoot day for you, and then I put together a moodboard.',
      },
      {
        title: 'We shoot',
        text: 'I guide your poses and watch the details, so no modelling experience is needed.',
      },
      {
        title: 'You get the photos',
        text: 'Final photos land on Google Drive within the agreed time.',
      },
    ],
  },
  reviews: {
    title: 'Reviews',
    text: 'What clients write when they get their photos. Real messages, unedited and in Ukrainian.',
    alt: (index) => `Client review ${index}, screenshot of a message in Ukrainian`,
  },
  faq: {
    title: 'FAQ',
    items: [
      {
        q: 'Do you give out RAW files?',
        a: 'No, RAW files aren’t part of the package. For catalogs and lookbooks you get every unedited frame; for personal shoots you get every good shot, already edited. If you do need RAWs, we can discuss it separately.',
      },
      {
        q: 'I don’t know how to pose. Is that a problem?',
        a: 'Not at all. Most people don’t. I’ll show you how to stand, where to look and what to do with your hands. Having a moodboard beforehand helps you relax too.',
      },
      {
        q: 'How do I prepare?',
        a: 'Once we’ve talked, I’ll send a moodboard and a short checklist: what to bring and which colours and fabrics work best on camera. Iron your clothes the day before.',
      },
      {
        q: 'Do you shoot in other cities?',
        a: 'Yes, I shoot in Lviv, Kyiv and Warsaw. Choose “Other cities” in the Services section to see the prices.',
      },
      {
        q: 'Do you do other kinds of shoots?',
        a: 'Yes. I’ve shot brand staff portraits, events and other formats. Tell me what you need and we’ll agree on the format and price separately.',
      },
      {
        q: 'How many photos do I get from a personal shoot?',
        a: 'Every good shot rather than a fixed number — usually at least 20–25 edited photos.',
      },
      {
        q: 'Can I reschedule?',
        a: 'Yes, once, no later than 2 days before the date. For catalogs and lookbooks, 20% of the deposit is non-refundable if the shoot is cancelled.',
      },
    ],
  },
  contact: {
    title: 'Let’s shoot',
    text: 'Tell me what kind of shoot you have in mind, the city and a rough date. I’ll reply with options.',
    instagram: 'Instagram',
    telegram: 'Telegram',
    email: 'Email',
    emailSubject: 'Photo shoot',
  },
  footer: {
    rights: 'All photos are protected by copyright.',
    location: 'Khmelnytskyi · Lviv · Kyiv · Warsaw',
  },
  notFound: {
    title: 'Page not found',
    text: 'Looks like this frame didn’t make the final cut.',
    back: 'Back home',
  },
  portfolio: {
    title: 'Portfolio',
    intro:
      'Brand shoots, model tests and personal stories. Open an album to see the whole series.',
    meta: {
      title: 'Portfolio — Valeriia Yarzhemska, photographer',
      description:
        'Portfolio of photographer Valeriia Yarzhemska: catalogs, lookbooks and campaigns for brands, model tests and personal shoots.',
    },
    categories: {
      brands: {
        title: 'Brands',
        text: 'Catalogs, lookbooks and campaigns for clothing, footwear and jewelry brands.',
        meta: {
          title: 'Brand shoots — Valeriia Yarzhemska portfolio',
          description:
            'Catalogs, lookbooks and campaigns for Ukrainian clothing, footwear and jewelry brands. Photographer Valeriia Yarzhemska.',
        },
      },
      tests: {
        title: 'Tests',
        text: 'Model tests: clean frames that show your type and the way you move.',
        meta: {
          title: 'Model tests — Valeriia Yarzhemska portfolio',
          description:
            'Model tests for portfolios and agencies. Photographer Valeriia Yarzhemska.',
        },
      },
      personal: {
        title: 'Personal',
        text: 'Portraits and personal shoots: relaxed, unforced, with an eye for detail.',
        meta: {
          title: 'Personal shoots — Valeriia Yarzhemska portfolio',
          description:
            'Portraits and personal photo sessions. Photographer Valeriia Yarzhemska: Khmelnytskyi, Lviv, Kyiv, Warsaw.',
        },
      },
    },
    see: 'See the portfolio',
    viewAll: 'All albums',
    all: 'All',
    breadcrumbs: 'Breadcrumbs',
    empty:
      'Albums are coming soon. Meanwhile, message me and I’ll show you more work.',
    emptyCta: 'Message me',
    otherAlbums: 'More albums',
    prevAlbum: 'Previous',
    nextAlbum: 'Next',
    ctaTitle: 'Want photos like these?',
    ctaText:
      'Tell me about your idea or brand — I’ll suggest a format and quote a price.',
    ctaButton: 'Book a shoot',
    albumMeta: (album, category, count) => ({
      title: `${album} — ${category} | Valeriia Yarzhemska`,
      description: `${album} — ${category.toLowerCase()}, ${count} ${count === 1 ? 'photo' : 'photos'}. Photographer Valeriia Yarzhemska, shooting in Khmelnytskyi, Lviv, Kyiv and Warsaw.`,
    }),
    viewer: {
      open: (index) => `Open photo ${index}`,
      close: 'Close',
      prev: 'Previous photo',
      next: 'Next photo',
      thumbnails: 'All photos in this album',
      counter: (index, total) => `Photo ${index} of ${total}`,
    },
    photoAlt: (album, category, index) =>
      `${album} — ${category.toLowerCase()}, photo ${index}. Photographer Valeriia Yarzhemska`,
  },
  photoAlt: (service, index) =>
    `${service} — photo ${index} by photographer Valeriia Yarzhemska`,
};
