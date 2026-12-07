'use client';

import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Props = ComponentProps<typeof Link> & { href: string };

/** How long a tapped cover shows its colour before the album opens. */
const REVEAL_MS = 350;

/**
 * Link of an album cover (see `cover-mono` in globals.css). On touch screens
 * there is no hover, so a tap first shows the cover in colour for a moment,
 * then opens the album.
 */
export function CoverLink({ href, onClick, ...props }: Props) {
  const router = useRouter();
  const [reveal, setReveal] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !window.matchMedia('(hover: none)').matches
    ) {
      return;
    }
    event.preventDefault();
    setReveal(true);
    router.prefetch(href);
    timer.current = window.setTimeout(() => {
      router.push(href);
      // Back on this page later, the cover is black and white again.
      setReveal(false);
    }, REVEAL_MS);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      data-reveal={reveal || undefined}
      {...props}
    />
  );
}
