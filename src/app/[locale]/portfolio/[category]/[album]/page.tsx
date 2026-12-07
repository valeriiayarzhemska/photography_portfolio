import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { AlbumGallery } from '@/components/portfolio/AlbumGallery';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';

import { getDictionary } from '@/content/dictionaries';
import { hasLocale, locales, type Locale } from '@/lib/i18n';
import { ogImage } from '@/lib/og';
import {
  getAlbum,
  getAlbums,
  isPortfolioCategory,
  portfolioCategories,
  portfolioPath,
  type Album,
  type PortfolioCategory,
} from '@/lib/portfolio';
import { albumJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    portfolioCategories.flatMap((category) =>
      getAlbums(category, locale).map((album) => ({
        locale,
        category,
        album: album.slug,
      })),
    ),
  );
}

type Params = PageProps<'/[locale]/portfolio/[category]/[album]'>['params'];

async function resolve(params: Params) {
  const { locale, category, album: slug } = await params;
  if (!hasLocale(locale) || !isPortfolioCategory(category)) {
    notFound();
  }
  const album = getAlbum(category, slug, locale);
  if (!album) {
    notFound();
  }
  return { locale, category, album };
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/portfolio/[category]/[album]'>) {
  const { locale, category, album } = await resolve(params);
  return buildMetadata(locale, {
    ...albumPage(locale, category, album),
    image: ogImage(`${category}-${album.slug}`),
  });
}

/** Path, title and description of an album page. */
function albumPage(locale: Locale, category: PortfolioCategory, album: Album) {
  const t = getDictionary(locale).portfolio;
  return {
    path: `portfolio/${category}/${album.slug}/`,
    ...t.albumMeta(
      album.title,
      album.group?.title ?? t.categories[category].title,
      album.photos.length,
    ),
  };
}

export default async function AlbumPage({
  params,
}: PageProps<'/[locale]/portfolio/[category]/[album]'>) {
  const { locale, category, album } = await resolve(params);
  const t = getDictionary(locale).portfolio;
  const categoryTitle = t.categories[category].title;
  const kind = album.group?.title ?? categoryTitle;

  const albums = getAlbums(category, locale);
  const position = albums.findIndex((a) => a.slug === album.slug);
  const prev = albums[position - 1];
  const next = albums[position + 1];

  const crumbs = [
    { href: portfolioPath(locale), label: t.title },
    { href: portfolioPath(locale, category), label: categoryTitle },
    ...(album.group
      ? [
          {
            href: `${portfolioPath(locale, category)}#${album.group.id}`,
            label: album.group.title,
          },
        ]
      : []),
  ];

  const alts = album.photos.map((_, i) => t.photoAlt(album.title, kind, i + 1));
  const page = albumPage(locale, category, album);

  return (
    <PortfolioShell
      locale={locale}
      path={`portfolio/${category}/${album.slug}/`}
      current={category}
    >
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: getDictionary(locale).hero.name, url: `/${locale}/` },
            { name: t.title, url: portfolioPath(locale) },
            { name: categoryTitle, url: portfolioPath(locale, category) },
            {
              name: album.title,
              url: portfolioPath(locale, category, album.slug),
            },
          ]),
          albumJsonLd(locale, album, page, alts),
        ]}
      />
      <div className="container-page pt-10 pb-20 md:pt-16 md:pb-28">
        <nav aria-label={t.breadcrumbs}>
          <ol className="text-muted flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-2">
                <Link
                  href={crumb.href}
                  className="hover:text-ink underline-offset-4 hover:underline"
                >
                  {crumb.label}
                </Link>
                <span aria-hidden>/</span>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-6 mb-10 flex items-end justify-between gap-6 md:mb-14">
          <h1 className="heading text-[clamp(2rem,6vw,4.5rem)] break-words">
            {album.title}
          </h1>
          <p className="text-muted shrink-0 pb-1 text-sm tabular-nums md:pb-3">
            ({album.photos.length})
          </p>
        </div>

        <AlbumGallery
          title={album.title}
          photos={album.photos.map(
            ({ src, srcLarge, srcSet, width, height, blur }) => ({
              src,
              srcLarge,
              srcSet,
              width,
              height,
              blur,
            }),
          )}
          alts={alts}
          labels={{
            ...t.viewer,
            open: album.photos.map((_, i) => t.viewer.open(i + 1)),
            counter: album.photos.map((_, i) =>
              t.viewer.counter(i + 1, album.photos.length),
            ),
          }}
        />

        <nav
          aria-label={t.otherAlbums}
          className="border-line mt-16 grid grid-cols-2 border-t md:mt-24"
        >
          {prev ? (
            <Link
              href={portfolioPath(locale, category, prev.slug)}
              rel="prev"
              className="group flex flex-col items-start gap-2 py-6 pr-4"
            >
              <span className="text-muted flex items-center gap-2 text-xs font-semibold tracking-widest uppercase">
                <ArrowIcon className="w-6 rotate-180 transition-transform group-hover:-translate-x-1" />
                {t.prevAlbum}
              </span>
              <span className="heading text-sm tracking-normal md:text-lg">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={portfolioPath(locale, category, next.slug)}
              rel="next"
              className="group border-line col-start-2 flex flex-col items-end gap-2 border-l py-6 pl-4 text-right"
            >
              <span className="text-muted flex items-center gap-2 text-xs font-semibold tracking-widest uppercase">
                {t.nextAlbum}
                <ArrowIcon className="w-6 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="heading text-sm tracking-normal md:text-lg">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </PortfolioShell>
  );
}
