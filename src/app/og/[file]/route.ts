import path from 'node:path';

import sharp from 'sharp';

import { OG_SIZE, ogSources } from '@/lib/og';

// Link previews as real .jpg files (see src/lib/og.ts). The photo is shown
// whole on a blurred, darkened copy of itself, so portrait shots aren't
// cropped to a strip.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ogSources()).map((name) => ({ file: `${name}.jpg` }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<'/og/[file]'>,
) {
  const { file } = await params;
  const source = ogSources()[file.replace(/\.jpg$/, '')];
  if (!source) {
    return new Response('Not found', { status: 404 });
  }

  const input = path.join(process.cwd(), 'public', source);
  const { width, height } = OG_SIZE;
  const [background, photo] = await Promise.all([
    sharp(input)
      .resize(width, height, { fit: 'cover' })
      .blur(40)
      .modulate({ brightness: 0.55 })
      .toBuffer(),
    sharp(input).resize({ height, width, fit: 'inside' }).toBuffer(),
  ]);
  const image = await sharp(background)
    .composite([{ input: photo, gravity: 'centre' }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
}
