// Decorados y utilería de los reels por rubro. El centro (x -2..2, z 0..3) queda libre para los personajes y el celular.
import * as THREE from 'three';
import { Vox, at as put, group, rng, clamp } from 'engine/vox.js';
import { lights, lamp } from 'engine/stage.js';
import * as P from 'engine/props.js';

const NIGHT = { sky: '#17224a', fog: [26, 75], hemi: ['#9db2f0', '#3d4a58', 1.35], key: ['#ffe9c8', 1.9, [-2.5, 9, 12]] };
const DAY = { sky: '#8ec8ee', fog: [34, 95], hemi: ['#e4f2ff', '#8a9a6a', 1.7], key: ['#fff1d2', 2.6, [-5, 10, 9]] };
export const setLights = (scene, l, day) => { const o = day ? DAY : NIGHT; scene.background.set(o.sky); scene.fog.color.set(o.sky); l.hemi.color.set(o.hemi[0]); l.hemi.groundColor.set(o.hemi[1]); l.hemi.intensity = o.hemi[2]; l.key.color.set(o.key[0]); l.key.intensity = o.key[1]; };
export function base(day, o = {}) { const scene = new THREE.Scene(), l = lights(scene, { ...(day ? DAY : NIGHT), area: 9, target: [0, 1, 0], ...o }); return { scene, l, day: (d) => setLights(scene, l, d) }; }
export function stars(n = 90) { const v = new Vox(), R = rng(2); for (let i = 0; i < n; i++) v.set(Math.floor(R() * 160 - 80), Math.floor(R() * 60), 0, '*#dfe8ff'); const g = put(v.mesh(0.22, { shadow: false, glow: 1.3 }), 0, 15, -45); g.traverse((m) => { if (m.material) { m.material = m.material.clone(); m.material.fog = false; } }); return g; }
export function cloud(seed = 1, s = 0.3) { const v = new Vox(), R = rng(seed); for (let i = 0; i < 5; i++) { const cx = i * 4 - 8, r = 2.4 + R() * 2.4; v.box(Math.floor(cx - r), 0, -2, Math.ceil(cx + r), Math.ceil(r), 2, (x, y, z) => (Math.hypot(x - cx, y * 1.1, z) > r ? undefined : '#ffffff')); } return v.mesh(s, { shadow: false, jitter: 0.02 }); }
export const ground = (color, y = -0.75, half = 60) => put(new Vox().box(-half, 0, -half, half, 0, half, color).mesh(1, { shadow: false }), 0, y, 0);
export const tiles = (fn, x = 40, z0 = -30, z1 = 30, s = 0.25) => put(new Vox().box(-x, 0, z0, x, 0, z1, fn).mesh(s, { jitter: 0.06 }), 0, -s / 2, 0);

