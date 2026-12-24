// The fixed cast. TOMAS and PADRE are the single source of truth for how they look: change them here, never in a scene.
import * as THREE from 'three';
import { Vox, clamp, lerp, rng } from './vox.js';

export const S = 0.08; // size of one cube of a character
export const TOMAS = {
  name: 'Tomás', skin: '#eeb58d', skinDark: '#d99a72', hair: '#3a2418', brow: '#2b1a11', hairStyle: 'swoop',
  moustache: '#4a2e1c', // rasgo distintivo: siempre presente, chico y fino (estilo surfer), nunca grande
  shirt: '#2f8a4c', shirtDark: '#24703d', flower: true, pants: '#2b3a5c', shoes: '#f2f0ea', sole: '#c9c6bd',
};
export const PADRE = {
  name: 'Padre', skin: '#e6ab86', skinDark: '#cd8f69', hair: '#b9bcc0', brow: '#8f9296', hairStyle: 'short',
  shirt: '#f1ede1', shirtDark: '#1f4b33', polo: true, belly: true, pants: '#6b5a48', shoes: '#4a3527', sole: '#2c2019',
};

const round = (x0, x1, y0, y1, z0, z1) => (x, y, z) => (x === x0 || x === x1) + (y === y0 || y === y1) + (z === z0 || z === z1) < 2;

