import { iconPng } from '@/lib/icon';

// /favicon.ico: browsers and search engines ask for it even when the page
// names other icons. An .ico file may hold PNG images, so it's the 32 and
// 48 px icons wrapped in the .ico header.
export const dynamic = 'force-static';

const SIZES = [32, 48];

export async function GET() {
  const images = await Promise.all(
    SIZES.map(async (size) =>
      Buffer.from(await (await iconPng(size)).arrayBuffer()),
    ),
  );

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + 16 * images.length;
  const entries = images.map((image, i) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(SIZES[i], 0); // width
    entry.writeUInt8(SIZES[i], 1); // height
    entry.writeUInt8(0, 2); // colors in palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(image.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += image.length;
    return entry;
  });

  return new Response(
    new Uint8Array(Buffer.concat([header, ...entries, ...images])),
    { headers: { 'Content-Type': 'image/x-icon' } },
  );
}
