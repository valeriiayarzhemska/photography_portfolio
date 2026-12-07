import type { Metadata } from 'next';

import { en } from '@/content/en';
import { uk } from '@/content/uk';
import { fontVariables } from './fonts';

import './globals.css';

export const metadata: Metadata = {
  title: '404',
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="uk" className={fontVariables} data-scroll-behavior="smooth">
      <body className="bg-ink text-paper">
        <main className="container-page flex min-h-svh flex-col justify-center gap-16 py-20">
          <p className="heading text-[clamp(5rem,20vw,14rem)] leading-none">
            404
          </p>
          <div className="grid gap-10 md:grid-cols-2">
            {[
              { t: uk.notFound, href: '/uk/', lang: 'uk' },
              { t: en.notFound, href: '/en/', lang: 'en' },
            ].map(({ t, href, lang }) => (
              <div key={lang} lang={lang}>
                <h1 className="heading text-2xl">{t.title}</h1>
                <p className="text-muted-dark mt-3">{t.text}</p>
                <a
                  href={href}
                  className="border-paper mt-6 inline-block border-b pb-1 text-sm font-semibold"
                >
                  {t.back}
                </a>
              </div>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
