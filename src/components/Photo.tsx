import type { Photo as PhotoData } from '@/lib/photos';

type Props = {
  photo?: PhotoData;
  alt: string;
  /** CSS `sizes` hint, e.g. "(min-width: 768px) 50vw, 100vw". */
  sizes: string;
  className?: string;
  placeholderLabel?: string;
  priority?: boolean;
  /** Dark placeholder for black sections. */
  dark?: boolean;
};

/**
 * A responsive photo from the generated manifest, or a neutral placeholder
 * while real photos haven't been added yet. Fills its parent.
 */
export function Photo({
  photo,
  alt,
  sizes,
  className = '',
  placeholderLabel,
  priority,
  dark,
}: Props) {
  if (!photo) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-end p-4 ${
          dark
            ? 'text-muted-dark bg-[linear-gradient(160deg,#2a2a2a,#151515)]'
            : 'text-muted bg-[linear-gradient(160deg,#ecebe8,#d9d7d3)]'
        } ${className}`}
      >
        {placeholderLabel ? (
          <span className="eyebrow text-[0.625rem]">{placeholderLabel}</span>
        ) : null}
      </div>
    );
  }

  return (
    // Plain <img>: the site is a static export, photos are pre-optimized
    // by scripts/optimize-photos.mjs.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      style={{ backgroundImage: `url(${photo.blur})` }}
      className={`h-full w-full bg-cover bg-center object-cover ${className}`}
    />
  );
}
