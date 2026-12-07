import type { ReactNode } from 'react';

import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';

import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import type { PortfolioCategory } from '@/lib/portfolio';
import { PortfolioCta } from './PortfolioCta';

type Props = {
  locale: Locale;
  /** Path after the locale, e.g. "portfolio/brands/". */
  path: string;
  current: PortfolioCategory | 'portfolio';
  children: ReactNode;
};

/** Header, content, booking block and footer shared by portfolio pages. */
export function PortfolioShell({ locale, path, current, children }: Props) {
  return (
    <>
      <SiteHeader locale={locale} path={path} current={current} />
      <main id="top">{children}</main>
      <PortfolioCta locale={locale} />
      <Footer t={getDictionary(locale)} homeHref={`/${locale}/`} />
    </>
  );
}
