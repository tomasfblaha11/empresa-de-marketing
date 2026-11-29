import type { APIRoute } from 'astro';
import gym from '../data/gimnasio.json';

export const GET: APIRoute = () => {
  const body = gym.demo ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', gym.siteUrl).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
