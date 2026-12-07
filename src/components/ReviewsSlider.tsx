'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { Photo as PhotoData } from '@/lib/photos';
import { ChevronIcon } from './Icons';
import { Photo } from './Photo';

type Props = {
  shots: PhotoData[];
  alts: string[];
  label: string;
  prevLabel: string;
  nextLabel: string;
};

/**
 * Review screenshots in a row of cards: three on computers, two on tablets,
 * one and a bit on phones. Native scroll-snap, so swiping works; the arrows
 * move one card at a time.
 */
export function ReviewsSlider({
  shots,
  alts,
  label,
  prevLabel,
  nextLabel,
}: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // Card the arrows last scrolled to, so quick repeated clicks keep going
  // while the smooth scroll is still on its way.
  const targetRef = useRef<number | null>(null);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    update();
    const settle = () => {
      targetRef.current = null;
    };
    track?.addEventListener('scroll', update, { passive: true });
    track?.addEventListener('scrollend', settle);
    window.addEventListener('resize', update);
    return () => {
      track?.removeEventListener('scroll', update);
      track?.removeEventListener('scrollend', settle);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const cards = track ? (Array.from(track.children) as HTMLElement[]) : [];
    if (!track || cards.length < 2) {
      return;
    }
    // Jump to the next card's snap point; scrollBy would land between snaps.
    const start = cards[0].offsetLeft;
    const step = cards[1].offsetLeft - start;
    const current = targetRef.current ?? Math.round(track.scrollLeft / step);
    // The last cards are all on screen once the track can't scroll further.
    const last = Math.ceil((track.scrollWidth - track.clientWidth) / step);
    const target = Math.min(last, Math.max(0, current + direction));
    targetRef.current = target;
    track.scrollTo({ left: cards[target].offsetLeft - start });
  };

  const buttonClass =
    'border-line text-ink hover:enabled:bg-ink hover:enabled:text-paper flex size-11 items-center justify-center border transition-colors disabled:opacity-30';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          move(-1);
        }
        if (event.key === 'ArrowRight') {
          move(1);
        }
      }}
    >
      <ul
        ref={trackRef}
        tabIndex={0}
        className="no-scrollbar -mx-2 flex snap-x snap-mandatory scroll-px-2 items-center gap-4 overflow-x-auto scroll-smooth px-2 py-4 lg:gap-5"
      >
        {shots.map((shot, i) => (
          <li
            key={shot.file}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${shots.length}`}
            className="bg-paper ring-line w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl shadow-[0_1px_2px_rgb(14_14_14/0.04),0_8px_24px_-12px_rgb(14_14_14/0.12)] ring-1 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
          >
            <Photo
              photo={shot}
              alt={alts[i] ?? label}
              sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 85vw"
              className="h-auto! object-contain!"
            />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={atStart}
          aria-label={prevLabel}
          className={buttonClass}
        >
          <ChevronIcon className="size-5 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={atEnd}
          aria-label={nextLabel}
          className={buttonClass}
        >
          <ChevronIcon className="size-5" />
        </button>
      </div>
    </div>
  );
}
