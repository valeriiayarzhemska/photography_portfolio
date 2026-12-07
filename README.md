# Valeriia Yarzhemska — Photography Portfolio

A bilingual (Ukrainian / English) portfolio and booking site for my photography work: catalogs, lookbooks and campaigns for fashion brands, model tests and personal shoots in Khmelnytskyi, Lviv, Kyiv and Warsaw.

> 📸 It's a static Next.js site hosted for free on Cloudflare (a Worker with static assets). There's no server and no database, and it costs nothing to run.

<!-- TODO: add screenshots once real photos are in: docs/screenshots/desktop.jpg, docs/screenshots/mobile.jpg -->

## Features

| Area | What it does |
|---|---|
| **Two languages** | `/uk/` and `/en/` with typed dictionaries. The root URL `/` picks a language from the browser. A language switch sits in the header |
| **Services & pricing** | Four services with what's included and what isn't, timing and payment terms, plus an "other shoots" block for custom requests. A **city switch** (Khmelnytskyi / other cities incl. Warsaw, the default) swaps every price live |
| **Portfolio** | `/portfolio/` with Brands, Tests and Personal sections (also a dropdown in the header). Albums come straight from folders. Covers and photos form a grid without empty spaces (`src/lib/tiles.ts`): 2–4 columns, verticals take one column and horizontals two; a vertical is never left alone in a row (the next vertical moves up instead), so the on-screen order can differ slightly from the album order, and the viewer follows it. An album opens as a gallery with a full-screen viewer: swipe, arrow keys, thumbnails, shareable `#photo-N` links, and the Back button closes it |
| **Photo sliders** | One per service, plus one for full production. Built on native scroll-snap (swipe on phones, arrows and keyboard on desktop) with no slider library |
| **Full production block** | Turnkey lookbook and catalog production together with a stylist |
| **SEO** | Per-locale metadata, canonical + `hreflang` alternates, JPEG link previews per page (`/og/*.jpg`, built from the covers), `sitemap.xml` with images, `robots.txt`, web manifest, `favicon.ico` and PNG icons with the initials "VY" in the logo font (src/lib/icon.tsx), JSON-LD: `WebSite`, `Person`, `ProfessionalService` with offers and `FAQPage` on the home page; `BreadcrumbList`, `CollectionPage` and `ImageGallery` (every photo credited to the photographer) on portfolio pages. Empty categories and the language picker at `/` are `noindex` |
| **Photo pipeline** | `pnpm photos` turns full-size originals into 480, 960 and 1600 px WEBP files (plus 2560 px for the hero) plus a tiny blurred preview, and writes typed manifests. It's incremental: unchanged photos are skipped |
| **Accessibility** | Semantic landmarks, keyboard-friendly slider, menu, dropdown and photo grids (arrow keys), a native `<dialog>` viewer, visible focus, `prefers-reduced-motion`, ARIA roles on the carousel and city switch |
| **Performance** | Static HTML, responsive `srcset` sizes, lazy loading, blurred previews and fixed aspect ratios (no layout shift) |
| **Graceful empty state** | Until photos are added, neutral placeholders keep the layout intact |

## Tech stack

- **Next.js 16** (App Router, `output: 'export'`) + **React 19** + **TypeScript**
- **Tailwind CSS 4** with design tokens in CSS `@theme`
- **next/font**: Unbounded and Manrope, self-hosted at build time with Cyrillic subsets
- **sharp** for the image pipeline
- ESLint (`eslint-config-next`) and Prettier (sorted imports, Tailwind class order)
- **Cloudflare Workers** (static assets) for hosting

## Project structure

```
src/
  app/
    [locale]/        # root layout + home page, statically generated for uk/en
      portfolio/     # overview, [category]/ and [category]/[album]/ pages
    (root)/          # "/": picks a language and redirects
    og.png/          # static Open Graph image (ImageResponse)
    global-not-found.tsx, sitemap.ts, robots.ts, globals.css, fonts.ts
  components/        # Header, Hero, About, Services, Slider, Turnkey, Process, Faq, Contact, Footer…
    portfolio/       # AlbumGrid, AlbumGallery (viewer), PortfolioTabs, KeyboardGrid…
  content/           # uk.ts / en.ts dictionaries (all copy & prices), types.ts,
                     # portfolio.config.ts (album order, covers, titles), *.generated.json
  config/site.ts     # contacts, links, logo text, Search Console code
  lib/               # i18n, SEO helpers (metadata + JSON-LD), photos, portfolio data
scripts/
  optimize-photos.mjs
photos-src/          # original photos (git-ignored): home page sections + portfolio/
docs/                # DESIGN.md, DEPLOY.md
```

## Getting started

You need **Node 24** and **pnpm** (`corepack enable`).

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

| Script | What it does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Static export to `out/` |
| `pnpm start` | Serve `out/` locally |
| `pnpm photos` | Optimize photos from `photos-src/` into `public/photos/` |
| `pnpm lint` / `pnpm typecheck` | ESLint / TypeScript |
| `pnpm format` | Prettier |

Copy `.env.example` to `.env.local` if you want production-like canonical URLs locally.

## Editing content

- **Copy and prices** live in `src/content/uk.ts` and `src/content/en.ts`. Both follow one `Dictionary` type, so TypeScript flags a missing translation.
- **Contacts and links** live in `src/config/site.ts`. Each price has a `home` (Khmelnytskyi) and an `other` (other cities) value in the dictionaries.
- **Photos**: see [photos-src/README.md](photos-src/README.md).
- **Portfolio order, covers and titles** live in `src/content/portfolio.config.ts`. Albums are named by folder; the file explains every option.

## Deployment

The site is plain static files, so it never sleeps and needs no paid plan. Step by step (in Ukrainian): [docs/DEPLOY.md](docs/DEPLOY.md).

In short: a Cloudflare Worker with static assets (`wrangler.jsonc` serves `out/`), connected to this repo. Build command `pnpm build`, deploy command `npx wrangler deploy`, build variables `NODE_VERSION=24` and `PNPM_VERSION=11.23.0`. Every push to `main` redeploys. Live at https://photographer.valeriia-yarzhemska.workers.dev.

## Design

The visual direction (monochrome, bold uppercase display type, thin rules, vertical photos) and the layout decisions are described in [docs/DESIGN.md](docs/DESIGN.md).

## Rights

All photographs and texts © Valeriia Yarzhemska. All rights reserved: please don't reuse them. The code is public for reference.
