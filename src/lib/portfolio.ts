import { portfolioConfig } from '@/content/portfolio.config';
import manifest from '@/content/portfolio.generated.json';
import type { PortfolioCategory } from '@/content/types';
import type { Locale } from '@/lib/i18n';
import type { Photo } from '@/lib/photos';

export type { PortfolioCategory };

export const portfolioCategories = [
  'brands',
  'tests',
  'personal',
] as const satisfies readonly PortfolioCategory[];

export const isPortfolioCategory = (
  value: string,
): value is PortfolioCategory =>
  (portfolioCategories as readonly string[]).includes(value);

// ---------- Config types (see src/content/portfolio.config.ts) ----------

type LocalizedText = string | Record<Locale, string>;

type AlbumSettings = {
  title?: LocalizedText;
  /** File name of the cover photo. Default: the first photo. */
  cover?: string;
  /** File names that go first, in this order. The rest follow by name. */
  photos?: string[];
  hidden?: boolean;
};

type CategorySettings = {
  /** Album folders that go first, in this order. */
  order?: string[];
  groups?: Record<string, { title?: LocalizedText }>;
  groupOrder?: string[];
  albums?: Record<string, AlbumSettings>;
};

export type PortfolioConfig = Record<PortfolioCategory, CategorySettings>;

// ---------- Data ----------

type ManifestAlbum = {
  folder: string;
  slug: string;
  group: string | null;
  photos: Photo[];
};

const albumsByCategory = manifest as unknown as Record<
  PortfolioCategory,
  ManifestAlbum[] | undefined
>;

export type Album = {
  category: PortfolioCategory;
  slug: string;
  folder: string;
  title: string;
  group: { id: string; title: string } | null;
  cover: Photo;
  photos: Photo[];
};

export type AlbumGroup = {
  /** Anchor id on the category page. */
  id: string;
  title: string;
  albums: Album[];
};

const text = (value: LocalizedText, locale: Locale) =>
  typeof value === 'string' ? value : value[locale];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * "anastasiia1" → "anastasiia", "eter-philosophy1" → "Eter Philosophy"
 * (capitalized for brands and group names).
 */
export function prettifyName(folder: string, capitalize: boolean) {
  const name = folder
    .replace(/[\s_-]*\d+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!name) {
    return folder;
  }
  return capitalize
    ? name.replace(
        /(^|\s)(\p{L})/gu,
        (_, space, letter: string) => `${space}${letter.toUpperCase()}`,
      )
    : name;
}

const warned = new Set<string>();
/** Typos in the config shouldn't break the site: warn during build instead. */
function warn(message: string) {
  if (!warned.has(message)) {
    warned.add(message);
    console.warn(`[portfolio.config] ${message}`);
  }
}

/** Items named in `order` first (in that order), the rest keep their order. */
function sortBy<T>(
  items: T[],
  order: string[] | undefined,
  names: (item: T) => string[],
) {
  if (!order?.length) {
    return items;
  }
  const rank = (item: T) => {
    const positions = names(item)
      .map((name) => order.indexOf(name))
      .filter((i) => i >= 0);
    return positions.length ? Math.min(...positions) : Infinity;
  };
  return items
    .map((item, index) => ({ item, index, rank: rank(item) }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map(({ item }) => item);
}

function buildAlbum(
  raw: ManifestAlbum,
  category: PortfolioCategory,
  settings: CategorySettings,
  locale: Locale,
): Album | null {
  const keys = raw.group
    ? [`${raw.group}/${raw.folder}`, raw.folder]
    : [raw.folder];
  const own = keys.map((key) => settings.albums?.[key]).find(Boolean) ?? {};
  if (own.hidden || raw.photos.length === 0) {
    return null;
  }

  const files = new Set(raw.photos.map((p) => p.file));
  own.photos
    ?.filter((file) => !files.has(file))
    .forEach((file) => warn(`"${raw.folder}" has no photo "${file}"`));
  const photos = sortBy(raw.photos, own.photos, (p) => [p.file]);

  let cover = photos[0];
  if (own.cover) {
    const found = photos.find((p) => p.file === own.cover);
    if (found) {
      cover = found;
    } else {
      warn(`"${raw.folder}" has no cover photo "${own.cover}"`);
    }
  }

  const groupTitle = raw.group
    ? settings.groups?.[raw.group]?.title
    : undefined;

  return {
    category,
    slug: raw.slug,
    folder: raw.folder,
    title: own.title
      ? text(own.title, locale)
      : prettifyName(raw.folder, category === 'brands'),
    group: raw.group
      ? {
          id: slugify(raw.group) || 'group',
          title: groupTitle
            ? text(groupTitle, locale)
            : prettifyName(raw.group, true),
        }
      : null,
    cover,
    photos,
  };
}

/** All visible albums of a category, in display order. */
export function getAlbums(
  category: PortfolioCategory,
  locale: Locale,
): Album[] {
  const settings = portfolioConfig[category];
  const raw = albumsByCategory[category] ?? [];

  const known = new Set(
    raw.flatMap((a) => [a.folder, `${a.group}/${a.folder}`]),
  );
  [...(settings.order ?? []), ...Object.keys(settings.albums ?? {})]
    .filter((name) => !known.has(name))
    .forEach((name) => warn(`${category}: no album folder "${name}"`));

  const byName = sortBy(
    [...raw].sort((a, b) =>
      a.folder.localeCompare(b.folder, 'en', { numeric: true }),
    ),
    settings.order,
    (a) => [a.folder, `${a.group}/${a.folder}`],
  );
  // Albums of one group stay together, groups in `groupOrder`.
  const groupNames = [...new Set(byName.map((a) => a.group ?? ''))];
  const groups = sortBy(groupNames, settings.groupOrder, (g) => [g]);
  const ordered = groups.flatMap((g) =>
    byName.filter((a) => (a.group ?? '') === g),
  );

  return ordered
    .map((a) => buildAlbum(a, category, settings, locale))
    .filter((a): a is Album => a !== null);
}

/** Albums split into groups (e.g. catalog / lookbook). One unnamed group if none. */
export function getAlbumGroups(
  category: PortfolioCategory,
  locale: Locale,
): AlbumGroup[] {
  const groups: AlbumGroup[] = [];
  for (const album of getAlbums(category, locale)) {
    const id = album.group?.id ?? '';
    let group = groups.find((g) => g.id === id);
    if (!group) {
      group = { id, title: album.group?.title ?? '', albums: [] };
      groups.push(group);
    }
    group.albums.push(album);
  }
  return groups;
}

export function getAlbum(
  category: PortfolioCategory,
  slug: string,
  locale: Locale,
): Album | undefined {
  return getAlbums(category, locale).find((a) => a.slug === slug);
}

// ---------- URLs ----------

export const portfolioPath = (
  locale: Locale,
  category?: PortfolioCategory,
  album?: string,
) =>
  `/${locale}/portfolio/${category ? `${category}/` : ''}${album ? `${album}/` : ''}`;
