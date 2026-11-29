import type { APIRoute } from 'astro';
import agency from '../data/inmobiliaria.json';
import raw from '../data/propiedades.json';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL;
  const urls = ['', 'privacidad/', 'creditos/', ...raw.map((p) => `propiedad/${p.id}/`)].map((u) => new URL(`${base}${u}`, agency.siteUrl).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
