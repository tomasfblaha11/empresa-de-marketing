// Piezas que comparten los reels: gancho, celular gigante, chat de ejemplo, "Tomás clava el cubo" y el cierre con la palabra.
// Uso: const k = await makeKit(times, dir, { images: {...} }); k.use(escena); y en cada acto k.reset() + k.solve() / k.closing().
import * as THREE from 'three';
import { Vox, clamp, lerp, smooth, easeOut, back, wobble, track, rng, group } from 'engine/vox.js';
import { makeStage } from 'engine/stage.js';
import { makePerson, pose, mixPose, TOMAS, PADRE, S } from 'engine/cast.js';
import * as P from 'engine/props.js';
import { groupWords, drawCaptions, drawLabel, hookPages, drawHook } from 'engine/overlay.js';

const norm = (w) => w.replace(/[.,:;¿?¡!]/g, '').toLowerCase();
export const image = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
// Personas de relleno: nunca llevan bigote ni flor, para que Tomás sea siempre Tomás.
export const extra = (o) => makePerson({ ...TOMAS, moustache: null, flower: false, hairStyle: 'short', ...o, name: 'extra', shirtDark: o.shirtDark ?? o.shirt });
export const wear = (p, vox, extraOpts) => { const m = vox.mesh(S, { pivot: [-0.5, -0.5, -0.5], ...extraOpts }); p.neck.add(m); return m; };
export const REST = { handR: [-0.69, -0.2, 0.12], handL: [0.69, -0.2, 0.12] };

// ---- dibujo 2D
export const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
export const txt = (g, s, x, y, size, c, w = 500, al = 'left') => { g.font = `${w} ${size}px "Instrument Sans Variable"`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); };
export const tap = (g, t, t0, x, y) => { const s = t - t0 + 0.12; if (s < 0 || s > 0.5) return; g.strokeStyle = `rgba(200,16,46,${1 - s * 2})`; g.lineWidth = 16; g.beginPath(); g.arc(x, y, 30 + s * 190, 0, 7); g.stroke(); g.fillStyle = `rgba(200,16,46,${0.45 * (1 - s * 2)})`; g.beginPath(); g.arc(x, y, 46, 0, 7); g.fill(); };

