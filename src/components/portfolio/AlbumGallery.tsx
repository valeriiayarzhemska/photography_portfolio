'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { ChevronIcon, PlusIcon } from '@/components/Icons';

import type { Photo } from '@/lib/photos';
import {
  layoutTiles,
  TILE_COLUMNS,
  tileSequence,
  tileSizes,
  tileStyle,
  type Columns,
} from '@/lib/tiles';
import { KeyboardGrid } from './KeyboardGrid';

export type GalleryPhoto = Pick<
  Photo,
  'src' | 'srcLarge' | 'srcSet' | 'width' | 'height' | 'blur'
>;

/** Plain strings only: functions can't be passed from server to client. */
type Labels = {
  /** "Open photo N", one per photo. */
  open: string[];
  /** "Photo N of M", one per photo. */
  counter: string[];
  close: string;
  prev: string;
  next: string;
  thumbnails: string;
};

type Props = {
  title: string;
  photos: GalleryPhoto[];
  alts: string[];
  labels: Labels;
};

const pad = (n: number) => String(n).padStart(2, '0');
const HASH_RE = /^#photo-(\d+)$/;

/**
 * Album page: all photos as tiles without empty spaces (src/lib/tiles.ts),
 * and a full-screen viewer with swipe, arrow keys, thumbnails and a
 * shareable #photo-N link (N = the photo's number in the album, the same on
 * every screen). The browser Back button closes the viewer.
 *
 * The grid may show photos in a slightly different order than the album
 * (so no vertical photo is left alone in a row); the viewer follows the
 * order on screen. `index` is the position in that order, `sequence` maps
 * positions to photos.
 */
