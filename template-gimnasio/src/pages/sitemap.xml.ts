import type { APIRoute } from 'astro';
import gym from '../data/gimnasio.json';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL;
  const urls = ['', 'privacidad/', 'creditos/'].map((u) => new URL(`${base}${u}`, gym.siteUrl).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
