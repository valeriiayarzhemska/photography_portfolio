import { site } from '@/config/site';
import type { Dictionary } from '@/content/types';
import { getPhotos } from '@/lib/photos';
import { ButtonLink } from './ButtonLink';
import { ArrowIcon, InstagramIcon } from './Icons';
import { PortfolioLink } from './PortfolioLink';
import { Slider } from './Slider';

export function Turnkey({
  t,
  portfolioHref,
}: {
  t: Dictionary;
  portfolioHref: string;
}) {
  const photos = getPhotos('turnkey');
  const k = t.turnkey;

  return (
    <section id="turnkey" className="bg-ink text-paper py-20 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow text-muted-dark">{k.eyebrow}</p>
          <h2 className="heading mt-5 text-4xl md:text-6xl">{k.title}</h2>
          <div className="text-paper/80 mt-8 flex flex-col gap-5 text-lg leading-relaxed">
            {k.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <a
            href={site.stylist.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group border-line-dark mt-8 inline-flex items-center gap-3 border-b pb-2 text-sm"
          >
            <InstagramIcon className="size-4" />
            <span className="text-muted-dark">{k.stylistNote}:</span>
            <span className="group-hover:underline">
              {site.stylist.instagramHandle}
            </span>
          </a>

          <div className="border-line-dark mt-12 grid gap-10 border-t pt-10 sm:grid-cols-2">
            <div>
              <h3 className="eyebrow mb-5">{k.weTitle}</h3>
              <ul className="text-paper/85 flex flex-col gap-3">
                {k.we.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden
                      className="bg-paper mt-[0.7em] h-px w-3 shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow mb-5">{k.youTitle}</h3>
              <ul className="text-paper/85 flex flex-col gap-3">
                {k.you.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden
                      className="bg-paper mt-[0.7em] h-px w-3 shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-6">
            {k.facts.map((fact) => (
              <li key={fact.label}>
                <span className="heading block text-4xl">{fact.value}</span>
                <span className="text-muted-dark mt-2 block text-sm">
                  {fact.label}
                </span>
              </li>
            ))}
          </ul>

          <p className="text-muted-dark mt-12 max-w-md text-sm leading-relaxed">
            {k.price}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" variant="solid-light">
              {k.ctaContact}
            </ButtonLink>
            <ButtonLink href={site.turnkeyDeck} variant="outline-light">
              {k.ctaDeck}
              <ArrowIcon className="w-8" />
            </ButtonLink>
          </div>
        </div>

        <div className="lg:pt-16">
          <Slider
            photos={photos}
            alts={photos.map((_, i) => t.photoAlt(k.title, i + 1))}
            label={k.title}
            placeholderLabel={t.services.photosSoon}
            prevLabel={t.services.prev}
            nextLabel={t.services.next}
            dark
            tall
          />
          <PortfolioLink href={portfolioHref} light className="mt-8">
            {t.portfolio.see}
          </PortfolioLink>
        </div>
      </div>
    </section>
  );
}
