// Voxel core: maths, a voxel grid that becomes one mesh (with baked corner shading) and a pixel font.
// Everything that moves must be a function of time only, so any frame can be rendered on its own.
import * as THREE from 'three';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const easeOut = (x) => 1 - (1 - clamp(x)) ** 3;
export const easeIn = (x) => clamp(x) ** 2.4;
export const back = (x) => { x = clamp(x) - 1; return 1 + 2.7 * x ** 3 + 1.7 * x ** 2; }; // overshoots, then settles
export const wobble = (s, f = 24, d = 7) => (s > 0 ? Math.exp(-d * s) * Math.sin(f * s) : 0); // shake s seconds after a hit
export const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Value at time t through [time, value, 'cut'?] keys, eased between keys. Values are numbers or arrays.
export function track(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i], [b, vb, cut] = keys[i + 1];
    if (t < b) {
      if (cut) return va;
      const k = smooth(a, b, t);
      return Array.isArray(va) ? va.map((v, j) => lerp(v, vb[j], k)) : lerp(va, vb, k);
    }
  }
  return keys.at(-1)[1];
}

// Face texture: a soft darker rim, so every cube reads as a separate cube up close.
const rim = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#d2d2d2'; g.fillRect(0, 0, 32, 32);
  g.fillStyle = '#ffffff'; g.fillRect(1, 1, 30, 30);
  g.fillStyle = '#f3f3f3'; g.fillRect(3, 3, 27, 27);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
})();
export const litMat = new THREE.MeshLambertMaterial({ vertexColors: true, map: rim });
export const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, map: rim });

const key = (x, y, z) => (x + 512) | ((y + 512) << 10) | ((z + 512) << 20);
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const AO = [0.52, 0.7, 0.86, 1];

export class Vox {
  constructor() { this.m = new Map(); }
  has(x, y, z) { return this.m.has(key(x, y, z)); }
  // c: '#rrggbb', or '*#rrggbb' for a cube that gives light. null removes the cube.
  set(x, y, z, c) { if (c == null) this.m.delete(key(x, y, z)); else this.m.set(key(x, y, z), [x, y, z, c]); return this; }
  // Inclusive box. c can be a function (x, y, z) => colour | undefined (undefined leaves it as it was).
  box(x0, y0, z0, x1, y1, z1, c) {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) {
      const v = typeof c === 'function' ? c(x, y, z) : c;
      if (v !== undefined) this.set(x, y, z, v);
    }
    return this;
  }
  // Rows of characters, top row first; palette maps a character to a colour. Anything else is skipped.
  art(rows, pal, x0, y0, z, depth = 1) {
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) for (let d = 0; d < depth; d++) this.set(x0 + i, y0 + rows.length - 1 - j, z - d, pal[ch]); }));
    return this;
  }
  text(str, c, x0, y0, z, depth = 1) {
    [...str].forEach((ch, i) => (FONT[ch] ?? FONT['?']).forEach((row, j) => { for (let k = 0; k < 5; k++) if (row & (16 >> k)) for (let d = 0; d < depth; d++) this.set(x0 + i * 6 + k, y0 + 6 - j, z - d, c); }));
    return this;
  }
  // One mesh with only the visible faces. pivot is in voxels; jitter varies each cube's tone.
  mesh(size, { pivot = [0, 0, 0], jitter = 0.05, shadow = true, glow = 1.8, seed = 1 } = {}) {
    const out = new THREE.Group(), sets = { lit: [[], [], [], [], []], glow: [[], [], [], [], []] };
    const col = new THREE.Color(), cache = new Map();
    for (const [x, y, z, c] of this.m.values()) {
      const isGlow = c[0] === '*', [P, N, C, U, I] = sets[isGlow ? 'glow' : 'lit'];
      if (!cache.has(c)) { col.set(isGlow ? c.slice(1) : c); cache.set(c, [col.r, col.g, col.b]); }
      const base = cache.get(c), h = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719 + seed) * 43758.5453, j = (isGlow ? glow : 1) * (1 + ((h - Math.floor(h)) * 2 - 1) * jitter);
      for (const n of DIRS) {
        if (this.has(x + n[0], y + n[1], z + n[2])) continue;
        const ax = n[0] ? 0 : n[1] ? 1 : 2, u = (ax + 1) % 3, v = (ax + 2) % 3, i0 = P.length / 3, ao = [];
        for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const q = [x, y, z], s1 = [x + n[0], y + n[1], z + n[2]], s2 = [...s1], s3 = [...s1];
          q[ax] += n[ax] / 2; q[u] += a / 2; q[v] += b / 2;
          s1[u] += a; s2[v] += b; s3[u] += a; s3[v] += b;
          const o1 = this.has(...s1), o2 = this.has(...s2), k = o1 && o2 ? 0 : 3 - o1 - o2 - this.has(...s3);
          ao.push(k);
          P.push((q[0] - pivot[0]) * size, (q[1] - pivot[1]) * size, (q[2] - pivot[2]) * size);
          N.push(...n); U.push((a + 1) / 2, (b + 1) / 2);
          const m = j * (isGlow ? 1 : AO[k]); C.push(base[0] * m, base[1] * m, base[2] * m);
        }
        const q = ao[0] + ao[2] > ao[1] + ao[3] ? [0, 1, 2, 0, 2, 3] : [1, 2, 3, 1, 3, 0];
        if (n[ax] < 0) q.reverse();
        I.push(...q.map((k) => i0 + k));
      }
    }
    for (const [name, [P, N, C, U, I]] of Object.entries(sets)) if (P.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
      const m = new THREE.Mesh(g, name === 'lit' ? litMat : glowMat);
      m.castShadow = m.receiveShadow = shadow && name === 'lit'; out.add(m);
    }
    return out;
  }
  // Loose cubes, for things that build themselves: returns { group, place((i, n, home) => [x, y, z, scale, spin]) }.
  cubes(size, { pivot = [0, 0, 0], order = (a, b) => a[1] - b[1] || a[0] - b[0], glow = false } = {}) {
    const list = [...this.m.values()].sort(order), mat = (glow ? glowMat : litMat).clone(); mat.vertexColors = false;
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(size, size, size), mat, list.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
    const home = list.map(([x, y, z]) => [(x - pivot[0]) * size, (y - pivot[1]) * size, (z - pivot[2]) * size]);
    list.forEach((v, i) => im.setColorAt(i, new THREE.Color(v[3].replace('*', ''))));
    const place = (fn) => {
      list.forEach((_, i) => { const [x, y, z, s = 1, r = 0] = fn(i, list.length, home[i]); M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(r, r * 1.3, r * 0.6)), new THREE.Vector3(s, s, s)); im.setMatrixAt(i, M); });
      im.instanceMatrix.needsUpdate = true;
    };
    place((i, n, h) => h);
    return { group: im, place, count: list.length };
  }
}

