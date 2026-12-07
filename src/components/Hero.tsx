import { site } from '@/config/site';
import type { Dictionary } from '@/content/types';
import { getPhotos } from '@/lib/photos';
import { ButtonLink } from './ButtonLink';
import { InstagramIcon, MailIcon, TelegramIcon } from './Icons';
import { Photo } from './Photo';
import { PortfolioLink } from './PortfolioLink';

export function Hero({
  t,
  portfolioHref,
}: {
  t: Dictionary;
  portfolioHref: string;
}) {
  const [photo] = getPhotos('hero');

  return (
    <section id="top" className="bg-ink text-paper relative isolate">
      {/* Phones and tablets: the photo on top, text below. From lg: the
          photo covers the whole first screen, darkened on the left so the
          text stays readable. */}
      <div className="h-[48svh] min-h-64 sm:h-[60svh] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Photo
          photo={photo}
          alt={`${t.hero.name} — ${t.hero.eyebrow}`}
          sizes="100vw"
          priority
          dark
          className="object-[72%_20%] lg:object-[70%_30%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(14_14_14/0.78)_0%,rgb(14_14_14/0.55)_35%,rgb(14_14_14/0)_60%)] lg:block"
        />
      </div>

      <div className="container-page relative pt-10 pb-12 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:py-24">
        <div className="lg:max-w-xl">
          <p className="eyebrow text-muted-dark lg:text-paper/75">
            {t.hero.eyebrow}
          </p>
          <h1 className="heading mt-4 text-[clamp(2.25rem,6vw,4.5rem)] md:mt-5">
            {t.hero.name}
          </h1>
          <p className="text-paper/80 lg:text-paper/90 mt-6 max-w-md text-lg leading-relaxed">
            {t.hero.tagline}
          </p>
          <p className="text-muted-dark lg:text-paper/75 mt-3 text-sm tracking-wide">
            {t.hero.cities}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
            <ButtonLink href="#contact" variant="solid-light">
              {t.hero.ctaPrimary}
            </ButtonLink>
            <ButtonLink href="#services" variant="outline-light">
              {t.hero.ctaSecondary}
            </ButtonLink>
          </div>
          <PortfolioLink href={portfolioHref} light className="mt-6">
            {t.portfolio.see}
          </PortfolioLink>
        </div>

        <ul className="text-ink/70 absolute top-1/2 right-5 hidden -translate-y-1/2 flex-col gap-4 lg:right-8 lg:flex">
          <li>
            <a
              href={site.contacts.instagram}
              aria-label="Instagram"
              className="hover:text-ink"
            >
              <InstagramIcon className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={site.contacts.telegram}
              aria-label="Telegram"
              className="hover:text-ink"
            >
              <TelegramIcon className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.contacts.email}`}
              aria-label="Email"
              className="hover:text-ink"
            >
              <MailIcon className="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
