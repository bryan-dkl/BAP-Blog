# Brand assets

The site looks up images in this folder by name (capitals don't matter). A real image (`.png`, `.webp`, `.jpg`)
wins over an `.svg` with the same name, so you can replace an asset by dropping in a new file.

| file | used for |
|------|----------|
| `Waffle.png`, `Donut.png`, `Pickle.png`, `Pizza.png` | food icons: pillar tags, filters, footer, Team page, posts without a cover |
| `pattern.png` | food silhouettes in the page background (used from `src/styles/global.css`) |
| `gulzilla-logo.png` | logo in the header |
| `gulzilla-game-over.png` | shown when a search has no results |

Pillars and foods: Development = pickle, UX = donut, Design = pizza (see `src/lib/brand.ts`).

The `.svg` files (donut, pickle, pizza, waffle, pattern) were placeholders and aren't used anymore, you can delete them.
