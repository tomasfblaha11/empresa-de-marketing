import { t } from '../i18n';

// The shape of a property, shared by the build (Astro pages) and the browser (listing, wheel, admin).
export type Operacion = 'venta' | 'alquiler';
export type Tipo = 'casa' | 'departamento' | 'ph' | 'terreno' | 'local' | 'quinta';
export type Moneda = 'USD' | 'ARS' | 'NZD' | 'AUD';

/** A photo ready to show: a small version for cards and a large one for the gallery. */
export type Foto = { sm: string; lg: string };

export type Propiedad = {
  id: string;
  titulo: string;
  operacion: Operacion;
  tipo: Tipo;
  precio: number;
  moneda: Moneda;
  expensas?: number;
  dormitorios: number;
  banos: number;
  m2Cubiertos: number;
  m2Terreno?: number;
  barrio: string;
  ciudad: string;
  descripcion: string;
  caracteristicas: string[];
  destacada: boolean;
  fotos: string[]; // photo keys in src/assets/propiedades (base data) — empty for ones made in the admin
  img: Foto[]; // resolved photos (filled at build time, or data URLs from the admin)
  publicada: string; // YYYY-MM-DD
  local?: boolean; // created in the admin (demo): only exists in this browser
};

// Labels in the site's language (src/i18n.ts); the keys stay the same in every language.
export const TIPOS: Record<Tipo, string> = t.tipos;
export const OPERACIONES: Record<Operacion, string> = t.operaciones;
