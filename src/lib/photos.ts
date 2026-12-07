import manifest from '@/content/photos.generated.json';

/** One optimized photo, as written by scripts/optimize-photos.mjs. */
export type Photo = {
  /** Original file name in photos-src/, e.g. "DSC07138.jpg". */
  file: string;
  /** Medium size (960 px wide). */
  src: string;
  /** Largest size (1600 px wide). */
  srcLarge: string;
  /** All sizes, for the `srcset` attribute. */
  srcSet: string;
  width: number;
  height: number;
  /** Tiny blurred preview shown while the photo loads. */
  blur: string;
};

export type PhotoFolder =
  | 'hero'
  | 'about'
  | 'individual'
  | 'tests'
  | 'catalog'
  | 'lookbook'
  | 'turnkey'
  | 'reviews';

const photos = manifest as Partial<Record<PhotoFolder, Photo[]>>;

export const getPhotos = (folder: PhotoFolder): Photo[] => photos[folder] ?? [];
