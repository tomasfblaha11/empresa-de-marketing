// Capturas reales de las demos propias (Ribera Propiedades y Tacurú Entrenamiento, negocios ficticios) para los reels.
// Antes: "npx astro build" en cada plantilla y servir dist/ en los puertos 8101 (inmobiliaria) y 8102 (gimnasio).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), info = {};
const open = async (url) => { const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'es-AR' }); p.setDefaultTimeout(6000); await p.goto(url, { waitUntil: 'networkidle' }); const h = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += 500) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(60); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300); return p; };
const shot = (p, path, y, height) => p.screenshot({ path, type: 'jpeg', quality: 88, fullPage: true, clip: { x: 0, y, width: 390, height } });
const mid = (l) => l.evaluate((e) => { const r = e.getBoundingClientRect(); return [Math.round((r.x + r.width / 2) * 2), Math.round((r.y + scrollY + r.height / 2) * 2)]; });
const casa = 'reels/03-casa/pantallas', gym = 'reels/04-gym/pantallas';
{
  const p = await open('http://localhost:8101/');
  await p.addStyleTag({ content: 'main{overflow-x:clip}' });
  const s = p.locator('select');
  await shot(p, `${casa}/a-inicio.jpg`, 0, 1000);
  await s.nth(0).selectOption({ label: 'Departamento' }); await s.nth(1).selectOption({ label: 'Centro' });
  info.tipo = await mid(s.nth(0)); info.barrio = await mid(s.nth(1)); info.buscar = await mid(p.getByRole('button', { name: 'Buscar' }));
  await shot(p, `${casa}/b-elegido.jpg`, 0, 1000);
  await p.getByRole('button', { name: 'Buscar' }).click(); await p.waitForTimeout(900);
  const y = await p.locator('#propiedades-title').evaluate((e) => Math.round(e.getBoundingClientRect().y + scrollY)); info.lista = y;
  // Baja por la lista para que aparezcan las tarjetas, y saca la foto sin y con el precio puesto.
  const see = async () => { for (let k = 0; k < 6; k++) { await p.evaluate((v) => scrollTo(0, v), y + k * 250); await p.waitForTimeout(150); } };
  await see(); await shot(p, `${casa}/c-lista.jpg`, y - 60, 1300);
  const max = p.locator('input[name=max]'); await max.fill('70000'); await max.blur(); await see(); info.precio = await mid(max);
  info.ficha = await mid(p.locator('a', { hasText: 'balcón al río' }).last()); await shot(p, `${casa}/d-precio.jpg`, y - 60, 1300);
}
{
  const p = await open('http://localhost:8101/propiedad/departamento-centro-2-ambientes-balcon/');
  const im = p.locator('main img').first(); await im.screenshot({ path: `${casa}/depto.jpg`, type: 'jpeg', quality: 90 });
}
{
  const p = await open('http://localhost:8102/');
  await shot(p, `${gym}/a-inicio.jpg`, 0, 900);
  // La grilla se corre hasta el lunes, para que se vea la clase de las 7.
  await p.evaluate(() => { for (const e of document.querySelectorAll('*')) if (e.scrollWidth > e.clientWidth + 100 && getComputedStyle(e).overflowX !== 'visible') { e.style.scrollBehavior = 'auto'; e.style.scrollSnapType = 'none'; e.scrollLeft = 0; } });
  await p.waitForTimeout(300);
  const c = p.locator('#clases-title'), q = p.locator('#planes-title'), top = (l) => l.evaluate((e) => Math.round(e.getBoundingClientRect().y + scrollY));
  info.clases = await top(c); info.planes = await top(q); info.lunes7 = await mid(p.locator('button', { hasText: /^Funcional\s*7/ }).first());
  await shot(p, `${gym}/b-clases.jpg`, info.clases - 100, 1100); await shot(p, `${gym}/c-planes.jpg`, info.planes - 100, 1300);
}
console.log(JSON.stringify(info)); await b.close();
