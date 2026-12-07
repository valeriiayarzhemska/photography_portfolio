import { PageLink } from '@/components/PageLink';

import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import {
  getAlbums,
  portfolioCategories,
  portfolioPath,
  type PortfolioCategory,
} from '@/lib/portfolio';

type Props = { locale: Locale; current: PortfolioCategory | 'all' };

/** All / Brands / Tests / Personal — links that look like tabs. */
export function PortfolioTabs({ locale, current }: Props) {
  const t = getDictionary(locale).portfolio;
  const tabs = [
    { id: 'all', href: portfolioPath(locale), label: t.all, count: undefined },
    ...portfolioCategories.map((category) => ({
      id: category,
      href: portfolioPath(locale, category),
      label: t.categories[category].title,
      count: getAlbums(category, locale).length,
    })),
  ];

  return (
    <nav
      aria-label={t.title}
      className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0"
    >
      <ul className="border-line flex min-w-max gap-7 border-b md:gap-10">
        {tabs.map((tab) => {
          const active = tab.id === current;
          return (
            <li key={tab.id}>
              <PageLink
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className={`-mb-px flex min-h-12 items-center gap-1.5 border-b-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-ink text-ink'
                    : 'text-muted hover:text-ink border-transparent'
                }`}
              >
                {tab.label}
                {tab.count !== undefined ? (
                  <span className="text-muted text-xs font-normal tabular-nums">
                    ({tab.count})
                  </span>
                ) : null}
              </PageLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
