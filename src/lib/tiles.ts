import type { CSSProperties } from 'react';

/**
 * Grid of photo tiles without empty spaces (the `tiles` utility in
 * globals.css):
 * - the grid has 2, 3 or 4 columns depending on its width;
 * - a vertical photo takes 1 column, a horizontal one 2, all of the same
 *   height (1.5 × column width), so vertical tiles are the same size;
 * - a vertical photo is never left alone in a row (it would be stretched to
 *   the full width): when a horizontal one comes next and doesn't fit, the
 *   next vertical photo is moved up to fill the row, and the horizontal one
 *   follows;
 * - a row that still can't be filled (no verticals left) either stretches a
 *   little or takes the next photo and shrinks a little, whichever changes
 *   the tile size less; the end of the list is settled the same way;
 * - when a tile's shape is far from the photo's (a square photo in a vertical
 *   tile), the photo is shown whole on its blurred preview instead of being
 *   cropped hard (`fit: contain`).
 *
 * Moving photos up changes their order on screen, differently for 2, 3 and 4
 * columns: `o` is the position for the CSS `order` property, and
 * `tileSequence()` gives the same order to the full-screen viewer.
 *
 * Everything is computed here for every column count and passed to CSS as
 * variables, so it's right from the first paint, without JS.
 */

export const TILE_COLUMNS = [2, 3, 4] as const;
export type Columns = (typeof TILE_COLUMNS)[number];

/**
 * Width in columns (`f`), height in column widths (`h`), object-fit and the
 * position on screen (`o`).
 */
type TileSize = { f: number; h: number; fit: 'cover' | 'contain'; o: number };
export type Tile = Record<Columns, TileSize>;

const ROW_HEIGHT = 1.5; // 2:3, the shape of a vertical camera frame
const MAX_ROW_HEIGHT = 3;
/** Crop at most this much (tile vs photo proportions) before showing whole. */
const MAX_CROP = 1.35;

type Item = { i: number; s: number; ratio: number };

/** Horizontal (and wide square-ish) photos take two columns. */
const span = (ratio: number) => (ratio >= 1.1 ? 2 : 1);

const round = (value: number) => Math.round(value * 10_000) / 10_000;

const used = (row: Item[]) => row.reduce((sum, item) => sum + item.s, 0);

/** How far a row's tiles are from the normal size (0 = exactly full). */
const rowCost = (row: Item[], columns: number) =>
  Math.abs(Math.log(columns / used(row)));

/** A vertical photo alone in a row would be stretched to the full width. */
const loneVertical = (row: Item[]) => row.length === 1 && row[0].s === 1;

/** Cost of a set of rows; rows that stretch a lone vertical are ruled out. */
const cost = (rows: Item[][], columns: number) =>
  Math.max(
    ...rows.map((row) =>
      loneVertical(row) && used(row) < columns
        ? Infinity
        : rowCost(row, columns),
    ),
  );

/** The last row and the one before it, laid out with the fewest changes. */
function settleEnd(previous: Item[], last: Item[], columns: number) {
  const all = [...previous, ...last];
  const options: Item[][][] = [[previous, last], [all]];
  for (let k = 1; k < all.length; k++) {
    const rows = [all.slice(0, k), all.slice(k)];
    if (rows.every((r) => used(r) <= columns)) {
      options.push(rows);
    }
  }
  return options.reduce((best, rows) =>
    cost(rows, columns) < cost(best, columns) ? rows : best,
  );
}

function layoutFor(ratios: number[], columns: Columns): TileSize[] {
  const queue: Item[] = ratios.map((ratio, i) => ({
    i,
    ratio,
    s: Math.min(span(ratio), columns),
  }));

  // 1. Fill rows in order. If the next photo doesn't fit, the next one that
  //    does (always a vertical) moves up to fill the row.
  const rows: Item[][] = [];
  while (queue.length > 0) {
    const row: Item[] = [];
    for (;;) {
      const free = columns - used(row);
      const next = free > 0 ? queue.findIndex((item) => item.s <= free) : -1;
      if (next < 0) {
        break;
      }
      row.push(...queue.splice(next, 1));
    }
    // Not full and nothing fits: stretch it, or take the next photo and
    // shrink it, whichever is closer to the normal size.
    if (used(row) < columns && queue.length > 0) {
      const squeezed = [...row, queue[0]];
      if (cost([squeezed], columns) < cost([row], columns)) {
        row.push(queue.shift()!);
      }
    }
    rows.push(row);
  }

  // 2. An unfinished last row: settle it together with the one before.
  if (rows.length > 1 && used(rows.at(-1)!) < columns) {
    rows.splice(-2, 2, ...settleEnd(rows.at(-2)!, rows.at(-1)!, columns));
  }

  // 3. Every row fills the width: its tiles scale together. A lone vertical
  //    that can't be helped (a single photo) keeps its normal size.
  const sizes: TileSize[] = [];
  let position = 0;
  for (const row of rows) {
    const scale =
      loneVertical(row) && used(row) < columns ? 1 : columns / used(row);
    const h = round(Math.min(ROW_HEIGHT * scale, MAX_ROW_HEIGHT));
    for (const { i, s, ratio } of row) {
      const f = round(s * scale);
      const shape = f / h;
      const crop = Math.max(shape / ratio, ratio / shape);
      sizes[i] = {
        f,
        h,
        fit: crop > MAX_CROP ? 'contain' : 'cover',
        o: position++,
      };
    }
  }
  return sizes;
}

/** Tile sizes for photos with these width / height ratios, in order. */
export function layoutTiles(ratios: number[]): Tile[] {
  const byColumns = TILE_COLUMNS.map((c) => layoutFor(ratios, c));
  return ratios.map((_, i) => ({
    2: byColumns[0][i],
    3: byColumns[1][i],
    4: byColumns[2][i],
  }));
}

/** CSS variables for one tile's <li>. */
export const tileStyle = (tile: Tile) =>
  Object.fromEntries(
    TILE_COLUMNS.flatMap((c) => [
      [`--f${c}`, tile[c].f],
      [`--h${c}`, tile[c].h],
      [`--fit${c}`, tile[c].fit],
      [`--o${c}`, tile[c].o],
    ]),
  ) as CSSProperties;

/** `sizes` attribute: roughly how wide the tile is at each grid width. */
export const tileSizes = (tile: Tile) =>
  [
    `(min-width: 80rem) ${Math.round((tile[4].f / 4) * 1216)}px`,
    `(min-width: 60rem) ${Math.round((tile[4].f / 4) * 100)}vw`,
    `(min-width: 38rem) ${Math.round((tile[3].f / 3) * 100)}vw`,
    `${Math.round((tile[2].f / 2) * 100)}vw`,
  ].join(', ');

/** Photo indexes in the order they appear on screen with this many columns. */
export const tileSequence = (tiles: Tile[], columns: Columns) =>
  tiles
    .map((_, i) => i)
    .sort((a, b) => tiles[a][columns].o - tiles[b][columns].o);
