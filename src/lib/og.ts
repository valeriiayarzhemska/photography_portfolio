import { defaultLocale } from '@/lib/i18n';
import { getPhotos } from '@/lib/photos';
import { getAlbums, portfolioCategories } from '@/lib/portfolio';

/** Size of link previews (Telegram, Viber, Facebook, Google…). */
export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Link-preview images, built at `next build` as JPEG (some apps don't show
 * WEBP previews): name → photo it's made from.
 * - "home": the first hero photo
 * - "portfolio", "<category>": the cover of the first album
 * - "<category>-<album>": the album cover
 */
export function ogSources(): Record<string, string> {
  const sources: Record<string, string> = {};
  const hero = getPhotos('hero')[0];
  if (hero) {
    sources.home = hero.srcLarge;
  }
  for (const category of portfolioCategories) {
    const albums = getAlbums(category, defaultLocale);
    if (albums[0]) {
      sources.portfolio ??= albums[0].cover.srcLarge;
      sources[category] = albums[0].cover.srcLarge;
    }
    for (const album of albums) {
      sources[`${category}-${album.slug}`] = album.cover.srcLarge;
    }
  }
  return sources;
}

/** Preview image for a page, or undefined if there's no photo for it yet. */
export function ogImage(name: string) {
  return name in ogSources()
    ? { url: `/og/${name}.jpg`, ...OG_SIZE }
    : undefined;
}
