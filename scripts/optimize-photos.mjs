// Converts originals from photos-src/ into web-ready WEBP files in public/photos/
// and writes two manifests:
//   src/content/photos.generated.json     – home page sections (hero, about, sliders)
//   src/content/portfolio.generated.json  – portfolio albums from photos-src/portfolio/
//
// Run with: pnpm photos
// Photos that were already converted and haven't changed are skipped, so
// re-running after adding a few files is fast. Use `pnpm photos --force` to
// convert everything again.
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'photos-src');
const outDir = path.join(root, 'public', 'photos');
const sectionsManifestPath = path.join(
  root,
  'src',
  'content',
  'photos.generated.json',
);
const portfolioManifestPath = path.join(
  root,
  'src',
  'content',
  'portfolio.generated.json',
);

const WIDTHS = [480, 960, 1600];
/** The hero photo covers the whole first screen, so it gets a bigger size. */
const widthsFor = (outRel) => (outRel === 'hero' ? [...WIDTHS, 2560] : WIDTHS);
/**
 * Review screenshots have wide empty margins around the message: cut them off
 * (so the text stays readable in a small card) and leave an even border.
 */
const TRIMMED = new Set(['reviews']);
const TRIM_BORDER = 36;
/** Narrow messages are padded to this width, so all cards show the same text size. */
const TRIM_MIN_WIDTH = 1000;
const QUALITY = 76;
const IMAGE_RE = /\.(jpe?g|png|webp|tiff?)$/i;
const PORTFOLIO = 'portfolio';
const PORTFOLIO_CATEGORIES = ['brands', 'tests', 'personal'];
const force = process.argv.includes('--force');

const byName = (a, b) => a.localeCompare(b, 'en', { numeric: true });

/** URL-safe name: "Eter Philosophy_1" → "eter-philosophy-1". */
const slugify = (value) =>
  value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const listDirs = async (dir) =>
  existsSync(dir)
    ? (await readdir(dir, { withFileTypes: true }))
        .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
        .map((e) => e.name)
        .sort(byName)
    : [];

const listImages = async (dir) =>
  (await readdir(dir))
    .filter((file) => IMAGE_RE.test(file) && !file.startsWith('.'))
    .sort(byName);

// Previous results, so unchanged photos aren't converted again.
const readJson = async (file) => {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return {};
  }
};
const previous = new Map();
const remember = (photo) => photo?.key && previous.set(photo.key, photo);
Object.values(await readJson(sectionsManifestPath))
  .flat()
  .forEach(remember);
Object.values(await readJson(portfolioManifestPath))
  .flat()
  .forEach((album) => album.photos?.forEach(remember));

/** Every output file that should exist after this run. */
const expected = new Set();

/** Re-saves a photo with macOS's own decoder (sips). Null elsewhere or if it fails. */
async function repairWithMacOS(inputPath) {
  if (process.platform !== 'darwin') {
    return null;
  }
  const dir = await mkdtemp(path.join(os.tmpdir(), 'photos-'));
  const output = path.join(dir, 'repaired.jpg');
  try {
    await promisify(execFile)('sips', [
      '-s',
      'format',
      'jpeg',
      '-s',
      'formatOptions',
      '100',
      inputPath,
      '--out',
      output,
    ]);
    return await readFile(output);
  } catch {
    return null;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/** Runs of true values in `flags`, as [start, end) pairs. */
function runs(flags) {
  const result = [];
  for (let i = 0; i < flags.length; i++) {
    if (flags[i] && !flags[i - 1]) {
      result.push([i, i + 1]);
    } else if (flags[i]) {
      result.at(-1)[1] = i + 1;
    }
  }
  return result;
}

/**
 * Crops a chat screenshot to the message and adds an even border in the
 * background colour. Thin strips at the edges (a scrollbar) are ignored.
 * A screenshot without a plain background (e.g. a gradient) stays as is.
 */
async function trimScreenshot(input) {
  const { data, info } = await input
    .clone()
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const bg = [data[0], data[1], data[2]];
  const cols = new Array(w).fill(0);
  const rows = new Array(h).fill(0);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * c;
      if (
        Math.max(
          Math.abs(data[i] - bg[0]),
          Math.abs(data[i + 1] - bg[1]),
          Math.abs(data[i + 2] - bg[2]),
        ) > 10
      ) {
        cols[x]++;
        rows[y]++;
      }
    }
  }
  const span = (counts, size, other) => {
    const found = runs(counts.map((n) => n > other * 0.01));
    while (found.length > 1 && found[0][1] - found[0][0] < size * 0.03) {
      found.shift();
    }
    while (
      found.length > 1 &&
      found.at(-1)[1] - found.at(-1)[0] < size * 0.03
    ) {
      found.pop();
    }
    return found.length ? [found[0][0], found.at(-1)[1]] : [0, size];
  };
  const [left, right] = span(cols, w, h);
  const [top, bottom] = span(rows, h, w);
  const image = input.clone().removeAlpha();
  if (right - left > w * 0.92 && bottom - top > h * 0.92) {
    return image.png().toBuffer();
  }
  const side = Math.max(
    TRIM_BORDER,
    Math.ceil((TRIM_MIN_WIDTH - (right - left)) / 2),
  );
  return image
    .extract({ left, top, width: right - left, height: bottom - top })
    .extend({
      left: side,
      right: side,
      top: TRIM_BORDER,
      bottom: TRIM_BORDER,
      background: { r: bg[0], g: bg[1], b: bg[2] },
    })
    .png()
    .toBuffer();
}

