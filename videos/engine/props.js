// Reusable sets and props. Every maker returns a THREE.Group (sometimes with extra handles). Sizes in scene units: a person is about 2.8 tall.
import * as THREE from 'three';
import { Vox, at, group, rng, clamp, back, wobble } from './vox.js';

const GREEN = '#1f5b36', RED = '#c8102e';

export function ball(size = 0.055) {
  const v = new Vox(), r = 4.4;
  v.box(-5, -5, -5, 5, 5, 5, (x, y, z) => { const d = Math.hypot(x, y, z); if (d > r || d < r - 1.6) return undefined; const a = [x, y, z].map(Math.abs).sort((p, q) => q - p); return (a[1] < 1.5 && a[2] < 1.5) || (a[0] - a[2] < 1.2 && a[0] < 3.2) ? '#22252a' : '#f6f4ec'; });
  const g = v.mesh(size, { jitter: 0.02 }); g.r = 4.5 * size; return g;
}

// Ceibo tree with red flower clusters.
export function ceibo(size = 0.18, seed = 3) {
  const v = new Vox(), R = rng(seed), blob = (cx, cy, cz, r) => v.box(cx - r, cy - r, cz - r, cx + r, cy + r, cz + r, (x, y, z) => { const d = Math.hypot(x - cx, (y - cy) * 1.25, z - cz) + R() * 1.1; return d > r ? undefined : d > r - 1.7 && R() < 0.3 ? (R() < 0.3 ? '#e8324a' : '#c8102e') : R() < 0.5 ? '#2f6b3f' : '#3b7f4b'; });
  v.box(-1, 0, -1, 1, 11, 1, () => (R() < 0.5 ? '#5b4636' : '#6b5442')).box(2, 8, 0, 4, 10, 1, '#5b4636').box(-4, 9, -1, -2, 11, 0, '#5b4636');
  blob(0, 16, 0, 6); blob(-6, 13, 1, 4); blob(6, 13, -1, 5); blob(1, 14, 5, 4);
  return v.mesh(size, { jitter: 0.08 });
}

export function buildings(seed = 5, width = 90, size = 0.4) {
  const v = new Vox(), R = rng(seed), tones = ['#39415f', '#453f58', '#4d4a5e', '#2f3a55', '#54485a'];
  for (let x = -width / 2; x < width / 2;) {
    const w = 6 + Math.floor(R() * 7), h = 8 + Math.floor(R() * 15), c = tones[Math.floor(R() * tones.length)], z0 = Math.floor(R() * 3), x0 = x;
    v.box(x0, 0, -z0 - 5, x0 + w - 1, h, -z0, (px, py, pz) => (pz === -z0 && (px - x0) % 3 === 1 && py % 4 === 2 && py < h - 1 ? (R() < 0.45 ? '*#ffc56b' : '#1d2438') : py === h ? '#2a3049' : c));
    x += w + (R() < 0.3 ? 1 : 0);
  }
  return v.mesh(size, { glow: 1.25, jitter: 0.04, shadow: false });
}

// Floodlight: .set(0..1) turns it on.
export function floodlight(h = 6.4) {
  const pole = new Vox().box(0, 0, 0, 1, Math.round(h / 0.12), 1, '#59656a').mesh(0.12), head = (lit) => new Vox().box(-8, -4, 0, 8, 4, 2, (x, y, z) => (z === 2 && Math.abs(x) < 8 && Math.abs(y) < 4 && x % 4 && y % 4 ? (lit ? '*#fff3cf' : '#3b4248') : '#4a555a')).mesh(0.11, { glow: 4.5, jitter: 0 });
  const on = head(true), off = head(false), g = group(pole, on, off);
  [on, off].forEach((m) => { m.position.y = h; m.rotation.x = 0.45; });
  g.set = (k) => { on.visible = k > 0.5; off.visible = !on.visible; };
  g.set(0); return g;
}

