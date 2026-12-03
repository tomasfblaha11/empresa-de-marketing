import { defineConfig, devices } from '@playwright/test';

// Browser tests for the agency site. Run after `npx astro build` (they serve ./dist).
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4321',
  },
  webServer: { command: 'node scripts/serve-dist.mjs', url: 'http://localhost:4321', reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
