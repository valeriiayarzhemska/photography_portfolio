import { notFound } from 'next/navigation';

import { ButtonLink } from '@/components/ButtonLink';
import { JsonLd } from '@/components/JsonLd';
import { AlbumGrid } from '@/components/portfolio/AlbumGrid';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';
import { PortfolioTabs } from '@/components/portfolio/PortfolioTabs';

import { getDictionary } from '@/content/dictionaries';
import { hasLocale, locales } from '@/lib/i18n';
import { ogImage } from '@/lib/og';
import {
  getAlbumGroups,
  getAlbums,
  isPortfolioCategory,
  portfolioCategories,
  portfolioPath,
} from '@/lib/portfolio';
import { albumListJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    portfolioCategories.map((category) => ({ locale, category })),
  );
}

async function resolve(
  params: PageProps<'/[locale]/portfolio/[category]'>['params'],
) {
  const { locale, category } = await params;
  if (!hasLocale(locale) || !isPortfolioCategory(category)) {
    notFound();
  }
  return { locale, category };
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/portfolio/[category]'>) {
  const { locale, category } = await resolve(params);
  const meta = getDictionary(locale).portfolio.categories[category].meta;
  return buildMetadata(locale, {
    path: `portfolio/${category}/`,
    ...meta,
    image: ogImage(category),
    // An empty category (tests, until albums are added) is a thin page.
    noindex: getAlbums(category, locale).length === 0,
  });
}

export default async function CategoryPage({
  params,
}: PageProps<'/[locale]/portfolio/[category]'>) {
  const { locale, category } = await resolve(params);
  const t = getDictionary(locale).portfolio;
  const c = t.categories[category];
  const groups = getAlbumGroups(category, locale);
  const named = groups.length > 1 || Boolean(groups[0]?.title);

  return (
    <PortfolioShell
      locale={locale}
      path={`portfolio/${category}/`}
      current={category}
    >
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: getDictionary(locale).hero.name, url: `/${locale}/` },
            { name: t.title, url: portfolioPath(locale) },
            { name: c.title, url: portfolioPath(locale, category) },
          ]),
          albumListJsonLd(
            locale,
            { path: `portfolio/${category}/`, ...c.meta },
            getAlbums(category, locale).map((album) => ({
              title: album.title,
              url: portfolioPath(locale, category, album.slug),
              cover: album.cover.srcLarge,
            })),
          ),
        ]}
      />
      <div className="container-page pt-10 pb-20 md:pt-16 md:pb-28">
        <p className="eyebrow text-muted">{t.title}</p>
        <h1 className="heading mt-4 text-[clamp(2.25rem,6vw,4.5rem)]">
          {c.title}
        </h1>
        <p className="text-muted mt-5 max-w-xl leading-relaxed md:text-lg">
          {c.text}
        </p>
        <div className="mt-8 md:mt-10">
          <PortfolioTabs locale={locale} current={category} />
        </div>

        {groups.length === 0 ? (
          <div className="bg-mist mt-12 flex flex-col items-start gap-6 p-8 md:mt-16 md:p-14">
            <p className="max-w-lg text-lg leading-relaxed">{t.empty}</p>
            <ButtonLink href={`/${locale}/#contact`}>{t.emptyCta}</ButtonLink>
          </div>
        ) : null}

        {named ? (
          <ul className="mt-8 flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="border-ink/20 hover:border-ink inline-flex min-h-10 items-center gap-1.5 border px-4 text-sm transition-colors"
                >
                  {group.title}
                  <span className="text-muted text-xs tabular-nums">
                    ({group.albums.length})
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-12 flex flex-col gap-20 md:mt-16 md:gap-28">
          {groups.map((group, i) => (
            <section
              key={group.id || 'all'}
              id={group.id || undefined}
              aria-labelledby={named ? `group-${group.id}` : undefined}
            >
              {named ? (
                <h2
                  id={`group-${group.id}`}
                  className="heading mb-8 text-2xl md:mb-10 md:text-3xl"
                >
                  {group.title}
                </h2>
              ) : null}
              <AlbumGrid
                albums={group.albums}
                locale={locale}
                priority={i === 0}
              />
            </section>
          ))}
        </div>
      </div>
    </PortfolioShell>
  );
}
