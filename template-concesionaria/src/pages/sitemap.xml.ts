import type { APIRoute } from 'astro';
import dealer from '../data/concesionaria.json';
import raw from '../data/vehiculos.json';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL;
  const urls = ['', 'privacidad/', 'creditos/', ...raw.map((p) => `vehiculo/${p.id}/`)].map((u) => new URL(`${base}${u}`, dealer.siteUrl).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