/** Photos that couldn't be read; reported at the end, the rest still converts. */
const failed = [];

/**
 * Converts one original, or returns null if the file is broken.
 * `outRel` is the output folder relative to public/photos, e.g.
 * "portfolio/brands/royale-chain".
 */
async function convert(inputPath, outRel, file, base) {
  try {
    try {
      return await convertOrThrow(inputPath, outRel, file, base);
    } catch (error) {
      // A slightly damaged JPEG that sharp refuses but macOS still opens
      // (e.g. a copy cut short): let macOS re-save it, then convert that.
      const repaired = await repairWithMacOS(inputPath);
      if (!repaired) {
        throw error;
      }
      return await convertOrThrow(inputPath, outRel, file, base, repaired);
    }
  } catch (error) {
    const name = path.relative(srcDir, inputPath);
    failed.push(`${name}: ${error.message.split('\n')[0]}`);
    console.log(`✗ ${name}`);
    return null;
  }
}

async function convertOrThrow(inputPath, outRel, file, base, data) {
  const info = await stat(inputPath);
  const trim = TRIMMED.has(outRel);
  const key = `${outRel}/${base}|${info.size}|${Math.round(info.mtimeMs)}${trim ? '|trim3' : ''}`;
  const widths = widthsFor(outRel);
  const outputs = widths.map((w) => `${outRel}/${base}-${w}.webp`);
  outputs.forEach((o) => expected.add(o));

  const cached = previous.get(key);
  if (
    !force &&
    cached &&
    outputs.every((o) => existsSync(path.join(outDir, o)))
  ) {
    return { ...cached, file };
  }

  // rotate() applies the EXIF orientation, so phone photos stay upright.
  let input = sharp(data ?? inputPath, { failOn: 'none' }).rotate();
  if (trim) {
    input = sharp(await trimScreenshot(input));
  }
  const { width, height, orientation = 1 } = await input.metadata();
  // metadata() reports the stored size, so swap sides for rotated photos.
  const rotated = orientation >= 5;
  const w = rotated ? height : width;
  const h = rotated ? width : height;

  await mkdir(path.join(outDir, outRel), { recursive: true });
  for (const [i, target] of widths.entries()) {
    await input
      .clone()
      .resize({ width: Math.min(target, w), withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(path.join(outDir, outputs[i]));
  }

  // A tiny blurred preview shown while the real photo loads.
  const blur = await input
    .clone()
    .resize({ width: 16 })
    .webp({ quality: 40 })
    .toBuffer();

  const urls = outputs.map((o) => `/photos/${o}`);
  console.log(`✓ ${path.relative(srcDir, inputPath)}`);
  return {
    key,
    file,
    src: urls[1],
    srcLarge: urls[urls.length - 1],
    srcSet: urls
      .map((url, i) => `${url} ${Math.min(widths[i], w)}w`)
      .join(', '),
    width: w,
    height: h,
    blur: `data:image/webp;base64,${blur.toString('base64')}`,
  };
}

/** Output names for a folder's files, unique even if two names slugify alike. */
function baseNames(files) {
  const used = new Set();
  return files.map((file) => {
    const name = slugify(path.parse(file).name) || 'photo';
    let base = name;
    for (let n = 2; used.has(base); n++) {
      base = `${name}-${n}`;
    }
    used.add(base);
    return base;
  });
}

/** Runs `tasks` with a few in parallel; keeps the original order. */
async function pool(tasks, size = Math.max(2, Math.min(4, os.cpus().length))) {
  const results = new Array(tasks.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < tasks.length) {
        const i = next++;
        results[i] = await tasks[i]();
      }
    }),
  );
  return results;
}

