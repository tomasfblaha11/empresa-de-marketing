// Saca los cuadros de un reel. Uso (desde videos/):
//   node engine/render.mjs 01-la-manzana stills 0.5,3,8     → fotos sueltas en out/stills/ y una hoja con todas
//   node engine/render.mjs 01-la-manzana full [desde] [hasta] → todos los cuadros (o un tramo, en segundos), 30 fps
// Con "full" se saltea los cuadros que ya existen: si se corta, se vuelve a correr y sigue.
// Si cambió la escena, borrar antes out/frames/ (o el tramo que cambió).
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');

const FPS = 30, [reel, mode, a, b] = process.argv.slice(2), out = `reels/${reel}/out`, root = process.cwd();
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (q, r) => {
  const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
  try { const d = await readFile(join(root, p)); r.writeHead(200, { 'Content-Type': types[extname(p)] ?? 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
// En una PC con placa de video: GL=gpu. En la nube se dibuja por software.
const gl = process.env.GL === 'gpu' ? ['--enable-gpu'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
const browser = await chromium.launch({ args: [...gl, '--ignore-gpu-blocklist'] });
const open = async () => {
  const p = await browser.newPage(); let failed;
  p.on('pageerror', (e) => { failed = e; console.error(String(e.stack ?? e)); }); p.on('console', (m) => { if (m.type() === 'error') console.error(m.text().slice(0, 600)); });
  await p.goto(`http://127.0.0.1:${server.address().port}/engine/page.html?reel=${reel}`);
  await p.waitForFunction('window.ready', null, { timeout: 90000 }).catch((e) => { throw failed ?? e; });
  return p;
};
const grab = async (p, t, file) => writeFile(file, Buffer.from(await p.evaluate((x) => window.frame(x), t), 'base64'));

if (mode === 'stills') {
  await rm(`${out}/stills`, { recursive: true, force: true }); await mkdir(`${out}/stills`, { recursive: true });
  const p = await open(), ts = a.split(',').map(Number), t0 = Date.now();
  for (const [i, t] of ts.entries()) await grab(p, t, `${out}/stills/${String(i).padStart(2, '0')}.jpg`);
  console.log(`${((Date.now() - t0) / ts.length / 1000).toFixed(2)} s por cuadro`);
  const cols = Math.min(ts.length, 5), rows = Math.ceil(ts.length / cols);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${out}/stills/%02d.jpg`, '-vf', `scale=400:-1,tile=${cols}x${rows}`, '-frames:v', '1', `${out}/hoja.jpg`]);
} else {
  await mkdir(`${out}/frames`, { recursive: true });
  const { dur } = JSON.parse(await readFile(`reels/${reel}/tiempos.json`, 'utf8')), have = new Set(await readdir(`${out}/frames`));
  const name = (i) => `${String(i).padStart(5, '0')}.jpg`, todo = [];
  for (let i = Math.round((a ?? 0) * FPS); i < Math.round(Math.min(b ?? dur, dur) * FPS); i++) if (!have.has(name(i))) todo.push(i);
  const n = todo.length, start = Date.now(); let done = 0; console.log(`${n} cuadros`);
  await Promise.all(Array.from({ length: Math.min(Number(process.env.PAGES ?? 3), n) }, async () => {
    const p = await open();
    while (todo.length) { const i = todo.shift(); await grab(p, i / FPS, `${out}/frames/${name(i)}`); if (++done % 60 === 0) console.log(`${done}/${n} · ${((Date.now() - start) / done / 1000).toFixed(2)} s por cuadro`); }
  }));
  console.log('Listo');
}
await browser.close(); server.close();
