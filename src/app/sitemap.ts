import type { MetadataRoute } from 'next';

import { site } from '@/config/site';
import { defaultLocale, locales } from '@/lib/i18n';
import { getPhotos, type PhotoFolder } from '@/lib/photos';
import { getAlbums, portfolioCategories } from '@/lib/portfolio';
import { localeUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const homeFolders: PhotoFolder[] = [
  'hero',
  'about',
  'individual',
  'tests',
  'catalog',
  'lookbook',
  'turnkey',
];

/**
 * Every page in both languages, with its photos: Google Images finds the
 * photos through here too.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; images: string[] }[] = [
    {
      path: '',
      priority: 1,
      images: homeFolders.flatMap((f) => getPhotos(f).map((p) => p.srcLarge)),
    },
    {
      path: 'portfolio/',
      priority: 0.9,
      images: portfolioCategories.flatMap((category) =>
        getAlbums(category, defaultLocale).map((a) => a.cover.srcLarge),
      ),
    },
    ...portfolioCategories.flatMap((category) => {
      const albums = getAlbums(category, defaultLocale);
      if (albums.length === 0) {
        return []; // Empty categories are noindex.
      }
      return [
        {
          path: `portfolio/${category}/`,
          priority: 0.8,
          images: albums.map((a) => a.cover.srcLarge),
        },
        ...albums.map((album) => ({
          path: `portfolio/${category}/${album.slug}/`,
          priority: 0.7,
          images: album.photos.map((p) => p.srcLarge),
        })),
      ];
    }),
  ];

  return pages.flatMap(({ path, priority, images }) =>
    locales.map((locale) => ({
      url: localeUrl(locale, path),
      priority: locale === defaultLocale ? priority : priority - 0.1,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, localeUrl(l, path)]),
        ),
      },
      images: images.map((src) => `${site.url}${src}`),
    })),
  );
}
