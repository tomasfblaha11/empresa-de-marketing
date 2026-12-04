// One version of the home page per country we sell to: language, currency, price, how to pay and
// a few country-specific lines. The generic home pages (/ and /es/) let visitors pick a country.
import type { Lang } from './content';

export type NicheKey = 'gardens' | 'stay' | 'homecare';

export interface Country {
  id: 'au' | 'nz' | 'us' | 'uk' | 'ie' | 'ar' | 'cl' | 'uy';
  lang: Lang;
  hreflang: string; // en-NZ, es-CL...
  path: string;
  flag: string;
  name: { en: string; es: string };
  currencyCode: string;
  // The same three plans in every country, each in its own currency (approved 2026-12-04).
  // No setup fee in any plan. Prices are set per country, never converted from another one.
  plans: { essential: string; business: string; professional: string };
  plansNote?: string; // extra line under the plans (Argentina: pesos only for Argentina)
  title: string;
  description: string;
  pay: string; // how clients in this country pay
  niches: NicheKey[]; // what we offer here, most relevant first
  timezones: RegExp; // used to suggest the country on the first visit
}

export const countries: Country[] = [
  {
    id: 'uk', lang: 'en', hreflang: 'en-GB', path: '/uk/', flag: '🇬🇧',
    name: { en: 'United Kingdom', es: 'Reino Unido' },
    currencyCode: 'GBP', plans: { essential: '£49', business: '£89', professional: '£149' },
    title: 'Ceibo Works | Websites for small businesses in the UK',
    description: 'Websites for gardeners, landscapers, B&Bs and holiday cottages in the UK. Three plans from £49 a month, with no setup fee and no long contract.',
    pay: 'Monthly, by UK bank transfer or by debit or credit card through a secure payment link. Prices in pounds.',
    niches: ['gardens', 'stay', 'homecare'],
    timezones: /^Europe\/(London|Belfast)|GB/,
  },
  {
    id: 'ie', lang: 'en', hreflang: 'en-IE', path: '/ie/', flag: '🇮🇪',
    name: { en: 'Ireland', es: 'Irlanda' },
    currencyCode: 'EUR', plans: { essential: '€55', business: '€99', professional: '€169' },
    title: 'Ceibo Works | Websites for small businesses in Ireland',
    description: 'Websites for landscapers, gardeners, B&Bs and holiday homes in Ireland. Three plans from €55 a month, with no setup fee and no long contract.',
    pay: 'Monthly, by SEPA bank transfer or by debit or credit card through a secure payment link. Prices in euro.',
    niches: ['gardens', 'stay', 'homecare'],
    timezones: /^Europe\/Dublin/,
  },
  {
    id: 'au', lang: 'en', hreflang: 'en-AU', path: '/au/', flag: '🇦🇺',
    name: { en: 'Australia', es: 'Australia' },
    currencyCode: 'AUD', plans: { essential: 'A$79', business: 'A$139', professional: 'A$249' },
    title: 'Ceibo Works | Websites for small businesses in Australia',
    description: 'Websites for landscapers, B&Bs, guest houses and holiday homes in Australia. Three plans from A$79 a month, with no setup fee and no long contract.',
    pay: 'Monthly, by Australian bank transfer or by debit or credit card through a secure payment link. Prices in Australian dollars.',
    niches: ['stay', 'gardens', 'homecare'],
    timezones: /^Australia\//,
  },
  {
    id: 'nz', lang: 'en', hreflang: 'en-NZ', path: '/nz/', flag: '🇳🇿',
    name: { en: 'New Zealand', es: 'Nueva Zelanda' },
    currencyCode: 'NZD', plans: { essential: 'NZ$79', business: 'NZ$139', professional: 'NZ$249' },
    title: 'Ceibo Works | Websites for small businesses in New Zealand',
    description: 'Websites for landscapers, property caretakers and holiday homes in New Zealand. Three plans from NZ$79 a month, with no setup fee and no long contract.',
    pay: 'Monthly, by debit or credit card through a secure payment link, or with PayPal. Prices in New Zealand dollars.',
    niches: ['gardens', 'homecare', 'stay'],
    timezones: /^Pacific\/(Auckland|Chatham)|^NZ/,
  },
  {
    id: 'us', lang: 'en', hreflang: 'en-US', path: '/us/', flag: '🇺🇸',
    name: { en: 'United States', es: 'Estados Unidos' },
    currencyCode: 'USD', plans: { essential: 'US$79', business: 'US$129', professional: 'US$179' },
    title: 'Ceibo Works | Websites for small businesses in the US',
    description: 'Websites for home watch services, landscapers, cabins and B&Bs in the United States. Three plans from US$79 a month, with no setup fee and no long contract.',
    pay: 'Monthly, by bank transfer (ACH) or by debit or credit card through a secure payment link, or with PayPal. Prices in US dollars.',
    niches: ['homecare', 'stay', 'gardens'],
    timezones: /^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana|Kentucky|North_Dakota|Menominee)|^Pacific\/Honolulu|^US\//,
  },
  {
    id: 'uy', lang: 'es', hreflang: 'es-UY', path: '/es/uy/', flag: '🇺🇾',
    name: { en: 'Uruguay', es: 'Uruguay' },
    currencyCode: 'USD', plans: { essential: 'US$49', business: 'US$79', professional: 'US$119' },
    title: 'Ceibo Works | Páginas web para negocios pequeños en Uruguay',
    description: 'Páginas web para posadas, cabañas, estancias e inmobiliarias de Uruguay. Tres planes desde US$49 al mes, sin costo de alta ni contrato largo.',
    pay: 'En dólares, todos los meses, con tarjeta de débito o crédito por un link de pago seguro, o con PayPal.',
    niches: ['stay', 'homecare', 'gardens'],
    timezones: /^America\/Montevideo/,
  },
  {
    id: 'cl', lang: 'es', hreflang: 'es-CL', path: '/es/cl/', flag: '🇨🇱',
    name: { en: 'Chile', es: 'Chile' },
    currencyCode: 'USD', plans: { essential: 'US$49', business: 'US$79', professional: 'US$119' },
    title: 'Ceibo Works | Páginas web para negocios pequeños en Chile',
    description: 'Páginas web para cabañas, hostales, lodges y pymes de Chile. Tres planes desde US$49 al mes, sin costo de alta ni contrato largo.',
    pay: 'En dólares, todos los meses, con tarjeta de crédito o débito por un link de pago seguro, o con PayPal.',
    niches: ['stay', 'gardens', 'homecare'],
    timezones: /^America\/(Santiago|Punta_Arenas)|^Pacific\/Easter|^Chile/,
  },
  {
    id: 'ar', lang: 'es', hreflang: 'es-AR', path: '/es/ar/', flag: '🇦🇷',
    name: { en: 'Argentina', es: 'Argentina' },
    currencyCode: 'ARS',
    plans: { essential: 'ARS 59.900', business: 'ARS 99.900', professional: 'ARS 149.900' },
    plansNote: 'Precios en pesos, exclusivos para negocios de Argentina.',
    title: 'Ceibo Works | Páginas web por suscripción mensual en Argentina',
    description: 'Webs profesionales a medida para inmobiliarias, concesionarias, gimnasios, hoteles y empresas de servicios de Argentina. Planes desde ARS 59.900 por mes, sin costo de alta.',
    pay: 'En pesos, todos los meses, por transferencia bancaria o Mercado Pago.',
    niches: ['stay', 'gardens', 'homecare'],
    timezones: /^America\/(Argentina|Buenos_Aires|Cordoba|Mendoza|Catamarca|Jujuy)/,
  },
];

export const byId = Object.fromEntries(countries.map((c) => [c.id, c])) as Record<Country['id'], Country>;

// Labels for the "what kind of business?" chips and the wheel reorder (?for=...).
export const nicheLabels: Record<NicheKey, { en: string; es: string; sample: 'paving' | 'housecare' | 'rental' }> = {
  gardens: { en: 'Gardens and paving', es: 'Jardines y paisajismo', sample: 'paving' },
  stay: { en: 'Cottages, cabins and B&Bs', es: 'Cabañas y alojamientos', sample: 'rental' },
  homecare: { en: 'Home care and home watch', es: 'Cuidado de casas', sample: 'housecare' },
};
