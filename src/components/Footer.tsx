import { site } from '@/config/site';
import type { Dictionary } from '@/content/types';

export function Footer({
  t,
  homeHref = '#top',
}: {
  t: Dictionary;
  homeHref?: string;
}) {
  return (
    <footer className="bg-ink text-paper py-12">
      <div className="container-page text-muted-dark flex flex-col gap-6 text-sm md:flex-row md:items-center md:justify-between">
        <a
          href={homeHref}
          className="heading text-paper text-base tracking-normal"
        >
          {site.logo}
        </a>
        <p>{t.footer.location}</p>
        <p>
          © {site.founded}–{new Date().getFullYear()} {t.hero.name}.{' '}
          {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
