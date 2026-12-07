export const locales = ['uk', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'uk';

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const ogLocale: Record<Locale, string> = { uk: 'uk_UA', en: 'en_US' };
