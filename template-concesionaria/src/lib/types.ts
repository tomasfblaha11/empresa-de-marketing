import { t } from '../i18n';

// The shape of a vehicle, shared by the build (Astro pages) and the browser (listing, wheel, admin).
export type Condicion = '0km' | 'usado';
export type Tipo = 'hatchback' | 'sedan' | 'suv' | 'pickup' | 'utilitario';
export type Combustible = 'nafta' | 'diesel' | 'gnc' | 'hibrido' | 'electrico';
export type Transmision = 'manual' | 'automatica';
export type Moneda = 'ARS' | 'USD' | 'CLP' | 'UYU' | 'NZD' | 'AUD';

/** A photo ready to show: a small version for cards and a large one for the gallery. */
export type Foto = { sm: string; lg: string };

export type Vehiculo = {
  id: string;
  marca: string;
  modelo: string;
  version: string;
  anio: number;
  km: number;
  condicion: Condicion;
  tipo: Tipo;
  combustible: Combustible;
  transmision: Transmision;
  precio: number;
  moneda: Moneda;
  color: string;
  puertas: number;
  descripcion: string;
  equipamiento: string[];
  financiacion: boolean; // the dealer offers finance for this one
  permuta: boolean; // the dealer takes a used car as part payment
  destacada: boolean;
  fotos: string[]; // photo keys in src/assets/vehiculos (base data) — empty for ones made in the admin
  img: Foto[]; // resolved photos (filled at build time, or data URLs from the admin)
  publicada: string; // YYYY-MM-DD
  local?: boolean; // created in the admin (demo): only exists in this browser
};

// Labels in the site's language (src/i18n.ts); the keys stay the same in every language.
export const TIPOS: Record<Tipo, string> = t.tipos;
export const CONDICIONES: Record<Condicion, string> = t.condiciones;
export const COMBUSTIBLES: Record<Combustible, string> = t.combustibles;
export const TRANSMISIONES: Record<Transmision, string> = t.transmisiones;

/** "Fiat Cronos" — the name people search for. */
export const nombre = (v: Pick<Vehiculo, 'marca' | 'modelo'>) => `${v.marca} ${v.modelo}`;
/** "Fiat Cronos 1.3 Drive" — the full title of a listing. */
export const titulo = (v: Pick<Vehiculo, 'marca' | 'modelo' | 'version'>) => `${nombre(v)}${v.version ? ` ${v.version}` : ''}`;
