import type { Viewport } from 'next';
import { notFound } from 'next/navigation';

import { hasLocale, locales } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { fontVariables } from '../fonts';

import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }
  return buildMetadata(locale);
}

export const viewport: Viewport = {
  themeColor: '#0e0e0e',
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale} className={fontVariables} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
