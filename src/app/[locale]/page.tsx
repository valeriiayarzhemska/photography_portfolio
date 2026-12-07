import { notFound } from 'next/navigation';

import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { Process } from '@/components/Process';
import { Reviews } from '@/components/Reviews';
import { Services } from '@/components/Services';
import { SiteHeader } from '@/components/SiteHeader';
import { Turnkey } from '@/components/Turnkey';

import { getDictionary } from '@/content/dictionaries';
import { hasLocale } from '@/lib/i18n';
import { getPhotos } from '@/lib/photos';
import { getAlbumGroups, getAlbums, portfolioPath } from '@/lib/portfolio';
import { buildJsonLd } from '@/lib/seo';

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }

  const t = getDictionary(locale);

  const photos = Object.fromEntries(
    t.services.items.map((s) => [s.id, getPhotos(s.id)]),
  );
  const alts = Object.fromEntries(
    t.services.items.map((s) => [
      s.id,
      photos[s.id].map((_, i) => t.photoAlt(s.title, i + 1)),
    ]),
  );

  const { items, other, ...labels } = t.services;

  // Each service links to the matching part of the portfolio.
  const groupHref = (group: string) => {
    const found = getAlbumGroups('brands', locale).find((g) => g.id === group);
    return `${portfolioPath(locale, 'brands')}${found ? `#${found.id}` : ''}`;
  };
  const serviceLinks: Record<string, string> = {
    individual: portfolioPath(locale, 'personal'),
    // Hidden until there are test albums.
    ...(getAlbums('tests', locale).length > 0
      ? { tests: portfolioPath(locale, 'tests') }
      : {}),
    catalog: groupHref('catalogue'),
    lookbook: groupHref('lookbok-campaign'),
  };

  return (
    <>
      <JsonLd data={buildJsonLd(locale)} />
      <SiteHeader locale={locale} />
      <main>
        <Hero t={t} portfolioHref={portfolioPath(locale)} />
        <About t={t} portfolioHref={portfolioPath(locale)} />
        <Services
          labels={labels}
          items={items}
          photos={photos}
          alts={alts}
          other={other}
          portfolio={{ label: t.portfolio.see, links: serviceLinks }}
        />
        <Turnkey t={t} portfolioHref={portfolioPath(locale, 'brands')} />
        <Process t={t} />
        <Reviews t={t} />
        <Faq t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
