// Brand assets (food icons, Gulzilla illustrations, ...) live in src/assets/brand/.
// Look them up by name: brandAsset('donut') finds donut.png / donut.svg / Donut.PNG / ...
// A real image (png, webp, jpg) wins over the .svg placeholder with the same name,
// so you can drop in the final asset without touching the code.
import type { ImageMetadata } from 'astro';
import type { Pillar } from '../data/taxonomy';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/brand/*.{svg,png,webp,jpg,jpeg,avif,SVG,PNG,WEBP,JPG,JPEG}',
  { eager: true },
);

export function brandAsset(name: string): ImageMetadata | undefined {
  const matches = Object.entries(files).filter(
    ([path]) => path.split('/').pop()!.replace(/\.[^.]+$/, '').toLowerCase() === name.toLowerCase(),
  );
  return (matches.find(([path]) => !/\.svg$/i.test(path)) ?? matches[0])?.[1].default;
}

/** The four foods from the game, in the order of the stations. */
export const FOODS = ['waffle', 'donut', 'pickle', 'pizza'] as const;

/** Every pillar gets its own food from the game. */
export const PILLAR_FOOD: Record<Pillar, (typeof FOODS)[number]> = {
  development: 'pickle',
  ux: 'donut',
  design: 'pizza',
};
