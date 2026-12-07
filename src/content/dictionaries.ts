import type { Locale } from '@/lib/i18n';
import { en } from './en';
import type { Dictionary } from './types';
import { uk } from './uk';

const dictionaries: Record<Locale, Dictionary> = { uk, en };

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];
