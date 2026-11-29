import { test, expect } from '@playwright/test';

test('home: wheel, listing and filters', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Ribera Propiedades');
  await expect(page.locator('.w-item').first()).toBeVisible();
  const all = await page.locator('[data-grid] .card').count();
  expect(all).toBeGreaterThan(5);
  await page.locator('label:has(input[name="op"][value="alquiler"]) >> nth=1').click();
  await expect(page.locator('[data-grid] .card .tag-venta')).toHaveCount(0);
  await expect(page).toHaveURL(/op=alquiler/);
});

test('property page has gallery, price and WhatsApp', async ({ page }) => {
  await page.goto('/propiedad/casa-parque-urquiza-3-dormitorios/');
  await expect(page.locator('h1')).toContainText('Parque Urquiza');
  await expect(page.locator('.detail-price')).toContainText('US$');
  await expect(page.locator('a.btn-wa')).toHaveAttribute('href', /wa\.me/);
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
  await expect(page.locator('.a-row')).toHaveCount(11);
  await page.goto('/?barrio=Barrio%20de%20prueba');
  await expect(page.locator('[data-grid] .card')).toHaveCount(1);
});