export function AlbumGallery({ title, photos, alts, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [sequence, setSequence] = useState<number[]>(() =>
    photos.map((_, i) => i),
  );
  const sequenceRef = useRef(sequence);
  const [isOpen, setIsOpen] = useState(false);
  /** Whether we added a history entry when opening (so closing goes back). */
  const pushedRef = useRef(false);
  const total = photos.length;
  const tiles = useMemo(
    () => layoutTiles(photos.map((p) => p.width / p.height)),
    [photos],
  );

  useEffect(() => {
    indexRef.current = index;
    sequenceRef.current = sequence;
  }, [index, sequence]);

  /** Photo order as the grid shows it now (depends on its column count). */
  const currentSequence = useCallback(() => {
    const item = gridRef.current?.firstElementChild;
    const columns = Number(
      item ? getComputedStyle(item).getPropertyValue('--cols') : 2,
    ) as Columns;
    return tileSequence(
      tiles,
      TILE_COLUMNS.includes(columns) ? columns : TILE_COLUMNS[0],
    );
  }, [tiles]);

  /**
   * Slide we're animating to after a click or key press. While it's set,
   * the slides passed on the way don't change the counter.
   */
  const targetRef = useRef<number | null>(null);
  const animationRef = useRef(0);

  const stopAnimation = useCallback(() => {
    cancelAnimationFrame(animationRef.current);
    targetRef.current = null;
    if (trackRef.current) {
      trackRef.current.style.scrollSnapType = '';
    }
  }, []);

  /**
   * Own animation instead of scrollTo({ behavior: 'smooth' }): the browser's
   * smooth scroll can be cut short by other scrolling (then the photo stays
   * put while the counter moves on). This one always lands on the slide.
   */
  const scrollToSlide = useCallback(
    (i: number, smooth: boolean) => {
      const track = trackRef.current;
      if (!track) {
        return;
      }
      stopAnimation();
      const to = i * track.clientWidth;
      const from = track.scrollLeft;
      const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      if (!smooth || reduce || Math.abs(to - from) < 1) {
        track.scrollLeft = to;
        return;
      }

      targetRef.current = i;
      // Snapping would fight the animation frame by frame.
      track.style.scrollSnapType = 'none';
      const duration = Math.min(600, 280 + Math.abs(to - from) / 12);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - t) ** 3;
        track.scrollLeft = from + (to - from) * eased;
        if (t < 1) {
          animationRef.current = requestAnimationFrame(step);
        } else {
          track.scrollLeft = to;
          track.style.scrollSnapType = '';
          targetRef.current = null;
        }
      };
      animationRef.current = requestAnimationFrame(step);
    },
    [stopAnimation],
  );

  /** Photo to jump to once the viewer has rendered. */
  const pendingRef = useRef(0);

  /** Opens the viewer on photo number `photo` (index in the album). */
  const show = useCallback(
    (photo: number, push: boolean) => {
      const order = currentSequence();
      const i = Math.max(0, order.indexOf(photo));
      sequenceRef.current = order;
      setSequence(order);
      pendingRef.current = i;
      setIndex(i);
      setIsOpen(true);
      if (dialogRef.current?.open) {
        scrollToSlide(i, false);
      }
      if (push) {
        history.pushState({ photo }, '', `#photo-${photo + 1}`);
        pushedRef.current = true;
      }
    },
    [currentSequence, scrollToSlide],
  );

  /** Closes the viewer itself; the URL is handled by the callers. */
  const hide = useCallback(() => setIsOpen(false), []);

  // Open / close the native dialog (focus trap, Esc, inert page behind it).
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.documentElement.style.overflow = 'hidden';
      scrollToSlide(pendingRef.current, false);
    } else if (dialog.open) {
      dialog.close();
      document.documentElement.style.overflow = '';
      // Back in the grid on the photo that was open last.
      const item =
        gridRef.current?.querySelectorAll<HTMLElement>('[data-grid-item]')[
          sequenceRef.current[indexRef.current] ?? 0
        ];
      item?.focus({ preventScroll: true });
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, scrollToSlide]);

  const requestClose = useCallback(() => {
    if (pushedRef.current) {
      pushedRef.current = false;
      history.back(); // popstate below hides the viewer
    } else {
      hide();
      history.replaceState(
        history.state,
        '',
        location.pathname + location.search,
      );
    }
  }, [hide]);

  // Open from a shared link (#photo-3) and close on the Back button.
  useEffect(() => {
    const fromHash = () => {
      const match = HASH_RE.exec(location.hash);
      const i = match ? Number(match[1]) - 1 : -1;
      return i >= 0 && i < total ? i : -1;
    };
    const initial = fromHash();
    // After the first paint, so the page itself shows up first.
    const frame =
      initial >= 0 ? requestAnimationFrame(() => show(initial, false)) : 0;
    const onPop = () => {
      const i = fromHash();
      if (i >= 0) {
        show(i, false);
      } else {
        pushedRef.current = false;
        hide();
      }
    };
    window.addEventListener('popstate', onPop);
    // Typing #photo-N in the address bar of an open page.
    window.addEventListener('hashchange', onPop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
      document.documentElement.style.overflow = '';
    };
  }, [hide, show, total]);

  // Track which slide is visible while swiping / scrolling.
  useEffect(() => {
    const track = trackRef.current;
    if (!isOpen || !track) {
      return;
    }
    let frame = 0;
    const onScroll = () => {
      if (targetRef.current !== null) {
        return; // our own animation: the counter is already set
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        setIndex((prev) => (i === prev || i < 0 || i >= total ? prev : i));
      });
    };
    // A swipe or wheel during the animation takes over from it.
    const onUser = () => {
      if (targetRef.current !== null) {
        stopAnimation();
      }
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('pointerdown', onUser);
    track.addEventListener('wheel', onUser, { passive: true });
    track.addEventListener('touchstart', onUser, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('pointerdown', onUser);
      track.removeEventListener('wheel', onUser);
      track.removeEventListener('touchstart', onUser);
      cancelAnimationFrame(frame);
      stopAnimation();
    };
  }, [isOpen, total, stopAnimation]);

  // Keep the URL and the thumbnail strip in step with the current photo.
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    history.replaceState(
      history.state,
      '',
      `#photo-${(sequence[index] ?? index) + 1}`,
    );
    // Scroll only the strip itself: scrollIntoView() would also stop the
    // photo track's own smooth scroll in Chrome.
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (strip && thumb) {
      strip.scrollTo({
        left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
        behavior: 'smooth',
      });
    }
  }, [index, isOpen, sequence]);

  // Stay on the same photo when the window is resized or rotated.
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const onResize = () => scrollToSlide(index, false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [index, isOpen, scrollToSlide]);

  const go = (i: number) => {
    const next = Math.max(0, Math.min(total - 1, i));
    setIndex(next);
    scrollToSlide(next, true);
  };

  // Keys work wherever the focus is while the viewer is open (even if the
  // focused arrow button has just become inactive on the first/last photo).
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey || event.ctrlKey) {
        return;
      }
      const target = {
        ArrowRight: index + 1,
        ArrowLeft: index - 1,
        Home: 0,
        End: total - 1,
      }[event.key];
      if (target === undefined) {
        return;
      }
      event.preventDefault();
      const next = Math.max(0, Math.min(total - 1, target));
      if (next !== index) {
        setIndex(next);
        scrollToSlide(next, true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, isOpen, scrollToSlide, total]);

  const arrowClass =
    'absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center border border-line-dark bg-ink/60 text-paper backdrop-blur transition-colors not-aria-disabled:hover:bg-paper not-aria-disabled:hover:text-ink aria-disabled:cursor-default aria-disabled:opacity-0 md:flex';

  return (
    <>
      <KeyboardGrid ref={gridRef} className="tiles gap-y-2 md:gap-y-3">
        {photos.map((photo, i) => {
          return (
            <li key={photo.src} style={tileStyle(tiles[i])}>
              <button
                type="button"
                data-grid-item
                onClick={() => show(i, true)}
                aria-haspopup="dialog"
                className="group bg-mist tile-media block w-full cursor-zoom-in overflow-hidden outline-offset-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes={tileSizes(tiles[i])}
                  width={photo.width}
                  height={photo.height}
                  alt={alts[i]}
                  loading={i < 4 ? 'eager' : 'lazy'}
                  fetchPriority={i < 2 ? 'high' : undefined}
                  decoding="async"
                  style={{ backgroundImage: `url(${photo.blur})` }}
                  className="h-full w-full bg-cover bg-center transition-opacity duration-300 group-hover:opacity-90"
                />
              </button>
            </li>
          );
        })}
      </KeyboardGrid>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onCancel={(event) => {
          // Esc: close through history so Back/forward stay consistent.
          event.preventDefault();
          requestClose();
        }}
        className="bg-ink text-paper fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden p-0 backdrop:bg-black"
      >
        {isOpen ? (
          <div className="flex h-full flex-col">
            <div className="flex h-14 shrink-0 items-center justify-between gap-4 pl-5 md:h-16 md:pl-8">
              <p className="flex min-w-0 items-baseline gap-4">
                <span
                  className="font-display text-sm tabular-nums"
                  aria-live="polite"
                  aria-label={labels.counter[index]}
                >
                  {pad(index + 1)}
                  <span className="text-muted-dark"> / {pad(total)}</span>
                </span>
                <span className="heading text-muted-dark truncate text-xs tracking-normal">
                  {title}
                </span>
              </p>
              <button
                type="button"
                onClick={requestClose}
                aria-label={labels.close}
                className="hover:bg-paper hover:text-ink flex size-14 items-center justify-center transition-colors md:size-16"
                autoFocus
              >
                <PlusIcon className="size-6 rotate-45" />
              </button>
            </div>

            <div className="relative min-h-0 flex-1">
              <div
                ref={trackRef}
                className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
              >
                {sequence.map((p, i) => {
                  const photo = photos[p];
                  const ratio = photo.width / photo.height;
                  // Load the current photo and its neighbours, the rest lazily.
                  const near = Math.abs(i - index) <= 1;
                  return (
                    <figure
                      key={photo.src}
                      className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center px-2 py-2 md:px-20 md:py-4"
                      aria-hidden={i !== index}
                    >
                      <div className="[container-type:size] flex h-full w-full items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.src}
                          srcSet={photo.srcSet}
                          sizes={`min(100vw, ${Math.round(ratio * 100)}vh)`}
                          width={photo.width}
                          height={photo.height}
                          alt={alts[p]}
                          loading={near ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable={false}
                          style={{
                            backgroundImage: `url(${photo.blur})`,
                            aspectRatio: `${photo.width} / ${photo.height}`,
                            // As large as fits: full width or full height.
                            width: `min(100cqw, ${ratio.toFixed(4)} * 100cqh)`,
                          }}
                          className="h-auto bg-cover bg-center select-none"
                        />
                      </div>
                    </figure>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-disabled={index === 0}
                aria-label={labels.prev}
                className={`${arrowClass} left-4`}
              >
                <ChevronIcon className="size-5 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-disabled={index === total - 1}
                aria-label={labels.next}
                className={`${arrowClass} right-4`}
              >
                <ChevronIcon className="size-5" />
              </button>
            </div>

            <div
              ref={thumbsRef}
              role="group"
              aria-label={labels.thumbnails}
              className="no-scrollbar relative flex h-20 shrink-0 gap-2 overflow-x-auto px-5 py-3 md:h-24 md:justify-center-safe md:px-8"
            >
              {sequence.map((p, i) => (
                <button
                  key={photos[p].src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={labels.open[i]}
                  aria-current={i === index ? 'true' : undefined}
                  className={`h-full shrink-0 overflow-hidden outline-offset-2 transition-opacity ${
                    i === index
                      ? 'ring-paper opacity-100 ring-1 ring-offset-2 ring-offset-black'
                      : 'opacity-40 hover:opacity-80'
                  }`}
                  style={{
                    aspectRatio: `${photos[p].width} / ${photos[p].height}`,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photos[p].srcSet.split(' ')[0]}
                    width={photos[p].width}
                    height={photos[p].height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ backgroundImage: `url(${photos[p].blur})` }}
                    className="h-full w-full bg-cover object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
