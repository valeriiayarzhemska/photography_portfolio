import Link from 'next/link';

/**
 * "/" has no content of its own: a static site can't redirect on the server,
 * so this page picks the language in the browser (English for non-Ukrainian
 * browsers) and falls back to Ukrainian without JavaScript.
 */
const pickLocale = `
  (function () {
    var langs = navigator.languages || [navigator.language || ''];
    var uk = langs.some(function (l) { return /^(uk|ru|be)/i.test(l); });
    location.replace(uk ? '/uk/' : '/en/');
  })();
`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: pickLocale }} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/uk/" />
      </noscript>
      <main style={{ padding: '3rem 1.25rem', textAlign: 'center' }}>
        <Link href="/uk/" style={{ color: '#fff' }}>
          Українська
        </Link>
        {' · '}
        <Link href="/en/" style={{ color: '#fff' }}>
          English
        </Link>
      </main>
    </>
  );
}
