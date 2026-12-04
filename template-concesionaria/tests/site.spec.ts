import { test, expect } from '@playwright/test';
import dealer from '../src/data/concesionaria.json' with { type: 'json' };
import cars from '../src/data/vehiculos.json' with { type: 'json' };

// Reads the active sheets, so the same tests cover every language and demo (scripts/use-demo.mjs).
const first = cars[0];
const usados = cars.filter((v) => v.condicion === 'usado').length;

test('home: wheel, listing and filters', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(dealer.nombre);
  await expect(page.locator('.w-item').first()).toBeVisible();
  await expect(page.locator('[data-grid] .card')).toHaveCount(cars.length);
  await page.locator('[data-filters] label:has(input[name="cond"][value="usado"])').click();
  await expect(page.locator('[data-grid] .card')).toHaveCount(usados);
  await expect(page.locator('[data-grid] .card .tag-0km')).toHaveCount(0);
  await expect(page).toHaveURL(/cond=usado/);
});

test('quick search filters by make', async ({ page }) => {
  await page.goto('/');
  await page.selectOption('[data-quick-search] select[name="marca"]', first.marca);
  await page.click('[data-quick-search] button[type=submit]');
  await expect(page).toHaveURL(new RegExp(`marca=${encodeURIComponent(first.marca)}`));
  const n = cars.filter((v) => v.marca === first.marca).length;
  await expect(page.locator('[data-grid] .card')).toHaveCount(n);
});

test('car page has gallery, price, specs and a contact button', async ({ page }) => {
  await page.goto(`/vehiculo/${first.id}/`);
  await expect(page.locator('h1')).toContainText(first.modelo);
  await expect(page.locator('.detail-price')).toContainText(/\d/);
  await expect(page.locator('.specs dt')).not.toHaveCount(0);
  await expect(page.locator('.detail-info > a.btn')).toHaveAttribute('href', dealer.whatsapp ? /wa\.me/ : /^mailto:/);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').last().textContent()) ?? '{}');
  expect(ld['@type']).toBe('Car');
});

test('admin (demo): add a car and see it on the site', async ({ page }) => {
  await page.goto('/admin/');
  await page.fill('input[name=pin]', '1234');
  await page.click('[data-gate-form] button[type=submit]');
  await page.click('[data-new]');
  await page.fill('input[name=marca]', 'Marca de prueba');
  await page.fill('input[name=modelo]', 'Modelo X');
  await page.fill('input[name=precio]', '5000000');
  await page.click('button[value=save]');
  await expect(page.locator('.a-row')).toHaveCount(cars.length + 1);
  await page.goto('/?marca=Marca%20de%20prueba');
  await expect(page.locator('[data-grid] .card')).toHaveCount(1);
});
