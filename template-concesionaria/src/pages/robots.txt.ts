import type { APIRoute } from 'astro';
import dealer from '../data/concesionaria.json';

export const GET: APIRoute = () => {
  const body = dealer.demo
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nDisallow: /admin/\nSitemap: ${new URL('/sitemap.xml', dealer.siteUrl).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