// Five-a-side court, long axis on z, far goal at z = -13.
export function court({ sign = 'LA MANZANA' } = {}) {
  const g = new THREE.Group(), turf = new Vox(), W = 36, L = 52;
  turf.box(-W, 0, -L, W, 0, L, (x, _, z) => {
    const line = Math.abs(x) === W - 3 || Math.abs(z) === L - 3 || z === 0 || Math.abs(Math.hypot(x, z) - 11) < 0.55 || (z < 0 && Math.abs(Math.hypot(x, z + L - 3) - 17) < 0.55);
    return line && Math.abs(x) <= W - 3 && Math.abs(z) <= L - 3 ? '#eef2e6' : Math.floor((z + L) / 7) % 2 ? '#3f9a50' : '#348a46';
  });
  g.add(at(turf.mesh(0.25, { jitter: 0.09 }), 0, -0.125, 0));
  const goal = new Vox(); goal.box(-13, 0, 0, 13, 17, 0, (x, y) => (Math.abs(x) > 11 || y > 15 ? '#f3f1ea' : undefined));
  for (const x of [-13, 13]) goal.box(x, 0, -9, x, 0, 0, '#d8d6cf');
  goal.box(-13, 0, -9, 13, 0, -9, '#d8d6cf');
  g.add(at(goal.mesh(0.13), 0, 0, -12.3), at(net(3.2, 2.1), 0, 1.05, -13.2));
  // low wall, fence and the club sign
  const wall = new Vox(); wall.box(-40, 0, 0, 40, 5, 1, (x, y) => (y === 5 ? '#e9e3d2' : y > 2 ? GREEN : '#1a4a2c'));
  g.add(at(wall.mesh(0.25), 0, 0, -14)); for (const s of [-1, 1]) g.add(at(new Vox().box(0, 0, -58, 1, 5, 58, (x, y) => (y === 5 ? '#e9e3d2' : y > 2 ? GREEN : '#1a4a2c')).mesh(0.25), s * 9.8, 0, 0));
  const posts = new Vox(); for (let x = -40; x <= 40; x += 10) posts.box(x, 0, 0, x, 22, 0, '#2f4a3a'); posts.box(-40, 22, 0, 40, 22, 0, '#2f4a3a');
  g.add(at(posts.mesh(0.25), 0, 0, -14.1), at(net(20, 4.4, 0.35), 0, 3.4, -14.1));
  const n = sign.length * 6 - 1, board = new Vox(); board.box(6, -40, -2, 7, -5, -2, '#2f4a3a').box(n - 8, -40, -2, n - 7, -5, -2, '#2f4a3a').box(-4, -4, -1, n + 3, 10, -1, (x, y) => (x === -4 || x === n + 3 || y === -4 || y === 10 ? '#f1ede1' : '#143d25')).text(sign, '*#fff6df', 0, 0, 0);
  g.sign = at(board.mesh(0.125, { pivot: [n / 2, 3, 0], glow: 1.35, jitter: 0.01 }), 0, 7.1, -13.8); g.add(g.sign);
  return g;
}
function net(w, h, op = 0.5) {
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 3, 32); x.fillRect(0, 0, 32, 3);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 0.26, h / 0.26); t.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: op, color: '#cfe0d4', depthWrite: false, side: THREE.DoubleSide }));
}

// Canvas-backed screen or paper. draw(g, w, h, ...args) repaints it; pixel: true keeps hard pixels.
export function surface(w, h, pw, ph, { pixel = false, light = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = pw; c.height = ph; const x = c.getContext('2d'), t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; if (pixel) t.magFilter = THREE.NearestFilter; else { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; }
  const Mat = light ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new Mat({ map: t, ...(light && { color: new THREE.Color(light, light, light) }) }));
  if (!light) m.receiveShadow = true;
  m.paint = (fn, ...a) => { fn(x, pw, ph, ...a); t.needsUpdate = true; }; return m;
}

