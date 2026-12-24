// Reel 01 · La historia de La Manzana. Seis escenas; cada objeto entra con su palabra (función "at").
import * as THREE from 'three';
import { Vox, at as put, group, clamp, lerp, smooth, easeOut, back, wobble, track, rng } from 'engine/vox.js';
import { makeStage, lights, lamp } from 'engine/stage.js';
import { makePerson, pose, mixPose, TOMAS, PADRE } from 'engine/cast.js';
import * as P from 'engine/props.js';
import { groupWords, drawCaptions, drawLabel } from 'engine/overlay.js';

const image = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

export default async function build(times, dir) {
  const at = (word, n = 0) => { const w = times.words.filter((q) => q.w.replace(/[.,:]/g, '').toLowerCase() === word.toLowerCase())[n]; if (!w) throw new Error('No está la palabra: ' + word); return w.t0; };
  const [S1, S2, S3, S4, S5, S6] = times.scenes, END = times.dur;
  const talk = (t) => (times.words.some((w) => t > w.t0 && t < w.t1) ? 1 : 0);
  const stage = makeStage(), caps = groupWords(times.words);
  const [imgA, imgB, imgC, logo] = await Promise.all([`${dir}pantallas/a-inicio.jpg`, `${dir}pantallas/b-dia.jpg`, `${dir}pantallas/c-elegido.jpg`, '/engine/assets/logo.svg'].map(image));

  // ================================================================ la cancha (escenas 1, 4 y 6)
  const C = new THREE.Scene(), cl = lights(C, { sky: '#17224a', fog: [26, 75], hemi: ['#9db2f0', '#3d5a48', 1.25], key: ['#fff0cf', 2.4, [-2.5, 9, 12]], area: 9, target: [0, 1, 0] });
  const pitch = P.court(); C.add(pitch, put(P.buildings(5), 0, 0, -19), put(P.ceibo(0.24, 3), -6.6, 0, -16.5), put(P.ceibo(0.19, 12), 8.2, 0, -17));
  C.add(put(new Vox().box(-60, 0, -60, 60, 0, 60, '#27402f').mesh(1, { shadow: false }), 0, -0.75, 0));
  const floods = [[-6.4, -13.2], [6.4, -13.2], [-9.3, -2], [9.3, -2]].map(([x, z]) => { const f = put(P.floodlight(z < -10 ? 8.2 : 7), x, 0, z, z < -10 ? 0 : x < 0 ? 0.9 : -0.9); C.add(f); f.light = lamp(C, '#ffe9bd', 0, x * 0.8, 6.5, z + 2.5, 26); return f; });
  const tom = makePerson(TOMAS), dad = makePerson(PADRE), ball = P.ball(); C.add(tom.root, dad.root, ball);
  const stars = new Vox(), R = rng(2); for (let i = 0; i < 90; i++) stars.set(Math.floor(R() * 160 - 80), Math.floor(R() * 60), 0, '*#dfe8ff'); C.add(put(stars.mesh(0.22, { shadow: false, glow: 1.3 }), 0, 15, -45)); C.children.at(-1).traverse((m) => { if (m.material) { m.material = m.material.clone(); m.material.fog = false; } });

  // celular gigante
  const phone = new THREE.Group(), pv = new Vox().box(-11, 0, -1, 11, 46, 1, (x, y) => ((Math.abs(x) === 11) && (y === 0 || y === 46) ? undefined : '#20262b'));
  const screen = P.surface(2.0, 4.41, 780, 1720, { light: 0.86 }); screen.position.set(0, 2.35, 0.153); phone.add(pv.mesh(0.1), screen); phone.position.set(0.52, 0, 0.6); C.add(phone);
  const cube = P.redCube(0.05), petals = P.burst(60, ['#e01733', '#c8102e', '#ff8a96', '#f6f1e4'], { speed: 4.2, up: 4.6, life: 2.2, seed: 8 }), dust = P.burst(26, ['#e8f0dc', '#bfe0b8', '#e01733'], { speed: 3.6, up: 2, life: 0.9 });
  C.add(cube, petals.group, dust.group);
  const check = new Vox().art(['.........##', '........###', '.......###.', '##....###..', '###..###...', '.######....', '..####.....', '...##......'], { '#': '#25b457' }, 0, 0, 0, 3).mesh(0.17, { pivot: [5, 3.5, 0] }); C.add(check);

  // marca, local y globo de comentario
  const lv = new Vox(); { const n = 30, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.drawImage(logo, 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = (y * n + x) * 4; if (d[k + 3] > 120) { const col = d[k] > 178 ? '#e8193a' : d[k] > 100 ? '#a60d27' : '#4f9166'; lv.set(x, n - 1 - y, 0, col).set(x, n - 1 - y, -1, col); } } }
  const brand = lv.cubes(0.088, { pivot: [16, 15, 0] }); brand.group.position.set(0, 5.15, 1.6); C.add(brand.group); const BR = rng(21), from = Array.from({ length: brand.count }, () => [(BR() - 0.5) * 9, BR() * 5 - 5, BR() * 5, BR() * 9]);
  const shopLit = shop(true), shopOff = shop(false), shopG = group(shopLit, shopOff); C.add(shopG);
  const bubble = new THREE.Group();
  { const w = new Vox().text('WEB', '*#d3122f', 0, 0, 1, 2).mesh(0.17, { pivot: [8, 3, 0], glow: 1.15, jitter: 0.02 }); const b = new Vox().box(-22, -8, 0, 22, 9, 1, (x, y) => ((Math.abs(x) === 22 && (y < -5 || y > 6)) || (Math.abs(x) === 21 && (y < -6 || y > 7)) || (Math.abs(x) === 20 && (y < -7 || y > 8)) ? undefined : '#fbf8ee')).box(-13, -13, 0, -7, -9, 1, (x, y) => (x + 13 > y + 13 + 2 ? undefined : '#fbf8ee')).mesh(0.085, { jitter: 0.02 }); w.position.set(0, 0.04, 0.12); bubble.add(b, w); }
  C.add(bubble);

  function shop(lit) {
    const v = new Vox(), win = lit ? '*#ffd98a' : '#3c4452';
    v.box(-8, 0, -4, 8, 12, 4, (x, y, z) => (z === 4 && y > 1 && y < 8 && Math.abs(x) > 2 && Math.abs(x) < 8 ? win : z === 4 && y < 8 && Math.abs(x) < 2 ? (lit ? '#c8102e' : '#5a4a4a') : y === 12 ? '#d9cfb8' : '#efe6d2'));
    for (let x = -9; x <= 9; x++) for (let d = 0; d < 3; d++) v.set(x, 10 - d, 5 + d, Math.floor((x + 9) / 2) % 2 ? '#f6f1e4' : '#2f8a4c');
    return v.mesh(0.075, { glow: 1.5 });
  }

  // ================================================================ el mostrador (escenas 2, 3 y 5)
  const M = new THREE.Scene(), ml = lights(M, { sky: '#1a2650', fog: [30, 80], hemi: ['#ffe6c8', '#5a4636', 1.5], key: ['#ffdca8', 2.5, [-3.5, 7, 7]], area: 6, target: [0, 1.5, -0.5] });
  const warm = lamp(M, '#ffc478', 9, 0.4, 4.6, 1.2, 11), out = P.outside(); out.position.set(0, 0.85, 0); M.add(P.clubRoom(), out);
  const father = makePerson(PADRE), son = makePerson(TOMAS); M.add(father.root, son.root);
  const tel = P.deskPhone(), telG = group(tel.base); M.add(telG); const nb = P.notebook(), lap = P.laptop(), pencil = new Vox().box(0, 0, 0, 0, 9, 0, (x, y) => (y === 0 ? '#2b2b2b' : y === 1 ? '#f0d3a4' : y > 8 ? '#e58a8a' : '#e9b92e')).mesh(0.034), mate = P.mate(), termo = P.thermos(); M.add(nb, lap, mate, termo);
  father.arms[0].hand.add(pencil); pencil.position.set(0.02, -0.18, 0.1); pencil.rotation.x = 0.35;
  const signs = [['$', '*#ffd75e', -0.75, 3.15], ['?', '*#ff5a6e', 0.1, 3.55], ['$', '*#ffd75e', 0.85, 3.1], ['?', '*#ff5a6e', -1.35, 2.6], ['!', '*#ff5a6e', 1.4, 2.65]].map(([c, col, x, y]) => { const s = P.sign3d(c, col, 0.075); s.home = [x, y]; M.add(s); return s; });
  const rings = [0, 1, 2].map((i) => { const r = new Vox(), q = 5 + i * 3; r.box(-q - 1, 0, 0, q + 1, q + 1, 0, (x, y) => (Math.abs(Math.hypot(x, y) - q) < 0.6 && y > Math.abs(x) * 0.75 ? '*#fff3cf' : undefined)); const m = r.mesh(0.045, { glow: 1.4 }); M.add(m); return m; });
  // la "app gigante": una torre de ventanas y botones
  const tones = ['#4d7dff', '#ff8a3c', '#9b5cff', '#17b8a6', '#ffce3a', '#ff5d8f'], app = new Vox(); app.box(-14, 0, -3, 14, 45, 3, (x, y, z) => { if (Math.abs(x) === 14 && (y === 0 || y === 45)) return undefined; const gx = Math.floor((x + 13) / 7), gy = Math.floor((y - 1) / 7), ix = (x + 13) % 7, iy = (y - 1) % 7; return z === 3 && Math.abs(x) < 14 && y > 0 && y < 43 && ix > 0 && iy > 0 && gx < 4 ? (ix > 2 && ix < 5 && iy > 2 && iy < 5 ? '#ffffff' : tones[(gx * 3 + gy * 5) % 6]) : '#2b3340'; });
  const appM = app.mesh(0.064), appBits = P.burst(70, tones, { speed: 5, up: 3.5, size: 0.13, life: 1.1, seed: 5 }); M.add(appM, appBits.group);
  const idea = P.bulb(); M.add(idea); const ideaLight = lamp(M, '#ffd75e', 0, 0.9, 3.7, 0.4, 5);
  const kids = [['#f2c230', '#2a2a2a', 'short'], ['#3f7de0', '#5a3a22', 'swoop'], ['#f2c230', '#8a5a2b', 'long'], ['#3f7de0', '#1f1a18', 'short']].map(([shirt, hair, hairStyle], i) => { const k = makePerson({ ...TOMAS, name: 'extra', seed: i * 2.3 + 1, shirt, shirtDark: shirt, hair, hairStyle, moustache: null, flower: false, shorts: true, pants: '#f1ede1', number: true }); k.root.scale.setScalar(0.34); const w = group(k.root); w.scale.setScalar(0.36); out.field.add(w); return { k, w }; }), ball2 = P.ball(0.03); out.field.add(ball2);

  // ---------------------------------------------------------------- pantallas
  const T4 = { chat: at('escribís'), reply: at('te', 0) - 0.05, tapLink: at('link') + 0.32, tapDay: at('elegís') + 0.12, tapSlot: at('horario') + 0.32, tapPay: at('seña') + 0.12 };
  const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const txt = (g, s, x, y, size, c, w = 500, al = 'left') => { g.font = `${w} ${size}px "Instrument Sans Variable"`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); };
  function chat(g, w, h, t) {
    g.fillStyle = '#ece5d8'; g.fillRect(0, 0, w, h); g.fillStyle = '#e2dac9'; for (let i = 0; i < 60; i++) g.fillRect((i * 173) % w, (i * 311) % h, 18, 18);
    g.fillStyle = '#17573a'; g.fillRect(0, 0, w, 190); g.fillStyle = '#fff'; g.beginPath(); g.arc(92, 118, 50, 0, 7); g.fill(); txt(g, 'LM', 92, 134, 44, '#c8102e', 700, 'center'); txt(g, 'La Manzana', 170, 112, 52, '#fff', 700); txt(g, 'en línea', 170, 160, 34, '#cfe6d8');
    const pop = (t0, x, y, bw, bh, c, fn, right) => { const k = clamp((t - t0) / 0.2); if (k <= 0) return; g.save(); g.translate(right ? x + bw : x, y); const s = back(k); g.scale(s, s); g.translate(right ? -bw : 0, 0); rr(g, 0, 6, bw, bh, 30, 'rgba(0,0,0,.12)'); rr(g, 0, 0, bw, bh, 30, c); fn(); g.restore(); };
    pop(T4.chat - 0.05, 130, 270, 610, 190, '#d5f5c8', () => { txt(g, 'Hola! ¿Hay cancha', 36, 78, 56, '#1f2421', 550); txt(g, 'para el lunes?', 36, 146, 56, '#1f2421', 550); }, true);
    if (t > T4.chat + 0.55 && t < T4.reply) { rr(g, 40, 510, 200, 100, 40, '#fff'); for (let i = 0; i < 3; i++) { g.fillStyle = '#8a938d'; g.beginPath(); g.arc(90 + i * 48, 560 - Math.max(0, Math.sin(t * 12 - i)) * 14, 13, 0, 7); g.fill(); } }
    pop(T4.reply, 40, 510, 660, 560, '#fff', () => { txt(g, '¡Hola! Elegí tu', 36, 82, 56, '#1f2421', 550); txt(g, 'horario acá 👇', 36, 150, 56, '#1f2421', 550); rr(g, 30, 190, 600, 250, 20, '#1c5a36'); g.save(); g.beginPath(); g.roundRect(30, 190, 600, 250, 20); g.clip(); g.drawImage(imgA, 0, 2110, 780, 330, 30, 190, 600, 254); g.restore(); txt(g, 'lamanzana.website', 36, 510, 60, '#1463c9', 700); });
    tap(g, t, T4.tapLink, 330, 1000);
  }
  const tap = (g, t, t0, x, y) => { const s = t - t0 + 0.12; if (s < 0 || s > 0.5) return; g.strokeStyle = `rgba(200,16,46,${1 - s * 2})`; g.lineWidth = 16; g.beginPath(); g.arc(x, y, 30 + s * 190, 0, 7); g.stroke(); g.fillStyle = `rgba(200,16,46,${0.45 * (1 - s * 2)})`; g.beginPath(); g.arc(x, y, 46, 0, 7); g.fill(); };
  // Capturas reales: imgA (inicio), imgB (día elegido), imgC (horario y datos de ejemplo cargados). Coordenadas en px de la web × 2.
  function site(g, w, h, t) {
    const im = t < T4.tapDay - 0.12 ? imgA : t < T4.tapSlot ? imgB : imgC;
    const y = track(t, [[T4.tapLink + 0.1, 1120], [T4.tapDay - 0.12, 1290], [T4.tapDay + 0.18, 1290], [T4.tapSlot - 0.2, 2840], [T4.tapSlot + 0.22, 2840], [T4.tapPay - 0.28, 4560], [99, 4560]]);
    g.drawImage(im, 0, y, 780, h, 0, 0, w, h); g.drawImage(imgA, 0, 0, 780, 122, 0, 0, w, 122);
    tap(g, t, T4.tapDay, 476, 1978 - y); tap(g, t, T4.tapSlot, 342, 3692 - y); tap(g, t, T4.tapPay, 390, 5558 - y);
  }
  // Panel: recreación con datos inventados, sin nombres.
  function panel(g, w, h, t) {
    g.fillStyle = '#f4f6f1'; g.fillRect(0, 0, w, h); g.fillStyle = '#14482c'; g.fillRect(0, 0, w, 62); txt(g, 'Turnos · Lunes', 22, 43, 34, '#fff', 700); txt(g, 'La Manzana', w - 22, 42, 26, '#cfe6d8', 600, 'right');
    ['Techada', 'Descubierta'].forEach((s, i) => txt(g, s, 210 + i * 245, 96, 25, '#14482c', 700, 'center'));
    const busy = [1, 0, 1, 1, 1, 1, 0, 1, 1, 1];
    for (let r = 0; r < 5; r++) { txt(g, `${18 + r}:00`, 14, 144 + r * 52, 27, '#1f2421', 700); for (let c = 0; c < 2; c++) { const i = r * 2 + c, k = back((t - at('tenemos') - 0.15 - i * 0.13) / 0.22), x = 98 + c * 238, y = 110 + r * 52; rr(g, x, y, 226, 46, 10, '#e3e8df'); if (t > at('tenemos') + 0.15 + i * 0.13) { g.save(); g.translate(x + 113, y + 23); g.scale(k, k); rr(g, -113, -23, 226, 46, 10, busy[i] ? '#2f8a4c' : '#fff'); txt(g, busy[i] ? 'Señado ✓' : 'Libre', 0, 9, 26, busy[i] ? '#fff' : '#2f8a4c', 700, 'center'); g.restore(); } } }
  }

  // ================================================================ dirección, por escena
  const cam = (t, keys, shake = 0) => { const v = track(t, keys), n = (a) => Math.sin(t * a) * 0.012 + Math.sin(t * 43 + a) * shake; stage.look([v[0] + n(1.1), v[1] + n(1.7), v[2]], [v[3], v[4], v[5]], v[6]); };
  const hide = (...o) => o.forEach((q) => { q.visible = false; });

  function cancha(t) {
    hide(phone, cube, check, brand.group, shopG, bubble); petals.draw(-1); dust.draw(-1);
    floods.forEach((f, i) => { const on = [-1, 0.45, 0.95, 1.45][i], k = t > on ? 1 - 0.7 * Math.exp(-(t - on) * 9) * (Math.sin((t - on) * 60) > 0 ? 1 : 0) : 0; f.set(k); f.light.intensity = 26 * k; });
    const n = floods.filter((f, i) => t > [-1, 0.45, 0.95, 1.45][i]).length; cl.key.intensity = 0.7 + n * 0.5; cl.hemi.intensity = 0.75 + n * 0.14;
    const stop = 2.35, k = clamp(t / stop), z = lerp(-2.6, 2.1, k), walking = t < stop;
    const step = { at: [-0.62, 0, z], walk: walking ? t * 9.5 : undefined, head: [0.05, 0, 0], happy: 0.7, talk: talk(t), turn: 0.06 };
    const show = { ...step, handL: [0.95, 0.75, 0.35], head: [0.25, -0.05, -0.04], turn: 0.14 };
    pose(tom, t, mixPose({ ...step, handL: [0.69, -0.2, 0.12 + (walking ? Math.sin(t * 9.5) * 0.4 : 0)], handR: [-0.69, -0.2, 0.12 - (walking ? Math.sin(t * 9.5) * 0.4 : 0)] }, show, smooth(stop - 0.1, stop + 0.2, t)));
    if (walking) tom.legs[0].rotation.x = Math.sin(t * 9.5) * 0.7, tom.legs[1].rotation.x = -Math.sin(t * 9.5) * 0.7; else tom.legs.forEach((l) => { l.rotation.x = 0; });
    const tv = at('viejo'), dk = back((t - tv + 0.3) / 0.35), wave = Math.sin(t * 13) * 0.16;
    dad.root.visible = t > tv - 0.3; pose(dad, t, { at: [1.02, (1 - dk) * -3 + Math.max(0, Math.sin(clamp((t - tv + 0.3) / 0.45) * 3.14)) * 0.35, 1.2], turn: -0.12, happy: 1, handR: [-0.95 + wave, 1.3, 0.2], poleR: [-1, -0.2, 0], head: [-0.1, 0, wave * 0.3] });
    const b = easeOut(t / 2.3); ball.visible = true; ball.position.set(lerp(1.5, -0.35, b), ball.r + Math.abs(Math.sin(t * 5)) * 0.25 * (1 - b), lerp(5.6, 2.95, b)); ball.rotation.set(-(1 - b) * 11, 0, (1 - b) * 5);
    cam(t, [[0, [1.5, 1.0, 9.8, 0.2, 1.8, 0, 46]], [2.2, [0.2, 1.75, 9.0, 0.1, 2.1, 0, 46]], [4, [0.1, 1.85, 9.0, 0.16, 2.1, 0, 46]]]);
    stage.render(C, [0.5, 0.42, 0.7]);
  }

  function room(t) {
    const near = { players: t > S5.t0 };
    kids.forEach(({ k, w }, i) => { const a = t * (1.1 + i * 0.13) + i * 1.7; w.visible = near.players; w.position.set(Math.sin(a) * 1.5 + (i - 1.5) * 0.6, 0.08, -3.4 + Math.cos(a * 0.8) * 1.1); pose(k, t, { walk: t * 12 + i, turn: Math.cos(a) > 0 ? 1.2 : -1.2 }); });
    ball2.visible = near.players; ball2.position.set(Math.sin(t * 1.9) * 1.6, 0.22 + Math.abs(Math.sin(t * 5)) * 0.35, -2.9);
    hide(lap, mate, termo, appM, idea, son.root, pencil, ...signs, ...rings); appBits.draw(-1); ideaLight.intensity = 0; warm.intensity = 9 + Math.sin(t * 9) * 0.15;
    M.attach(tel.handset); tel.handset.visible = telG.visible = true;
  }
  const RING = (t) => Math.max(0, Math.sin(t * 46)) * (Math.sin(t * 5.2) > -0.35 ? 1 : 0);
  function phoneAt(x, z, ringing, t) {
    const r = ringing ? RING(t) : 0; telG.position.set(x, 1.04 + r * 0.05, z); telG.rotation.set(0, -0.2, (r - 0.5 * (ringing ? 1 : 0)) * 0.12);
    tel.handset.position.set(x, 1.34 + r * 0.12, z - 0.1); tel.handset.rotation.set(0, -0.2, ringing ? Math.sin(t * 60) * 0.14 : 0);
    rings.forEach((q, i) => { q.visible = ringing && Math.sin(t * 5.2) > -0.35; q.position.set(x, 1.5, z); q.scale.setScalar(0.85 + ((t * 3 + i * 0.33) % 1) * 0.35); });
  }

  function cuaderno(t) {
    room(t); const pick = at('teléfono') - 0.05, write = at('anotaba'), bad = at('A', 0), mess = at('eso', 0), hang = mess - 0.05;
    const close = t > bad - 0.05 && t < mess - 0.05, held = t > pick + 0.18 && t < hang; phoneAt(1.02, 0.02, t < pick || t > hang + 0.1, t);
    nb.visible = true; nb.open(1); nb.position.set(-0.42, 1.045, 0.06); nb.rotation.y = 0.1; pencil.visible = t < hang;
    const wr = clamp((t - write) / (mess - write)), k = clamp((t - write + 0.3) / 2.6); nb.page.paint(scribble2, 0.35 + 0.65 * k, clamp((t - bad - 0.1) / 1.2));
    const wig = t > write - 0.1 && t < mess ? 1 : 0, wx = -0.02 + ((t * 1.7) % 1) * 0.22, wz = 0.62 + wr * 0.24;
    const look = Math.sin(t * 5) > 0 ? 0.38 : -0.1, base = { at: [-0.28, 0, -0.86], lean: 0.08 };
    const alarm = { ...base, head: [t < pick ? look : 0.2, 0.05, 0], brows: -1, wide: 1.12, lift: 1, handR: [-0.45, 0.62 + Math.sin(t * 14) * 0.05, 0.62], handL: [0.55, 0.7 + Math.sin(t * 14 + 2) * 0.05, 0.62], bob: Math.abs(Math.sin(t * 9)) * 0.03 };
    const grab = { ...base, lean: 0.14, head: [0.4, 0.15, 0], brows: -0.6, handR: [-0.35, 0.5, 0.72], handL: [0.98, 0.52, 0.72] };
    const busy = { ...base, lean: 0.16, head: [0.02, 0.3, -0.12], brows: -0.5, handR: [wx - 0.05 + wig * Math.sin(t * 38) * 0.03, 0.56 + wig * Math.sin(t * 31) * 0.02, wz], handL: [0.86, 1.14, 0.3], poleL: [1, -0.7, 0.1] };
    const lost = { ...base, lean: -0.05, head: [Math.sin(t * 7) * 0.14, -0.08, Math.sin(t * 5) * 0.08], brows: -1, wide: 1.2, lift: 1.4, handR: [-0.72, 1.5, 0.12], handL: [0.72, 1.5, 0.12], poleR: [-1, -0.2, 0.2], poleL: [1, -0.2, 0.2], bob: Math.abs(Math.sin(t * 10)) * 0.03 };
    let p = mixPose(alarm, grab, smooth(pick - 0.22, pick + 0.02, t)); p = mixPose(p, busy, smooth(pick + 0.12, pick + 0.4, t)); p = mixPose(p, lost, smooth(hang - 0.02, hang + 0.25, t)); pose(father, t, p);
    if (held) { father.neck.add(tel.handset); tel.handset.position.set(0.76, 0.48, 0.24); tel.handset.rotation.set(0, Math.PI / 2, Math.PI / 2 - 0.25, 'YXZ'); tel.handset.scale.setScalar(1); }
    signs.forEach((s, i) => { const t0 = at('líos') - 0.1 + i * 0.17, q = back((t - t0) / 0.28); s.visible = t > t0; s.position.set(s.home[0] - 0.28, s.home[1] + Math.sin(t * 4 + i) * 0.05, -0.55); s.scale.setScalar(Math.max(0.01, q)); s.rotation.y = Math.sin(t * 3 + i * 2) * 0.5; });
    if (close) { const s = t - bad; cam(t, [[bad - 0.1, [-0.25, 3.0, 1.75, -0.13, 1.05, -0.02, 34]], [mess, [-0.1, 2.55, 1.35, -0.1, 1.05, 0.04, 34]]]); father.neck.visible = false; stage.render(M, [0.55, 0.5, 0.2]); father.neck.visible = true; return; }
    cam(t, [[S2.t0, [0.35, 2.25, 9.9, 0.3, 1.95, -0.6, 34]], [pick, [0.15, 2.2, 8.6, 0.15, 1.95, -0.6, 34]], [mess - 0.06, [-0.15, 2.2, 7.6, -0.1, 2.0, -0.6, 34]], [mess, [0, 2.1, 9.4, -0.05, 2.25, -0.6, 34], 'cut'], [S3.t0, [0, 2.1, 8.6, -0.1, 2.25, -0.6, 34]]]);
    stage.render(M, [0.52, 0.34, 0.7]);
  }
  const scribble2 = (g, w, h, k, x) => P.scribble(g, w, h, k, x);

  function sola(t) {
    room(t); const land = at('gigante') - 0.02, swat = at('Necesitábamos', 0) > S3.t0 + 1.5 ? at('Necesitábamos', 0) : at('Necesitábamos', 1), hit = swat + 0.3, lapT = at('gente') - 0.1, openT = at('reservar'), ideaT = at('sola');
    phoneAt(-1.75, 0.05, t > openT ? false : Math.sin(t * 2) > 0.2, t); nb.visible = true; nb.open(1); nb.position.set(-0.85, 1.045, 0.08); nb.rotation.y = 0.2; nb.page.paint(scribble2, 1, 1);
    const fall = land - 0.42, y = t < land ? lerp(5.4, 1.06, clamp((t - fall) / 0.42) ** 2) : 1.06, gone = t > hit;
    appM.visible = t > fall && !gone; appM.position.set(0.42, y, 0.05); appM.rotation.set(0, -0.12, wobble(t - land, 22, 5) * 0.12); appM.scale.set(1 + wobble(t - land, 30, 9) * 0.1, 1 - wobble(t - land, 30, 9) * 0.12, 1);
    appBits.group.position.set(0.3, 2.3, 0.2); appBits.draw(t - hit);
    const jolt = wobble(t - land, 26, 6), see = smooth(hit, hit + 0.3, t);
    const scared = { at: [-0.86, Math.max(0, Math.sin(clamp((t - land) / 0.35) * 3.14)) * 0.3, -0.9], lean: -0.1 * smooth(land - 0.2, land, t), head: [0.5, t < land ? -0.25 : -0.05, 0], brows: -1, wide: 1.15, lift: 1.2, handR: [-0.6, 0.62, 0.55], handL: [0.55, 0.8, 0.6] };
    const calm = { at: [-0.86, 0, -0.9], lean: 0.05, head: [0.55, 0.05, 0.05], brows: 0, wide: 1, lift: 0.6 + (t > ideaT ? 1 : 0), handR: [-0.5, 0.42, 0.66], handL: [0.4, 0.42, 0.66], happy: smooth(ideaT, ideaT + 0.2, t) }; pose(father, t, mixPose(scared, calm, see));
    const inn = easeOut((t - swat + 0.12) / 0.42); son.root.visible = t > swat - 0.12; const sx = lerp(3.4, 0.78, inn);
    const run = { at: [sx, Math.abs(Math.sin(inn * 9)) * 0.08, -0.92], turn: -0.5 * (1 - see), lean: 0.1, brows: 0.7, talk: talk(t), handL: [0.5, 0.75, 0.5], handR: [lerp(0.1, -0.75, clamp((t - hit + 0.16) / 0.16)), 0.95, 0.72], head: [-0.2, 0, 0] };
    const type = { at: [0.78, 0, -0.92], lean: 0.12, brows: 0.2, talk: talk(t), handR: [-0.24, 0.42 + Math.sin(t * 33) * 0.02 * (t > openT ? 1 : 0), 0.7], handL: [0.24, 0.42 + Math.sin(t * 33 + 2) * 0.02 * (t > openT ? 1 : 0), 0.7], head: [0, 0.18 - 0.22 * smooth(ideaT - 0.1, ideaT + 0.1, t), 0], happy: smooth(ideaT - 0.05, ideaT + 0.15, t), lift: 0.8 * smooth(ideaT - 0.05, ideaT + 0.1, t) };
    pose(son, t, mixPose(run, type, smooth(hit + 0.12, hit + 0.42, t)));
    lap.visible = t > lapT; lap.position.set(0.78, 1.04 + (1 - easeOut((t - lapT) / 0.22)) * 0.6, 0.02); lap.rotation.y = Math.PI; lap.scale.setScalar(1); lap.open(back((t - openT + 0.15) / 0.35)); if (t > openT) lap.screen.paint((g, w, h) => { g.fillStyle = '#eaf6ee'; g.fillRect(0, 0, w, h); });
    idea.visible = t > ideaT - 0.05; idea.position.set(0.78, 3.42 + Math.sin(t * 5) * 0.04, -0.7); idea.rotation.y = t * 2; idea.scale.setScalar(Math.max(0.01, back((t - ideaT + 0.05) / 0.28))); ideaLight.position.set(0.8, 3.4, 0.4); ideaLight.intensity = 1.6 * smooth(ideaT - 0.05, ideaT + 0.1, t);
    cam(t, [[S3.t0, [-0.1, 2.2, 10.2, -0.1, 2.35, -0.6, 34]], [hit, [-0.05, 2.15, 9.8, -0.05, 2.3, -0.6, 34]], [openT, [0.35, 2.15, 8.6, 0.25, 2.2, -0.6, 34]], [S4.t0, [0.5, 2.15, 7.9, 0.38, 2.3, -0.6, 34]]], Math.abs(jolt) * 0.12 * (t > land ? 1 : 0));
    stage.render(M, [0.52, 0.34, 0.7]);
  }

  function lightsOn() { pitch.sign.scale.setScalar(1); floods.forEach((f) => { f.set(1); f.light.intensity = 26; }); cl.key.intensity = 2.5; cl.hemi.intensity = 1.3; }

  function reserva(t) {
    lightsOn(); hide(brand.group, shopG, bubble, dad.root, ball); const slam = at('web') - 0.02, ok = at('listo') - 0.02, k = back((t - slam) / 0.5);
    const raise = smooth(S4.t0 + 0.05, slam - 0.32, t), down = clamp((t - slam + 0.14) / 0.14), rest = smooth(slam + 0.25, slam + 0.6, t), h = [-0.55 - 0.1 * raise, lerp(0.1, 1.45, raise) - down * 1.2, 0.35 + down * 0.45];
    const act = { at: [-1.36, Math.max(0, Math.sin(clamp((t - slam + 0.42) / 0.42) * 3.14)) * 0.45, 2.1], turn: 0.42, handR: h, brows: 0.3, talk: talk(t), happy: 0.6, lean: down * 0.2 * (1 - rest), squash: Math.max(0, wobble(t - slam, 18, 8)) * 0.18 };
    const point = { at: [-1.36, 0, 2.1], turn: 0.42, handL: [0.62, 0.62 + Math.sin(t * 3) * 0.04, 0.5], handR: [-0.62, 0.05, 0.3], happy: 0.8, talk: talk(t), head: [0.28 + Math.sin(t * 1.4) * 0.1, -0.12, 0] };
    const cheer = { ...point, at: [-1.36, Math.abs(Math.sin((t - ok) * 8)) * 0.3, 2.1], handL: [0.72, 1.55, 0.2], handR: [-0.72, 1.55, 0.2], happy: 1, poleL: [1, 0, 0], poleR: [-1, 0, 0], head: [0, -0.1, 0], turn: 0.1 };
    const idle = { ...point, handL: [0.69, -0.1, 0.2], head: [0.42, -0.12, 0] };
    tom.root.visible = true; pose(tom, t, mixPose(mixPose(mixPose(act, point, rest), idle, smooth(T4.reply, T4.reply + 0.4, t)), cheer, smooth(ok - 0.05, ok + 0.15, t)));
    cube.visible = t < slam + 0.02; tom.root.updateMatrixWorld(true); const hp = tom.arms[0].hand.getWorldPosition(new THREE.Vector3()), fly = clamp((t - slam + 0.1) / 0.1); cube.position.copy(hp).add(new THREE.Vector3(0, 0.12, 0.12)).lerp(new THREE.Vector3(0.5, 0.1, 1.0), fly); cube.rotation.set(t * 3, t * 4, 0); cube.scale.setScalar(0.6 + 0.9 * raise);
    phone.visible = t > slam; phone.scale.set(Math.max(0.01, k), Math.max(0.01, back((t - slam) / 0.42)), Math.max(0.01, k)); phone.position.y = 0.05; phone.rotation.y = -0.1 + (1 - clamp(k)) * 2.4 + Math.sin(t * 1.2) * 0.02;
    screen.paint(t < T4.tapLink + 0.1 ? chat : site, t);
    dust.group.position.set(0.5, 0.2, 1.1); dust.draw(t - slam); petals.group.position.set(0.4, 3.0, 1.5); petals.draw(t - ok);
    check.visible = t > ok; check.position.set(0.55, 2.75, 1.35); check.scale.setScalar(Math.max(0.01, back((t - ok) / 0.3))); check.rotation.y = -0.1 + (1 - easeOut((t - ok) / 0.4)) * 3;
    const wide = [0, 2.5, 13.4, -0.12, 2.0, 1, 40], chatK = [0.25, 2.9, 9.6, 0.28, 2.05, 1, 40], close = [0.42, 2.6, 8.3, 0.4, 2.05, 1, 40];
    cam(t, [[S4.t0, [-1.35, 1.9, 9.4, -1.45, 1.75, 2, 40]], [slam - 0.1, [-1.2, 1.9, 9.6, -1.3, 1.8, 2, 40]], [slam + 0.45, wide], [T4.chat, wide], [T4.reply, chatK], [T4.tapLink, chatK], [T4.tapSlot - 0.1, close], [ok - 0.4, [0.42, 2.7, 7.5, 0.42, 2.2, 1, 40]], [ok + 0.1, wide], [S5.t0, [0, 2.5, 12.8, -0.12, 2.1, 1, 40]]], Math.abs(wobble(t - slam, 26, 6)) * 0.1 * (t > slam ? 1 : 0));
    stage.render(C, [0.55, 0.42, 0.6]);
  }

  function panelScene(t) {
    room(t); phoneAt(-3.2, 0, false, t); telG.visible = tel.handset.visible = false; const shut = at('cuaderno', 1) - 0.1, zoom = at('panel'), end = at('cada', 1);
    nb.visible = true; nb.page.paint(scribble2, 1, 1); nb.open(1 - easeOut((t - shut) / 0.3)); const sl = smooth(shut + 0.35, shut + 0.8, t); nb.position.set(lerp(-0.75, -1.62, sl), 1.045, lerp(0.16, 0.12, sl)); nb.rotation.y = 0.12 + sl * 0.3;
    lap.visible = true; lap.position.set(0.72, 1.04, 0.05); lap.rotation.y = -0.16; lap.scale.setScalar(1.12); lap.open(1); lap.screen.paint(panel, t);
    termo.visible = true; termo.position.set(1.72, 1.04, -0.12);
    const sip = smooth(shut + 0.35, shut + 0.75, t) * (1 - smooth(end + 0.1, end + 0.45, t)), base = { at: [-0.72, 0, -0.9], happy: 1, lift: 0.5 }, side = Math.sin(t * 1.5) * 0.03;
    const closeIt = { ...base, lean: 0.14, handR: [-0.5, 0.45, 0.6], handL: [lerp(-0.3, 0.3, clamp((shut + 0.25 - t) / 0.3)), 0.5 + 0.25 * Math.sin(clamp((t - shut) / 0.3) * 3.14), 0.86], head: [0, 0.25, 0] };
    const drink = { ...base, handR: [-0.56, 0.48, 0.55], handL: [0.3, lerp(0.5, 0.8, sip), lerp(0.7, 0.66, sip)], poleL: [1, -0.6, 0], head: [lerp(0.35, 0.12, sip), 0.02 + side, 0.03], closed: false };
    pose(father, t, mixPose(closeIt, drink, smooth(shut + 0.22, shut + 0.5, t))); mate.visible = t > shut + 0.25; father.root.updateMatrixWorld(true); const hp = father.arms[1].hand.getWorldPosition(new THREE.Vector3()); mate.position.copy(hp).add(new THREE.Vector3(-0.1, -0.02, 0.12)); mate.rotation.set(-0.35 * sip, 0.6, 0.2 * sip);
    cam(t, [[S5.t0, [-0.2, 2.35, 9.0, -0.15, 2.05, -0.6, 34]], [at('tenemos') + 0.1, [0, 2.3, 8.4, 0, 2.0, -0.6, 34]], [zoom + 0.35, [0.62, 2.0, 5.3, 0.55, 1.5, -0.3, 34]], [end, [0.6, 2.0, 5.0, 0.55, 1.5, -0.3, 34]], [end + 0.55, [0, 2.3, 8.6, 0, 2.05, -0.6, 34]], [S6.t0, [0, 2.3, 8.8, 0, 2.08, -0.6, 34]]]);
    stage.render(M, [0.52, 0.36, 0.6]);
  }

  function cierre(t) {
    lightsOn(); hide(phone, check, ball); dust.draw(-1); dad.root.visible = tom.root.visible = true;
    const word = at('ordena'), mk = at('Ceibo'), rub = at('rubro') - 0.55, fix = at('resuelve'), web = at('Comentá');
    const nod = Math.max(0, Math.sin((t - word) * 9)) * 0.14 * (t > word && t < word + 0.75 ? 1 : 0), clap = smooth(S6.t0, S6.t0 + 0.2, t) * (1 - smooth(word + 0.5, word + 0.8, t));
    const calm = { at: [-0.98, 0, 2.6], turn: 0.16, happy: 0.9, talk: talk(t), head: [0.05, nod, 0], handR: [-0.66, 0.02, 0.25], handL: [0.66, 0.02, 0.25] };
    const wipe = { ...calm, handR: [-0.08, 0.5 + Math.sin(t * 16) * 0.1, 0.62], handL: [0.08, 0.5 - Math.sin(t * 16) * 0.1, 0.62] };
    const up = smooth(fix - 0.55, fix - 0.25, t) * (1 - smooth(fix + 0.15, fix + 0.5, t)), throwK = clamp((t - fix + 0.14) / 0.14);
    let p = mixPose(calm, wipe, clap); p = mixPose(p, { ...calm, turn: 0.45, handL: [0.55, lerp(1.35, 0.6, throwK), lerp(0.3, 0.8, throwK)], brows: 0.5 }, up); p = mixPose(p, { ...calm, turn: 0.05, handL: [0.6, 1.6, 0.3], poleL: [1, -0.1, 0], handR: [-0.62, 0.35, 0.45], head: [0.08, -0.1, 0.04], happy: 1, bob: Math.abs(Math.sin(t * 6)) * 0.05 }, smooth(web - 0.05, web + 0.25, t)); pose(tom, t, p);
    const th = smooth(word + 0.15, word + 0.45, t) * (1 - smooth(mk + 1.2, mk + 1.5, t)), jump = t > fix + 0.15 && t < fix + 1 ? Math.abs(Math.sin((t - fix - 0.15) * 7.4)) * 0.22 : 0;
    pose(dad, t, mixPose({ at: [1.02, jump, 2.45], turn: -0.18, happy: 1, head: [-0.15, nod * 0.8, 0], handR: [-0.72, 0.02, 0.25], handL: [0.74, 0.02, 0.25] }, { at: [1.02, 0, 2.45], turn: -0.12, happy: 1, handR: [-0.62, 0.95, 0.62], handL: [0.74, 0.02, 0.25], head: [-0.05, nod, 0.06] }, Math.max(th, smooth(web, web + 0.3, t))));
    dad.thumb ??= (() => { const q = new Vox().box(0, 0, 0, 1, 3, 1, PADRE.skin).mesh(0.06); dad.arms[0].hand.add(q); q.position.set(0.04, 0.02, 0.17); return q; })(); dad.thumb.visible = th > 0.3 || t > web + 0.1;
    pitch.sign.scale.setScalar(Math.max(0.001, 1 - smooth(mk - 0.5, mk - 0.15, t)));
    // la marca se arma cubo por cubo y después deja lugar al globo
    const leave = easeOut((t - web + 0.25) / 0.3); brand.group.visible = t > mk - 0.35 && leave < 1; brand.group.scale.setScalar(1 - leave * 0.999); brand.group.rotation.y = Math.sin(t * 1.3) * 0.18;
    if (brand.group.visible) brand.place((i, n, h) => { const q = easeOut((t - mk + 0.35 - (i / n) * 0.75) / 0.4), f = from[i]; return [lerp(f[0], h[0], q), lerp(f[1], h[1], q), lerp(f[2], h[2], q), clamp(q * 3), (1 - q) * f[3]]; });
    // un local cualquiera: torcido y apagado hasta que entra el cubo rojo
    const sp = back((t - rub) / 0.35), good = t > fix; shopG.visible = t > rub && t < web + 0.1; shopLit.visible = good; shopOff.visible = !good; shopG.position.set(0, 0.02, 3.3); shopG.rotation.set(0, 0, good ? wobble(t - fix, 20, 6) * 0.15 : 0.13 + Math.sin(t * 20) * 0.015); shopG.scale.setScalar(Math.max(0.01, sp * (1 - smooth(web - 0.15, web + 0.05, t)))); 
    cube.visible = t > fix - 0.5 && t < fix + 0.02; tom.root.updateMatrixWorld(true); const hp = tom.arms[1].hand.getWorldPosition(new THREE.Vector3()); cube.scale.setScalar(1.15 * back((t - fix + 0.5) / 0.2)); cube.position.copy(hp).add(new THREE.Vector3(0.02, 0.14, 0.12)).lerp(new THREE.Vector3(0, 0.5, 3.6), clamp((t - fix + 0.1) / 0.1)); cube.rotation.set(t * 3, t * 4, 0);
    petals.group.position.set(0, t > web ? 4.4 : 1.0, 3.2); petals.draw(t > web ? t - web - 0.1 : t - fix);
    const bk = back((t - web + 0.02) / 0.38); bubble.visible = t > web - 0.02; bubble.position.set(0, 4.75 + Math.sin(t * 2.4) * 0.05, 2.2); bubble.scale.setScalar(Math.max(0.01, bk * (1 + 0.05 * Math.max(0, Math.sin((t - at('WEB')) * 7)) * (t > at('WEB') ? 1 : 0)))); bubble.rotation.set(0, Math.sin(t * 1.6) * 0.12, wobble(t - web, 14, 4) * 0.12);
    cam(t, [[S6.t0, [0, 1.9, 11.4, 0, 1.75, 2.4, 40]], [mk - 0.35, [0, 1.95, 10.9, 0, 1.8, 2.4, 40]], [mk + 0.35, [0, 2.3, 13.4, 0, 2.75, 2.4, 40]], [web - 0.1, [0, 2.3, 13.0, 0, 2.75, 2.4, 40]], [END, [0, 2.3, 12.4, 0, 2.7, 2.4, 40]]]);
    stage.render(C, [0.55, 0.45, 0.6]);
  }

  const acts = [cancha, cuaderno, sola, reserva, panelScene, cierre];
  const labels = [
    { text: 'Teléfono + cuaderno', t0: at('teléfono'), t1: at('A', 0) - 0.05 },
    { text: 'WhatsApp → link → seña → listo', t0: at('listo') + 0.12, t1: S5.t0 - 0.02, y: 250, size: 50, color: '#1f5b36' },
    { text: 'Chau cuaderno', t0: at('cuaderno', 1), t1: at('panel') + 0.1, color: '#1f5b36' },
    { text: 'Ceibo Works', t0: at('Ceibo'), t1: at('Comentá') - 0.15, y: 720, size: 84, color: '#fbf8ee', ink: '#1f2421' },
    { text: '@ceibo_works', t0: at('cuento'), t1: END + 1, y: 1560, size: 50, color: '#1f5b36' },
  ];
  return {
    canvas: stage.canvas,
    render(t) { const i = Math.max(0, times.scenes.findLastIndex((s) => t >= s.t0)); acts[i](t); },
    overlay(g, t) {
      labels.forEach((l) => drawLabel(g, l, t));
      drawCaptions(g, caps, t);
    },
  };
}
