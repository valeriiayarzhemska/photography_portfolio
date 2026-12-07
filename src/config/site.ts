/**
 * Everything you may want to change without touching components:
 * contacts, social links, Search Console code.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
    /\/$/,
    '',
  ),
  /** Wordmark in the header and footer, the same in both languages. */
  logo: 'Valeriia Y.',
  founded: 2018,
  contacts: {
    instagram: 'https://www.instagram.com/valeriia.shots/',
    instagramHandle: '@valeriia.shots',
    telegram: 'https://t.me/valeriiastrikalo',
    email: 'valeriia.yarzhemska@gmail.com',
  },
  stylist: {
    instagram: 'https://www.instagram.com/tertychna.working/',
    instagramHandle: '@tertychna.working',
  },
  turnkeyDeck: 'https://canva.link/rtkljqaf9z1hf2h',
  /**
   * Google Search Console "HTML tag" verification code: only the content="..."
   * value. Leave empty until you set up Search Console (see docs/DEPLOY.md).
   */
  googleSiteVerification: '',
} as const;
