import { test, expect } from '@playwright/test';
import agency from '../src/data/inmobiliaria.json' with { type: 'json' };
import props from '../src/data/propiedades.json' with { type: 'json' };

// Reads the active sheets, so the same tests cover every language and demo (scripts/use-demo.mjs).
const first = props[0];

test('home: wheel, listing and filters', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(agency.nombre);
  await expect(page.locator('.w-item').first()).toBeVisible();
  const all = await page.locator('[data-grid] .card').count();
  expect(all).toBeGreaterThan(5);
  await page.locator('label:has(input[name="op"][value="alquiler"]) >> nth=1').click();
  await expect(page.locator('[data-grid] .card .tag-venta')).toHaveCount(0);
  await expect(page).toHaveURL(/op=alquiler/);
});

test('property page has gallery, price and a contact button', async ({ page }) => {
  await page.goto(`/propiedad/${first.id}/`);
  await expect(page.locator('h1')).toContainText(first.titulo);
  await expect(page.locator('.detail-price')).toContainText(/\d/);
  await expect(page.locator('.detail-info a.btn')).toHaveAttribute('href', agency.whatsapp ? /wa\.me/ : /^mailto:/);
});

test('admin (demo): add a property and see it on the site', async ({ page }) => {
  await page.goto('/admin/');
  await page.fill('input[name=pin]', '1234');
  await page.click('[data-gate-form] button[type=submit]');
  await page.click('[data-new]');
  await page.fill('input[name=titulo]', 'Casa de prueba');
  await page.fill('input[name=precio]', '50000');
  await page.fill('input[name=barrio]', 'Barrio de prueba');
  await page.click('button[value=save]');
  await expect(page.locator('.a-row')).toHaveCount(props.length + 1);
  await page.goto('/?barrio=Barrio%20de%20prueba');
  await expect(page.locator('[data-grid] .card')).toHaveCount(1);
});
