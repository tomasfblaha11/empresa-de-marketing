// @ts-check
import { defineConfig } from 'astro/config';
import dealer from './src/data/concesionaria.json' with { type: 'json' };

export default defineConfig({
  site: dealer.siteUrl,
  base: process.env.SITE_BASE || '/',
  outDir: process.env.SITE_OUT_DIR || './dist',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
});
