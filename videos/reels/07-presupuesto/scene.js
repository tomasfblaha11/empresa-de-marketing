// Reel 07 · PRESUPUESTO. El electricista en la escalera, seis mensajes y dos clientes que se fueron con otro.
import { makeKit, extra, wear, chat, rr, txt, clamp, lerp, smooth, easeOut, back, wobble, track, rng, pose, mixPose, P, THREE } from 'engine/kit.js';
import { room, ladder, breaker, breakerPhoto, helmet, cell, shop, ICONS, street, clock } from 'engine/sets.js';

export default async function build(times, dir) {
  const k = await makeKit(times, dir, { word: 'PRESUPUESTO' });
  const { at, cam, stage, talk } = k, [S1, S2, S3, S4, S5, S6] = k.scenes, V = k.VIEW;
  const st = room({ desk: false, wall: '#8fc1c9', trim: '#2c5a68', floor: ['#c9955c', '#d6a56a'] }), C = st.scene; k.use(C);
  const spark = extra({ seed: 5, shirt: '#e8792b', shirtDark: '#fbf3c0', hair: '#3a2a20', pants: '#2b3a5c' }); wear(spark, helmet()); C.add(spark.root);
  const lad = ladder(24, 0.1), box = breaker(0.13), tel = cell(), sparks = P.burst(26, ['*#ffe27a', '*#fff6df', '*#ffb43c'], { speed: 2.6, up: 1.6, size: 0.05, life: 0.5, seed: 3, g: 9 }); box.position.set(-0.55, 4.45, -2.55); C.add(lad, box, tel, sparks.group);
  const badge = ['1', '2', '3', '4', '5', '6'].map((n) => { const q = P.sign3d(n, '*#ff3b52', 0.13); C.add(q); return q; }), notes = Array.from({ length: 6 }, () => { const q = k.msgIcon(); C.add(q); return q; });
  const gone = [['#8a56c8', '#1f1a18', 'short'], ['#3f7de0', '#8a5a2b', 'long']].map(([shirt, hair, hairStyle], i) => { const p = extra({ seed: i * 3 + 2, shirt, hair, hairStyle, pants: '#3a3f4a' }); C.add(p.root); return p; }), rival = extra({ seed: 14, shirt: '#5a6670', hair: '#1f1a18', pants: '#22282e' }); wear(rival, helmet('#3f7de0')); C.add(rival.root); const otro = P.sign3d('OTRO', '#1f5fa8', 0.075); C.add(otro);
  const shops = ['plomero', 'gas', 'jardin'].map((n, i) => { const q = shop({ ...ICONS[n], awning: ['#1f5fa8', '#d9622b', '#2f8a4c'][i], size: 0.066, w: 9 }); C.add(q); return q; });
  const off = () => { [spark.root, lad, box, tel, ...badge, ...notes, ...gone.map((p) => p.root), rival.root, otro, ...shops].forEach((q) => { q.visible = false; }); sparks.draw(-1); };
  const work = (t, o = {}) => { spark.root.visible = lad.visible = box.visible = true; lad.position.set(-0.55, 0, -0.55); pose(spark, t, { at: [-0.55, 1.45, -0.9], turn: 2.75, handR: [-0.35, 1.35 + Math.sin(t * 15) * 0.05, 0.5], handL: [0.4, 1.3, 0.5], head: [0, -0.15, 0], ...o }); const c = (t * 1.7) % 1; sparks.group.position.set(-0.3, 4.3, -1.6); sparks.draw(c * 0.62); };
  const phoneDown = (t, n) => { const b = Math.sin(t * 57) * 0.03; tel.visible = true; tel.scale.setScalar(2.1); tel.position.set(0.72 + b, 0.02 + Math.abs(b), 1.5); tel.rotation.set(-0.3, -0.12, b * 2); badge.forEach((q, i) => { q.visible = i === n - 1; q.position.set(1.18, 1.5, 1.75); q.scale.setScalar(1 + 0.15 * Math.max(0, Math.sin(t * 12))); q.rotation.y = Math.sin(t * 4) * 0.3; }); };

  // 1 · él trabaja arriba, abajo caen los mensajes y dos se van
  function gancho(t) {
    off(); st.time(true); work(t); const lost = at('perdiste') - 0.1, n = Math.min(6, 2 + Math.floor(t / 0.42)); phoneDown(t, n);
    notes.forEach((q, i) => { const t0 = i * 0.42 - 0.75, u = t - t0; q.visible = u > 0 && t < lost + 0.5 + i * 0.05; q.position.set(0.8 + Math.sin(i * 2.1) * 0.45, 1.4 + Math.min(1.5, u * 1.4), 1.5 + (i % 2) * 0.2); q.scale.setScalar(Math.max(0.01, back(u / 0.2) * 0.9)); q.rotation.z = Math.sin(t * 9 + i) * 0.15; });
    gone.forEach((p, i) => { const w = clamp((t - lost + 0.25 - i * 0.2) / 2.2), g = [-0.2, 0.75][i]; p.root.visible = t > lost - 0.25 + i * 0.2; pose(p, t, { at: [lerp(g + 0.2, g + 3.6, w), 0, 0.35 - i * 0.7], turn: 1.25, walk: t * 11 + i, brows: 0.6, handL: [0.6, 0.2, 0.3] }); });
    cam(t, [[0, [0.5, 2.2, 9.8, 0.15, 3.3, 0, 42]], [lost, [0.1, 2.3, 10, 0.15, 3.25, 0, 42]], [S2.t0, [0.4, 2.4, 10.4, 0.2, 3.2, 0, 42]]], 0.008); stage.render(C, [0.45, 0.48, 0.4]);
  }
  // 2 · arriba, abajo, y cuando baja
  function escalera(t) {
    off(); st.time(true); const low = at('Abajo') - 0.15, down = at('Cuando') - 0.05, land = at('baja') + 0.25, two = at('dos') - 0.15, oth = at('otro') - 0.2;
    if (t < down) { work(t, { head: [Math.sin(t * 2) * 0.1, -0.2, 0] }); phoneDown(t, t < low ? 1 : Math.min(6, 1 + Math.floor((t - low) / 0.19))); cam(t, [[S2.t0, [-0.3, 3.6, 7.6, -0.5, 3.4, -1, 42]], [low - 0.1, [-0.4, 4.0, 6.6, -0.5, 3.7, -1, 42]], [low + 0.3, [0.9, 1.7, 6.8, 0.9, 1.45, 1, 42]], [down, [0.95, 1.6, 6.0, 0.95, 1.35, 1, 42]]]); }
    else {
      const d = easeOut((t - down) / 0.5), a = smooth(land, land + 0.25, t); lad.visible = box.visible = spark.root.visible = true; lad.position.set(-0.55, 0, -0.55); const cellUp = t > land - 0.1; tel.visible = true; tel.scale.setScalar(0.95); tel.rotation.set(-0.5, Math.PI, 0); tel.position.set(-0.72, 1.42, 2.02);
      if (!cellUp) phoneDown(t, 6);
      pose(spark, t, mixPose({ at: [lerp(-0.55, -0.72, d), lerp(1.45, 0, d) + Math.sin(d * 3.14) * 0.4, lerp(-0.9, 1.35, d)], turn: lerp(2.75, 0, d) }, { at: [-0.72, 0, 1.35], head: [t > two ? 0.45 : 0, t > two ? 0 : 0.3, 0], brows: -1, lift: 1, wide: t > two ? 1.15 : 1, handR: [-0.3, 0.68, 0.66], handL: t > oth ? [0.72, 1.45, 0.2] : [0.24, 0.66, 0.66], poleL: [1, -0.3, 0] }, a));
      rival.root.visible = otro.visible = t > two; const r = back((t - two) / 0.35); pose(rival, t, { at: [1.55, 0, -0.6], turn: -0.4, happy: 1, handR: [-0.7, 0.9 + Math.sin(t * 8) * 0.2, 0.4], handL: [0.7, 0.2, 0.3] }); rival.root.scale.setScalar(Math.max(0.01, r)); otro.position.set(1.35, 3.6 + Math.sin(t * 4) * 0.05, -0.4); otro.scale.setScalar(Math.max(0.01, r * (1 + 0.12 * Math.max(0, Math.sin((t - oth) * 10)) * (t > oth ? 1 : 0))));
      gone.forEach((p, i) => { const w = easeOut((t - two - 0.1 - i * 0.2) / 1.1); p.root.visible = t > two; pose(p, t, { at: [lerp(-2.8, [0.5, 1.3][i], w), 0, [0.3, 0.9][i]], turn: w < 0.95 ? 1.2 : 0.9, walk: w < 0.95 ? t * 12 + i : undefined, happy: 1, handL: [0.6, 0.7, 0.5] }); });
      cam(t, [[down, [0, 2.6, 9.4, -0.3, 2.4, 0, 42]], [land + 0.1, [0, 2.3, 8.6, -0.2, 2.35, 0.5, 42]], [two + 0.3, [0.3, 2.4, 10, 0.35, 2.45, 0, 42]], [S3.t0, [0.4, 2.4, 9.4, 0.45, 2.4, 0, 42]]]);
    }
    stage.render(C, [0.5, 0.45, 0.4]);
  }
  // 3 · chat de ejemplo: pide dirección y foto
  const slam = S3.t0 + 0.42, msgs = [{ t: S3.t0, me: 1, lines: ['Hola! Se me corta la luz', '¿Cuánto sale?'] }, { t: at('contesta') - 0.05, lines: ['¡Hola! Te ayudo ⚡', '¿Me pasás dirección y', 'foto del tablero?'], bold: -1 }, { t: at('dirección') + 0.1, me: 1, lines: ['Calle de ejemplo 456'] }, { t: at('foto') + 0.05, me: 1, img: breakerPhoto, imgH: 290, lines: ['Acá va 📷'] }];
  function charla(t) {
    off(); st.time(true); const sh = k.solve(t, { t0: S3.t0, slam, paint: (g, w, h, s) => chat(g, w, h, s, { name: 'Tu negocio', ini: 'TN', color: '#2c5a68', tint: '#d9622b', msgs, limit: 1080 }) }); cam(t, [[S3.t0, V.tomas], [slam - 0.05, V.tomas], [slam + 0.4, V.mid], [at('contesta') + 0.2, V.close], [S4.t0, [0.5, 2.9, 8.2, 0.43, 2.72, 1, 40]]], sh); stage.render(C, [0.55, 0.42, 0.5]);
  }
  // 4 · sigue trabajando, y a la noche la lista (recreada)
  const jobs = [['Tablero', 'Centro'], ['Tres enchufes', 'Las Rosas'], ['Luz del patio', 'Bajada Grande'], ['Térmica', 'Centro'], ['Ventilador', 'Thompson'], ['Aire nuevo', 'Oro Verde']];
  function lista(g, w, h, t) {
    g.fillStyle = '#f4f6f1'; g.fillRect(0, 0, w, h); g.fillStyle = '#2c5a68'; g.fillRect(0, 0, w, 150); txt(g, '6 pedidos', 40, 104, 66, '#fff', 750); const n0 = at('tenés') - 0.25, pr = at('pasás') - 0.05;
    jobs.forEach(([a, b], i) => { const t0 = n0 + i * 0.16, s = back((t - t0) / 0.25), y = 180 + i * 172; if (t < t0) return; g.save(); g.translate(390, y + 78); g.scale(s, s); rr(g, -360, -76, 720, 152, 26, '#fff'); g.save(); g.beginPath(); g.roundRect(-340, -58, 130, 116, 18); g.clip(); g.translate(-340, -58); breakerPhoto(g, 130, 116); g.restore(); txt(g, a, -185, -6, 48, '#1f2421', 700); txt(g, '📍 ' + b, -185, 48, 36, '#5a6660', 500); const p0 = pr + i * 0.1, on = t > p0; rr(g, 165, -36, 175, 72, 36, on ? '#25a355' : '#e6ebe4'); txt(g, on ? '$ ✓' : '$ ?', 252, 14, 42, on ? '#fff' : '#6a756f', 750, 'center'); g.restore(); });
  }
  function orden(t) {
    off(); const noche = at('noche') - 0.5;
    if (t < noche) { st.time(true); work(t, { happy: 1 }); tel.visible = true; tel.scale.setScalar(2.1); tel.position.set(0.95, 0.02, 1.5); tel.rotation.set(-0.3, -0.12, 0); k.check.visible = true; k.check.position.set(0.98, 2.0 + Math.sin(t * 4) * 0.06, 1.7); k.check.scale.setScalar(0.5 * Math.max(0.01, back((t - S4.t0 - 0.2) / 0.3))); k.check.rotation.y = Math.sin(t * 3) * 0.3; cam(t, [[S4.t0, [0.4, 2.3, 9.4, 0.1, 2.8, 0, 42]], [noche, [-0.2, 2.5, 8.6, 0, 2.9, 0, 42]]]); }
    else { st.time(false); k.solve(t, { t0: noche - 9, slam: noche + 0.1 - 0.0, paint: lista }); k.tom.root.visible = k.cube.visible = false; spark.root.visible = true; const g = smooth(at('ordenados'), at('ordenados') + 0.25, t); pose(spark, t, mixPose({ at: [-1.36, 0, 2.0], turn: 0.4, happy: 0.6, handL: [0.62, 0.65 + Math.sin(t * 6) * 0.08, 0.5], handR: [-0.65, 0.1, 0.3], head: [0.3, 0, 0] }, { at: [-1.36, Math.abs(Math.sin(t * 7)) * 0.15, 2.0], turn: 0.25, happy: 1, handL: [0.68, 1.0, 0.45], handR: [-0.72, 1.4, 0.25] }, g)); cam(t, [[noche, V.wide], [noche + 0.5, V.mid], [at('seis', 1), V.close], [S5.t0, [0.5, 2.9, 8.2, 0.43, 2.72, 1, 40]]]); }
    stage.render(C, [0.5, 0.45, 0.45]);
  }
  function rubros(t) { off(); st.time(true); k.showcase(t, shops, ['plomeros', 'gasistas', 'jardineros'], S5.t0, S6.t0); stage.render(C, [0.5, 0.42, 0.45]); }
  function cierre(t) { off(); st.time(true); k.closing(t, { mates: [{ p: spark }] }); stage.render(C, [0.55, 0.45, 0.45]); }
  return k.film([gancho, escalera, charla, orden, rubros, cierre], [k.demo(at('baja'), S3.t0 - 0.1, 'Situación de ejemplo'), k.demo(slam + 0.4, S4.t0 - 0.05, 'Chat con datos de ejemplo'), k.demo(at('tenés') - 0.2, S5.t0 - 0.1)], { y: 270 });
}
