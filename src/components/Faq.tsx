import type { Dictionary } from '@/content/types';
import { Disclosure } from './Disclosure';
import { PlusIcon } from './Icons';

export function Faq({ t }: { t: Dictionary }) {
  return (
    <section id="faq" className="border-line bg-mist border-t py-20 md:py-32">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="heading text-4xl md:text-5xl">{t.faq.title}</h2>
        <div className="border-ink/15 border-t">
          {t.faq.items.map((item) => (
            <Disclosure
              key={item.q}
              className="border-ink/15 border-b"
              summaryClassName="flex min-h-16 items-center justify-between gap-6 py-5 text-lg font-semibold"
              summary={
                <>
                  {item.q}
                  <PlusIcon className="size-5 shrink-0 transition-transform duration-300 ease-out group-data-[state=open]:rotate-45" />
                </>
              }
            >
              <p className="text-muted max-w-2xl pb-6 leading-relaxed">
                {item.a}
              </p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
