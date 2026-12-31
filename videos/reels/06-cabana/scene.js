// Reel 06 · CABAÑA. La comisión de las plataformas y las reservas directas, con el WhatsApp de las 2 de la mañana.
import { makeKit, extra, chat, lockscreen, rr, txt, tap, clamp, lerp, smooth, easeOut, back, wobble, track, pose, mixPose, P } from 'engine/kit.js';
import { cabins, monster, coin, bill, suitcase, clock } from 'engine/sets.js';

export default async function build(times, dir) {
  const k = await makeKit(times, dir, { word: 'CABAÑA', images: { lago: 'pantallas/lago.jpg' } });
  const { at, cam, stage, talk } = k, [S1, S2, S3, S4, S5, S6] = k.scenes, V = k.VIEW, st = cabins(), C = st.scene; k.use(C);
  const host = extra({ seed: 8, shirt: '#d9622b', hair: '#4a3020', hairStyle: 'long', pants: '#34406a' }), beast = monster(); C.add(host.root, beast);
  const coins = Array.from({ length: 14 }, () => { const q = coin(0.055); C.add(q); return q; }), cash = bill(0.095), bite = bill(0.06); C.add(cash, bite);
  const fam = [['#3f7de0', '#1f1a18', 'short', 1], ['#e2557f', '#6a3a20', 'long', 1], ['#f2c230', '#6a3a20', 'swoop', 0.62], ['#29a39a', '#1f1a18', 'short', 0.55]].map(([shirt, hair, hairStyle, size], i) => { const p = extra({ seed: i * 2 + 1, shirt, hair, hairStyle, shorts: i !== 1, pants: '#3a4a7a' }); p.size = size; C.add(p.root); return p; }), bag = suitcase(); C.add(bag);
  const hour = clock('02:00', '*#ffb43c', 0.05), zs = [0, 1, 2].map(() => { const z = P.sign3d('Z', '*#9fc4ff', 0.09); C.add(z); return z; }), mate = P.mate(); C.add(hour, mate);
  const off = () => { [host.root, beast, ...coins, cash, bite, ...fam.map((p) => p.root), bag, hour, ...zs, mate].forEach((q) => { q.visible = false; }); };
  const kin = (p, t, o) => { p.root.visible = true; pose(p, t, o); p.root.scale.multiplyScalar(p.size); };

  // 1 · el monstruo de la comisión se come las monedas
  function gancho(t) {
    off(); st.time(true); host.root.visible = beast.visible = true; const chomp = Math.max(0, Math.sin(t * 9)); beast.position.set(0.85, 0, 0.5); beast.rotation.y = -0.32; beast.scale.set(0.78 + (1 - chomp) * 0.03, 0.78 - (1 - chomp) * 0.03, 0.78); beast.open(chomp);
    pose(host, t, { at: [-1.25, 0, 1.3], turn: 0.55, brows: -1, lift: 0.8, wide: 1.1, lean: 0.08, head: [0.2, 0, Math.sin(t * 6) * 0.06], handR: [-0.55, 0.9 + Math.sin(t * 11) * 0.1, 0.5], handL: [0.55, 0.95 + Math.sin(t * 13) * 0.1, 0.6] });
    coins.forEach((q, i) => { const u = ((t * 1.15 + i / 8) % 1); q.visible = i < 8; q.position.set(lerp(-0.75, 0.95, u), 1.6 + Math.sin(u * 3.14) * 1.35 - u * 0.2, lerp(2.0, 1.2, u)); q.rotation.set(t * 5 + i, t * 7 + i, 0); q.scale.setScalar(u > 0.93 ? 0.01 : 1); });
    cam(t, [[0, [0.6, 2.2, 10.6, 0, 2.95, 0.8, 40]], [1.7, [-0.4, 2.3, 10.2, 0, 2.9, 0.8, 40]], [S2.t0, [0.3, 2.3, 9.4, 0.05, 2.75, 0.8, 40]]], 0.01); stage.render(C, [0.42, 0.45, 0.4]);
  }
  // 2 · llega una familia, paga, y vuelve a morder
  function comision(t) {
    off(); st.time(true); const pay = at('paga') - 0.1, part = at('parte') - 0.15, com = at('comisión') - 0.1, all = at('Todas') - 0.1; host.root.visible = beast.visible = true;
    fam.forEach((p, i) => { const inn = easeOut((t - S2.t0 + 0.25 - i * 0.12) / 0.9); kin(p, t, { at: [lerp(-4.6, [-1.85, -0.95, -1.45, -0.5][i], inn), 0, [0.2, -0.2, 1.4, 1.3][i]], walk: inn < 0.96 ? t * 13 + i : undefined, turn: 0.5, happy: 1, handR: i === 0 ? [-0.7, 0, 0.25] : [-0.7, 0.9 + Math.sin(t * 9 + i) * 0.3, 0.3] }); });
    bag.visible = true; bag.position.set(fam[0].root.position.x - 0.45, 0.02, 0.75);
    pose(host, t, { at: [0.55, 0, 0.4], turn: -0.35, happy: t < com ? 1 : 0, brows: t > part ? -1 : 0, lift: t > part ? 0.8 : 0, handR: [-0.55, 0.95, 0.6], handL: t > com ? [0.72, 1.4, 0.2] : [0.6, 0.5, 0.5], head: [t > part ? 0.5 : -0.2, 0, 0] });
    const rise = smooth(all - 0.05, all + 0.2, t), inn = easeOut((t - part + 0.25) / 0.35), chomp = t > com ? Math.max(0, Math.sin((t - com) * 9)) : smooth(part, com - 0.05, t); beast.position.set(lerp(4.6, 1.75, inn), 0, 1.6); beast.rotation.y = -0.6; beast.scale.setScalar(0.72 + rise * 0.22); beast.open(chomp);
    const cp = back((t - pay) / 0.3); cash.visible = t > pay; cash.position.set(0.1, 3.75 + Math.sin(t * 3) * 0.05, 1.2); cash.scale.set(Math.max(0.01, cp * (t > com ? 0.72 : 1)), Math.max(0.01, cp), 1); cash.rotation.y = Math.sin(t * 2.4) * 0.2; if (t > com) cash.position.x -= 0.18;
    const f = clamp((t - part - 0.1) / (com - part)); bite.visible = t > part + 0.1 && f < 1; bite.position.set(lerp(0.7, 1.7, f), lerp(3.7, 1.5, f), lerp(1.2, 1.9, f)); bite.rotation.set(t * 6, t * 5, 0);
    coins.slice(0, 6).forEach((q, i) => { const u = (t - all) * 1.4 - i * 0.13, v = ((u % 1) + 1) % 1; q.visible = t > all && u > 0; q.position.set(lerp(0.1, 1.75, v), lerp(3.6, 1.5, v) + Math.sin(v * 3.14) * 0.5, lerp(1.3, 2, v)); q.rotation.set(t * 5, t * 7 + i, 0); });
    cam(t, [[S2.t0, [-0.8, 2.3, 11, -0.6, 2.4, 0.5, 40]], [pay, [0, 2.4, 10.4, 0, 2.6, 0.5, 40]], [com, [0.4, 2.3, 9.4, 0.3, 2.5, 0.8, 40]], [S3.t0, [0.4, 2.3, 9.8, 0.3, 2.55, 0.8, 40]]], Math.abs(wobble(t - com, 26, 6)) * 0.07 * (t > com ? 1 : 0)); stage.render(C, [0.48, 0.42, 0.5]);
  }
  // 3 · web de reservas directas: recreada en español a partir de la demo de alojamiento (foto CC0 de la plantilla)
  const slam = S3.t0 + 0.42, T = { cab: at('cabañas') - 0.15, book: at('reserva', 1) - 0.1, ok: at('directo') };
  function site(g, w, h, t) {
    const y = track(t, [[T.cab - 0.3, 0], [T.cab + 0.15, 760], [T.book - 0.2, 760], [T.book + 0.1, 900]]); g.fillStyle = '#f7f3ea'; g.fillRect(0, 0, w, h); g.save(); g.translate(0, -y);
    g.drawImage(k.img.lago, 60, 0, 780, 600, 0, 120, 780, 600); rr(g, 30, 560, 720, 400, 30, '#14555a'); txt(g, 'Tus Cabañas', 70, 660, 82, '#fff', 750); txt(g, 'Frente al arroyo, con pileta', 70, 726, 44, '#dcefee', 500); rr(g, 70, 780, 420, 110, 22, '#c8102e'); txt(g, 'Reservar directo', 280, 850, 46, '#fff', 700, 'center');
    [['Cabaña Ceibo', 'Hasta 5 personas', '#c8102e'], ['Cabaña Timbó', 'Hasta 3 personas', '#2f8a4c'], ['Cabaña Tala', 'Hasta 4 personas', '#1f5fa8']].forEach(([a, b, c], i) => { const x = 30, yy = 1010 + i * 420, s = back((t - T.cab - 0.05 - i * 0.18) / 0.3); if (t < T.cab + i * 0.18) return; g.save(); g.translate(390, yy + 195); g.scale(s, s); g.translate(-390, -195); rr(g, x, 0, 720, 390, 30, '#fff'); rr(g, x + 24, 24, 260, 342, 22, '#bfe3ea'); g.fillStyle = '#5ea552'; g.fillRect(x + 24, 290, 260, 76); g.fillStyle = c; g.beginPath(); g.moveTo(x + 154, 70); g.lineTo(x + 264, 310); g.lineTo(x + 44, 310); g.fill(); g.fillStyle = '#ffe3a0'; g.fillRect(x + 126, 220, 56, 90); txt(g, a, x + 310, 90, 52, '#1f2421', 750); txt(g, b, x + 310, 150, 40, '#5a6660', 500); txt(g, 'Pileta · Parrilla', x + 310, 206, 40, '#5a6660', 500); rr(g, x + 310, 250, 380, 100, 22, i ? '#e6efe9' : '#c8102e'); txt(g, 'Pedir reserva', x + 500, 316, 44, i ? '#1f5b36' : '#fff', 700, 'center'); g.restore(); });
    tap(g, t, T.book, 530, 1310); g.restore(); g.fillStyle = '#fff'; g.fillRect(0, 0, w, 120); txt(g, 'Tus Cabañas', 36, 80, 52, '#14555a', 750); rr(g, 520, 26, 224, 70, 35, '#25a355'); txt(g, 'WhatsApp', 632, 74, 38, '#fff', 700, 'center');
    if (t > T.ok) { const s = back((t - T.ok) / 0.3); g.save(); g.translate(390, 960); g.scale(s, s); rr(g, -330, -110, 660, 220, 40, '#1f5b36'); txt(g, 'Pedido enviado ✓', 0, -10, 62, '#fff', 750, 'center'); txt(g, 'Sin intermediarios', 0, 60, 44, '#dff3e4', 550, 'center'); g.restore(); }
  }
  function web(t) { off(); st.time(true); const sh = k.solve(t, { t0: S3.t0, slam, paint: site }); cam(t, [[S3.t0, V.tomas], [slam - 0.05, V.tomas], [slam + 0.4, V.mid], [T.cab - 0.1, V.close], [S4.t0, V.close]], sh); stage.render(C, [0.55, 0.42, 0.5]); }
  // 4 · las dos de la mañana
  const say = { q: at('lugar') - 0.2, disp: at('disponibilidad') - 0.05, price: at('precio') - 0.05, map: at('llegar') - 0.1 };
  const night = (g, w, h, t) => lockscreen(g, w, h, t, { time: '02:00', date: 'Sábado', notes: [{ t: at('preguntan') - 0.1, name: 'WhatsApp · ahora', text: 'Hola! ¿Hay lugar?' }, { t: at('mañana') - 0.1, name: 'WhatsApp · ahora', text: 'Somos 5 😊' }] });
  const msgs = [{ t: say.q, me: 1, lines: ['Hola! ¿Hay lugar para 5', 'con pileta?'] }, { t: say.disp, lines: ['¡Hola! Sí, la Cabaña', 'Ceibo está libre'], bold: 1 }, { t: say.price, lines: ['$ 120.000 la noche', 'Entran 5 y tiene pileta'], bold: 0 }, { t: say.map, lines: ['📍 Te paso cómo llegar'], bold: -1 }];
  function charla(t) {
    off(); st.time(false); const flip = say.q - 0.3; k.solve(t, { t0: S4.t0 - 9, slam: S4.t0 - 8, flip, paint: (g, w, h, s) => (s < flip + 0.05 ? night(g, w, h, s) : chat(g, w, h, s, { name: 'Tus Cabañas', ini: 'TC', color: '#14555a', tint: '#14555a', msgs })) }); k.tom.root.visible = false;
    host.root.visible = true; pose(host, t, { at: [-1.35, 0, 1.6], turn: 0.1, lean: 0.05, closed: true, happy: 0.6, head: [0, 0.12 + Math.sin(t * 1.8) * 0.04, 0.25] }); host.neck.eyes.forEach((e) => e.scale.set(1, 0.14, 1)); zs.forEach((z, i) => { const c = (t * 0.55 + i / 3) % 1; z.visible = true; z.position.set(-1.7 + c * 0.35, 2.95 + c * 1.5, 1.7); z.scale.setScalar(0.3 + c * 0.6); z.rotation.z = Math.sin(t * 2 + i) * 0.25; });
    cam(t, [[S4.t0, [0, 2.6, 11.6, -0.1, 2.5, 1, 40]], [flip, [0.2, 2.8, 10, 0.2, 2.6, 1, 40]], [say.disp - 0.3, V.close], [S5.t0, [0.5, 2.9, 8.2, 0.43, 2.72, 1, 40]]]); stage.render(C, [0.52, 0.42, 0.5]);
  }
  // 5 · a la mañana confirma
  function pedido(g, w, h, t) {
    g.fillStyle = '#f4f6f1'; g.fillRect(0, 0, w, h); g.fillStyle = '#14555a'; g.fillRect(0, 0, w, 170); txt(g, 'Pedido nuevo', 40, 112, 66, '#fff', 750); const rows = [['Quién', 'Familia de Córdoba'], ['Personas', '5'], ['Fecha', 'Fin de semana largo'], ['Cabaña', 'Ceibo, con pileta']];
    rows.forEach(([a, b], i) => { const t0 = S5.t0 + 0.15 + i * 0.17, s = back((t - t0) / 0.25); if (t < t0) return; g.save(); g.translate(390, 290 + i * 185); g.scale(s, s); rr(g, -355, -80, 710, 160, 26, '#fff'); txt(g, a, -320, -18, 38, '#6a756f', 550); txt(g, b, -320, 44, 54, '#1f2421', 700); g.restore(); });
    const c = at('confirmes') - 0.05, on = t > c; rr(g, 35, 1040, 710, 150, 36, on ? '#25a355' : '#c8102e'); txt(g, on ? 'Confirmada ✓' : 'Confirmar', 390, 1136, 66, '#fff', 750, 'center'); tap(g, t, c, 390, 1115);
  }
  function datos(t) {
    off(); st.time(true); const c = at('confirmes'); k.solve(t, { t0: S5.t0 - 9, slam: S5.t0 - 8, flip: S5.t0 - 0.02, paint: pedido }); k.tom.root.visible = false; host.root.visible = mate.visible = true; const g = smooth(c, c + 0.25, t);
    pose(host, t, mixPose({ at: [-1.36, 0, 2.0], turn: 0.4, happy: 0.7, handR: [-0.2, 0.75, 0.66], handL: [0.65, 0.6, 0.5], head: [0.25, 0, 0] }, { at: [-1.36, Math.abs(Math.sin((t - c) * 8)) * 0.25, 2.0], turn: 0.2, happy: 1, handR: [-0.3, 0.8, 0.66], handL: [0.72, 1.5, 0.2], poleL: [1, 0, 0] }, g)); mate.position.copy(k.hand(host, 0)); mate.position.y += 0.1; mate.position.z += 0.1; k.petals.group.position.set(0.4, 3, 1.5); k.petals.draw(t - c);
    cam(t, [[S5.t0, V.mid], [c - 0.2, [0.35, 2.8, 9.2, 0.3, 2.65, 1, 40]], [c + 0.4, V.wide], [S6.t0, V.mid]]); stage.render(C, [0.52, 0.42, 0.5]);
  }
  function cierre(t) { off(); st.time(true); k.closing(t, { mates: [{ p: host }] }); stage.render(C, [0.55, 0.45, 0.5]); }
  return k.film([gancho, comision, web, charla, datos, cierre], [k.demo(slam + 0.4, S4.t0 - 0.05, 'Demo con datos de ejemplo'), k.demo(S4.t0 + 0.05, S5.t0 - 0.05, 'Chat con datos de ejemplo'), k.demo(S5.t0, S6.t0 - 0.1), { text: 'Comisión', t0: at('comisión') - 0.05, t1: S3.t0 - 0.1, y: 300, size: 64, color: '#5b45b8' }], { y: 270 });
}
