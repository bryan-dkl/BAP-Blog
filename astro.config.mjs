// @ts-check
import { existsSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import blogEditor from './integrations/blog-editor.mjs';
import rehypeImageWidth from './src/lib/rehype-image-width.mjs';

function displayFont() {
  const fallbacks = ['Arial Rounded MT Bold', 'system-ui', 'sans-serif'];
  const file = ['woff2', 'woff', 'otf', 'ttf']
    .flatMap((ext) => [`worktalk.${ext}`, `Worktalk.${ext}`, `WorkTalk.${ext}`])
    .map((name) => `./src/assets/fonts/${name}`)
    .find((path) => existsSync(path));
  if (file) {
    return {
      provider: fontProviders.local(),
      name: 'Worktalk',
      cssVariable: '--font-display',
      fallbacks,
      options: { variants: [{ src: [file], weight: 400, style: 'normal' }] },
    };
  }
  return { provider: fontProviders.google(), name: 'Bagel Fat One', cssVariable: '--font-display', fallbacks };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://bryan-dkl.github.io',
  base: process.env.NODE_ENV === 'production' ? '/BAP-Blog' : '/',
  // The editor (/editor/) saves to GitHub on the live site. This integration adds the
  // local version for `npm run dev`, which saves straight into the project folder instead.
  integrations: [blogEditor()],

  // ---------- Image optimisation ----------
  // All pictures (in posts, covers, team photos) are converted to WebP and resized at build time.
  // `constrained` = never wider than needed, with a srcset so each screen gets a fitting size.
  image: {
    layout: 'constrained',
    breakpoints: [480, 728, 1080, 1456], // 728px = width of the post column, 1456px = retina
  },
  // ---------- Fonts ----------
  // Titles use Worktalk. Put the font file in src/assets/fonts/ (worktalk.woff2, .woff, .otf or .ttf)
  // and it's picked up automatically. Until then a similar Google font (Bagel Fat One) is used.
  // Either way the font is served from our own site, and used in CSS as var(--font-display).
  // Body text uses Nunito (var(--font-body)).
  fonts: [
    displayFont(),
    // Rounded body text that fits the game better than the system font.
    {
      provider: fontProviders.google(),
      name: 'Nunito',
      cssVariable: '--font-body',
      weights: [500, 700, 800],
      styles: ['normal'],
      fallbacks: ['ui-rounded', 'system-ui', 'sans-serif'],
    },
  ],
  markdown: {
    // Caps pictures inside posts at the post column width (see the file for details).
    rehypePlugins: [[rehypeImageWidth, { maxWidth: 728 }]],
  },
});
