import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { ImageResponse } from 'next/og';

/**
 * Site icon: the initials "VY" in Unbounded (the font of the logo), white on
 * black. Used for the browser tab, bookmarks, the phone home screen and the
 * web manifest. Unbounded (SIL Open Font License) is kept as a .ttf in
 * src/assets/fonts because the image renderer can't read web fonts.
 */
export const ICON_INITIALS = 'VY';

const fontPath = path.join(
  process.cwd(),
  'src',
  'assets',
  'fonts',
  'Unbounded-Medium.ttf',
);

export async function iconPng(size: number) {
  const font = await readFile(fontPath);
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0e0e0e',
        color: '#fff',
        fontFamily: 'Unbounded',
        fontWeight: 500,
        fontSize: size * 0.44,
        letterSpacing: size * 0.44 * -0.02,
        // Optical centering: the caps sit a bit low in the line box.
        paddingBottom: size * 0.02,
      }}
    >
      {ICON_INITIALS}
    </div>,
    {
      width: size,
      height: size,
      fonts: [{ name: 'Unbounded', data: font, weight: 500, style: 'normal' }],
    },
  );
}