// ---- utilería
export function cell() { const g = group(new Vox().box(-3, 0, 0, 3, 11, 1, (x, y, z) => (z === 1 && Math.abs(x) < 3 && y > 0 && y < 11 ? '*#dff1ff' : '#20262b')).mesh(0.05, { glow: 1.1, jitter: 0 })); return g; }
export function house({ w = 8, h = 8, wall = '#efe6d2', roof = '#b5452c', door = '#6b4a2f', win = '#ffd98a', lit = true, size = 0.12 } = {}) {
  const v = new Vox(), W = lit ? '*' + win : '#4b5a70'; v.box(-w, 0, -5, w, h, 5, (x, y, z) => (z === 5 && Math.abs(x) < 2 && y < 6 ? door : z === 5 && y > 2 && y < 6 && Math.abs(x) > 3 && Math.abs(x) < w - 1 ? W : wall)); for (let i = 0; i <= w + 1; i++) v.box(-w - 1 + i, h + 1 + i, -6, w + 1 - i, h + 1 + i, 6, roof); return v.mesh(size, { glow: 1.2 });
}
// Local con toldo. icon: dibujo en filas para el cartel; label: texto del cartel.
export function shop({ sign, icon, pal, awning = '#2f8a4c', wall = '#efe6d2', lit = true, size = 0.12, w = 11, h = 16, board = '#1f2421', ink = '*#fff6df', shutter = false } = {}) {
  const v = new Vox(), win = lit ? '*#ffd98a' : '#3c4452';
  v.box(-w, 0, -5, w, h, 4, (x, y, z) => (z !== 4 ? wall : shutter && y > 0 && y < 10 && Math.abs(x) < w - 1 ? (y % 2 ? '#7d8790' : '#98a2aa') : y > 1 && y < 9 && Math.abs(x) > 2 && Math.abs(x) < w - 1 ? win : y < 9 && Math.abs(x) < 2 ? '#7a4a2c' : y === h ? '#d9cfb8' : wall));
  if (!shutter) for (let x = -w - 1; x <= w + 1; x++) for (let d = 0; d < 3; d++) v.set(x, 11 - d, 5 + d, Math.floor((x + w + 1) / 2) % 2 ? '#f6f1e4' : awning);
  const g = group(v.mesh(size, { glow: 1.2 }));
  if (icon) { const n = icon[0].length, b = new Vox().box(-3, -3, -1, n + 2, icon.length + 2, -1, board).art(icon, pal, 0, 0, 0); g.add(put(b.mesh(size * 0.9, { pivot: [(n - 1) / 2, 0, 0], glow: 1.3 }), 0, (h + 4) * size, 0)); }
  if (sign) { const n = sign.length * 6 - 1, s = Math.min(size, (w * 2 * size) / (n + 4)), b = new Vox().box(-3, -3, -1, n + 2, 9, -1, board).text(sign, ink, 0, 0, 0); g.add(put(b.mesh(s, { pivot: [(n - 1) / 2, 0, 0], glow: 1.3, jitter: 0.01 }), 0, (h + 1) * size + 3 * s, 4 * size)); }
  return g;
}
export const ICONS = {
  salud: { icon: ['...ww...', '...ww...', '.wwwwww.', '.wwwwww.', '...ww...', '...ww...'], pal: { w: '*#ffffff' }, board: '#1b8a5a' },
  peluqueria: { icon: ['w......w', '.w....w.', '..w..w..', '...ww...', '..w..w..', 'rr.ww.rr', 'r.r..r.r', 'rrr..rrr'], pal: { w: '#f4f4f0', r: '*#ff5a6e' }, board: '#26304f' },
  estetica: { icon: ['...pp...', '.pp..pp.', '.pp..pp.', 'pp.yy.pp', 'pp.yy.pp', '.pp..pp.', '.pp..pp.', '...pp...'], pal: { p: '*#ff8ab8', y: '*#ffd75e' }, board: '#5a2747' },
  plomero: { icon: ['ww....ww', 'www..www', '.wwwwww.', '..wwww..', '...ww...', '...ww...', '...ww...', '..wwww..'], pal: { w: '#d6dde2' }, board: '#1f5fa8' },
  gas: { icon: ['...o....', '..oo..o.', '..ooo.o.', '.oooooo.', 'oooyyooo', 'ooyyyyoo', '.oyyyyo.', '..oyyo..'], pal: { o: '*#ff8a3c', y: '*#ffe27a' }, board: '#54222a' },
  jardin: { icon: ['.....ggg', '...ggggg', '..ggggg.', '.ggGggg.', '.gGggg..', '.Ggg....', 'G.......', 'G.......'], pal: { g: '#6fce6a', G: '#e9f5d8' }, board: '#1f5b36' },
};
export const coin = (s = 0.05) => new Vox().box(-4, -4, 0, 4, 4, 1, (x, y) => { const d = Math.hypot(x, y); return d > 4.4 ? undefined : d > 3.3 ? '#c98a12' : x === 0 && Math.abs(y) < 3 ? '#c98a12' : '#ffcf3f'; }).mesh(s, { jitter: 0.03 });
export const bill = (s = 0.05) => new Vox().box(-7, -4, 0, 7, 4, 0, (x, y) => (Math.abs(x) === 7 || Math.abs(y) === 4 ? '#3e8f58' : Math.hypot(x, y) < 2.4 ? '#e9f7e6' : '#7fcf95')).mesh(s, { jitter: 0.03 });
export function clock(text, color = '*#ff4a5e', s = 0.11) { const n = text.length * 6 - 1; return new Vox().box(-3, -3, -2, n + 2, 9, -1, (x, y) => (x === -3 || x === n + 2 || y === -3 || y === 9 ? '#3a4048' : '#14181d')).text(text, color, 0, 0, 0).mesh(s, { pivot: [(n - 1) / 2, 3, 0], glow: 1.5, jitter: 0.01 }); }
export function tree(s = 0.2, seed = 4, c = ['#3b7f4b', '#2f6b3f', '#4d9a5a']) { const v = new Vox(), R = rng(seed); v.box(-1, 0, -1, 0, 8, 0, '#6b5442'); v.box(-6, 7, -6, 6, 18, 6, (x, y, z) => (Math.hypot(x, (y - 12) * 0.95, z) + R() > 6 ? undefined : c[Math.floor(R() * 3)])); return v.mesh(s, { jitter: 0.08 }); }
export function pine(s = 0.2, seed = 4) { const v = new Vox(), R = rng(seed); v.box(0, 0, 0, 0, 3, 0, '#6b5442'); for (let y = 3; y < 20; y++) { const r = ((20 - y) / 17) * 5.5 * (y % 4 === 3 ? 1.1 : 0.8 + (3 - (y % 4)) * 0.06); v.box(-6, y, -6, 6, y, 6, (x, _, z) => (Math.hypot(x, z) > r ? undefined : R() < 0.5 ? '#2f6b4a' : '#397a55')); } return v.mesh(s, { jitter: 0.08 }); }
export function streetlamp() { const on = new Vox().box(-1, 26, 3, 1, 27, 6, '*#fff0c4').mesh(0.14, { glow: 2.2, jitter: 0 }); return group(new Vox().box(0, 0, 0, 0, 28, 0, '#39424a').box(0, 28, 0, 0, 28, 6, '#39424a').mesh(0.14), on); }
export function suitcase(c = '#d9622b') { return new Vox().box(-4, 0, -2, 4, 8, 2, (x, y) => (Math.abs(x) === 3 ? '#8d3d18' : c)).box(-1, 9, 0, 1, 10, 0, '#3a3a3a').set(0, 9, 0, null).mesh(0.07); }
export function dumbbell(s = 0.06, c = '#2a2f36') { return new Vox().box(-8, 0, 0, 8, 0, 0, '#b9c0c6').box(-7, -2, -2, -5, 2, 2, c).box(5, -2, -2, 7, 2, 2, c).mesh(s); }
export function bigDumbbell() { return new Vox().box(-12, 0, 0, 12, 0, 0, '#c4cbd1').box(-11, -5, -5, -9, 5, 5, (x, y, z) => (Math.hypot(y, z) > 5.3 ? undefined : '#d9622b')).box(9, -5, -5, 11, 5, 5, (x, y, z) => (Math.hypot(y, z) > 5.3 ? undefined : '#d9622b')).box(-8, -3, -3, -7, 3, 3, (x, y, z) => (Math.hypot(y, z) > 3.3 ? undefined : '#2a2f36')).box(7, -3, -3, 8, 3, 3, (x, y, z) => (Math.hypot(y, z) > 3.3 ? undefined : '#2a2f36')).mesh(0.075); }
export function calendar(top, day, s = 0.09) { const n = Math.max(top.length * 6 - 1, 19), dn = day.length * 6 - 1, g = new Vox().box(-3, -14, -1, n + 2, 13, -1, (x, y) => (y > 3 ? '#c8102e' : '#fbf8ee')).text(top, '#ffffff', Math.floor((n - (top.length * 6 - 1)) / 2), 5, 0).box(3, 13, 0, 4, 15, 0, '#3a3a3a').box(n - 5, 13, 0, n - 4, 15, 0, '#3a3a3a'); const m = group(g.mesh(s, { pivot: [(n - 1) / 2, 0, 0], jitter: 0.02 }), put(new Vox().text(day, '#1f2421', 0, 0, 0, 1).mesh(s * (day.length > 2 ? 1.05 : 1.7), { pivot: [(dn - 1) / 2, 3, 0], jitter: 0.02 }), 0, -5.5 * s, s)); return m; }
export function ladder(h = 30, s = 0.1) { const v = new Vox(); for (const side of [-4, 4]) for (let y = 0; y < h; y++) v.box(side, y, Math.round(-y * 0.22), side, y, Math.round(-y * 0.22) + 1, '#e2a32c'); for (let y = 3; y < h; y += 4) v.box(-4, y, Math.round(-y * 0.22), 4, y, Math.round(-y * 0.22) + 1, '#c98a1f'); for (const side of [-3, 3]) for (let y = 0; y < h; y++) v.box(side, y, Math.round(-h * 0.44 + y * 0.22), side, y, Math.round(-h * 0.44 + y * 0.22), '#9a6a18'); return v.mesh(s); }
// Tablero eléctrico: también sirve de "foto" en el chat.
export const breakerRows = ['wwwwwwwwwwww', 'wggggggggggw', 'wgkgkgkgkggw', 'wgkgrgkgkggw', 'wggggggggggw', 'wgkgkgkgrggw', 'wgkgkgkgkggw', 'wggggggggggw', 'wwwwwwwwwwww'];
export const breakerPal = { w: '#d9d9d2', g: '#8b939a', k: '#23282d', r: '#e2263c' };
export const breaker = (s = 0.1) => new Vox().art(breakerRows, breakerPal, -6, 0, 0, 2).mesh(s);
export function breakerPhoto(g, w, h) { g.fillStyle = '#cdbd9b'; g.fillRect(0, 0, w, h); const c = Math.min(w / 16, h / 10.5), x0 = (w - c * 12) / 2, y0 = (h - c * 9) / 2; breakerRows.forEach((r, j) => [...r].forEach((ch, i) => { g.fillStyle = breakerPal[ch]; g.fillRect(x0 + i * c, y0 + j * c, c + 0.5, c + 0.5); })); g.strokeStyle = '#3a4a9a'; g.lineWidth = 9; g.beginPath(); g.moveTo(x0 + c * 4, y0 + c * 9); g.quadraticCurveTo(x0 + c * 3, h - 6, x0 + c * 5, h + 10); g.stroke(); g.strokeStyle = '#c8102e'; g.beginPath(); g.moveTo(x0 + c * 7, y0 + c * 9); g.quadraticCurveTo(x0 + c * 9, h - 10, x0 + c * 8, h + 10); g.stroke(); }
export function helmet(c = '#f2c230') { return new Vox().box(-8, 9, -7, 7, 17, 7, (x, y, z) => { const d = Math.hypot((x + 0.5) / 8, (y - 9) / 8, z / 7.5); return y === 9 ? c : d > 1.02 || d < 0.78 ? undefined : Math.abs(x + 0.5) < 1 ? '#fff2b0' : c; }).box(-5, 9, 8, 4, 9, 9, c); }
export function nightcap(c = '#3f6fc4') { const v = new Vox(); v.box(-8, 11, -7, 7, 12, 6, (x, y, z) => (Math.abs(x + 0.5) > 6.6 || z > 5 || z < -6 || y === 12 ? '#f4f1e6' : undefined)); for (let y = 13; y < 21; y++) { const r = 7 - (y - 13) * 0.75, dx = (y - 13) * 0.9; v.box(-9, y, -7, 14, y, 7, (x, _, z) => (Math.hypot(x + 0.5 - dx, z) > r ? undefined : y % 3 ? c : '#6d97de')); } v.box(7, 20, -2, 10, 23, 1, '#f4f1e6'); return v; }
// Monstruo que se queda con la comisión. open(0..1) abre la boca.
export function monster() {
  const g = new THREE.Group(), C = '#5b45b8', D = '#46349a', s = 0.13, up = new THREE.Group();
  g.add(new Vox().box(-11, 0, -7, 10, 9, 6, (x, y, z) => (y > 6 && z > -4 && Math.abs(x + 0.5) < 9 ? undefined : y === 0 ? D : C)).box(-8, 7, 5, 7, 8, 5, (x) => ((x + 8) % 4 < 2 ? '#fff' : undefined)).box(-8, 1, 7, 7, 4, 7, '#ffffff').mesh(s));
  g.add(put(new Vox().text('%', '#c8102e', 0, 0, 0).mesh(0.07, { pivot: [2, 3, 0] }), -0.05, 0.32, 1.02));
  up.add(new Vox().box(-11, 0, -7, 10, 9, 6, (x, y, z) => (y === 9 && (x < -10 || x > 9) ? undefined : y < 2 && z > -4 && Math.abs(x + 0.5) < 9 ? undefined : C)).box(-8, 0, 5, 7, 1, 5, (x) => ((x + 6) % 4 < 2 ? '#fff' : undefined)).box(-8, 4, 7, -3, 8, 7, '#fff').box(2, 4, 7, 7, 8, 7, '#fff').box(-6, 4, 8, -4, 6, 8, '#15121f').box(3, 4, 8, 5, 6, 8, '#15121f').box(-9, 9, 7, -3, 10, 7, D).box(2, 9, 7, 8, 10, 7, D).box(-10, 10, -2, -8, 13, 0, '#ffcf3f').box(7, 10, -2, 9, 13, 0, '#ffcf3f').mesh(s, { pivot: [0, 0, -7] })); up.position.set(0, 9 * s, -7 * s); g.add(up);
  g.open = (k) => { up.rotation.x = -0.75 * clamp(k); }; g.open(0); return g;
}