export const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };
export const group = (...kids) => { const g = new THREE.Group(); g.add(...kids); return g; };

// 5x7 pixel capitals, one number per row (bits left to right).
const FONT = Object.fromEntries(Object.entries({
  ' ': '00 00 00 00 00 00 00', A: '0E 11 11 1F 11 11 11', B: '1E 11 11 1E 11 11 1E', C: '0E 11 10 10 10 11 0E', D: '1E 11 11 11 11 11 1E', E: '1F 10 10 1E 10 10 1F',
  F: '1F 10 10 1E 10 10 10', G: '0E 11 10 17 11 11 0E', H: '11 11 11 1F 11 11 11', I: '0E 04 04 04 04 04 0E', J: '07 02 02 02 02 12 0C', K: '11 12 14 18 14 12 11',
  L: '10 10 10 10 10 10 1F', M: '11 1B 15 15 11 11 11', N: '11 19 15 13 11 11 11', O: '0E 11 11 11 11 11 0E', P: '1E 11 11 1E 10 10 10', Q: '0E 11 11 11 15 12 0D',
  R: '1E 11 11 1E 14 12 11', S: '0F 10 10 0E 01 01 1E', T: '1F 04 04 04 04 04 04', U: '11 11 11 11 11 11 0E', V: '11 11 11 11 11 0A 04', W: '11 11 11 15 15 1B 11',
  X: '11 11 0A 04 0A 11 11', Y: '11 11 0A 04 04 04 04', Z: '1F 01 02 04 08 10 1F', '?': '0E 11 01 02 04 00 04', '!': '04 04 04 04 04 00 04', $: '04 0F 14 0E 05 1E 04', Ñ: '0E 00 11 19 15 13 11',
  0: '0E 11 13 15 19 11 0E', 1: '04 0C 04 04 04 04 0E', 2: '0E 11 01 02 04 08 1F', 3: '1F 02 04 02 01 11 0E', 4: '02 06 0A 12 1F 02 02', 5: '1F 10 1E 01 01 11 0E',
  6: '06 08 10 1E 11 11 0E', 7: '1F 01 02 04 08 08 08', 8: '0E 11 11 0E 11 11 0E', 9: '0E 11 11 0F 01 02 0C', ':': '00 04 04 00 04 04 00', '+': '00 04 04 1F 04 04 00', '%': '18 19 02 04 08 13 03', '.': '00 00 00 00 00 0C 0C',
}).map(([k, v]) => [k, v.split(' ').map((h) => parseInt(h, 16))]));