// Desk phone: base, plus a handset that can go to someone's hand.
export function deskPhone() {
  const b = new Vox().box(-6, 0, -5, 5, 1, 4, RED).box(-5, 2, -4, 4, 3, 2, RED).box(-4, 4, -4, 3, 5, -2, RED).box(-6, 6, -4, -5, 6, -2, '#8d0b21').box(4, 6, -4, 5, 6, -2, '#8d0b21');
  for (let i = 0; i < 9; i++) b.set(-2 + (i % 3) * 2 - 0, 4, 1 - Math.floor(i / 3) * 1, '#f6f1e4');
  const h = new Vox().box(-7, 0, -1, 6, 1, 1, '#a50e27').box(-7, -2, -1, -5, -1, 1, '#a50e27').box(4, -2, -1, 6, -1, 1, '#a50e27');
  return { base: b.mesh(0.045, { jitter: 0.03 }), handset: h.mesh(0.045, { pivot: [-0.5, 0.5, 0], jitter: 0.03 }) };
}

// Paper notebook. openness 0..1 swings the cover.
export function notebook(w = 0.62, h = 0.84) {
  const g = new THREE.Group(), s = 0.035, W2 = Math.round(w / s), H2 = Math.round(h / s);
  g.add(at(new Vox().box(0, 0, 0, W2, 1, H2, (x, y) => (y ? '#efe6cd' : '#24539a')).mesh(s, { pivot: [0, 0, H2 / 2], jitter: 0.02 }), 0, 0, 0));
  const page = surface(w, h, 92, 124, { pixel: true, light: 0 }); page.rotation.x = -Math.PI / 2; page.position.set(w / 2, s * 1.56, 0); g.add(page);
  const cover = new THREE.Group(), cv = new Vox().box(0, 0, 0, W2, 0, H2, '#2a62b5').box(5, 1, 6, W2 - 4, 1, 11, '#f1ede1');
  cover.add(cv.mesh(s, { pivot: [0, 0, H2 / 2], jitter: 0.03 })); cover.position.y = s * 2; g.add(cover);
  g.page = page; g.open = (k) => { cover.rotation.z = Math.PI * 0.985 * k; };
  g.open(1); return g;
}
// Messy handwriting, k 0..1 written so far, crossed 0..1 crossed out. The writing is illegible on purpose: no real names.
export function scribble(g, w, h, k, crossed) {
  const R = rng(9); g.fillStyle = '#f4ecd6'; g.fillRect(0, 0, w, h); g.fillStyle = '#b9cbe0'; for (let y = 14; y < h; y += 10) g.fillRect(0, y, w, 1); g.fillStyle = '#e59a9a'; g.fillRect(11, 0, 1, h);
  const rows = 11; g.lineWidth = 1.5; g.lineJoin = 'round';
  for (let r = 0; r < rows; r++) {
    const p = clamp(k * rows - r), y = 11 + r * 10, len = 40 + R() * 34, tilt = (R() - 0.5) * 7, amp = 2 + R() * 3.4; g.strokeStyle = r % 4 === 2 ? '#7a2b2b' : '#27365f'; g.beginPath();
    for (let i = 0; i <= 60 * p; i++) { const u = i / 60; g[i ? 'lineTo' : 'moveTo'](15 + u * len + Math.sin(i * 1.9 + r) * 1.4, y - 2 + u * tilt + Math.sin(i * (0.9 + R() * 0.25) + r * 5) * amp * (0.55 + 0.45 * Math.sin(i * 0.4))); }
    if (p > 0) g.stroke();
    const q = clamp(crossed * rows * 0.75 - r * 0.7); if (q > 0 && r % 3 !== 1) { g.strokeStyle = '#d3122f'; g.lineWidth = 3; for (const d of [-2, 2]) { g.beginPath(); g.moveTo(13, y - 3 + d); g.lineTo(13 + (len + 4) * q, y - 3 - d + tilt * q); g.stroke(); } g.lineWidth = 1.5; }
  }
}

