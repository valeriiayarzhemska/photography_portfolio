# Original photos

Drop your full-size photos (JPG, PNG, WEBP, TIFF; HEIC is not supported, so export to JPG first) into these folders.

## Home page

| Folder | Where it shows up |
|---|---|
| `hero/` | The background of the first screen (full width on computers, on top of the text on phones). Only the **first** file (by name) is used. A wide photo with the person on the right and calm space on the left (for the text) works best. |
| `about/` | The "About" block. The first 3 photos are used (1 big + 2 small). |
| `individual/` | Slider of the "Personal shoot" service |
| `tests/` | Slider of the "Model tests" service |
| `catalog/` | Slider of the "Catalog" service |
| `lookbook/` | Slider of the "Lookbook / Campaign" service |
| `turnkey/` | Slider of the "Full production" block with the stylist |
| `reviews/` | The "Reviews" block: screenshots of client messages, shown as cards. All files are used; crop each to just the message. |

Files are sorted by name, so name them `01.jpg`, `02.jpg`, … to control the order.

## Portfolio

```
portfolio/
  brands/
    catalogue/          ← a group (shown as a section: "Catalog")
      royale-chain/     ← an album: any folder with photos in it
    lookbok-campaign/
      starchak/
  tests/
    anna/               ← albums can also sit right in the category
  personal/
    Margo/
```

- The album title is the folder name without a trailing number: `anastasiia1` → "Anastasiia". In `brands` every word is capitalized and `-` becomes a space: `eter-philosophy1` → "Eter Philosophy".
- Order of albums, covers, order of photos and custom titles are set in `src/content/portfolio.config.ts`. By default albums go alphabetically, photos by file name, and the cover is the first photo.

## Then run

```bash
pnpm photos
```

The script makes three WEBP sizes (480, 960 and 1600 px wide) plus a tiny blurred preview in `public/photos/`, and updates `src/content/photos.generated.json` and `src/content/portfolio.generated.json`. Commit all of them.

Photos that haven't changed since the last run are skipped, so adding a few files takes seconds. Removed or renamed originals are cleaned out of `public/photos/` too. `pnpm photos --force` converts everything again.

Wait until copying into this folder has finished before running it. A slightly damaged JPEG that macOS still opens is re-saved with macOS's `sips` and converted anyway. A file that can't be read at all is skipped, listed at the end of the output, and the command exits with an error: export or copy that photo again and re-run.

The originals in this folder are **not** committed (see `.gitignore`), so keep your own backup.
