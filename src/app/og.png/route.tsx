import { ImageResponse } from 'next/og';

// Shown when a link to the site is shared (Telegram, Instagram DMs, Viber...)
// while there's no hero photo yet. Latin text only: the built-in OG font has
// no Cyrillic glyphs.
// Served as /og.png. A route handler (not opengraph-image.tsx) so the static
// export writes a real .png file with the right content type.
export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#0e0e0e',
        color: '#fff',
      }}
    >
      <div style={{ fontSize: 26, letterSpacing: 8, color: '#a19d98' }}>
        PHOTOGRAPHER · UKRAINE · WARSAW
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1 }}>
          VALERIIA
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1 }}>
          YARZHEMSKA
        </div>
      </div>
      <div style={{ fontSize: 30, color: '#d9d7d3' }}>
        Brands · Lookbooks · Catalogs · Model tests · Personal shoots
      </div>
    </div>,
    size,
  );
}