// ---- lugares
export function street({ day = false } = {}) {
  const b = base(day); b.stars = stars(); b.scene.add(ground('#2a3340'), b.stars, put(P.buildings(5), 0, 0, -19));
  b.scene.add(tiles((x, y, z) => (z > 13 ? (z === 14 ? '#c9c4b4' : z === 22 && Math.floor((x + 80) / 5) % 2 ? '#f0e6b4' : '#3e444c') : (x + 80) % 6 === 0 || (z + 60) % 6 === 0 ? '#a49e8e' : '#bdb6a4')));
  b.lamps = [[-3.4, -2.2], [3.5, -2.2]].map(([x, z]) => { const l = put(streetlamp(), x, 0, z); b.scene.add(l); l.light = lamp(b.scene, '#ffd99a', day ? 0 : 14, x, 3.6, z + 1.2, 9); return l; }); return b;
}
export function gym() {
  const b = base(true, { sky: '#dfe6ea', hemi: ['#fff6ea', '#7a6a5a', 1.6], key: ['#fff0d8', 2.3, [-4, 9, 9]] }), s = b.scene;
  s.add(tiles((x, y, z) => (Math.abs(x) > 27 || z < -14 ? '#3a4046' : (x + 80) % 8 === 0 || (z + 80) % 8 === 0 ? '#2f7a8a' : '#3b8b9c')));
  const w = new Vox(); w.box(-60, 0, 0, 60, 100, 0, (x, y) => (y < 6 ? '#1e3a44' : y < 34 && y > 9 && (x + 60) % 30 > 2 ? ((x + y) % 23 < 2 ? '#e8f6fa' : '#a9cdd8') : y > 34 ? '#ffc45a' : '#f1ece0')); s.add(put(w.mesh(0.14, { shadow: false, jitter: 0.03 }), 0, 0, -5));
  const r = new Vox(); for (const y of [4, 11, 18]) r.box(-26, y, -3, 26, y, 3, '#343b42'); for (const x of [-26, 0, 26]) r.box(x, 0, -3, x, 20, 3, '#23282d'); s.add(put(r.mesh(0.1), 0, 0, -4.1));
  const R = rng(3); for (let i = 0; i < 21; i++) { const d = dumbbell(0.045, ['#d9622b', '#2a2f36', '#1e7a8a'][i % 3]); d.rotation.y = Math.PI / 2 + (R() - 0.5) * 0.1; d.position.set(-2.3 + (i % 7) * 0.77, 0.62 + Math.floor(i / 7) * 0.7, -4.05); s.add(d); }
  b.sign = put(P.sign3d('GIMNASIO', '#1e3a44', 0.09), 0, 5.9, -4.8); s.add(b.sign); b.clock = put(clock('22:00', '*#ffb43c', 0.07), 0, 4.75, -4.8); s.add(b.clock); return b;
}
export function studio(c = '#ffc64d', floor = '#f3b43c') {
  const b = base(true, { sky: c, fog: [16, 46], hemi: ['#fff4e2', '#c79a6a', 1.7], key: ['#fff0d2', 2.2, [-4, 10, 9]] }); b.scene.add(tiles((x, y, z) => ((Math.floor((x + 80) / 5) + Math.floor((z + 80) / 5)) % 2 ? floor : '#ffcb5e'), 60, -60, 40), ground(c)); return b;
}
export function cabins() {
  const b = base(true), s = b.scene; b.stars = stars(); s.add(b.stars, ground('#5e9a55'));
  s.add(tiles((x, y, z) => { const water = z < -26 - Math.round(Math.sin(x * 0.13) * 3); return water ? ((x * 3 + z * 7) % 17 === 0 ? '#9fd6ea' : (z + 80) % 3 ? '#3f8fb8' : '#4a9cc4') : Math.abs(x) < 4 && z > -14 ? '#d8c08e' : (x * 7 + z * 13) % 11 === 0 ? '#6fb35e' : '#5ea552'; }, 60, -70, 40));
  const cab = (lit) => { const v = new Vox(); for (let y = 0; y < 17; y++) { const r = Math.round((17 - y) * 0.62) + 1; v.box(-r, y, -8, r, y, 6, (x, _, z) => (Math.abs(x) >= r - 1 ? (y % 3 ? '#8a4a2c' : '#74402a') : z === 6 ? (Math.abs(x) < 2 && y < 7 ? '#5a3a22' : y > 1 && y < 8 && Math.abs(x) > 2 && Math.abs(x) < 7 ? (lit ? '*#ffd98a' : '#b9d8e4') : y > 9 && y < 12 && Math.abs(x) < 2 ? (lit ? '*#ffd98a' : '#b9d8e4') : '#d9a566') : undefined)); } v.box(-12, 0, 7, 12, 0, 11, '#b98a55'); return v.mesh(0.15, { glow: 1.2 }); };
  b.cabs = [[-2.9, -4.4, 0.25], [2.95, -4.8, -0.25]].map(([x, z, r]) => { const on = cab(true), off = cab(false); s.add(put(group(on, off), x, 0, z, r)); return { on, off }; });
  const pool = new Vox().box(-14, 0, -7, 14, 0, 7, (x, y, z) => (Math.abs(x) > 12 || Math.abs(z) > 5 ? '#efe8d6' : (x + z * 3) % 9 === 0 ? '#c9f1f7' : '#49bfd6')); s.add(put(pool.mesh(0.11, { jitter: 0.03 }), 0, 0.02, -2.9));
  [[-6.2, -7, 0.2], [6.4, -8, 0.22], [-5.6, -1.5, 0.16], [5.7, -1.2, 0.17], [-9, -11, 0.26], [0.2, -12, 0.12], [9.4, -12, 0.25]].forEach(([x, z, q], i) => s.add(put(i % 2 ? pine(q, i) : tree(q, i + 3), x, 0, z)));
  b.clouds = [[-5, 11, -26, 1], [6, 13.5, -30, 6]].map(([x, y, z, q]) => { const c = put(cloud(q, 0.34), x, y, z); s.add(c); return c; });
  b.warm = [lamp(s, '#ffc478', 0, -2.4, 1.6, -2.6, 8), lamp(s, '#ffc478', 0, 2.5, 1.6, -3, 8)];
  b.time = (d) => { b.day(d); b.stars.visible = !d; b.clouds.forEach((c) => { c.visible = d; }); b.cabs.forEach((c) => { c.on.visible = !d; c.off.visible = d; }); b.warm.forEach((l) => { l.intensity = d ? 0 : 12; }); }; return b;
}
// Interior sencillo: pared con ventana, piso de madera y (opcional) escritorio. b.time(true/false) cambia el cielo de la ventana.
export function room({ wall = '#e9dcc0', trim = '#1f5b36', floor = ['#a8794c', '#b58555'], desk = true, sign } = {}) {
  const b = base(true, { sky: '#8ec8ee', hemi: ['#fff0dc', '#6a5644', 1.5], key: ['#ffe6bd', 2.3, [-3.5, 8, 8]], area: 7 }), s = b.scene, v = new Vox();
  v.box(-44, 0, 0, 44, 60, 1, (x, y) => (x > 5 && x < 27 && y > 16 && y < 38 ? undefined : x >= 3 && x <= 29 && y >= 14 && y <= 40 ? '#f6f1e6' : y < 9 ? trim : wall)).box(16, 16, 0, 16, 38, 0, '#f6f1e6'); s.add(put(v.mesh(0.125, { jitter: 0.03 }), 0, 0, -2.8));
  s.add(tiles((x, y, z) => floor[(Math.floor((x + 80) / 3) + (Math.floor((z + 60) / 14) % 2)) % 2]), put(tree(0.2, 7), 2.2, 0.2, -7), put(P.ceibo(0.17, 5), 4.4, 0.2, -9), ground('#5e9a55'));
  if (desk) s.add(put(new Vox().box(-20, 7, -5, 20, 7, 5, '#b47e46').box(-19, 0, 3, 19, 6, 4, (x) => ((x + 40) % 10 === 0 ? '#6d4526' : '#80532f')).mesh(0.139, { jitter: 0.05 }), 0, 0, 0));
  if (sign) s.add(put(P.sign3d(sign, '#c8102e', 0.031), -0.62, 4.0, -2.55));
  b.lamp = lamp(s, '#ffc478', 0, 0, 4.4, 1.4, 11); b.time = (d) => { b.day(d); b.l.hemi.intensity = d ? 1.6 : 0.95; b.l.key.intensity = d ? 2.3 : 0.7; b.lamp.intensity = d ? 0 : 11; }; return b;
}
