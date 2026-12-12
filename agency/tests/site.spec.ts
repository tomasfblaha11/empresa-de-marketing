import { test, expect } from '@playwright/test';

const SPANISH_HOMES = ['/es/', '/es/ar/', '/es/cl/', '/es/uy/'];

test('every page in the sitemap loads with a title and one h1', async ({ page, request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const urls = [...xml.matchAll(/<loc>https:\/\/ceiboworks\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
  expect(urls.length).toBeGreaterThan(10);
  for (const url of urls) {
    const res = await page.goto(url);
    expect(res?.status(), url).toBe(200);
    await expect(page.locator('h1'), url).toHaveCount(1);
    expect(await page.title(), url).not.toBe('');
  }
});

test('internal links and anchors on the Spanish home pages work', async ({ page, request }) => {
  const checked = new Set<string>();
  for (const home of SPANISH_HOMES) {
    await page.goto(home);
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')!));
    for (const href of hrefs) {
      if (href.startsWith('#')) {
        if (href.length > 1) expect(await page.locator(href).count(), `${home} ${href}`).toBe(1);
        continue;
      }
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      const path = href.split('#')[0].split('?')[0];
      if (checked.has(path)) continue;
      checked.add(path);
      expect((await request.get(path)).status(), `${home} → ${path}`).toBe(200);
    }
  }
});

test('Argentina shows the three plans in dollars, with setup and IA recommended', async ({ page }) => {
  await page.goto('/es/ar/');
  const plans = page.locator('#pricing .tier');
  await expect(plans).toHaveCount(3);
  await expect(plans.nth(0)).toContainText('Base');
  await expect(plans.nth(0)).toContainText('US$50');
  await expect(plans.nth(0)).toContainText('US$200');
  await expect(plans.nth(1)).toContainText('IA');
  await expect(plans.nth(1)).toContainText('US$90');
  await expect(plans.nth(1)).toContainText('US$350');
  await expect(plans.nth(1)).toContainText('Recomendado');
  await expect(plans.nth(2)).toContainText('Business');
  await expect(plans.nth(2)).toContainText('US$180');
  await expect(plans.nth(2)).toContainText('US$900');
  await expect(page.locator('#pricing')).toContainText('se presupuestan aparte');
  await expect(page.locator('#pricing')).toContainText('Meta');
  await expect(page.locator('.hero')).toContainText('US$50');
});

test('every country shows the same three plans in its own currency, with setup and monthly fee', async ({ page }) => {
  // [setup, month] for Base, IA and Business.
  const expected: Record<string, [string, string][]> = {
    '/nz/': [['NZ$900', 'NZ$120'], ['NZ$1,600', 'NZ$220'], ['NZ$3,500', 'NZ$450']],
    '/au/': [['A$900', 'A$120'], ['A$1,600', 'A$220'], ['A$3,500', 'A$450']],
    '/uk/': [['£400', '£55'], ['£700', '£99'], ['£1,600', '£199']],
    '/ie/': [['€450', '€65'], ['€850', '€119'], ['€1,850', '€239']],
    '/us/': [['US$500', 'US$69'], ['US$900', 'US$129'], ['US$1,900', 'US$259']],
    '/es/cl/': [['US$250', 'US$60'], ['US$450', 'US$110'], ['US$1.200', 'US$220']],
    '/es/uy/': [['US$250', 'US$60'], ['US$450', 'US$110'], ['US$1.100', 'US$200']],
  };
  for (const [url, prices] of Object.entries(expected)) {
    await page.goto(url);
    const tiers = page.locator('#pricing .tier');
    await expect(tiers, url).toHaveCount(3);
    for (const [i, name] of ['Base', url.startsWith('/es/') ? 'IA' : 'AI', 'Business'].entries()) {
      await expect(tiers.nth(i), url).toContainText(name);
      await expect(tiers.nth(i), url).toContainText(prices[i][0]);
      await expect(tiers.nth(i), url).toContainText(prices[i][1]);
    }
    await expect(tiers.nth(1), url).toHaveClass(/top/);
    for (const old of ['Essential', 'Professional', 'no setup fee', 'sin costo de alta']) await expect(page.locator('main'), url).not.toContainText(old);
  }
});

test('the international pages list the three plans for the chosen currency', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#country-picker')).toBeVisible();
  await page.keyboard.press('Escape');
  for (const cur of ['nzd', 'aud', 'usd', 'gbp', 'eur']) {
    await page.locator(`label:has(input[value="${cur}"])`).click();
    await expect(page.locator('.price:visible'), cur).toHaveCount(1);
  }
  await page.locator('label:has(input[value="gbp"])').click();
  const visible = page.locator('.price:visible');
  await expect(visible).toHaveCount(1);
  await expect(visible).toContainText('£55');
  await expect(visible).toContainText('£99');
  await expect(visible).toContainText('£199');
  await expect(visible).toContainText('£400');

  await page.goto('/es/');
  await page.keyboard.press('Escape');
  for (const cur of ['ar', 'cl', 'uy', 'otro']) {
    await page.locator(`label:has(input[value="${cur}"])`).click();
    await expect(page.locator('.price:visible'), cur).toHaveCount(1);
  }
});

test('peso prices and old plans are gone everywhere', async ({ page }) => {
  for (const url of [...SPANISH_HOMES, '/', '/nz/']) {
    await page.goto(url);
    await expect(page.locator('main'), url).not.toContainText('ARS');
    for (const old of ['59.900', '99.900', '149.900', '45.000', '120.000', '250.000']) await expect(page.locator('body'), url).not.toContainText(old);
  }
});

test('sector tabs switch the demo panel', async ({ page }) => {
  await page.goto('/es/ar/');
  const visible = page.locator('.panel:visible');
  await expect(visible).toHaveCount(1);
  await expect(visible).toContainText('Inmobiliarias');
  await page.locator('label:has(#rubro-gimnasio)').click();
  await expect(page.locator('.panel:visible')).toContainText('Grilla de horarios');
  await expect(page.locator('.panel:visible a.btn')).toHaveAttribute('href', '/examples/gimnasio/');
  await page.locator('.hero a[data-rubro="concesionaria"]').click();
  await expect(page.locator('.panel:visible')).toContainText('Concesionarias');
});

test('a plan button opens the form with that plan selected', async ({ page }) => {
  await page.goto('/es/ar/');
  await page.locator('a[data-plan="Business"]').click();
  await expect(page.locator('#cf-plan')).toHaveValue('Business');
});

test('the contact form validates and sends', async ({ page }) => {
  let sent = '';
  await page.route('**/api/contact', async (route) => {
    sent = route.request().postData() ?? '';
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/es/ar/');
  const form = page.locator('#contact-form');
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('#cf-name')).toBeFocused();
  await expect(form.locator('.status')).toContainText('Completá');
  expect(sent).toBe('');
  await page.fill('#cf-name', 'Prueba');
  await page.fill('#cf-email', 'prueba@example.com');
  await page.selectOption('#cf-sector', 'Gimnasio');
  await page.fill('#cf-message', 'Gimnasio en Paraná');
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('.status')).toContainText('Gracias');
  expect(sent).toContain('sector=Gimnasio');
  expect(sent).toContain('page=%2Fes%2Far%2F');
});

test('the form shows our email if sending fails', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 503, body: '{}' }));
  await page.goto('/es/');
  await expect(page.locator('#country-picker')).toBeVisible(); // /es/ asks for the country on the first visit
  await page.keyboard.press('Escape');
  await expect(page.locator('#country-picker')).not.toBeVisible();
  await page.fill('#cf-name', 'Prueba');
  await page.fill('#cf-email', 'prueba@example.com');
  await page.selectOption('#cf-sector', 'Otro');
  await page.locator('#contact-form button[type="submit"]').click();
  await expect(page.locator('#contact-form .status')).toContainText('ceiboworks@gmail.com');
  await expect(page.locator('#cf-plan')).toHaveCount(0); // the plan choice is only on country pages
});

test('no horizontal scroll on the home pages', async ({ page }) => {
  for (const url of [...SPANISH_HOMES, '/', '/nz/']) {
    await page.goto(url);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, url).toBe(false);
  }
});

test('English pages keep their layout', async ({ page }) => {
  await page.goto('/nz/');
  await expect(page.locator('#work')).toHaveCount(1);
  await expect(page.locator('#pricing')).toContainText('NZ$120');
  await expect(page.locator('#pricing')).toContainText('NZ$900');
  await expect(page.locator('#contact-form')).toHaveCount(0);
});