// Chat de ejemplo. msgs: [{ t, me, lines, img, imgH, crop, bold }]. Los tres puntitos salen solos antes de cada respuesta del negocio.
export function chat(g, w, h, t, { name, ini, color = '#17573a', tint = '#c8102e', msgs, limit = 1270 }) {
  g.fillStyle = '#ece5d8'; g.fillRect(0, 0, w, h); g.fillStyle = '#e2dac9'; for (let i = 0; i < 60; i++) g.fillRect((i * 173) % w, (i * 311) % h, 18, 18);
  const size = 54, lh = 66, pad = 34, H = (m) => m.lines.length * lh + 48 + (m.img ? (m.imgH ?? 280) + 20 : 0);
  let y = 230; const ys = msgs.map((m) => { const q = y; y += H(m) + 28; return q; });
  const scroll = msgs.reduce((s, m, i) => { const over = Math.max(0, ys[i] + H(m) - limit); return lerp(s, Math.max(s, over), smooth(m.t - 0.15, m.t + 0.15, t)); }, 0);
  g.save(); g.translate(0, -scroll);
  msgs.forEach((m, i) => {
    g.font = `550 ${size}px "Instrument Sans Variable"`; const bw = m.img ? 640 : Math.max(...m.lines.map((l) => g.measureText(l).width)) + pad * 2, bh = H(m), x = m.me ? w - 36 - bw : 36, k = clamp((t - m.t) / 0.22);
    if (!m.me && k <= 0 && t > (msgs[i - 1]?.t ?? m.t - 0.8) + 0.3 && t < m.t) { rr(g, 36, ys[i], 190, 92, 40, '#fff'); for (let j = 0; j < 3; j++) { g.fillStyle = '#8a938d'; g.beginPath(); g.arc(84 + j * 46, ys[i] + 46 - Math.max(0, Math.sin(t * 12 - j)) * 14, 12, 0, 7); g.fill(); } }
    if (k <= 0) return; const s = back(k), px = m.me ? x + bw : x;
    g.save(); g.translate(px, ys[i]); g.scale(s, s); g.translate(x - px, 0);
    rr(g, 0, 6, bw, bh, 30, 'rgba(0,0,0,.13)'); rr(g, 0, 0, bw, bh, 30, m.me ? '#d5f5c8' : '#fff'); let yy = 0;
    if (m.img) { const ih = m.imgH ?? 280; g.save(); g.beginPath(); g.roundRect(20, 20, bw - 40, ih, 20); g.clip(); if (typeof m.img === 'function') { g.translate(20, 20); m.img(g, bw - 40, ih, t); } else { const [sx, sy, sw, sh] = m.crop ?? [0, 0, m.img.width, m.img.height]; g.drawImage(m.img, sx, sy, sw, sh, 20, 20, bw - 40, ih); } g.restore(); yy = ih + 20; }
    m.lines.forEach((l, j) => txt(g, l, pad, yy + 76 + j * lh, size, m.link === j ? '#1463c9' : '#1f2421', m.bold === j || m.link === j ? 750 : 550)); g.restore();
  });
  g.restore();
  g.fillStyle = color; g.fillRect(0, 0, w, 190); g.fillStyle = '#fff'; g.beginPath(); g.arc(92, 118, 50, 0, 7); g.fill(); txt(g, ini, 92, 134, 44, tint, 750, 'center'); txt(g, name, 170, 112, 50, '#fff', 700); txt(g, 'en línea', 170, 160, 34, '#dbe9e1');
}
// Pantalla bloqueada con la hora y avisos que van cayendo. notes: [{ t, name, text }]
export function lockscreen(g, w, h, t, { time, notes, date }) {
  const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#1d2c5c'); q.addColorStop(1, '#0e1430'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  txt(g, date, w / 2, 190, 46, '#c9d4f5', 600, 'center'); txt(g, time, w / 2, 420, 250, '#fff', 700, 'center');
  notes.forEach((n, i) => { const k = clamp((t - n.t) / 0.25); if (k <= 0) return; const s = back(k), y = 520 + i * 225; g.save(); g.translate(w / 2, y + 95); g.scale(s, s); rr(g, -350, -95, 700, 198, 38, '#f4f6f1'); rr(g, -322, -62, 96, 96, 26, '#25b457'); g.fillStyle = '#fff'; g.beginPath(); g.arc(-274, -14, 28, 0, 7); g.fill(); txt(g, n.name, -200, -26, 40, '#1f2421', 750); txt(g, n.text, -200, 36, 46, '#1f2421', 550); g.restore(); });
}

