import { test, expect } from '@playwright/test';
import gym from '../src/data/gimnasio.json' with { type: 'json' };
import horario from '../src/data/horario.json' with { type: 'json' };

test('home shows the gym, today and the plans', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(gym.nombre);
  await expect(page.locator('[data-today]')).toBeVisible();
  await expect(page.locator('.plan')).toHaveCount(3);
  expect(errors).toEqual([]);
});

test('calendar: every class is there, highlight one and open its panel', async ({ page }) => {
  await page.goto('/#clases');
  await expect(page.locator('.cls')).toHaveCount(horario.length);
  await page.locator('[data-filter="spinning"]').click();
  await expect(page.locator('.cls.is-dim').first()).toBeAttached();
  await expect(page.locator('.cls[data-act="spinning"].is-dim')).toHaveCount(0);
  await page.locator('.cls[data-act="spinning"]').first().click();
  await expect(page.locator('[data-sheet]')).toBeVisible();
  await expect(page.locator('[data-s-title]')).toHaveText('Spinning');
  await expect(page.locator('[data-s-wa]')).toHaveAttribute('href', /wa\.me/);
});

test('classes fit inside the calendar hours', async () => {
  const { desde, hasta } = gym.grilla;
  for (const c of horario) {
    const [h, m] = c.hora.split(':').map(Number);
    expect(h + m / 60).toBeGreaterThanOrEqual(desde);
    expect(h + m / 60).toBeLessThan(hasta);
  }
});
