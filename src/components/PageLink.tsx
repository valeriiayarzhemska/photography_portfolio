'use client';

import type { ComponentProps, MouseEvent } from 'react';
import Link from 'next/link';

type Props = ComponentProps<typeof Link> & { href: string };

/**
 * next/link that also handles a click on the page you are already on:
 * Next.js keeps the scroll position then, so it scrolls back to the top
 * instead (like a fresh visit to the page).
 */
export function PageLink({ href, onClick, ...props }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      href.includes('#')
    ) {
      return;
    }
    const url = new URL(href, window.location.href);
    if (url.pathname !== window.location.pathname) {
      return;
    }
    event.preventDefault();
    if (window.location.hash) {
      history.replaceState(history.state, '', url.pathname);
    }
    window.scrollTo({ top: 0 });
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
