import type { APIRoute } from 'astro';
import agency from '../data/inmobiliaria.json';

export const GET: APIRoute = () => {
  const body = agency.demo
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nDisallow: /admin/\nSitemap: ${new URL('/sitemap.xml', agency.siteUrl).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