// 1. Home page sections: photos-src/<section>/*
const sections = {};
for (const folder of await listDirs(srcDir)) {
  if (folder === PORTFOLIO) {
    continue;
  }
  const files = await listImages(path.join(srcDir, folder));
  if (files.length === 0) {
    continue;
  }
  const bases = baseNames(files);
  sections[folder] = (
    await pool(
      files.map(
        (file, i) => () =>
          convert(path.join(srcDir, folder, file), folder, file, bases[i]),
      ),
    )
  ).filter(Boolean);
}

// 2. Portfolio: photos-src/portfolio/<category>/[<group>/]<album>/*
// Any folder that holds photos is an album; folders in between are groups
// (e.g. brands/catalogue/royale-chain → group "catalogue").
const portfolio = {};
for (const category of PORTFOLIO_CATEGORIES) {
  const categoryDir = path.join(srcDir, PORTFOLIO, category);
  const albums = [];
  const usedSlugs = new Set();

  const walk = async (dir, groups) => {
    for (const folder of await listDirs(dir)) {
      const albumDir = path.join(dir, folder);
      const files = await listImages(albumDir);
      if (files.length > 0) {
        let slug = slugify(folder) || 'album';
        for (let n = 2; usedSlugs.has(slug); n++) {
          slug = `${slugify(folder) || 'album'}-${n}`;
        }
        usedSlugs.add(slug);
        const outRel = `${PORTFOLIO}/${category}/${slug}`;
        const bases = baseNames(files);
        albums.push({
          folder,
          slug,
          group: groups.at(-1) ?? null,
          photos: (
            await pool(
              files.map(
                (file, i) => () =>
                  convert(path.join(albumDir, file), outRel, file, bases[i]),
              ),
            )
          ).filter(Boolean),
        });
      }
      await walk(albumDir, [...groups, folder]);
    }
  };

  await walk(categoryDir, []);
  portfolio[category] = albums;
}

// 3. Remove converted files whose originals are gone.
async function prune(dir) {
  if (!existsSync(dir)) {
    return;
  }
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await prune(full);
      if ((await readdir(full)).length === 0) {
        await rm(full, { recursive: true });
      }
    } else if (
      !expected.has(path.relative(outDir, full).split(path.sep).join('/'))
    ) {
      await rm(full);
    }
  }
}
await prune(outDir);

await writeFile(sectionsManifestPath, `${JSON.stringify(sections, null, 2)}\n`);
await writeFile(
  portfolioManifestPath,
  `${JSON.stringify(portfolio, null, 2)}\n`,
);

const albumCount = Object.values(portfolio).flat().length;
const portfolioPhotos = Object.values(portfolio)
  .flat()
  .reduce((sum, album) => sum + album.photos.length, 0);
console.log(
  `\nDone: ${Object.values(sections).flat().length} section photos, ` +
    `${albumCount} portfolio albums (${portfolioPhotos} photos).`,
);
if (failed.length > 0) {
  console.log(
    `\n⚠ ${failed.length} photo(s) could not be read and were skipped. ` +
      'Re-export or copy them again, then run `pnpm photos`:',
  );
  failed.forEach((line) => console.log(`  - ${line}`));
  process.exitCode = 1;
}
