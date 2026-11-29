// Build time: photos from src/assets/fotos as optimized WebP in two sizes.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.{jpg,jpeg,png}', { eager: true });
const byKey = Object.fromEntries(Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.\w+$/, ''), m.default]));

export async function foto(key: string, width = 900, height = 640) {
  const src = byKey[key];
  if (!src) throw new Error(`Missing photo "${key}" in src/assets/fotos`);
  const img = await getImage({ src, width, height, fit: 'cover', format: 'webp', quality: 74 });
  return { src: img.src, width, height };
}
