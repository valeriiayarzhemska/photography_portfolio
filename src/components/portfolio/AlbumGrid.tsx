import type { Locale } from '@/lib/i18n';
import { portfolioPath, type Album } from '@/lib/portfolio';
import { layoutTiles, tileSizes, tileStyle } from '@/lib/tiles';
import { CoverLink } from './CoverLink';
import { KeyboardGrid } from './KeyboardGrid';

type Props = {
  albums: Album[];
  locale: Locale;
  /** Load the first covers right away (top of the page). */
  priority?: boolean;
};

/** Album covers as tiles without empty spaces (see src/lib/tiles.ts). */
export function AlbumGrid({ albums, locale, priority }: Props) {
  const tiles = layoutTiles(
    albums.map(({ cover }) => cover.width / cover.height),
  );
  return (
    <KeyboardGrid className="tiles gap-y-8 md:gap-y-12">
      {albums.map((album, i) => {
        const { cover } = album;
        const eager = priority && i < 4;
        return (
          <li
            key={`${album.category}/${album.slug}`}
            style={tileStyle(tiles[i])}
          >
            <CoverLink
              href={portfolioPath(locale, album.category, album.slug)}
              data-grid-item
              className="group block outline-offset-4"
            >
              <span className="bg-mist tile-media block overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cover.src}
                  srcSet={cover.srcSet}
                  sizes={tileSizes(tiles[i])}
                  width={cover.width}
                  height={cover.height}
                  alt=""
                  loading={eager ? 'eager' : 'lazy'}
                  fetchPriority={eager ? 'high' : undefined}
                  decoding="async"
                  style={{ backgroundImage: `url(${cover.blur})` }}
                  // Black and white until hovered, focused or tapped.
                  className="cover-mono h-full w-full bg-cover bg-center transition-[scale,filter] duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </span>
              <span className="mt-3 flex flex-col gap-x-3 gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="heading min-w-0 text-xs tracking-normal [overflow-wrap:anywhere] underline-offset-4 group-hover:underline sm:text-[0.8125rem] md:text-sm">
                  {album.title}
                </span>
                <span className="text-muted shrink-0 text-xs tabular-nums">
                  ({album.photos.length})
                </span>
              </span>
            </CoverLink>
          </li>
        );
      })}
    </KeyboardGrid>
  );
}