export function makePerson(o) {
  const M = (v, pivot, extra) => v.mesh(S, { pivot, jitter: 0.035, ...extra });
  const root = new THREE.Group(), body = new THREE.Group(), neck = new THREE.Group(), wide = o.belly ? 1 : 0;
  root.add(body); body.position.y = 9 * S;

  // torso: x -6..5, y 0..10, z -3..3
  const t = new Vox(), ok = round(-6 - wide, 5 + wide, -1, 11, -3, 3);
  t.box(-6 - wide, 0, -3, 5 + wide, 10, 3, (x, y, z) => (!ok(x, y, z) ? undefined : y === 0 && !o.polo ? o.shirtDark : o.shirt));
  if (o.belly) t.box(-6, 0, 4, 5, 6, 4, (x, y) => ((x === -6 || x === 5) && (y === 0 || y === 6) ? undefined : o.shirt));
  t.box(-5, 0, -2, 4, 0, 2, '#2a2320');
  if (o.polo) { t.box(-3, 10, 3, 2, 10, 4, o.shirtDark).box(-4, 10, -3, 3, 11, 3, (x, y, z) => (Math.abs(x + 0.5) > 2.5 || z < -1 || z > 1 ? o.shirtDark : undefined)); t.box(-1, 7, 3, 0, 9, 3, o.shirtDark); } else t.box(-3, 10, 1, 2, 11, 3, (x, y, z) => (y === 10 ? o.skin : undefined));
  if (o.number) t.art(['ww', 'ww'], { w: '#ffffff' }, -1, 6, 3);
  // ceibo flower on the chest: big curved petal, dark keel, green calyx
  if (o.flower) t.art(['.r...', '.rr..', 'rrr.d', 'rrrdd', '.rrd.', '..g..', '.g...'], { r: '#e01733', d: '#a00d28', g: '#123d22' }, 0, 3, 4);
  body.add(M(t, [-0.5, -0.5, 0]));

  // head: x -7..6, y 0..12, z -6..5
  const h = new Vox(), okH = round(-7, 6, 0, 12, -6, 5);
  h.box(-7, 0, -6, 6, 12, 5, (x, y, z) => (okH(x, y, z) ? o.skin : undefined));
  h.box(-8, 4, -1, -8, 7, 1, o.skinDark).box(7, 4, -1, 7, 7, 1, o.skinDark);
  h.box(-1, 4, 6, 0, 5, 6, o.skinDark);
  h.box(-5, 4, 5, -5, 4, 5, '#e08f74').box(4, 4, 5, 4, 4, 5, '#e08f74');
  const hr = o.hair, st = o.hairStyle;
  if (st === 'receding') {
    h.box(-8, 5, -7, 7, 13, 1, (x, y, z) => ((x === -8 || x === 7) && y >= 7 && y <= 11 && z <= 1 && z >= -6) || (z === -7 && y <= 11 && x > -8 && x < 7) || (y === 13 && z <= -1 && z >= -6 && x > -7 && x < 6) || (y === 12 && (x === -7 || x === 6 || z === -6) && z <= 0 && z >= -6) ? hr : undefined);
  } else {
    h.box(-8, 3, -7, 7, 14, 6, (x, y, z) => {
      const side = (x === -8 || x === 7) && y >= 8 && y <= 12 && z >= -6 && z <= 2, nape = z === -7 && y <= 12 && x > -8 && x < 7, burn = (x === -8 || x === 7) && y >= 6 && z === 2 && y < 9;
      const top = y === 13 && x > -8 && x < 7 && z > -7 && z < 6, cap = y === 14 && x > -7 && x < 6 && z > -6 && z < 5, edge = y === 12 && (x === -7 || x === 6 || z === -6 || z === 5);
      const fringe = z === 6 && y >= 12 - (x > 1 ? 1 : 0) && y <= 13 && x > -7 && x < 6;
      return side || nape || burn || top || cap || edge || fringe ? hr : undefined;
    });
    if (st === 'swoop') h.box(-5, 15, -2, 4, 15, 5, (x, y, z) => (x > -4 || z > 1 ? hr : undefined)).box(-2, 16, 2, 4, 16, 5, hr).box(-3, 14, 5, 5, 15, 6, hr).box(1, 11, 6, 5, 12, 6, hr);
    if (st === 'long') h.box(-8, 1, -7, 7, 8, -4, (x, y, z) => (x === -8 || x === 7 || z === -7 ? hr : undefined));
  }
  neck.add(M(h, [-0.5, -0.5, -0.5])); neck.position.y = 11 * S; body.add(neck);
  if (o.moustache) {
    // chico y fino, estilo surfer: cubitos de medio tamaño, apenas más ancho que la nariz
    const m = new Vox().art(['..####.####..', '######.######'], { '#': o.moustache }, -6, 0, 0, 1);
    neck.moustache = m.mesh(S / 2, { pivot: [0, 0.5, -0.5], jitter: 0.05 }); neck.moustache.position.set(0, 3.1 * S, 6 * S); neck.add(neck.moustache);
  }
  const part = (v, x, y, z) => { const g = M(v, [-0.5, 0, 0], { shadow: false, jitter: 0 }); g.position.set(x * S, y * S, z * S); neck.add(g); return g; };
  const eye = () => new Vox().art(['ko', 'kk', 'kk'], { k: '#1b1412', o: '#ffffff' }, -1, -1, 0);
  neck.eyes = [part(eye(), -3, 7, 5.6), part(eye(), 3, 7, 5.6)];
  neck.brows = [-3.5, 3.5].map((x) => part(new Vox().box(-2, 0, 0, 1, 0, 0, o.brow), x, 10, 5.95));
  neck.mouth = part(new Vox().box(-2, 0, 0, 1, 0, 0, '#8c3b34'), 0, o.moustache ? 1 : 1.6, 5.6);

  neck.smile = o.moustache ? null : part(new Vox().set(-3, 0, 0, '#8c3b34').set(2, 0, 0, '#8c3b34'), 0, 2.6, 5.6);

  // limbs: every arm bends at the elbow and is posed by where the hand goes
  const arms = [-1, 1].map((side) => {
    const up = new THREE.Group(), low = new THREE.Group(), hand = new THREE.Group(), ua = new Vox(), fa = new Vox();
    ua.box(-2, -6, -2, 1, 1, 1, (x, y, z) => (y > -5 ? (y === -4 ? o.shirtDark : o.shirt) : o.skin));
    fa.box(-2, -6, -2, 1, 0, 1, (x, y, z) => (y === -6 && (x === -2 || x === 1) && (z === -2 || z === 1) ? undefined : o.longSleeve && y > -4 ? o.shirt : o.skin));
    up.add(M(ua, [-0.5, 0, -0.5])); low.add(M(fa, [-0.5, 0, -0.5])); low.scale.set(0.96, 1, 0.96);
    up.position.set(side * (8 + wide) * S, 9 * S, 0); low.position.y = -6 * S; hand.position.y = -6 * S; low.add(hand); up.add(low); body.add(up);
    return { side, up, low, hand };
  });
  const legs = [-1, 1].map((side) => {
    const g = new THREE.Group(), l = new Vox();
    l.box(-2, -8, -2, 2, 0, 2, (x, y) => (y < -7 ? o.sole : y < -5 ? o.shoes : o.shorts && y < -3 ? o.skin : o.pants)).box(-2, -8, 3, 2, -7, 4, (x, y) => (y < -7 ? o.sole : o.shoes));
    g.add(M(l, [0, 0.5, 0])); g.position.set(side * 3 * S, 0, 0); body.add(g); return g;
  });

  if (o.moustache) { neck.smile = new Vox().set(-4, 0, 0, '#8c3b34').set(4, 0, 0, '#8c3b34').mesh(S / 2, { shadow: false, jitter: 0 }); neck.smile.position.set(0, 1.5 * S, 5.85 * S); neck.add(neck.smile); }

  const p = { root, body, neck, arms, legs, spec: o, seed: rng([...o.name].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) | 0)() * 10 };
  if (o.name === 'extra') p.seed = o.seed ?? 1;
  return p;
}

