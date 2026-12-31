// Reel 03 · CASA. La consulta de las 23:40: una pareja escribe por un depto con la inmobiliaria cerrada.
import { makeKit, extra, REST, chat, lockscreen, rr, txt, tap, clamp, lerp, smooth, easeOut, back, track, pose, mixPose, P } from 'engine/kit.js';
import { street, room, shop, cell, clock } from 'engine/sets.js';

export default async function build(times, dir) {
  const k = await makeKit(times, dir, { word: 'CASA', images: { A: 'pantallas/a-inicio.jpg', B: 'pantallas/b-elegido.jpg', C: 'pantallas/c-lista.jpg', D: 'pantallas/d-precio.jpg', depto: 'pantallas/depto.jpg' } });
  const { at, cam, stage, talk } = k, [S1, S2, S3, S4, S5, S6] = k.scenes, V = k.VIEW;
  const st = street(), C = st.scene; k.use(C);
  const mine = shop({ sign: 'INMOBILIARIA', shutter: true, lit: false, w: 16, h: 17, board: '#14484c', size: 0.185 }), closed = P.sign3d('CERRADO', '*#ff4a5e', 0.085), other = shop({ sign: 'OTRA', awning: '#c98a12', board: '#5a3a10', w: 9, h: 15, size: 0.17 });
  mine.position.set(0, 0, -4.4); closed.position.set(0, 2.98, -3.4); other.position.set(5.2, 0, -3); other.rotation.y = -0.5; C.add(mine, closed, other);
  const eva = extra({ seed: 3, shirt: '#e8b23a', hair: '#5a2f1c', hairStyle: 'long', pants: '#34406a' }), leo = extra({ seed: 6, shirt: '#4a7fd0', hair: '#1f1a18', pants: '#4a4238' }), tel = cell(); C.add(eva.root, leo.root, tel);
  const marks = ['?', '?', '?'].map((c, i) => { const q = P.sign3d(c, ['*#ff5a6e', '*#ffd75e', '*#ffffff'][i], 0.13); C.add(q); return q; });
  const off = () => [mine, closed, other, eva.root, leo.root, tel, ...marks].forEach((q) => { q.visible = false; });

  const R = room({ sign: 'INMOBILIARIA', trim: '#14484c' }), M = R.scene, lap = P.laptop(), mate = P.mate(), boss = extra({ seed: 9, shirt: '#f1ede1', hair: '#6a4a30', hairStyle: 'swoop', pants: '#2b3a5c' }); lap.position.set(0.62, 1.04, 0.1); lap.rotation.y = -0.1; lap.scale.setScalar(1.25); M.add(lap, mate, boss.root);

  // 1 · el celular suena en la vereda, con la persiana baja
  const lock = (g, w, h, t) => lockscreen(g, w, h, t, { time: '23:40', date: 'Martes', notes: [{ t: -1, name: 'WhatsApp · ahora', text: 'Hola! ¿Sigue el depto?' }, { t: at('escriben') - 0.1, name: 'WhatsApp · ahora', text: '¿Se puede visitar?' }, { t: at('depto') + 0.1, name: 'WhatsApp · ahora', text: '¿Hay alguien?' }] });
  function gancho(t) {
    off(); mine.visible = closed.visible = true; const q = at('Quién') - 0.1; closed.scale.setScalar(1 + 0.05 * Math.sin(t * 8));
    k.ringing(t, lock, { pos: [0, -1.25, 1.2] }); marks.forEach((m, i) => { const t0 = q + 0.05 + i * 0.13; m.visible = t > t0; m.position.set([-1.75, 1.75, 1.6][i], [2.2, 2.5, 1.0][i] + Math.sin(t * 5 + i) * 0.08, 1.4); m.scale.setScalar(Math.max(0.01, back((t - t0) / 0.25))); m.rotation.y = Math.sin(t * 3 + i) * 0.5; });
    st.lamps.forEach((l) => { l.light.intensity = 14 * (Math.sin(t * 31) > 0.93 ? 0.3 : 1); });
    cam(t, [[0, [0.9, 2.4, 8.4, 0.05, 3.0, 1, 40]], [1.5, [-0.4, 2.7, 7.9, 0, 3.05, 1, 40]], [q, [-0.1, 2.7, 7.6, 0, 3.05, 1, 40]], [q + 0.35, [0, 2.8, 10.6, 0, 3.0, 0.5, 40]], [S2.t0, [0, 2.8, 10.2, 0, 3.0, 0.5, 40]]], 0.008); stage.render(C, [0.45, 0.45, 0.4]);
  }
  // 2 · la pareja espera y se va a otra
  function cerrado(t) {
    off(); mine.visible = closed.visible = other.visible = eva.root.visible = leo.root.visible = true; const nada = at('nadie'), go = at('esa') + 0.1, w = smooth(go, S3.t0 + 0.4, t), walk = t > go ? t * 11 : undefined;
    closed.scale.setScalar(1 + 0.08 * Math.max(0, Math.sin((t - at('cerrada')) * 9)) * (t > at('cerrada') && t < at('cerrada') + 0.8 ? 1 : 0));
    const turn = 1.15 * smooth(go - 0.2, go + 0.2, t), sad = { brows: -1, happy: 0 };
    pose(eva, t, mixPose({ at: [-0.75, 0, 1.2], ...sad, turn: 0.15, head: [0.1, 0.25 + Math.sin(t * 2) * 0.05, 0], handR: [-0.18, 0.62, 0.62], handL: [0.24, 0.58 + Math.sin(t * 25) * 0.03, 0.64] }, { at: [-0.75 + w * 3.2, 0, 1.2 - w * 1.2], turn, walk, brows: 0, happy: 1, handL: [0.6, 0.9, 0.5] }, smooth(go - 0.1, go + 0.2, t)));
    pose(leo, t, mixPose({ at: [0.7, 0, 1.0], ...sad, turn: -0.2, head: [-0.3 + Math.sin(t * 1.7) * 0.4, 0, 0], handR: [-0.72, 0.3 + (t > nada ? 1.1 : 0) * smooth(nada, nada + 0.25, t), 0.3], handL: [0.72, 0.3 + 1.1 * smooth(nada, nada + 0.25, t), 0.3] }, { at: [0.7 + w * 2.6, 0, 1.0 - w * 1], turn, walk, happy: 1 }, smooth(go - 0.1, go + 0.2, t)));
    tel.visible = t < go; tel.scale.setScalar(0.9); tel.position.set(-0.7, 1.32, 1.92); tel.rotation.set(-0.5, Math.PI + 0.15, 0); 
    const o = at('otra') - 0.1; other.scale.setScalar(1 + 0.07 * Math.max(0, Math.sin((t - o) * 10)) * (t > o ? 1 : 0)); cam(t, [[S2.t0, [-0.5, 4.3, 11, 0, 2.35, 0, 40]], [nada, [0, 4.2, 11.4, 0, 2.35, 0, 40]], [go + 0.2, [0.3, 3.7, 11.2, 0.6, 2.4, 0, 40]], [S3.t0, [2.6, 2.6, 10.6, 3.1, 2.3, -0.5, 40]]]); stage.render(C, [0.5, 0.42, 0.5]);
  }
  // 3 · Ribera Propiedades, capturas reales de la demo
  const slam = S3.t0 + 0.42, T = { sel: at('barrio') - 0.05, go: at('barrio') + 0.4, price: at('precio') + 0.15, hit: at('solos') };
  function site(g, w, h, t) {
    const { A, B, C: L, D } = k.img; g.fillStyle = '#f6f1e8'; g.fillRect(0, 0, w, h);
    if (t < T.go) { const y = track(t, [[slam + 0.4, 0], [T.sel - 0.2, 270]]), im = t < T.sel ? A : B; g.drawImage(im, 0, y, 780, h, 0, 0, w, h); tap(g, t, T.sel, 564, 1122 - y); tap(g, t, T.go - 0.1, 400, 1238 - y); }
    else { const im = t < T.price ? L : D, y = track(t, [[T.go, 330], [T.price + 0.3, 330], [T.price + 0.7, 900]]); g.drawImage(im, 0, y, 780, Math.min(h, 2190 - y), 0, 0, w, Math.min(h, 2190 - y)); tap(g, t, T.price, 574, 768 - y); if (t > T.hit) { const q = back((t - T.hit) / 0.3); g.strokeStyle = '#e8193a'; g.lineWidth = 14 * q; g.beginPath(); g.roundRect(28, 1154 - y, 724, 914, 34); g.stroke(); } }
  }
  function web(t) {
    off(); mine.visible = true; const sh = k.solve(t, { t0: S3.t0, slam, paint: site }); cam(t, [[S3.t0, V.tomas], [slam - 0.05, V.tomas], [slam + 0.4, V.mid], [T.sel - 0.25, V.close], [S4.t0, V.close]], sh); stage.render(C, [0.55, 0.42, 0.5]);
  }
  // 4 · el chat de ejemplo
  const say = { ask: S4.t0 + 0.2, ficha: at('ficha') - 0.1, visit: at('visita') - 0.15, yes: at('sábado') + 0.1, ok: at('diez') + 0.15 };
  const msgs = [{ t: S4.t0 - 1, me: 1, lines: ['Hola! ¿Sigue el depto', 'con balcón al río?'] }, { t: say.ficha, img: k.img.depto, crop: [30, 40, 700, 330], imgH: 300, lines: ['Sí! 2 ambientes, Centro', 'US$ 68.000'], bold: 1 }, { t: say.visit, lines: ['¿Querés visitarlo?', 'Sábado a las 10'], bold: 1 }, { t: say.yes, me: 1, lines: ['Dale, el sábado 🙌'] }];
  function charla(t) {
    off(); mine.visible = true; k.solve(t, { t0: S4.t0 - 9, slam: S4.t0 - 8, flip: S4.t0 - 0.05, paint: (g, w, h, s) => chat(g, w, h, s, { name: 'Ribera Propiedades', ini: 'RP', color: '#14484c', tint: '#b1492a', msgs }), happy: say.ok }); k.check.visible = false;
    cam(t, [[S4.t0, V.close], [say.ok - 0.1, V.close], [say.ok + 0.35, V.wide], [S5.t0, V.mid]]); stage.render(C, [0.55, 0.42, 0.5]);
  }
  // 5 · a la mañana, la agenda (recreada)
  function agenda(g, w, h, t) {
    g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#14484c'; g.fillRect(0, 0, w, 62); txt(g, 'Agenda de visitas', 22, 43, 34, '#fff', 700); txt(g, 'ejemplo', w - 20, 42, 25, '#cfe6e2', 600, 'right');
    ['JUE', 'VIE', 'SÁB', 'DOM'].forEach((d, i) => { const x = 12 + i * 141; txt(g, d, x + 66, 100, 28, i === 2 ? '#c8102e' : '#5a6660', 700, 'center'); for (let r = 0; r < 3; r++) rr(g, x, 116 + r * 82, 132, 74, 10, '#ebe4d2'); });
    const t0 = at('visita', 1) - 0.1, s = back((t - t0) / 0.3); if (t > t0) { g.save(); g.translate(360, 153); g.scale(s, s); rr(g, -84, -46, 168, 92, 14, '#c8102e'); txt(g, '10:00', 0, -6, 38, '#fff', 750, 'center'); txt(g, 'Depto Centro', 0, 28, 24, '#fff', 650, 'center'); g.restore(); }
  }
  function manana(t) {
    R.time(true); lap.visible = mate.visible = true; const op = at('abrís'), v = at('visita', 1), glad = smooth(v, v + 0.25, t), inn = easeOut((t - S5.t0) / 0.7); lap.open(back((t - op) / 0.4)); lap.screen.paint(agenda, t); mate.position.set(-0.35, 1.12, 0.3);
    pose(boss, t, mixPose({ at: [-2.8 + inn * 1.8, 0, -0.95], walk: inn < 0.97 ? t * 12 : undefined, turn: 0.35, happy: 0.5, handL: [0.6, 0.6, 0.6], handR: [-0.5, 0.45, 0.6], head: [0.3, 0.1, 0] }, { at: [-1.0, Math.abs(Math.sin((t - v) * 8)) * 0.18, -0.95], turn: 0.2, happy: 1, lift: 1, handR: [-0.72, 1.5, 0.2], handL: [0.72, 1.5, 0.2], poleR: [-1, 0, 0], poleL: [1, 0, 0] }, glad));
    cam(t, [[S5.t0, [-0.2, 2.4, 9.2, -0.1, 2.3, -0.5, 36]], [op + 0.3, [0.1, 2.3, 7.6, 0.1, 2.05, -0.4, 36]], [v - 0.1, [0.5, 2.1, 5.0, 0.42, 1.7, -0.2, 36]], [v + 0.7, [0.5, 2.1, 4.9, 0.42, 1.7, -0.2, 36]], [S6.t0, [0, 2.4, 7.8, 0, 2.2, -0.4, 36]]]); stage.render(M, [0.5, 0.4, 0.5]);
  }
  function cierre(t) { off(); mine.visible = true; k.closing(t, { mates: [{ p: boss2 }] }); stage.render(C, [0.55, 0.45, 0.5]); }
  const boss2 = extra({ seed: 9, shirt: '#f1ede1', hair: '#6a4a30', hairStyle: 'swoop', pants: '#2b3a5c' }); C.add(boss2.root); const wrap = (f) => (t) => { boss2.root.visible = false; f(t); };
  return k.film([gancho, cerrado, web, charla, manana, cierre].map(wrap), [
    k.demo(0, S2.t0 - 0.1, 'Situación de ejemplo'), k.demo(slam + 0.4, S4.t0 - 0.05, 'Demo con datos de ejemplo'), k.demo(S4.t0, S5.t0 - 0.05, 'Chat con datos de ejemplo'), k.demo(at('visita', 1), S6.t0 - 0.1),
    { text: 'Foto: Anastasiya Lvova · CC BY 3.0', t0: T.price + 0.3, t1: S5.t0 - 0.1, y: 1530, size: 26, color: '#1f2421' },
  ], { y: 320 });
}
