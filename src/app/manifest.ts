import type { MetadataRoute } from 'next';

import { getDictionary } from '@/content/dictionaries';
import { defaultLocale } from '@/lib/i18n';

export const dynamic = 'force-static';

/** Name, colors and icons used when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  const t = getDictionary(defaultLocale);
  return {
    name: `${t.hero.name} — ${t.hero.eyebrow}`,
    short_name: 'Valeriia Y.',
    description: t.meta.description,
    start_url: `/${defaultLocale}/`,
    display: 'browser',
    background_color: '#0e0e0e',
    theme_color: '#0e0e0e',
    icons: [
      { src: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
      { src: '/icons/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
  };
}