// Laptop: .open(0..1) lifts the lid, .screen is a surface.
export function laptop() {
  const g = new THREE.Group(), s = 0.05, b = new Vox().box(-12, 0, -8, 12, 0, 8, (x, y, z) => (z > -6 && z < 2 && Math.abs(x) < 11 ? ((x + z) % 2 ? '#2b3036' : '#3a4149') : '#c4c9cc')), l = new Vox().box(-12, 0, 0, 12, 16, 0, '#c4c9cc').art(['.r.', 'rrd', '.rd', '.g.'], { r: '#e01733', d: '#a00d28', g: '#24703d' }, -1, 6, -1);
  const lid = new THREE.Group(), screen = surface(1.16, 0.74, 580, 370, { light: 1.15 }); screen.position.set(0, 0.42, 0.029); lid.add(l.mesh(s, { jitter: 0.02 }), screen); lid.position.set(0, 0.03, -0.42);
  g.add(b.mesh(s, { jitter: 0.02 }), lid); g.screen = screen; g.open = (k) => { lid.rotation.x = Math.PI / 2 * (1 - k) - 0.24 * k; screen.visible = k > 0.15; }; g.open(1); return g;
}

export function mate() {
  const v = new Vox().box(-3, 0, -3, 3, 6, 3, (x, y, z) => { const r = [2.4, 3.1, 3.4, 3.4, 3.2, 2.9, 2.9][y]; return Math.hypot(x, z) > r ? undefined : y === 6 ? (Math.hypot(x, z) > 2.1 ? '#d9d9d6' : '#6f8f3a') : '#6d3f24'; });
  for (let i = 0; i < 8; i++) v.set(1 + Math.floor(i / 3), 6 + i, 0, '#e4e4e0');
  return v.mesh(0.036, { pivot: [0, 2, 0], jitter: 0.04 });
}
export function thermos() { return new Vox().box(-3, 0, -3, 3, 17, 3, (x, y, z) => (Math.hypot(x, z) > (y > 13 ? 2.2 : 3.2) ? undefined : y > 13 ? '#23272a' : y === 2 || y === 12 ? '#e9e9e4' : GREEN)).mesh(0.045); }
export function racket(s = 0.05) {
  const v = new Vox().box(-6, 0, 0, 6, 16, 1, (x, y) => { const d = Math.hypot(x, (y - 10) * 0.95); return y < 4 ? (Math.abs(x) < 1.1 ? '#22252a' : undefined) : d > 6.3 ? undefined : d > 5 ? '#22252a' : (x + 20) % 3 === 0 && y % 3 === 0 ? '#5c0d18' : RED; });
  return v.mesh(s, { pivot: [0, 8, 0] });
}
export function bulb() { return new Vox().box(-3, 0, -3, 3, 8, 3, (x, y, z) => { const r = y < 2 ? 1.5 : [2, 2.7, 3.3, 3.4, 3.2, 2.6, 1.6][y - 2]; return Math.hypot(x, z) > r ? undefined : y < 2 ? '#9aa0a3' : '*#ffd75e'; }).mesh(0.06, { glow: 2.2, jitter: 0.02 }); }
export function sign3d(str, color, size = 0.09, depth = 2) { return new Vox().text(str, color, 0, 0, 0, depth).mesh(size, { pivot: [(str.length * 6 - 2) / 2, 3, 0], glow: 1.4, jitter: 0.03 }); }
export const redCube = (s = 0.09) => new Vox().box(-2, -2, -2, 2, 2, 2, (x, y, z) => (Math.abs(x) + Math.abs(y) + Math.abs(z) === 6 ? undefined : Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) === 2 && [x, y, z].filter((q) => Math.abs(q) < 2 && q === 0).length === 2 ? '*#ff5a6e' : '*#d3122f')).mesh(s, { glow: 1.25, jitter: 0.08 });

// Little burst of cubes. draw(seconds since the burst)
export function burst(n, colors, { speed = 3.4, size = 0.09, seed = 4, up = 3.2, life = 1.5, g = 7 } = {}) {
  const v = new Vox(), R = rng(seed); for (let i = 0; i < n; i++) v.set(i, 0, 0, colors[i % colors.length]);
  const c = v.cubes(size), d = Array.from({ length: n }, () => { const a = R() * 6.283, q = speed * (0.35 + 0.65 * R()); return [Math.cos(a) * q, up * (0.4 + R()), Math.sin(a) * q * 0.6, R() * 8]; });
  c.group.castShadow = false;
  c.draw = (s) => { c.group.visible = s > 0 && s < life; if (c.group.visible) c.place((i) => [d[i][0] * s, d[i][1] * s - g * s * s / 2, d[i][2] * s, 1 - (s / life) ** 3, d[i][3] * s]); };
  c.draw(-1); return c;
}

