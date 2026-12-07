import type { Metadata } from 'next';

import { site } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Валерія Яржемська — фотографка · Valeriia Yarzhemska — Photographer',
  // Only picks the language and sends the visitor on: search engines should
  // index /uk/ and /en/ instead, but still follow the links.
  robots: { index: false, follow: true },
};

export default function RootRedirectLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="uk" data-scroll-behavior="smooth">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          background: '#0e0e0e',
          color: '#fff',
        }}
      >
        {children}
      </body>
    </html>
  );
}
