// Reel 05 · PLANES. Los tres planes de Argentina, uno por uno. Precios: ceiboworks.com/es/ar (revisados el 31/12/2026).
import { makeKit, extra, chat, rr, txt, tap, clamp, lerp, smooth, easeOut, back, wobble, track, rng, pose, mixPose, P } from 'engine/kit.js';
import { studio, shop, house, clock } from 'engine/sets.js';

export default async function build(times, dir) {
  const k = await makeKit(times, dir, { word: 'PLANES' });
  const { at, cam, stage, talk } = k, [S1, S2, S3, S4, S5, S6] = k.scenes, V = k.VIEW, st = studio(), C = st.scene; k.use(C);
  const R = rng(4), rain = Array.from({ length: 16 }, (_, i) => { const q = P.sign3d(i % 3 ? '$' : '?', i % 3 ? '#2f8a4c' : '#c8102e', 0.1); q.p = [(i % 2 ? 1 : -1) * (0.75 + R() * 1.0), R() * 6, 0.4 + R() * 2.2, R() * 6]; C.add(q); return q; });
  const tag = (big, small, color) => { const a = P.sign3d(big, color, 0.17, 3); C.add(a); return a; };
  const nums = [tag('50', '', '#2f8a4c'), tag('90', '', '#1f5fa8'), tag('180', '', '#c8102e')], free = tag('GRATIS', '', '#c8102e'), q1 = P.sign3d('$?', '#c8102e', 0.3, 4); C.add(q1);
  const locals = [shop({ awning: '#2f8a4c', w: 8, h: 14, size: 0.075, sign: 'BASE', board: '#2f8a4c' }), shop({ awning: '#1f5fa8', w: 10, h: 21, size: 0.075, sign: 'IA', board: '#1f5fa8' }), shop({ awning: '#c8102e', w: 12, h: 30, size: 0.075, sign: 'BUSINESS', board: '#c8102e' })]; locals.forEach((q) => C.add(q));
  const off = () => [...rain, ...nums, free, q1, ...locals].forEach((q) => { q.visible = false; });

  // 1 · la pregunta que nadie contesta
  function gancho(t) {
    off(); const yes = at('Te') - 0.1, hit = at('una', 1) - 0.05;
    rain.forEach((q) => { const y = ((q.p[1] - t * 2.6) % 6.4 + 6.4) % 6.4; q.visible = t < hit; q.position.set(q.p[0], y, q.p[2]); q.rotation.set(Math.sin(t * 2 + q.p[3]) * 0.5, t * 2.4 + q.p[3], 0); });
    q1.visible = false; q1.position.set(0, 1.02 + Math.abs(Math.sin(t * 5)) * 0.12, 2.9); q1.rotation.y = Math.sin(t * 3) * 0.35; q1.scale.setScalar(0.3 * (1 + 0.08 * Math.sin(t * 10)));
    const up = smooth(yes + 0.1, hit - 0.15, t), down = clamp((t - hit + 0.12) / 0.12); k.tom.root.visible = true; k.cube.visible = t > yes && t < hit + 0.02;
    pose(k.tom, t, mixPose({ at: [0, 0, 1.9], talk: talk(t), brows: 0.2, lift: 1 + Math.sin(t * 4) * 0.5, handR: [-0.74, 0.75 + Math.sin(t * 5) * 0.1, 0.35], handL: [0.74, 0.75 - Math.sin(t * 5) * 0.1, 0.35], head: [Math.sin(t * 3) * 0.14, -0.05, Math.sin(t * 4) * 0.06] }, { at: [0, Math.max(0, Math.sin(clamp((t - hit + 0.36) / 0.36) * 3.14)) * 0.4, 1.9], talk: talk(t), happy: 0.8, handR: [-0.6, lerp(0.4, 1.45, up) - down * 1.1, 0.4 + down * 0.4], handL: [0.68, 0.3, 0.35], lean: down * 0.15 }, smooth(yes, yes + 0.2, t)));
    k.cube.position.copy(k.hand(k.tom, 0)); k.cube.position.y += 0.12; k.cube.position.z += 0.12; k.cube.rotation.set(t * 3, t * 4, 0); k.cube.scale.setScalar(1.3); k.petals.group.position.set(0, 0.8, 3); k.petals.draw(t - hit); k.dust.group.position.set(0, 0.3, 3); k.dust.draw(t - hit);
    cam(t, [[0, [0.6, 2.2, 7.4, 0, 2.7, 1.9, 40]], [1.5, [-0.4, 2.3, 8.0, 0, 2.7, 1.9, 40]], [yes, [0, 2.3, 8.2, 0, 2.7, 1.9, 40]], [S2.t0, [0, 2.3, 7.2, 0, 2.55, 1.9, 40]]], 0.01 + Math.abs(wobble(t - hit, 26, 6)) * 0.08 * (t > hit ? 1 : 0)); stage.render(C, [0.45, 0.45, 0.4]);
  }
  // 2 a 4 · un plan por celular
  const ask = '¿A qué hora abren?';
  const chats = [
    { name: 'Tu negocio', ini: 'TN', color: '#1f5b36', msgs: [{ t: at('contesta') - 0.6, me: 1, lines: ['Hola! ¿A qué hora abren', 'y dónde están?'] }, { t: at('horarios') - 0.05, lines: ['¡Hola! Lunes a viernes', 'de 9 a 18'], bold: 1 }, { t: at('dirección') + 0.1, lines: ['📍 Calle de ejemplo 123'], bold: 0 }] },
    { name: 'Tu negocio', ini: 'TN', color: '#1f5fa8', msgs: [{ t: at('conoce') - 0.6, me: 1, lines: ['¿Tienen algo para', 'regalar a mi mamá?'] }, { t: at('negocio') + 0.1, lines: ['¡Sí! Los más pedidos:', 'set de mate y velas'], bold: 1 }, { t: at('preguntas') + 0.1, me: 1, lines: ['¿Hacen envíos?'] }, { t: at('toma') - 0.05, lines: ['Sí 🙌 Pasame tu nombre', 'y tu dirección'], bold: -1 }] },
    { name: 'Tu negocio', ini: 'TN', color: '#a80d26', msgs: [{ t: at('stock') + 0.45, me: 1, lines: ['¿Queda el mate rojo?'] }, { t: at('sabe'), lines: ['¡Sí! Quedan 4 😊', '¿Te separo uno?'], bold: 0 }] },
  ];
  function page(g, w, h, t) { // web de ejemplo
    g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f5b36'; g.fillRect(0, 0, w, 130); txt(g, 'Tu negocio', 40, 86, 54, '#fff', 750); rr(g, 520, 32, 224, 70, 35, '#c8102e'); txt(g, 'WhatsApp', 632, 80, 38, '#fff', 700, 'center');
    rr(g, 30, 170, 720, 420, 36, '#cfe3cf'); g.fillStyle = '#2f8a4c'; g.beginPath(); g.arc(390, 590, 210, Math.PI, 0); g.fill(); txt(g, 'Tu web, lista', 390, 270, 72, '#143d25', 750, 'center'); ['#e9b949', '#d9622b', '#1f5fa8', '#8a56c8'].forEach((c, i) => { const x = 30 + (i % 2) * 370, y = 630 + Math.floor(i / 2) * 330, s = back((t - at('Tu') + 0.15 - i * 0.12) / 0.3); g.save(); g.translate(x + 175, y + 145); g.scale(s, s); rr(g, -175, -145, 350, 290, 28, '#fff'); rr(g, -155, -125, 310, 170, 20, c); txt(g, 'Producto', -150, 96, 40, '#1f2421', 650); g.restore(); });
  }
  const stock = [['Mate rojo', 4, '#c8102e'], ['Set de mate', 7, '#d9622b'], ['Vela soja', 12, '#e9b949'], ['Termo verde', 0, '#2f8a4c'], ['Bombilla', 20, '#5a6670']];
  function panel(g, w, h, t) {
    g.fillStyle = '#f4f6f1'; g.fillRect(0, 0, w, h); g.fillStyle = '#a80d26'; g.fillRect(0, 0, w, 150); txt(g, 'Tu panel · Stock', 40, 98, 56, '#fff', 750);
    stock.forEach(([n, c, col], i) => { const s = back((t - at('Sumás') - 0.15 - i * 0.13) / 0.25), y = 190 + i * 190; if (t < at('Sumás') + 0.1 + i * 0.13) return; g.save(); g.translate(390, y + 80); g.scale(s, s); rr(g, -360, -80, 720, 164, 28, '#fff'); rr(g, -335, -55, 110, 110, 20, col); txt(g, n, -200, 18, 50, '#1f2421', 650); rr(g, 150, -44, 180, 88, 44, c ? '#dff3e4' : '#fbe0e3'); txt(g, c ? `${c} u.` : 'Agotado', 240, 16, 42, c ? '#1f7a3f' : '#c8102e', 750, 'center'); g.restore(); });
  }
  const plan = (i, S, next) => (t) => {
    off(); const slam = S.t0 + 0.5, paint = (g, w, h, s) => { if (i === 0 && s < at('contesta') - 0.75) return page(g, w, h, s); if (i === 2 && s < at('stock') + 0.35) return panel(g, w, h, s); chat(g, w, h, s, chats[i]); };
    const flip = [at('contesta') - 0.8, undefined, at('stock') + 0.3][i], sh = k.solve(t, { t0: S.t0, slam, flip, paint }), n = nums[i], num = at(['50', '90', '180'][i]) - 0.08; k.phone.position.x = 0.62;
    const move = [at('Tu') - 0.1, at('El', 0) - 0.2, at('Sumás') - 0.15][i], away = smooth(move, move + 0.45, t); n.visible = t > num && away < 1; n.position.set(0.55, 2.4, 1.6); n.scale.setScalar(Math.max(0.01, back((t - num) / 0.35) * (i === 2 ? 0.85 : 1.05) * (1 - away))); n.rotation.y = -0.1 + Math.sin(t * 2) * 0.15 + (1 - easeOut((t - num) / 0.4)) * 3;
    const L = locals[i], b = back((t - S.t0 - 0.15) / 0.4); L.visible = true; L.position.set(-2.1, 0, -1.6); L.rotation.y = 0.25; L.scale.setScalar(Math.max(0.01, b * 1.15));
    cam(t, [[S.t0, [-0.5, 2.3, 11, -0.7, 2.3, 1, 40]], [slam - 0.05, [-0.4, 2.3, 11, -0.6, 2.3, 1, 40]], [slam + 0.4, [0, 2.8, 11.6, 0, 2.9, 1, 40]], [move, [0, 2.8, 11.2, 0, 2.9, 1, 40]], [move + 0.6, [0.55, 3.15, 9.2, 0.5, 3.1, 1, 40]], [next.t0, [0.55, 3.15, 8.9, 0.5, 3.1, 1, 40]]], sh); stage.render(C, [0.5, 0.42, 0.5]);
  };
  // 5 · los tres juntos
  function gratis(t) {
    off(); const g = at('gratis') - 0.1; locals.forEach((q, i) => { const b = back((t - S5.t0 - i * 0.16) / 0.35); q.visible = true; q.position.set([-1.5, 0, 1.5][i], 3.15 + Math.sin(t * 2.2 + i) * 0.06, 0.6); q.rotation.y = [0.2, 0, -0.2][i]; q.scale.setScalar(Math.max(0.01, b * 0.66 * (1 + 0.02 * Math.sin(t * 6 + i)))); });
    free.visible = t > g; free.position.set(0, 5.5, 0.8); free.scale.setScalar(Math.max(0.01, 0.62 * back((t - g) / 0.35))); free.rotation.set(0, Math.sin(t * 2.4) * 0.15, wobble(t - g, 14, 4) * 0.12); k.petals.group.position.set(0, 5, 1.4); k.petals.draw(t - g);
    k.tom.root.visible = true; const j = smooth(g - 0.05, g + 0.15, t); pose(k.tom, t, mixPose({ at: [0, 0, 2.6], talk: talk(t), happy: 0.8, handR: [-0.72, 0.7 + Math.sin(t * 6) * 0.1, 0.4], handL: [0.72, 0.7 - Math.sin(t * 6) * 0.1, 0.4], head: [Math.sin(t * 2.4) * 0.2, 0, 0] }, { at: [0, Math.abs(Math.sin((t - g) * 8)) * 0.25, 2.6], talk: talk(t), happy: 1, handR: [-0.72, 1.5, 0.2], handL: [0.72, 1.5, 0.2], poleR: [-1, 0, 0], poleL: [1, 0, 0] }, j));
    cam(t, [[S5.t0, [0, 2.4, 11.6, 0, 2.95, 1, 40]], [g, [0, 2.6, 13.2, 0, 3.1, 1, 40]], [S6.t0, [0, 2.6, 12.6, 0, 3.1, 1, 40]]]); stage.render(C, [0.5, 0.42, 0.5]);
  }
  function cierre(t) { off(); k.closing(t); stage.render(C, [0.55, 0.45, 0.5]); }
  const card = (name, price, S, end, color) => [{ text: `${name} · ${price[0]}`, t0: at(price[2]) - 0.1, t1: end - 0.12, y: 280, size: 60, color }, { text: `+ ${price[1]} al empezar`, t0: at(price[3]) - 0.1, t1: end - 0.12, y: 385, size: 46, color: '#fbf8ee', ink: '#1f2421' }];
  return k.film([gancho, plan(0, S2, S3), plan(1, S3, S4), plan(2, S4, S5), gratis, cierre], [
    ...card('Base', ['US$ 50 por mes', 'US$ 200', '50', '200'], S2, S3.t0, '#2f8a4c'), ...card('IA', ['US$ 90 por mes', 'US$ 350', '90', '350'], S3, S4.t0, '#1f5fa8'), ...card('Business', ['US$ 180 por mes', 'US$ 900', '180', '900'], S4, S5.t0, '#c8102e'),
    { text: 'Datos de ejemplo', t0: at('Tu') + 0.2, t1: S3.t0 - 0.12, y: 1530, size: 34 }, { text: 'Datos de ejemplo', t0: S3.t0 + 0.9, t1: S4.t0 - 0.12, y: 1530, size: 34 }, { text: 'Datos de ejemplo', t0: S4.t0 + 0.9, t1: S5.t0 - 0.12, y: 1530, size: 34 },
    { text: 'Mínimo 3 meses (6 en Business)', t0: at('Argentina') - 0.1, t1: S6.t0 - 0.1, y: 1540, size: 42, color: '#1f5b36' },
  ], { y: 270 });
}