const v = () => new THREE.Vector3(), DOWN = new THREE.Vector3(0, -1, 0);
const A = 6 * S, B = 6.5 * S;
// Puts the hand at a point measured from the character's hips (x to its left side on screen, y up, z forward).
function reach(arm, target, pole) {
  const s = arm.up.position, d = v().set(...target).sub(s), L = clamp(d.length(), 0.18, A + B - 0.004), dir = d.normalize();
  const ca = clamp((A * A + L * L - B * B) / (2 * A * L), -1, 1), p = v().set(...pole).addScaledVector(dir, -v().set(...pole).dot(dir)).normalize();
  const e = v().addScaledVector(dir, A * ca).addScaledVector(p, A * Math.sqrt(1 - ca * ca)), end = v().addScaledVector(dir, L);
  arm.up.quaternion.setFromUnitVectors(DOWN, e.clone().normalize());
  arm.low.quaternion.copy(arm.up.quaternion).invert().multiply(new THREE.Quaternion().setFromUnitVectors(DOWN, end.sub(e).normalize()));
}

// Poses a character. All fields are optional.
//   at [x, y, z], turn, lean, bob, walk (phase), head [turn, nod, tilt], handR / handL [x, y, z] from the hips
//   (R is the character's right hand, on the left of the screen), brows -1 worried … 1 angry, happy 0..1, talk 0..1
export function pose(p, t, o = {}) {
  const { at = [0, 0, 0], turn = 0, lean = 0, bob = 0, walk, head = [0, 0, 0], brows = 0, talk = 0, wide = 1, squash = 0 } = o, breathe = Math.sin(t * 2.4 + p.seed) * 0.012;
  p.root.position.set(...at); p.root.rotation.y = turn; p.root.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);
  const w = walk == null ? 0 : Math.sin(walk), step = walk == null ? 0 : Math.abs(Math.cos(walk)) * 0.06;
  p.body.position.y = 9 * S + bob + step; p.body.rotation.x = lean;
  p.legs[0].rotation.x = w * 0.7; p.legs[1].rotation.x = -w * 0.7;
  p.neck.position.y = 11 * S + breathe; p.neck.rotation.set(head[1], head[0], head[2]);
  const rest = 8.6 * S;
  const hr = o.handR ?? [-rest, -0.2 + breathe, 0.12 - w * 0.42], hl = o.handL ?? [rest, -0.2 + breathe, 0.12 + w * 0.42];
  reach(p.arms[0], hr, o.poleR ?? [-0.6, -0.5, -0.6]); reach(p.arms[1], hl, o.poleL ?? [0.6, -0.5, -0.6]);
  const cyc = 3.1 + (p.seed % 1), ph = (t + p.seed) % cyc, blink = o.closed ? 0.12 : ph < 0.13 ? 0.12 : 1;
  p.neck.eyes.forEach((e) => e.scale.set(wide, blink * wide, 1));
  p.neck.brows.forEach((b, i) => { b.position.y = (10 + (o.lift ?? 0) + breathe * 4) * S; b.rotation.z = (i ? -1 : 1) * -brows * 0.35; });
  const chat = talk * (0.5 + 0.5 * Math.sin(t * 34)) * (0.6 + 0.4 * Math.sin(t * 13 + 1));
  if (p.neck.moustache) p.neck.mouth.scale.set(0.7 + 0.15 * (o.happy ?? 0), 0.65 + chat * 0.75, 1); else p.neck.mouth.scale.set(1 + 0.3 * (o.happy ?? 0), 1 + chat * 2.2, 1);
  if (p.neck.smile) p.neck.smile.visible = (o.happy ?? 0) > 0.4;
  if (p.neck.moustache) { p.neck.moustache.position.y = (3.1 + chat * 0.35 + (o.happy ?? 0) * 0.12) * S; p.neck.moustache.rotation.z = talk * Math.sin(t * 21) * 0.05; p.neck.moustache.scale.x = 1 + (o.happy ?? 0) * 0.06; }
}
export const mixPose = (a, b, k) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((n) => {
  const none = n === 'wide' ? 1 : 0, x = a[n] ?? (Array.isArray(b[n]) ? b[n] : none), y = b[n] ?? (Array.isArray(a[n]) ? a[n] : none);
  return [n, Array.isArray(x) ? x.map((q, i) => lerp(q, y[i], k)) : lerp(x, y, k)];
}));
