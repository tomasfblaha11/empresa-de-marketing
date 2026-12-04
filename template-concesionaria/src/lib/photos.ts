// Build time: turns the photo keys in vehiculos.json into optimized images (WebP) for cards and gallery.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import raw from '../data/vehiculos.json';
import type { Vehiculo, Foto } from './types';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/vehiculos/*.{jpg,jpeg,png}', { eager: true });
const byKey = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.(jpe?g|png)$/, ''), mod.default]),
);

export function photo(key: string): ImageMetadata {
  const m = byKey[key];
  if (!m) throw new Error(`Missing photo "${key}" in src/assets/vehiculos`);
  return m;
}

async function foto(key: string): Promise<Foto> {
  const src = photo(key);
  const [sm, lg] = await Promise.all([
    getImage({ src, width: 800, height: 533, fit: 'cover', format: 'webp', quality: 70 }),
    getImage({ src, width: 1600, height: 1067, fit: 'cover', format: 'webp', quality: 70 }),
  ]);
  return { sm: sm.src, lg: lg.src };
}

let cache: Promise<Vehiculo[]> | undefined;
/** Every vehicle with its photos resolved, newest listing first. */
export function vehiculos(): Promise<Vehiculo[]> {
  cache ??= Promise.all(
    (raw as Omit<Vehiculo, 'img'>[]).map(async (v) => ({ ...v, img: await Promise.all(v.fotos.map(foto)) }) as Vehiculo),
  ).then((all) => all.sort((a, b) => b.publicada.localeCompare(a.publicada)));
  return cache;
}
