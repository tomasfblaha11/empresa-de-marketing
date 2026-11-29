// @ts-check
import { defineConfig } from 'astro/config';
import gym from './src/data/gimnasio.json' with { type: 'json' };

export default defineConfig({
  site: gym.siteUrl,
  base: process.env.SITE_BASE || '/',
  outDir: process.env.SITE_OUT_DIR || './dist',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
});
