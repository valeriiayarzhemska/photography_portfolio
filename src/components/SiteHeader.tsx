import { site } from '@/config/site';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import {
  portfolioCategories,
  portfolioPath,
  type PortfolioCategory,
} from '@/lib/portfolio';
import { Header } from './Header';

type Props = {
  locale: Locale;
  /** Path of this page after the locale, so the language switch keeps the page. */
  path?: string;
  /** Portfolio category of this page, if any. */
  current?: PortfolioCategory | 'portfolio';
};

/** Site header for any page: on the home page links are anchors, elsewhere full paths. */
export function SiteHeader({ locale, path = '', current }: Props) {
  const t = getDictionary(locale);
  const otherLocale = locale === 'uk' ? 'en' : 'uk';
  const home = path === '' ? '' : `/${locale}/`;

  return (
    <Header
      logo={site.logo}
      logoHref={home || '#top'}
      items={[
        {
          href: portfolioPath(locale),
          label: t.nav.portfolio,
          current: Boolean(current),
          children: portfolioCategories.map((category) => ({
            href: portfolioPath(locale, category),
            label: t.portfolio.categories[category].title,
          })),
        },
        { href: `${home}#about`, label: t.nav.about },
        { href: `${home}#services`, label: t.nav.services },
        { href: `${home}#turnkey`, label: t.nav.turnkey },
        { href: `${home}#process`, label: t.nav.process },
        { href: `${home}#reviews`, label: t.nav.reviews },
        { href: `${home}#faq`, label: t.nav.faq },
        { href: `${home}#contact`, label: t.nav.contact },
      ]}
      bookHref={`${home}#contact`}
      bookLabel={t.nav.book}
      menuLabel={t.nav.menu}
      closeLabel={t.nav.close}
      submenuLabel={t.nav.portfolioMenu}
      langHref={`/${otherLocale}/${path}`}
      langShort={otherLocale.toUpperCase()}
      langLabel={t.nav.switchLanguage}
    />
  );
}
