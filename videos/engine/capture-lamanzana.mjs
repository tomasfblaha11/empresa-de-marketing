// Captura las pantallas reales de lamanzana.website para el celular de la escena 4.
// Los datos son de ejemplo y nada se envía: después de cargar la página se bloquea todo pedido que no sea GET.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = 'reels/01-la-manzana/pantallas';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'es-AR' });
await p.goto('https://lamanzana.website/', { waitUntil: 'networkidle' });
await p.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
const info = {};
const shot = async (name) => {
  await p.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 88, fullPage: true, clip: { x: 0, y: 0, width: 390, height: 3400 } });
};
const y = (loc) => loc.evaluate((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + scrollY + r.height / 2)]; });
const day = p.locator('button', { hasText: 'Lun' }).first();
info.dia = await y(day); await shot('a-inicio');
await day.click(); await p.waitForTimeout(1500);
const slot = p.locator('button', { hasText: /^Libre$/ }).nth(-2); // última fila, cancha techada
info.horario = await y(slot); await shot('b-dia');
await slot.click(); await p.waitForTimeout(600);
await p.getByText('Efectivo', { exact: true }).first().click();
await p.getByPlaceholder(/nombre/i).or(p.getByLabel(/nombre/i)).first().fill('Juan Ejemplo');
await p.getByLabel(/tel[eé]fono/i).or(p.locator('input[type=tel]')).first().fill('343 555 0000');
// La barra fija tapa la captura larga; se oculta solo en la foto.
await p.addStyleTag({ content: '*{caret-color:transparent!important}' });
await p.evaluate(() => { for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e); if (s.position === 'fixed') e.style.visibility = 'hidden'; } });
info.pagar = await y(p.locator('button', { hasText: 'Pagar seña' })); await shot('c-elegido');
console.log(JSON.stringify(info));
await b.close();