// Club counter at night: back wall with a big window, counter in front. Counter top is at y = 1.04, characters stand at z ≈ -0.95.
export function clubRoom() {
  const g = new THREE.Group(), s = 0.125, wall = new Vox();
  wall.box(-34, 0, 0, 34, 52, 1, (x, y, z) => { if (x > -19 && x < 19 && y > 13 && y < 37) return undefined; const frame = x >= -21 && x <= 21 && y >= 11 && y <= 39; return frame ? '#f1ede1' : y < 11 ? (y === 10 ? '#143d25' : GREEN) : '#dccfae'; });
  wall.box(-1, 14, 0, 0, 36, 0, '#f1ede1');
  g.add(at(wall.mesh(s, { jitter: 0.03 }), 0, 0, -2.4));
  g.add(at(new Vox().box(-34, 0, -20, 34, 0, 34, (x, y, z) => ((Math.floor(x / 4) + Math.floor(z / 4)) % 2 ? '#8a6a4c' : '#7d5f43')).mesh(s, { jitter: 0.04 }), 0, -s / 2, 0));
  const top = new Vox(); top.box(-28, 7, -4, 28, 7, 4, (x) => (Math.floor(x / 9) % 2 ? '#a8743f' : '#b47e46')).box(-27, 0, -2, 27, 6, 3, (x, y) => (Math.abs(x) % 9 === 4 ? '#6d4526' : '#80532f'));
  g.add(at(top.mesh(0.139, { jitter: 0.05 }), 0, 0, 0));
  g.add(at(racket(0.055), -2.02 - 0.85, 3.0, -2.2), at(sign3d('LA MANZANA', RED, 0.052), 0, 5.35, -2.2));
  const lean = at(racket(0.055), -1.25, 0.5, 0.72, 0.3); lean.rotation.x = -0.2; const fb = ball(0.05); g.add(lean, at(fb, 1.3, fb.r, 1.1));
  const clock = new Vox().box(-5, -5, 0, 5, 5, 0, (x, y) => { const d = Math.hypot(x, y); return d > 5.3 ? undefined : d > 4 ? '#22252a' : (x === 0 && y >= 0 && y < 4) || (y === 0 && x > 0 && x < 3) ? '#c8102e' : '#f6f4ec'; }).mesh(0.06); g.add(at(clock, 2.95, 4.2, -2.25));
  return g;
}
// What is seen through the window: river, ceibo and the lit court with tiny players. .players is a list of { g, seed }.
export function outside() {
  const g = new THREE.Group();
  g.field = at(new THREE.Group(), 0, 0.9, -3.2); g.field.rotation.x = 0.2; g.add(g.field);
  g.field.add(at(new Vox().box(-60, 0, -14, 60, 0, 4, (x, y, z) => (Math.abs(z + 5) === 7 || Math.abs(x) % 40 === 20 ? '#e8efe0' : Math.floor((x + 90) / 6) % 2 ? '#48b05c' : '#3c9e50')).mesh(0.16), 0, 0, -3.8));
  g.add(at(new Vox().box(-60, 0, 0, 60, 7, 0, (x, y) => (y % 3 === 1 && Math.floor((x + 90 + y * 5) / 3) % 9 === 0 ? '*#8fb4e8' : '#2b4a7d')).mesh(0.25, { glow: 0.7 }), 0, 1.9, -12), at(buildings(11, 90, 0.24), 0, 3.2, -14));
  g.add(at(ceibo(0.13, 8), -2.2, 1.7, -8.6)); const f = [-4.6, 3.1].map((x) => at(floodlight(4.2), x, 1, -10)); f.forEach((l) => l.set(1)); g.add(...f);
  return g;
}
export { back, wobble };
