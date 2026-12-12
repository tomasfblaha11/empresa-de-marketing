// One version of the home page per country we sell to: language, currency, price, how to pay and
// a few country-specific lines. The generic home pages (/ and /es/) let visitors pick a country.
import { planPrices, type Lang, type PlanPrices } from './content';

export type NicheKey = 'gardens' | 'stay' | 'homecare';

export interface Country {
  id: 'au' | 'nz' | 'us' | 'uk' | 'ie' | 'ar' | 'cl' | 'uy';
  lang: Lang;
  hreflang: string; // en-NZ, es-CL...
  path: string;
  flag: string;
  name: { en: string; es: string };
  currencyCode: string;
  // The same three plans in every country (Base, IA, Business; 2026-12-12): a one-off setup plus a
  // monthly fee, each in the country's own currency. Prices are set per country, never converted.
  plans: PlanPrices;
  plansNote?: string; // extra line under the plans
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
    currencyCode: 'GBP', plans: planPrices(['£400', '£55'], ['£700', '£99'], ['£1,600', '£199']),
    title: 'Ceibo Works | Websites for small businesses in the UK',
    description: 'Websites for gardeners, landscapers, B&Bs and holiday cottages in the UK. A website plus a WhatsApp that answers on its own, from £55 a month.',
    pay: 'The setup once, then monthly, by UK bank transfer or by debit or credit card through a secure payment link. Prices in pounds.',
    niches: ['gardens', 'stay', 'homecare'],
    timezones: /^Europe\/(London|Belfast)|GB/,
  },
  {
    id: 'ie', lang: 'en', hreflang: 'en-IE', path: '/ie/', flag: '🇮🇪',
    name: { en: 'Ireland', es: 'Irlanda' },
    currencyCode: 'EUR', plans: planPrices(['€450', '€65'], ['€850', '€119'], ['€1,850', '€239']),
    title: 'Ceibo Works | Websites for small businesses in Ireland',
    description: 'Websites for landscapers, gardeners, B&Bs and holiday homes in Ireland. A website plus a WhatsApp that answers on its own, from €65 a month.',
    pay: 'The setup once, then monthly, by SEPA bank transfer or by debit or credit card through a secure payment link. Prices in euro.',
    niches: ['gardens', 'stay', 'homecare'],
    timezones: /^Europe\/Dublin/,
  },
  {
    id: 'au', lang: 'en', hreflang: 'en-AU', path: '/au/', flag: '🇦🇺',
    name: { en: 'Australia', es: 'Australia' },
    currencyCode: 'AUD', plans: planPrices(['A$900', 'A$120'], ['A$1,600', 'A$220'], ['A$3,500', 'A$450']),
    title: 'Ceibo Works | Websites for small businesses in Australia',
    description: 'Websites for landscapers, B&Bs, guest houses and holiday homes in Australia. A website plus a WhatsApp that answers on its own, from A$120 a month.',
    pay: 'The setup once, then monthly, by Australian bank transfer or by debit or credit card through a secure payment link. Prices in Australian dollars.',
    niches: ['stay', 'gardens', 'homecare'],
    timezones: /^Australia\//,
  },
  {
    id: 'nz', lang: 'en', hreflang: 'en-NZ', path: '/nz/', flag: '🇳🇿',
    name: { en: 'New Zealand', es: 'Nueva Zelanda' },
    currencyCode: 'NZD', plans: planPrices(['NZ$900', 'NZ$120'], ['NZ$1,600', 'NZ$220'], ['NZ$3,500', 'NZ$450']),
    title: 'Ceibo Works | Websites for small businesses in New Zealand',
    description: 'Websites for landscapers, property caretakers and holiday homes in New Zealand. A website plus a WhatsApp that answers on its own, from NZ$120 a month.',
    pay: 'The setup once, then monthly, by debit or credit card through a secure payment link, or with PayPal. Prices in New Zealand dollars.',
    niches: ['gardens', 'homecare', 'stay'],
    timezones: /^Pacific\/(Auckland|Chatham)|^NZ/,
  },
  {
    id: 'us', lang: 'en', hreflang: 'en-US', path: '/us/', flag: '🇺🇸',
    name: { en: 'United States', es: 'Estados Unidos' },
    currencyCode: 'USD', plans: planPrices(['US$500', 'US$69'], ['US$900', 'US$129'], ['US$1,900', 'US$259']),
    title: 'Ceibo Works | Websites for small businesses in the US',
    description: 'Websites for home watch services, landscapers, cabins and B&Bs in the United States. A website plus a WhatsApp that answers on its own, from US$69 a month.',
    pay: 'The setup once, then monthly, by bank transfer (ACH) or by debit or credit card through a secure payment link, or with PayPal. Prices in US dollars.',
    niches: ['homecare', 'stay', 'gardens'],
    timezones: /^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana|Kentucky|North_Dakota|Menominee)|^Pacific\/Honolulu|^US\//,
  },
  {
    id: 'uy', lang: 'es', hreflang: 'es-UY', path: '/es/uy/', flag: '🇺🇾',
    name: { en: 'Uruguay', es: 'Uruguay' },
    currencyCode: 'USD', plans: planPrices(['US$250', 'US$60'], ['US$450', 'US$110'], ['US$1.100', 'US$200']),
    title: 'Ceibo Works | Páginas web para negocios pequeños en Uruguay',
    description: 'Páginas web para posadas, cabañas, estancias e inmobiliarias de Uruguay. Web + WhatsApp que responde solo, desde US$60 al mes.',
    pay: 'En dólares: la implementación una vez y después todos los meses, con tarjeta de débito o crédito por un link de pago seguro, o con PayPal.',
    niches: ['stay', 'homecare', 'gardens'],
    timezones: /^America\/Montevideo/,
  },
  {
    id: 'cl', lang: 'es', hreflang: 'es-CL', path: '/es/cl/', flag: '🇨🇱',
    name: { en: 'Chile', es: 'Chile' },
    currencyCode: 'USD', plans: planPrices(['US$250', 'US$60'], ['US$450', 'US$110'], ['US$1.200', 'US$220']),
    title: 'Ceibo Works | Páginas web para negocios pequeños en Chile',
    description: 'Páginas web para cabañas, hostales, lodges y pymes de Chile. Web + WhatsApp que responde solo, desde US$60 al mes.',
    pay: 'En dólares: la implementación una vez y después todos los meses, con tarjeta de crédito o débito por un link de pago seguro, o con PayPal.',
    niches: ['stay', 'gardens', 'homecare'],
    timezones: /^America\/(Santiago|Punta_Arenas)|^Pacific\/Easter|^Chile/,
  },
  {
    id: 'ar', lang: 'es', hreflang: 'es-AR', path: '/es/ar/', flag: '🇦🇷',
    name: { en: 'Argentina', es: 'Argentina' },
    currencyCode: 'USD',
    plans: planPrices(['US$200', 'US$50'], ['US$350', 'US$90'], ['US$900', 'US$180']),
    plansNote: 'Precios en dólares, exclusivos para negocios de Argentina.',
    title: 'Ceibo Works | Webs y WhatsApp automático para negocios de Argentina',
    description: 'Webs a medida y WhatsApp automático para inmobiliarias, concesionarias, gimnasios, hoteles y empresas de servicios de Argentina. Web + WhatsApp que responde solo, desde US$50 por mes.',
    pay: 'Cotizamos en dólares. Pagás la implementación una vez y después todos los meses, por transferencia bancaria o Mercado Pago, en dólares o en pesos al cambio del día.',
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
