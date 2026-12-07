'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { Photo as PhotoData } from '@/lib/photos';
import { ChevronIcon } from './Icons';
import { Photo } from './Photo';

type Props = {
  photos: PhotoData[];
  alts: string[];
  label: string;
  placeholderLabel: string;
  prevLabel: string;
  nextLabel: string;
  dark?: boolean;
  /** How many empty frames to show while there are no photos yet. */
  placeholders?: number;
  /** Slides 2rem taller than 4:5. */
  tall?: boolean;
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Horizontal photos would lose half the frame in a 4:5 slide: show them
 * whole on their blurred preview instead.
 */
const wide = (photo?: PhotoData) =>
  photo ? photo.width / photo.height > 1.1 : false;

/**
 * Lightweight photo slider: native scroll-snap (swipe works on phones),
 * plus arrow buttons and keyboard support. No external library.
 */
export function Slider({
  photos,
  alts,
  label,
  placeholderLabel,
  prevLabel,
  nextLabel,
  dark,
  placeholders = 3,
  tall,
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = photos.length || placeholders;

  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const slide = track.firstElementChild as HTMLElement | null;
    const step = slide ? slide.offsetWidth : track.clientWidth;
    setIndex(Math.round(track.scrollLeft / step));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    track?.addEventListener('scroll', onScroll, { passive: true });
    return () => track?.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  const goTo = (next: number) => {
    const track = trackRef.current;
    const slide = track?.children[next] as HTMLElement | undefined;
    if (!track || !slide) {
      return;
    }
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft });
  };

  const prev = () => goTo(Math.max(0, index - 1));
  const next = () => goTo(Math.min(count - 1, index + 1));

  const buttonClass = `flex size-11 items-center justify-center border transition-colors disabled:opacity-30 ${
    dark
      ? 'border-line-dark text-paper hover:enabled:bg-paper hover:enabled:text-ink'
      : 'border-line text-ink hover:enabled:bg-ink hover:enabled:text-paper'
  }`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      // The slide and the arrows below it fit on screen under the sticky
      // header (4rem) with some room around (~7rem): on short laptop screens
      // the slider gets narrower instead of taller.
      className={`mx-auto w-full ${tall ? 'max-w-[calc((100svh-13rem)*0.8)]' : 'max-w-[calc((100svh-11rem)*0.8)]'}`}
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          prev();
        }
        if (event.key === 'ArrowRight') {
          next();
        }
      }}
    >
      <div
        ref={trackRef}
        tabIndex={0}
        className="no-scrollbar @container flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
      >
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            className={`w-full shrink-0 snap-start ${tall ? 'h-[calc(125cqi+2rem)]' : 'aspect-[4/5]'}`}
          >
            <Photo
              photo={photos[i]}
              alt={alts[i] ?? label}
              sizes="(min-width: 1024px) 40vw, 100vw"
              placeholderLabel={i === 0 ? placeholderLabel : undefined}
              dark={dark}
              className={wide(photos[i]) ? 'object-contain!' : ''}
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p
          className={`font-display text-sm tabular-nums ${dark ? 'text-muted-dark' : 'text-muted'}`}
          aria-live="polite"
        >
          <span className={dark ? 'text-paper' : 'text-ink'}>
            {pad(index + 1)}
          </span>{' '}
          / {pad(count)}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            aria-label={prevLabel}
            className={buttonClass}
          >
            <ChevronIcon className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={next}
            disabled={index >= count - 1}
            aria-label={nextLabel}
            className={buttonClass}
          >
            <ChevronIcon className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