export async function makeKit(times, dir, { word, images = {}, captionsY = 1420, dark = false } = {}) {
  const at = (w, n = 0) => { const q = times.words.filter((x) => norm(x.w) === norm(w))[n]; if (!q) throw new Error('No está la palabra: ' + w); return q.t0; };
  const stage = makeStage(), hookEnd = times.scenes[1].t0, caps = groupWords(times.words.filter((w) => w.t0 >= hookEnd)), pages = hookPages(times.words.filter((w) => w.t0 < hookEnd));
  const img = Object.fromEntries(await Promise.all(Object.entries(images).map(async ([n, f]) => [n, await image(dir + f)]))), logo = await image('/engine/assets/logo.svg');
  const last = (w) => times.words.filter((x) => norm(x.w) === norm(w)).at(-1).t0;
  const talk = (t) => (times.words.some((w) => t > w.t0 && t < w.t1) ? 1 : 0), END = times.dur, root = new THREE.Group();

  const tom = makePerson(TOMAS), cube = P.redCube(0.05);
  const petals = P.burst(60, ['#e01733', '#c8102e', '#ff8a96', '#f6f1e4'], { speed: 4.2, up: 4.6, life: 2.2, seed: 8 }), dust = P.burst(26, ['#e8f0dc', '#f0dcc0', '#e01733'], { speed: 3.6, up: 2, life: 0.9 });
  const phone = new THREE.Group(), pv = new Vox().box(-11, 0, -1, 11, 46, 1, (x, y) => ((Math.abs(x) === 11) && (y === 0 || y === 46) ? undefined : '#20262b'));
  const screen = P.surface(2.0, 4.41, 780, 1720, { light: 0.86 }); screen.position.set(0, 2.35, 0.153); phone.add(pv.mesh(0.1), screen);
  const check = new Vox().art(['.........##', '........###', '.......###.', '##....###..', '###..###...', '.######....', '..####.....', '...##......'], { '#': '#25b457' }, 0, 0, 0, 3).mesh(0.17, { pivot: [5, 3.5, 0] });
  // logo en cubos
  const lv = new Vox(); { const n = 30, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.drawImage(logo, 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const q = (y * n + x) * 4; if (d[q + 3] > 120) { const col = d[q] > 178 ? '#e8193a' : d[q] > 100 ? '#a60d27' : '#4f9166'; lv.set(x, n - 1 - y, 0, col).set(x, n - 1 - y, -1, col); } } }
  const brand = lv.cubes(0.088, { pivot: [16, 15, 0] }), BR = rng(21), from = Array.from({ length: brand.count }, () => [(BR() - 0.5) * 9, BR() * 5 - 5, BR() * 5, BR() * 9]);
  // globo de comentario con la palabra
  const paper = dark ? '#1f5b36' : '#fbf8ee', bubble = new THREE.Group(), n = word.length * 6 - 1, s = Math.min(0.17, 3.3 / n), hw = Math.round((n * s) / 2 / 0.085) + 5, hh = Math.round((7 * s) / 2 / 0.085) + 4, cut = (x, y) => (Math.abs(x) > hw - 3 && Math.abs(y) > hh - 3 && Math.abs(x) - (hw - 3) + Math.abs(y) - (hh - 3) > 3 ? undefined : paper);
  const letters = new Vox().text(word, dark ? '*#fff6df' : '*#d3122f', 0, 0, 1, 2).mesh(s, { pivot: [(n - 1) / 2, 3, 0], glow: 1.15, jitter: 0.02 }); letters.position.set(0, 0, 0.14);
  bubble.add(new Vox().box(-hw, -hh, 0, hw, hh, 1, cut).box(-hw + 8, -hh - 5, 0, -hw + 14, -hh - 1, 1, (x, y) => (x + hw - 8 > y + hh + 7 ? undefined : paper)).mesh(0.085, { jitter: 0.02 }), letters);
  // globitos de mensaje: flotan en desorden y se ordenan con "Esto se ordena"
  const msgIcon = (c = '#25b457') => new Vox().box(-4, -3, 0, 4, 3, 1, (x, y) => (Math.abs(x) === 4 && Math.abs(y) === 3 ? undefined : c)).set(-3, -4, 0, c).set(-2, -4, 0, c).set(-3, -5, 0, c).box(-2, 0, 2, -2, 0, 2, '#ffffff').box(0, 0, 2, 0, 0, 2, '#ffffff').box(2, 0, 2, 2, 0, 2, '#ffffff').mesh(0.07);
  const icons = Array.from({ length: 9 }, () => msgIcon()), IR = rng(5), mess = icons.map((_, i) => [(IR() - 0.5) * 3.7, 3.6 + IR() * 2.6, 0.4 + IR() * 1.2, IR() * 6]);
  root.add(tom.root, cube, petals.group, dust.group, phone, check, brand.group, bubble, ...icons);

  const cam = (t, keys, shake = 0) => { const v = track(t, keys), q = (a) => Math.sin(t * a) * 0.012 + Math.sin(t * 43 + a) * shake; stage.look([v[0] + q(1.1), v[1] + q(1.7), v[2]], [v[3], v[4], v[5]], v[6]); };
  const reset = () => { root.children.forEach((q) => { q.visible = false; }); petals.draw(-1); dust.draw(-1); };
  const hand = (p, i) => { p.root.updateMatrixWorld(true); return p.arms[i].hand.getWorldPosition(new THREE.Vector3()); };
  const TOM = [-1.36, 0, 2.1];
  const VIEW = { tomas: [-1.2, 1.9, 9.6, -1.3, 1.95, 2, 40], wide: [0, 2.5, 13.2, -0.12, 2.25, 1, 40], mid: [0.25, 2.8, 10, 0.25, 2.55, 1, 40], close: [0.5, 2.9, 8.5, 0.43, 2.72, 1, 40] };

  // Tomás clava el cubo rojo y brota el celular. paint(g, w, h, t); flip: segundo en que cambia de pantalla girando; happy: festejo.
  function solve(t, { t0, slam, paint, happy = 1e9, flip, tomas = {} }) {
    const q = back((t - slam) / 0.5), raise = smooth(t0 + 0.02, slam - 0.3, t), down = clamp((t - slam + 0.14) / 0.14), rest = smooth(slam + 0.25, slam + 0.6, t), h = [-0.55 - 0.1 * raise, lerp(0.1, 1.45, raise) - down * 1.2, 0.35 + down * 0.45];
    const act = { at: [TOM[0], Math.max(0, Math.sin(clamp((t - slam + 0.42) / 0.42) * 3.14)) * 0.45, TOM[2]], turn: 0.42, handR: h, brows: 0.3, talk: talk(t), happy: 0.6, lean: down * 0.2 * (1 - rest), squash: Math.max(0, wobble(t - slam, 18, 8)) * 0.18 };
    const point = { at: TOM, turn: 0.42, handL: [0.62, 0.62 + Math.sin(t * 3) * 0.06, 0.5], handR: [-0.62, 0.05, 0.3], happy: 0.8, talk: talk(t), head: [0.28 + Math.sin(t * 1.4) * 0.1, -0.12, 0], ...tomas };
    const cheer = { ...point, at: [TOM[0], Math.abs(Math.sin((t - happy) * 8)) * 0.3, TOM[2]], handL: [0.72, 1.55, 0.2], handR: [-0.72, 1.55, 0.2], happy: 1, poleL: [1, 0, 0], poleR: [-1, 0, 0], head: [0, -0.1, 0], turn: 0.1 };
    tom.root.visible = true; pose(tom, t, mixPose(mixPose(act, point, rest), cheer, smooth(happy - 0.05, happy + 0.15, t)));
    cube.visible = t < slam + 0.02; cube.position.copy(hand(tom, 0)).add(new THREE.Vector3(0, 0.12, 0.12)).lerp(new THREE.Vector3(0.5, 0.1, 1.0), clamp((t - slam + 0.1) / 0.1)); cube.rotation.set(t * 3, t * 4, 0); cube.scale.setScalar(0.6 + 0.9 * raise);
    const spin = flip ? (1 - easeOut((t - flip) / 0.45)) * (t > flip ? -Math.PI * 2 : 0) : 0;
    phone.visible = t > slam; phone.scale.set(Math.max(0.01, q), Math.max(0.01, back((t - slam) / 0.42)), Math.max(0.01, q)); phone.position.set(0.52, 0.05, 0.6); phone.rotation.set(0, -0.08 + (1 - clamp(q)) * 2.4 + Math.sin(t * 1.2) * 0.02 + spin, 0);
    if (phone.visible) screen.paint(paint, t);
    dust.group.position.set(0.5, 0.2, 1.1); dust.draw(t - slam); if (happy < 1e8) { petals.group.position.set(0.4, 3.0, 1.5); petals.draw(t - happy); check.visible = t > happy; check.position.set(0.55, 2.6, 1.35); check.scale.setScalar(Math.max(0.01, back((t - happy) / 0.3))); check.rotation.y = -0.1 + (1 - easeOut((t - happy) / 0.4)) * 3; }
    return Math.abs(wobble(t - slam, 26, 6)) * 0.1 * (t > slam ? 1 : 0);
  }
  // Celular solo, vibrando (ganchos).
  function ringing(t, paint, { pos = [0, 0.05, 0.6], power = 1 } = {}) { const b = Math.sin(t * 5.2) > -0.35 ? power : 0; phone.visible = true; phone.scale.setScalar(1); phone.position.set(pos[0] + Math.sin(t * 61) * 0.035 * b, pos[1] + Math.abs(Math.sin(t * 47)) * 0.04 * b, pos[2]); phone.rotation.set(0, Math.sin(t * 1.3) * 0.08, Math.sin(t * 53) * 0.022 * b); screen.paint(paint, t); }

  // Cierre: "Esto se ordena" (los mensajes se acomodan), la marca y el globo con la palabra. mates: [{ p, x, z, turn, on(t) }]
  function closing(t, { mates = [], dx = 0 } = {}) {
    const S6 = times.scenes.at(-1), ord = at('ordena'), mk = at('Ceibo'), web = at('Comentá'), say = last(word), solo = !mates.length, x0 = (solo ? 0 : -0.98) + dx;
    const calm = { at: [x0, 0, 2.6], turn: solo ? 0 : 0.16, happy: 0.9, talk: talk(t), head: [0.05, 0, 0], handR: [-0.66, 0.02, 0.25], handL: [0.66, 0.02, 0.25] };
    const up = smooth(S6.t0, ord - 0.22, t), down = clamp((t - ord + 0.12) / 0.12), slamPose = { ...calm, at: [x0, Math.max(0, Math.sin(clamp((t - ord + 0.36) / 0.36) * 3.14)) * 0.35, 2.6], brows: 0.3, lean: down * 0.18, handR: [-0.6, lerp(0.1, 1.45, up) - down * 1.2, 0.4 + down * 0.4], squash: Math.max(0, wobble(t - ord, 18, 8)) * 0.15 };
    let p = mixPose(slamPose, calm, smooth(ord + 0.2, ord + 0.5, t)); p = mixPose(p, { ...calm, handL: [0.72, 0.7 + Math.sin(t * 5) * 0.05, 0.45], handR: [-0.72, 0.7 + Math.sin(t * 5 + 1) * 0.05, 0.45] }, smooth(mk - 0.4, mk - 0.1, t));
    p = mixPose(p, { ...calm, turn: 0.05, handL: [0.6, 1.6, 0.3], poleL: [1, -0.1, 0], handR: [-0.62, 0.35, 0.45], head: [0.04, -0.1, 0.04], happy: 1, bob: Math.abs(Math.sin(t * 6)) * 0.05 }, smooth(web - 0.05, web + 0.25, t)); tom.root.visible = true; pose(tom, t, p);
    cube.visible = t < ord + 0.02; cube.position.copy(hand(tom, 0)).add(new THREE.Vector3(0, 0.12, 0.12)).lerp(new THREE.Vector3(x0 - 0.3, 0.1, 3.4), clamp((t - ord + 0.08) / 0.08)); cube.rotation.set(t * 3, t * 4, 0); cube.scale.setScalar(0.6 + 0.9 * up);
    icons.forEach((m, i) => { const o = back((t - ord - i * 0.03) / 0.4), out = easeOut((t - mk + 0.45) / 0.25), a = mess[i]; m.visible = out < 1; m.position.set(lerp(a[0] + Math.sin(t * 2 + i) * 0.25, ((i % 3) - 1) * 0.95, o), lerp(a[1] + Math.cos(t * 2.4 + i * 2) * 0.2, 5.7 - Math.floor(i / 3) * 0.85, o), lerp(a[2], 1.4, o)); m.rotation.set(0, lerp(Math.sin(t * 2 + i) * 0.7, 0, o), lerp(Math.sin(t * 4 + a[3]) * 0.6, 0, o)); m.scale.setScalar(Math.max(0.01, 1 - out)); });
    mates.forEach(({ p: q, x = 1.02, z = 2.45, turn = -0.18, scale = 1 }, i) => { q.root.visible = true; const j = t > ord && t < ord + 0.8 ? Math.abs(Math.sin((t - ord) * 7.8)) * 0.22 : 0, a = { at: [x, j, z], turn, happy: 1, head: [-0.1, Math.sin(t * 2.2 + i) * 0.05, 0], handR: [-0.7, 0.02, 0.25], handL: [0.7, 0.02, 0.25] }; pose(q, t, mixPose(a, { ...a, at: [x, Math.abs(Math.sin(t * 5 + i)) * 0.06, z], handR: [-0.72, 1.45 + Math.sin(t * 12) * 0.1, 0.25], poleR: [-1, -0.2, 0] }, smooth(web, web + 0.3, t))); if (scale !== 1) q.root.scale.multiplyScalar(scale); });
    const leave = easeOut((t - web + 0.25) / 0.3); brand.group.visible = t > mk - 0.35 && leave < 1; brand.group.position.set(0, 5.15, 1.6); brand.group.scale.setScalar(1 - leave * 0.999); brand.group.rotation.y = Math.sin(t * 1.3) * 0.18;
    if (brand.group.visible) brand.place((i, c, h) => { const q = easeOut((t - mk + 0.35 - (i / c) * 0.6) / 0.35), f = from[i]; return [lerp(f[0], h[0], q), lerp(f[1], h[1], q), lerp(f[2], h[2], q), clamp(q * 3), (1 - q) * f[3]]; });
    petals.group.position.set(0, t > web ? 4.4 : 0.8, 3.2); petals.draw(t > say + 1.6 ? t - say - 1.6 : t > web ? t - web - 0.1 : t - ord);
    const bk = back((t - web + 0.02) / 0.38); bubble.visible = t > web - 0.02; bubble.position.set(0, 4.75 + Math.sin(t * 2.4) * 0.05, 2.2); bubble.scale.setScalar(Math.max(0.01, bk * (1 + 0.06 * Math.max(0, Math.sin((t - say) * 7)) * (t > say ? 1 : 0)))); bubble.rotation.set(0, Math.sin(t * 1.6) * 0.12, wobble(t - web, 14, 4) * 0.12);
    cam(t, [[S6.t0, [0, 2.2, 12.2, 0, 2.6, 2.4, 40]], [ord, [0, 2.3, 12.8, 0, 2.75, 2.4, 40]], [web - 0.1, [0, 2.3, 13.2, 0, 2.75, 2.4, 40]], [END, [0, 2.3, 12.1, 0, 2.75, 2.4, 40]]], Math.abs(wobble(t - ord, 26, 6)) * 0.07 * (t > ord ? 1 : 0));
  }
  // Tomás presenta tres locales que aparecen flotando arriba suyo, cada uno con su palabra.
  function showcase(t, shops, words, t0, t1) {
    const ws = words.map((w) => at(w) - 0.15), which = ws.filter((x) => t > x).length;
    shops.forEach((q, i) => { const b = back((t - ws[i]) / 0.35); q.visible = t > ws[i]; q.position.set([-1.5, 0, 1.5][i], [3.25, 3.75, 3.25][i] + Math.sin(t * 2.2 + i * 1.7) * 0.07, [1.0, 0.6, 1.0][i]); q.rotation.y = [0.22, 0, -0.22][i] + Math.sin(t * 1.4 + i) * 0.08; q.scale.setScalar(Math.max(0.01, b)); });
    const h = [0, -0.35, 0, 0.35][which], up = smooth(ws[0] - 0.25, ws[0], t); tom.root.visible = true;
    pose(tom, t, mixPose({ at: [0, 0, 2.4], talk: talk(t), happy: 0.8, handR: [-0.7, 0.5 + Math.sin(t * 6) * 0.12, 0.45], handL: [0.7, 0.5 - Math.sin(t * 6) * 0.12, 0.45], head: [0, -0.05, 0] }, { at: [0, 0, 2.4], talk: talk(t), happy: 1, head: [h, -0.2, 0], handR: which < 3 ? [-0.7, 1.5, 0.25] : [-0.7, 0.3, 0.4], handL: which > 1 ? [0.7, 1.5, 0.25] : [0.7, 0.3, 0.4], poleR: [-1, -0.2, 0], poleL: [1, -0.2, 0] }, up));
    cam(t, [[t0, [0, 2.2, 9.6, 0, 2.5, 2.4, 40]], [ws[0], [0, 2.6, 11.6, 0, 2.95, 1.6, 40]], [t1, [0, 2.6, 10.9, 0, 2.95, 1.6, 40]]]);
  }
  const tail = [{ text: 'Ceibo Works', t0: at('Ceibo'), t1: at('Comentá') - 0.15, y: 720, size: 84, color: '#fbf8ee', ink: '#1f2421' }, { text: '@ceibo_works', t0: last(word) + 0.5, t1: END + 1, y: 1560, size: 50, color: '#1f5b36' }];
  // El rótulo de ejemplo acompaña cada pantalla de demo o chat.
  const demo = (t0, t1, text = 'Datos de ejemplo') => ({ text, t0, t1, y: 262, size: 40, color: '#1f2421' });
  const film = (acts, labels, hook) => ({
    canvas: stage.canvas,
    render(t) { const i = Math.max(0, times.scenes.findLastIndex((s) => t >= s.t0)); reset(); acts[i](t); },
    overlay(g, t) { [...labels, ...tail].forEach((l) => drawLabel(g, l, t)); drawHook(g, pages, t, hookEnd, hook); if (t >= hookEnd - 0.05) drawCaptions(g, caps, t, captionsY); },
  });
  return { at, img, stage, talk, END, root, tom, phone, screen, check, petals, dust, cube, icons, bubble, cam, reset, hand, VIEW, solve, ringing, closing, showcase, demo, film, scenes: times.scenes, use: (scene) => scene.add(root), msgIcon, dad: () => makePerson(PADRE) };
}
export { THREE, Vox, clamp, lerp, smooth, easeOut, back, wobble, track, rng, group, pose, mixPose, P };
