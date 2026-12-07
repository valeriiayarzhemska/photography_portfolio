import { ButtonLink } from '@/components/ButtonLink';

import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';

/** Closing block on portfolio pages: from "nice photos" to "let's book". */
export function PortfolioCta({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).portfolio;
  return (
    <section className="bg-ink text-paper py-16 md:py-24">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 className="heading text-3xl md:text-5xl">{t.ctaTitle}</h2>
          <p className="text-paper/75 mt-5 text-lg leading-relaxed">
            {t.ctaText}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/${locale}/#contact`} variant="solid-light">
            {t.ctaButton}
          </ButtonLink>
          <ButtonLink href={`/${locale}/#services`} variant="outline-light">
            {getDictionary(locale).nav.services}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
