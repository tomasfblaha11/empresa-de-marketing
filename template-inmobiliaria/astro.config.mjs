// @ts-check
import { defineConfig } from 'astro/config';
import agency from './src/data/inmobiliaria.json' with { type: 'json' };

export default defineConfig({
  site: agency.siteUrl,
  base: process.env.SITE_BASE || '/',
  outDir: process.env.SITE_OUT_DIR || './dist',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
});
