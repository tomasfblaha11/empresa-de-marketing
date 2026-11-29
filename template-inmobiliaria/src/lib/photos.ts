// Build time: turns the photo keys in propiedades.json into optimized images (WebP) for cards and gallery.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import raw from '../data/propiedades.json';
import type { Propiedad, Foto } from './types';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/propiedades/*.{jpg,jpeg,png}', { eager: true });
const byKey = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.(jpe?g|png)$/, ''), mod.default]),
);

export function photo(key: string): ImageMetadata {
  const m = byKey[key];
  if (!m) throw new Error(`Missing photo "${key}" in src/assets/propiedades`);
  return m;
}

async function foto(key: string): Promise<Foto> {
  const src = photo(key);
  const [sm, lg] = await Promise.all([
    getImage({ src, width: 640, height: 480, fit: 'cover', format: 'webp', quality: 72 }),
    getImage({ src, width: 1600, height: 1067, fit: 'cover', format: 'webp', quality: 76 }),
  ]);
  return { sm: sm.src, lg: lg.src };
}

let cache: Promise<Propiedad[]> | undefined;
/** Every property with its photos resolved, newest first. */
export function propiedades(): Promise<Propiedad[]> {
  cache ??= Promise.all(
    (raw as Omit<Propiedad, 'img'>[]).map(async (p) => ({ ...p, img: await Promise.all(p.fotos.map(foto)) }) as Propiedad),
  ).then((all) => all.sort((a, b) => b.publicada.localeCompare(a.publicada)));
  return cache;
}
