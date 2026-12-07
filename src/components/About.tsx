import { site } from '@/config/site';
import type { Dictionary } from '@/content/types';
import { getPhotos } from '@/lib/photos';
import { Photo } from './Photo';
import { PortfolioLink } from './PortfolioLink';

export function About({
  t,
  portfolioHref,
}: {
  t: Dictionary;
  portfolioHref: string;
}) {
  const [main, second, third] = getPhotos('about');
  const alt = `${t.hero.name} — ${t.about.title}`;

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container-page grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <div className="relative aspect-[4/5] max-w-md">
            <Photo
              photo={main}
              alt={alt}
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <span
              aria-hidden
              className="heading text-paper absolute right-5 bottom-4 text-sm tracking-normal drop-shadow"
            >
              {site.logo}
            </span>
          </div>
          <h2 className="heading mt-12 text-4xl md:text-5xl">
            {t.about.title}
          </h2>
          <div className="text-muted mt-8 grid gap-5 text-[0.9375rem] leading-relaxed lg:grid-cols-2 lg:gap-8">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <PortfolioLink href={portfolioHref} className="mt-8">
            {t.portfolio.see}
          </PortfolioLink>
        </div>

        <div className="flex flex-col justify-between gap-12">
          <div className="relative hidden aspect-[5/6] md:block">
            <div className="absolute top-0 right-0 h-[85%] w-[70%]">
              <Photo photo={second} alt={alt} sizes="30vw" />
            </div>
            <div className="border-paper absolute bottom-0 left-0 h-[48%] w-[52%] border-[10px]">
              <Photo photo={third} alt={alt} sizes="25vw" />
            </div>
          </div>

          <ul className="border-line grid grid-cols-2 border-t">
            {t.about.facts.map((fact, i) => (
              <li
                key={fact.label}
                className={`border-line border-b py-6 ${i % 2 === 0 ? 'pr-4' : 'border-l pl-6'}`}
              >
                <span className="heading block text-3xl md:text-4xl">
                  {fact.value}
                </span>
                <span className="text-muted mt-2 block text-sm">
                  {fact.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
