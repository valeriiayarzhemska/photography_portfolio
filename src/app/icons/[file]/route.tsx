import { iconPng } from '@/lib/icon';

// PNG icons: browser tab, bookmarks, phone home screen and the web manifest
// (see src/lib/icon.tsx). Route handlers write real .png files in the static
// export.
export const dynamic = 'force-static';
export const dynamicParams = false;

const iconSizes = {
  'icon-32.png': 32,
  'icon-48.png': 48,
  'apple-touch-icon.png': 180,
  'icon-192.png': 192,
  'icon-512.png': 512,
} as const;

type IconFile = keyof typeof iconSizes;

export function generateStaticParams() {
  return Object.keys(iconSizes).map((file) => ({ file }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<'/icons/[file]'>,
) {
  const { file } = await params;
  const size = iconSizes[file as IconFile];
  if (!size) {
    return new Response('Not found', { status: 404 });
  }
  return iconPng(size);
}
