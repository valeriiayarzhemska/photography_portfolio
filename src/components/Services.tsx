'use client';

import { useId, useState } from 'react';

import type { Dictionary, Service } from '@/content/types';
import type { Photo as PhotoData } from '@/lib/photos';
import { ButtonLink } from './ButtonLink';
import { PortfolioLink } from './PortfolioLink';
import { Slider } from './Slider';

type City = 'home' | 'other';

type Labels = {
  title: string;
  intro: string;
  cityLabel: string;
  homeCity: string;
  otherCities: string;
  otherCitiesHint: string;
  includes: string;
  excludes: string;
  perHour: string;
  book: string;
  photosSoon: string;
  prev: string;
  next: string;
};

type Props = {
  labels: Labels;
  items: Service[];
  other: Dictionary['services']['other'];
  photos: Record<string, PhotoData[]>;
  alts: Record<string, string[]>;
  /** Portfolio page with work of each service. */
  portfolio: { label: string; links: Record<string, string> };
};

const pad = (n: number) => String(n).padStart(2, '0');

function PriceBlock({
  service,
  city,
  labels,
}: {
  service: Service;
  city: City;
  labels: Labels;
}) {
  if (service.price.kind === 'fixed') {
    return (
      <p className="heading text-4xl md:text-5xl" aria-live="polite">
        ${service.price[city]}
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-x-10 gap-y-4" aria-live="polite">
      {service.price.tiers.map((tier) => (
        <li key={tier.label}>
          <span className="heading text-4xl md:text-5xl">${tier[city]}</span>
          <span className="text-muted ml-1 text-sm">{labels.perHour}</span>
          <span className="text-muted mt-1 block text-sm">{tier.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Services({
  labels,
  items,
  other,
  photos,
  alts,
  portfolio,
}: Props) {
  // "Other cities" by default: most visitors right now come from Warsaw.
  const [city, setCity] = useState<City>('other');
  const groupId = useId();

  const tabs: { id: City; label: string }[] = [
    { id: 'home', label: labels.homeCity },
    { id: 'other', label: labels.otherCities },
  ];

  return (
    <section id="services" className="border-line border-t py-20 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="heading text-4xl md:text-5xl">{labels.title}</h2>
            <p className="text-muted mt-5 leading-relaxed">{labels.intro}</p>
          </div>

          <div>
            <p id={groupId} className="eyebrow text-muted mb-3">
              {labels.cityLabel}
            </p>
            <div
              role="radiogroup"
              aria-labelledby={groupId}
              className="border-ink inline-flex border"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="radio"
                  aria-checked={city === tab.id}
                  onClick={() => setCity(tab.id)}
                  className={`min-h-11 px-5 text-sm font-semibold transition-colors ${
                    city === tab.id
                      ? 'bg-ink text-paper'
                      : 'text-ink hover:bg-mist'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="text-muted mt-2 text-xs">
              {city === 'other' ? labels.otherCitiesHint : ' '}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-24 md:mt-24 md:gap-32">
          {items.map((service, i) => (
            <article
              key={service.id}
              id={`service-${service.id}`}
              className="grid gap-10 md:grid-cols-2 md:gap-16"
            >
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <Slider
                  photos={photos[service.id] ?? []}
                  alts={alts[service.id] ?? []}
                  label={service.title}
                  placeholderLabel={labels.photosSoon}
                  prevLabel={labels.prev}
                  nextLabel={labels.next}
                />
              </div>

              <div className="flex flex-col">
                <p className="font-display text-muted text-sm">{pad(i + 1)}</p>
                <h3 className="heading mt-3 text-2xl md:text-3xl">
                  {service.title}
                </h3>
                <p className="text-muted mt-4 leading-relaxed">
                  {service.lead}
                </p>

                <div className="border-line mt-8 border-y py-6">
                  <PriceBlock service={service} city={city} labels={labels} />
                </div>

                <div className="mt-8 grid gap-8 text-[0.9375rem] leading-relaxed sm:grid-cols-2">
                  <div>
                    <h4 className="eyebrow mb-4">{labels.includes}</h4>
                    <ul className="flex flex-col gap-2.5">
                      {service.includes.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            aria-hidden
                            className="bg-ink mt-[0.7em] h-px w-3 shrink-0"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="eyebrow text-muted mb-4">
                      {labels.excludes}
                    </h4>
                    <ul className="text-muted flex flex-col gap-2.5">
                      {service.excludes.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            aria-hidden
                            className="bg-line mt-[0.7em] h-px w-3 shrink-0"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <ul className="mt-8 flex flex-col gap-1.5 text-sm">
                  {service.notes.map((note) => (
                    <li key={note}>▫ {note}</li>
                  ))}
                </ul>
                <p className="text-muted mt-4 text-xs leading-relaxed">
                  {service.payment}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <ButtonLink href="#contact" variant="outline">
                    {labels.book}
                  </ButtonLink>
                  {portfolio.links[service.id] ? (
                    <PortfolioLink href={portfolio.links[service.id]}>
                      {portfolio.label}
                    </PortfolioLink>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside
          id="service-other"
          className="bg-mist mt-24 grid gap-8 p-8 md:mt-32 md:grid-cols-[1fr_1.4fr] md:gap-16 md:p-14"
        >
          <div>
            <p className="font-display text-muted text-sm">
              {pad(items.length + 1)}
            </p>
            <h3 className="heading mt-3 text-2xl md:text-3xl">{other.title}</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {other.tags.map((tag) => (
                <li
                  key={tag}
                  className="border-ink/20 border px-3 py-1.5 text-sm"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-8">
            <p className="text-lg leading-relaxed">{other.text}</p>
            <ButtonLink href="#contact" variant="solid">
              {other.cta}
            </ButtonLink>
          </div>
        </aside>
      </div>
    </section>
  );
}
