'use client';

import type { ComponentProps, KeyboardEvent } from 'react';

const ITEM = '[data-grid-item]';

/** Next item for an arrow key, by position on screen (rows can differ in length). */
function findNext(all: HTMLElement[], current: HTMLElement, key: string) {
  // On-screen order: the grid may reorder items with CSS `order`.
  const items = all
    .map((item) => ({ item, rect: item.getBoundingClientRect() }))
    .sort(
      (a, b) =>
        Math.round(a.rect.top - b.rect.top) || a.rect.left - b.rect.left,
    )
    .map(({ item }) => item);
  const index = items.indexOf(current);
  if (key === 'ArrowRight') {
    return items[index + 1];
  }
  if (key === 'ArrowLeft') {
    return items[index - 1];
  }
  if (key === 'Home') {
    return items[0];
  }
  if (key === 'End') {
    return items.at(-1);
  }

  const from = current.getBoundingClientRect();
  const x = from.left + from.width / 2;
  const down = key === 'ArrowDown';
  let best: HTMLElement | undefined;
  let bestScore = Infinity;
  for (const item of items) {
    const rect = item.getBoundingClientRect();
    const inNextRow = down
      ? rect.top >= from.bottom - 1
      : rect.bottom <= from.top + 1;
    if (!inNextRow) {
      continue;
    }
    // Nearest row first, then the item closest horizontally.
    const dy = Math.abs(down ? rect.top - from.bottom : from.top - rect.bottom);
    const dx = Math.abs(rect.left + rect.width / 2 - x);
    const score = dy * 10_000 + dx;
    if (score < bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return best;
}

const KEYS = new Set([
  'ArrowRight',
  'ArrowLeft',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
]);

/**
 * A list whose items (links or buttons marked with `data-grid-item`) can be
 * moved between with the arrow keys, Home and End, on top of Tab.
 */
export function KeyboardGrid(props: ComponentProps<'ul'>) {
  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    props.onKeyDown?.(event);
    if (
      !KEYS.has(event.key) ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey
    ) {
      return;
    }
    const current = (event.target as HTMLElement).closest<HTMLElement>(ITEM);
    if (!current) {
      return;
    }
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>(ITEM)];
    const next = findNext(items, current, event.key);
    if (next) {
      event.preventDefault();
      next.focus();
      next.scrollIntoView({ block: 'nearest' });
    }
  };

  return <ul {...props} onKeyDown={onKeyDown} />;
}
