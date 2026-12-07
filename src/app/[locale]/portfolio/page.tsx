import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { AlbumGrid } from '@/components/portfolio/AlbumGrid';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';
import { PortfolioTabs } from '@/components/portfolio/PortfolioTabs';

import { getDictionary } from '@/content/dictionaries';
import { hasLocale } from '@/lib/i18n';
import { ogImage } from '@/lib/og';
import { getAlbums, portfolioCategories, portfolioPath } from '@/lib/portfolio';
import { albumListJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

/** How many albums of each category the overview shows. */
const PREVIEW = 8;

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/portfolio'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }
  const t = getDictionary(locale).portfolio;
  return buildMetadata(locale, {
    path: 'portfolio/',
    ...t.meta,
    image: ogImage('portfolio'),
  });
}

export default async function PortfolioPage({
  params,
}: PageProps<'/[locale]/portfolio'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }
  const t = getDictionary(locale).portfolio;
  const categories = portfolioCategories
    .map((category) => ({ category, albums: getAlbums(category, locale) }))
    .filter(({ albums }) => albums.length > 0);

  return (
    <PortfolioShell locale={locale} path="portfolio/" current="portfolio">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: getDictionary(locale).hero.name, url: `/${locale}/` },
            { name: t.title, url: portfolioPath(locale) },
          ]),
          albumListJsonLd(
            locale,
            { path: 'portfolio/', ...t.meta },
            categories.flatMap(({ category, albums }) =>
              albums.map((album) => ({
                title: album.title,
                url: portfolioPath(locale, category, album.slug),
                cover: album.cover.srcLarge,
              })),
            ),
          ),
        ]}
      />
      <div className="container-page pt-10 pb-20 md:pt-16 md:pb-28">
        <h1 className="heading text-[clamp(2.25rem,6vw,4.5rem)]">{t.title}</h1>
        <p className="text-muted mt-5 max-w-xl leading-relaxed md:text-lg">
          {t.intro}
        </p>
        <div className="mt-8 md:mt-10">
          <PortfolioTabs locale={locale} current="all" />
        </div>

        <div className="mt-12 flex flex-col gap-20 md:mt-16 md:gap-28">
          {categories.map(({ category, albums }, i) => {
            const c = t.categories[category];
            const href = portfolioPath(locale, category);
            return (
              <section key={category} aria-labelledby={`cat-${category}`}>
                <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-xl">
                    <h2
                      id={`cat-${category}`}
                      className="heading text-3xl md:text-4xl"
                    >
                      <Link
                        href={href}
                        className="underline-offset-8 hover:underline"
                      >
                        {c.title}
                      </Link>
                    </h2>
                    <p className="text-muted mt-3 leading-relaxed">{c.text}</p>
                  </div>
                  <Link
                    href={href}
                    className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold"
                  >
                    {t.viewAll} ({albums.length})
                    <ArrowIcon className="w-8 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
                <AlbumGrid
                  albums={albums.slice(0, PREVIEW)}
                  locale={locale}
                  priority={i === 0}
                />
              </section>
            );
          })}
        </div>
      </div>
    </PortfolioShell>
  );
}
