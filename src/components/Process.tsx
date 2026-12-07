import type { Dictionary } from '@/content/types';

export function Process({ t }: { t: Dictionary }) {
  return (
    <section id="process" className="py-20 md:py-32">
      <div className="container-page">
        <h2 className="heading text-4xl md:text-5xl">{t.process.title}</h2>
        <ol className="bg-line mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-5">
          {t.process.steps.map((step, i) => (
            <li
              key={step.title}
              className="bg-paper py-8 pr-6 sm:px-6 sm:first:pl-0 lg:py-0"
            >
              <span className="font-display text-muted text-sm">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="text-muted mt-3 text-[0.9375rem] leading-relaxed">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
