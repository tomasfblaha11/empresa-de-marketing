// Reel 04 · GYM. En enero todos quieren arrancar: el que contesta primero se queda con el alumno.
import { makeKit, extra, chat, rr, txt, tap, clamp, lerp, smooth, easeOut, back, track, pose, mixPose, P } from 'engine/kit.js';
import { gym, calendar, cell, bigDumbbell } from 'engine/sets.js';

export default async function build(times, dir) {
  const k = await makeKit(times, dir, { word: 'GYM', dark: true, images: { B: 'pantallas/b-clases.jpg', C: 'pantallas/c-planes.jpg' } });
  const { at, cam, stage, talk } = k, [S1, S2, S3, S4, S5, S6] = k.scenes, V = k.VIEW, st = gym(), C = st.scene; k.use(C);
  const looks = [['#f2c230', '#2a2a2a', 'short'], ['#3f7de0', '#5a3a22', 'long'], ['#e0662b', '#8a5a2b', 'swoop'], ['#8a56c8', '#1f1a18', 'short'], ['#e2557f', '#c98a3a', 'long'], ['#29a39a', '#4a2a1a', 'short'], ['#f1ede1', '#6a4a30', 'swoop']];
  const crowd = looks.map(([shirt, hair, hairStyle], i) => { const p = extra({ seed: i * 1.9 + 1, shirt, hair, hairStyle, shorts: i % 2 === 0, pants: i % 2 ? '#2b2f3c' : '#3a4a7a' }); C.add(p.root); return p; });
  const coach = extra({ seed: 12, shirt: '#22282e', shirtDark: '#d9622b', hair: '#3a2a20', pants: '#22282e' }); C.add(coach.root);
  const bar = bigDumbbell(), tel = cell(), ene = calendar('ENERO', '1', 0.075), lun = calendar('LUNES', '7:00', 0.075), signs = ['$', '?', '$', '?'].map((c, i) => { const q = P.sign3d(c, i % 2 ? '*#ff5a6e' : '*#ffb43c', 0.12); C.add(q); return q; }), ding = [0, 1, 2, 3].map(() => { const q = k.msgIcon(); C.add(q); return q; }); C.add(bar, tel, ene, lun);
  const off = () => { [...crowd.map((p) => p.root), coach.root, bar, tel, ene, lun, ...signs, ...ding].forEach((q) => { q.visible = false; }); st.clock.visible = false; st.sign.visible = true; };

  // 1 · la avalancha de enero, y uno que contesta primero
  function gancho(t) {
    off(); st.sign.visible = false; const second = at('El', 0) - 0.12, first = at('primero') - 0.05;
    if (t < second) {
      ene.visible = true; ene.scale.setScalar(0.9); ene.position.set(0, 3.3, -1.2); ene.rotation.set(0, Math.sin(t * 2) * 0.15, Math.sin(t * 13) * 0.05);
      crowd.forEach((p, i) => { const x = [-0.1, -1.25, 1.2, -2.2, 0.75, 2.1, -0.75][i], z0 = [-1.2, -2.6, -2.2, -4, -4.6, -4.2, -5.6][i], z = z0 + t * 2.35; p.root.visible = z > -4.4; pose(p, t, { at: [x + Math.sin(t * 3 + i) * 0.08, Math.abs(Math.sin(t * 13 + i)) * 0.12, z], walk: t * 14 + i * 1.3, lean: 0.14, happy: 1, handR: [-0.7, 0.9 + Math.sin(t * 13 + i) * 0.5, 0.35], handL: [0.7, 0.9 - Math.sin(t * 13 + i) * 0.5, 0.35], talk: 1 }); });
      cam(t, [[0, [0.4, 1.7, 9.4, 0, 2.85, 0, 42]], [second, [-0.3, 1.9, 10.4, 0, 2.8, 0, 42]]], 0.014);
    } else {
      const go = smooth(first, first + 0.45, t), glad = smooth(first + 0.35, first + 0.6, t), a = crowd[2]; coach.root.visible = tel.visible = a.root.visible = true;
      pose(coach, t, mixPose({ at: [-0.75, 0, 1.4], turn: 0.25, happy: 1, handR: [-0.4, 0.7, 0.62], handL: [0.12, 0.72 + Math.sin(t * 28) * 0.03, 0.7], head: [0, 0.25, 0] }, { at: [-0.75, 0, 1.4], turn: 0.35, happy: 1, handR: [-0.7, 0.3, 0.4], handL: [0.72, 1.35, 0.35], head: [0.2, 0, 0] }, glad)); tel.position.set(-0.82, 1.45, 2.02); tel.rotation.set(-0.45, 0.2 + Math.PI, 0); tel.scale.setScalar(0.85); tel.visible = glad < 0.5;
      pose(a, t, mixPose({ at: [lerp(3.4, 0.95, go), 0, 1.4], walk: go > 0 && go < 1 ? t * 14 : undefined, turn: go < 1 ? -0.9 : -0.35, happy: 1 }, { at: [0.95, Math.abs(Math.sin((t - first) * 8)) * 0.25, 1.4], turn: -0.3, happy: 1, handR: [-0.72, 1.35, 0.35], handL: [0.72, 1.4, 0.2] }, glad));
      ding.forEach((q, i) => { const t0 = second + 0.1 + i * 0.12; q.visible = t > t0 && t < first + 0.3; q.position.set(-0.8 + (i - 1.5) * 0.6, 3.15 + (i % 2) * 0.35 + (t - t0) * 0.3, 1.5); q.scale.setScalar(Math.max(0.01, back((t - t0) / 0.2))); });
      k.petals.group.position.set(0.1, 2.6, 1.6); k.petals.draw(t - first - 0.4); [1, 0, 4, 3].forEach((n, i) => { const p = crowd[n], w = smooth(first + 0.2, S2.t0 + 0.6, t); p.root.visible = true; pose(p, t, { at: [-2.7 + i * 1.8, 0, -2.2], brows: -1, head: [0, 0.2 * w, 0], handR: [-0.7, 0.2, 0.2], handL: [0.7, 0.2, 0.2] }); });
      cam(t, [[second, [0.2, 2.3, 9.4, 0.1, 2.75, 1, 40]], [first, [0, 2.3, 9.0, 0.1, 2.7, 1, 40]], [S2.t0, [-0.1, 2.3, 8.2, 0.1, 2.65, 1, 40]]]);
    }
    stage.render(C, [0.45, 0.45, 0.4]);
  }
  // 2 · las diez de la noche, dando clase
  function ocupado(t) {
    off(); st.clock.visible = true; st.l.key.intensity = 1.5; st.l.hemi.intensity = 1.15; const up = Math.abs(Math.sin(t * 3.2)), pr = at('precios') - 0.1, ho = at('horarios') - 0.1, cl = at('clase') - 0.2, look = smooth(pr - 0.4, pr - 0.2, t);
    coach.root.visible = bar.visible = tel.visible = true; pose(coach, t, { at: [-0.35, 0, 1.2], handR: [-0.5, 0.12 + up * 0.5, 0.55 + up * 0.12], handL: [0.5, 0.12 + up * 0.5, 0.55 + up * 0.12], brows: -0.8 * look, head: [0.5 * look, 0.2 * look, 0], squash: (1 - up) * 0.05 }); coach.root.updateMatrixWorld(true); const a = k.hand(coach, 0), b = k.hand(coach, 1); bar.position.set((a.x + b.x) / 2, a.y + 0.02, a.z + 0.12); bar.rotation.z = Math.sin(t * 3) * 0.04;
    [[0, -2.0], [1, 1.9]].forEach(([n, x]) => { const p = crowd[n], j = Math.abs(Math.sin(t * 5 + n)); p.root.visible = true; pose(p, t, { at: [x, j * 0.18, -1.2], happy: 0.6, handR: [-0.72, 0.2 + j * 1.3, 0.2], handL: [0.72, 0.2 + j * 1.3, 0.2] }); });
    const buzz = Math.sin(t * 57) * 0.03; tel.position.set(1.15 + buzz, 0.12, 2.5); tel.rotation.set(-0.5, 0.0, buzz * 2); tel.scale.setScalar(1.35);
    signs.forEach((q, i) => { const t0 = [pr, ho, pr + 0.3, ho + 0.3][i]; q.visible = t > t0; q.position.set([1.0, 1.65, 0.8, 1.7][i], [1.3, 1.55, 2.1, 2.45][i] + Math.sin(t * 4 + i) * 0.06, 2.3); q.scale.setScalar(Math.max(0.01, 0.75 * back((t - t0) / 0.25))); q.rotation.y = Math.sin(t * 3 + i) * 0.4; });
    st.clock.scale.setScalar(1 + 0.12 * Math.max(0, Math.sin((t - at('diez')) * 8)) * (t < at('noche') + 0.4 ? 1 : 0));
    cam(t, [[S2.t0, [0, 3.0, 12, 0, 3.0, 0, 40]], [pr - 0.3, [0, 2.6, 11.2, 0, 2.7, 0.5, 40]], [ho + 0.3, [0.4, 2.2, 9.4, 0.25, 2.2, 1, 40]], [S3.t0, [0.2, 2.2, 9.8, 0.1, 2.3, 1, 40]]]); stage.render(C, [0.5, 0.42, 0.5]);
  }
  const bright = () => { st.l.key.intensity = 2.3; st.l.hemi.intensity = 1.6; };
  // 3 · Tacurú Entrenamiento, capturas reales de la demo
  const slam = S3.t0 + 0.4, T = { grid: at('grilla') - 0.1, plan: at('planes') - 0.05, price: at('precio') };
  function site(g, w, h, t) {
    const { B, C: L } = k.img; g.fillStyle = '#f2f1ec'; g.fillRect(0, 0, w, h); const im = t < T.plan ? B : L, y = t < T.plan ? track(t, [[slam + 0.3, 150], [T.grid, 460]]) : track(t, [[T.plan, 150], [T.price, 260], [T.price + 0.6, 840], [S4.t0, 880]]), hh = Math.min(h, im.height - y);
    g.drawImage(im, 0, y, 780, hh, 0, 0, w, hh); if (t < T.plan) tap(g, t, T.plan - 0.25, 269, 1011 - y); g.fillStyle = '#1e3a44'; g.fillRect(0, 0, w, 96); txt(g, 'Tacurú Entrenamiento', 30, 64, 42, '#fff', 700);
  }
  function web(t) { off(); bright(); const sh = k.solve(t, { t0: S3.t0, slam, paint: site }); cam(t, [[S3.t0, V.tomas], [slam - 0.05, V.tomas], [slam + 0.4, V.mid], [T.grid, V.close], [S4.t0, V.close]], sh); stage.render(C, [0.55, 0.42, 0.5]); }
  // 4 · chat de ejemplo
  const say = { hola: at('reserva') - 0.1, cls: at('funcional') - 0.1, yes: at('siete') - 0.25, ok: at('siete') + 0.3 };
  const msgs = [{ t: S4.t0 - 1, me: 1, lines: ['Hola! Quiero arrancar', '¿Cuánto sale?'] }, { t: say.hola, lines: ['¡Hola! El pase libre sale', '$ 38.000 por mes', 'La 1ª clase es gratis 💪'], bold: 1 }, { t: say.cls, lines: ['¿Funcional, lunes 7:00?'], bold: 0 }, { t: say.yes, me: 1, lines: ['Sí, anotame!'] }, { t: say.ok, lines: ['Listo, tenés tu lugar ✅'], bold: 0 }];
  function charla(t) { off(); bright(); k.solve(t, { t0: S4.t0 - 9, slam: S4.t0 - 8, flip: S4.t0 - 0.05, paint: (g, w, h, s) => chat(g, w, h, s, { name: 'Tacurú Entrenamiento', ini: 'TE', color: '#1e3a44', tint: '#d9622b', msgs, limit: 1240 }) }); cam(t, [[S4.t0, V.close], [S5.t0 - 0.1, [0.5, 2.9, 8.2, 0.43, 2.72, 1, 40]]]); stage.render(C, [0.55, 0.42, 0.5]); }
  // 5 · recordatorio y clase
  function lunes(t) {
    off(); const wk = at('lunes', 1) - 0.1, rec = at('manda') - 0.1;
    if (t < wk) {
      st.l.key.intensity = 1.3; st.l.hemi.intensity = 1.05; k.solve(t, { t0: S5.t0 - 9, slam: S5.t0 - 8, paint: (g, w, h, s) => chat(g, w, h, s, { name: 'Tacurú Entrenamiento', ini: 'TE', color: '#1e3a44', tint: '#d9622b', limit: 1240, msgs: [{ t: S5.t0 - 1, lines: ['Listo, tenés tu lugar ✅'], bold: 0 }, { t: rec, lines: ['¡Hola! Mañana 7:00', 'tenés tu clase de prueba', 'Traé agua y toalla'], bold: 0 }, { t: at('recordatorio') + 0.35, me: 1, lines: ['Ahí estoy! 💪'] }] }) });
      cam(t, [[S5.t0, V.mid], [rec, V.close], [wk, [0.5, 2.9, 8.2, 0.43, 2.72, 1, 40]]]);
    } else {
      bright(); st.sign.visible = false; lun.visible = coach.root.visible = true; lun.position.set(0, 4.75, -1); lun.scale.setScalar(Math.max(0.01, back((t - wk) / 0.35))); lun.rotation.y = Math.sin(t * 2) * 0.12; const beat = (n) => Math.abs(Math.sin((t - wk) * 6 + n * 0.12)), jump = (p, x, z, n) => { p.root.visible = true; pose(p, t, { at: [x, beat(n) * 0.35, z], happy: 1, handR: [-0.72, 0.1 + beat(n) * 1.45, 0.15], handL: [0.72, 0.1 + beat(n) * 1.45, 0.15], poleR: [-1, 0, 0], poleL: [1, 0, 0] }); };
      jump(coach, 0, 1.7, 0); jump(crowd[2], -1.55, 0.6, 1); jump(crowd[4], 1.55, 0.6, 2); jump(crowd[3], -0.8, -1.2, 3); jump(crowd[0], 0.85, -1.2, 4);
      cam(t, [[wk, [0, 2.2, 9.2, 0, 2.7, 0.5, 40]], [S6.t0, [0, 2.4, 11.4, 0, 2.9, 0.5, 40]]]);
    }
    stage.render(C, [0.5, 0.42, 0.5]);
  }
  function cierre(t) { off(); bright(); st.sign.visible = false; k.closing(t, { mates: [{ p: coach }] }); stage.render(C, [0.55, 0.45, 0.5]); }
  return k.film([gancho, ocupado, web, charla, lunes, cierre], [k.demo(slam + 0.4, S4.t0 - 0.05, 'Demo con datos de ejemplo'), k.demo(S4.t0, at('lunes', 1) - 0.15, 'Chat con datos de ejemplo')], { y: 270 });
}
