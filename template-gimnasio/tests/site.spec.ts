import { test, expect } from '@playwright/test';
import gym from '../src/data/gimnasio.json' with { type: 'json' };
import horario from '../src/data/horario.json' with { type: 'json' };

test('home shows the gym, today and the plans', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(gym.nombre);
  await expect(page.locator('[data-today-day]')).toContainText('Hoy');
  await expect(page.locator('.plan')).toHaveCount(3);
  expect(errors).toEqual([]);
});

test('timetable: filter by activity and open a class', async ({ page }) => {
  await page.goto('/#clases');
  await page.locator('.chip[data-filter="spinning"]').click();
  const visible = page.locator('.slot:visible');
  const dimmed = await visible.evaluateAll((els) => els.filter((e) => e.classList.contains('is-dim')).length);
  const spinning = await visible.evaluateAll((els) => els.filter((e) => (e as HTMLElement).dataset.act === 'spinning').length);
  expect(spinning).toBeGreaterThan(0);
  expect(dimmed).toBeGreaterThan(0);
  await page.locator('.slot[data-act="spinning"]:visible').first().click();
  await expect(page.locator('[data-dialog]')).toBeVisible();
  await expect(page.locator('[data-d-title]')).toHaveText('Spinning');
  await expect(page.locator('[data-d-wa]')).toHaveAttribute('href', /wa\.me/);
});

test('every class in the data is on the page', async ({ page }) => {
  await page.goto('/');
  // Each class appears once in the week grid (desktop) and once in the day lists (phones).
  await expect(page.locator('.slot')).toHaveCount(horario.length * 2);
});
