// Reel 02 · TURNOS. La cancha que se reserva sola: el papá deja de contestar mensajes a la medianoche.
import { makeKit, extra, wear, rr, txt, tap, THREE, Vox, clamp, lerp, smooth, easeOut, back, track, pose, mixPose, P } from 'engine/kit.js';
import { base, stars, ground, shop, clock, cell, nightcap, ICONS } from 'engine/sets.js';
import { lamp } from 'engine/stage.js';

export default async function build(times, dir) {
  const k = await makeKit(times, dir, { word: 'TURNOS', images: { A: 'pantallas/a-inicio.jpg', B: 'pantallas/b-dia.jpg', C: 'pantallas/c-elegido.jpg' } });
  const { at, cam, stage, talk, END } = k, [S1, S2, S3, S4, S5, S6] = k.scenes;

  // ---- mostrador a la medianoche
  const m = base(false, { sky: '#141d42', hemi: ['#a9b4ee', '#4a3a3a', 0.95], key: ['#ffdca8', 0.9, [-3.5, 7, 7]], area: 6, target: [0, 1.5, -0.5] }), M = m.scene, out = P.outside(); out.position.y = 0.85; const club = P.clubRoom(), wallSign = club.children[4]; M.add(club, out);
  const warm = lamp(M, '#ffc478', 8, 0.6, 4.6, 1.2, 11), glow = lamp(M, '#cfe6ff', 0, 0, 1.6, 0.9, 5), dad = k.dad(), tel = cell(), hour = clock('00:00', '*#ff4a5e', 0.035); hour.position.set(0.84, 1.3, 0.35); hour.rotation.y = -0.15; wear(dad, nightcap()); M.add(dad.root, tel, hour);
  const pops = Array.from({ length: 11 }, (_, i) => { const q = k.msgIcon(); M.add(q); const a = i * 2.4; q.home = [(i % 2 ? 1 : -1) * (1.0 + (i % 3) * 0.22), 1.75 + ((i * 5) % 7) * 0.24, -0.1 + (i % 3) * 0.3]; return q; });
  const zs = [0, 1, 2].map(() => { const z = P.sign3d('Z', '*#9fc4ff', 0.08); M.add(z); return z; });
  const lap = P.laptop(); M.add(lap);
  const asleep = (t) => { pose(dad, t, { at: [-0.35, 0, -0.62], lean: 0.16, bob: -0.12, head: [0.1, 0.16 + Math.sin(t * 1.8) * 0.04, 0.42], closed: true, happy: 1, handR: [-0.35, 0.62, 0.62], handL: [0.42, 0.66, 0.6] }); dad.neck.eyes.forEach((e) => e.scale.set(1, 0.14, 1)); zs.forEach((z, i) => { const c = (t * 0.55 + i / 3) % 1; z.visible = true; z.position.set(0.45 + c * 0.7, 2.6 + c * 1.5, 0.2); z.scale.setScalar(0.35 + c * 0.8); z.rotation.z = Math.sin(t * 2 + i) * 0.25; }); };
  const roomOff = () => { [...pops, ...zs, lap, tel, hour].forEach((q) => { q.visible = false; }); glow.intensity = 0; warm.intensity = 8; wallSign.visible = true; };

  // ---- cancha
  const c = base(false, { area: 9 }), C = c.scene, pitch = P.court(); C.add(pitch, stars(), ground('#27402f'));
  C.add(Object.assign(P.buildings(5), {})); C.children.at(-1).position.z = -19; [[-6.6, -16.5, 0.24, 3], [8.2, -17, 0.19, 12]].forEach(([x, z, s, q]) => { const e = P.ceibo(s, q); e.position.set(x, 0, z); C.add(e); });
  [[-6.4, -13.2, 8.2], [6.4, -13.2, 8.2]].forEach(([x, z, h]) => { const f = P.floodlight(h); f.position.set(x, 0, z); f.set(1); C.add(f); lamp(C, '#ffe9bd', 22, x * 0.8, 6.5, z + 2.5, 26); });
  const pals = [['#f2c230', '#2a2a2a', 'short'], ['#3f7de0', '#5a3a22', 'swoop'], ['#e0662b', '#8a5a2b', 'long'], ['#8a56c8', '#1f1a18', 'short']].map(([shirt, hair, hairStyle], i) => { const p = extra({ seed: i * 2.3 + 1, shirt, hair, hairStyle, shorts: true, pants: '#f1ede1' }); C.add(p.root); return p; }), ball = P.ball(); C.add(ball);
  const cells = pals.map((p) => { const q = cell(); q.scale.setScalar(0.8); p.arms[0].hand.add(q); q.position.set(0.05, -0.05, 0.16); q.rotation.set(-0.7, 0, 0); return q; });
  const wait = ['...', '$', '?'].map((s, i) => { const q = P.sign3d(s, ['*#ffffff', '*#ffd75e', '*#ff5a6e'][i], 0.12); C.add(q); return q; });
  const shops = ['salud', 'peluqueria', 'estetica'].map((n, i) => { const q = shop({ ...ICONS[n], awning: ['#1b8a5a', '#3f5fb8', '#d95b93'][i], size: 0.066, w: 9 }); C.add(q); return q; });
  const daddy = k.dad(); C.add(daddy.root); k.use(C);
  const field = () => { [...pals.map((p) => p.root), ball, ...wait, ...shops, daddy.root].forEach((q) => { q.visible = false; }); pitch.sign.visible = true; };

  // ---- 1 · gancho
  function gancho(t) {
    roomOff(); wallSign.visible = false; const no = at('Ya') - 0.1; hour.visible = true; hour.scale.setScalar(1 + 0.05 * Math.max(0, Math.sin(t * 9)));
    if (t < no) {
      const buzz = Math.sin(t * 47) * 0.02; tel.visible = true; glow.intensity = 5 + Math.sin(t * 20);
      pose(dad, t, { at: [-0.1, 0, -0.72], lean: 0.1, head: [Math.sin(t * 7) * 0.1, 0.16, Math.sin(t * 5) * 0.05], brows: -1, lift: 0.4 + Math.sin(t * 6) * 0.4, handR: [-0.2, 0.6 + buzz, 0.8], handL: [0.24, 0.56 + Math.sin(t * 30) * 0.04, 0.8], bob: Math.abs(Math.sin(t * 9)) * 0.03 });
      dad.neck.eyes.forEach((e) => { e.scale.y = 0.55 + 0.2 * Math.sin(t * 3); }); tel.position.set(-0.08 + buzz, 1.32, 0.3); tel.rotation.set(-0.5, Math.PI, buzz * 3);
      pops.forEach((q, i) => { const t0 = i * 0.26 - 0.5, s = back((t - t0) / 0.2); q.visible = t > t0; q.position.set(q.home[0], q.home[1] + Math.sin(t * 5 + i) * 0.06, q.home[2]); q.scale.setScalar(Math.max(0.01, s * (1.05 + 0.1 * Math.sin(t * 8 + i)))); q.rotation.set(0, Math.sin(t * 3 + i) * 0.4, Math.sin(t * 14 + i) * 0.12); });
      cam(t, [[0, [0.6, 2.5, 7.4, 0.05, 2.75, -0.4, 40]], [1.5, [-0.25, 2.6, 6.5, 0, 2.72, -0.4, 40]], [no, [0.1, 2.6, 5.9, 0, 2.65, -0.4, 40]]], 0.012);
    } else { warm.intensity = 6.5; asleep(t); cam(t, [[no, [0.4, 2.6, 6.6, 0.1, 2.75, -0.4, 40]], [S2.t0, [0.2, 2.6, 7.3, 0.1, 2.8, -0.4, 40]]]); }
    stage.render(M, [0.45, 0.4, 0.5]);
  }
  // ---- 2 · cuatro amigos
  function antes(t) {
    field(); const am = at('amigos') - 0.5, esc = at('escribir') - 0.1, esp = at('esperar') - 0.05, tr = at('transferir') - 0.05, down = smooth(esc - 0.3, esc, t);
    pals.forEach((p, i) => { const t0 = am - 1 + i * 0.22, inn = easeOut((t - t0) / 0.6), x = (i - 1.5) * 1.22, z = i % 2 ? 1.7 : 0.1, move = t < t0 + 0.6; p.root.visible = t > t0; const play = { at: [x + (1 - inn) * (i < 2 ? -4 : 4), Math.abs(Math.sin(t * 7 + i)) * 0.12, z], walk: move ? t * 12 : undefined, happy: 1, turn: move ? (i < 2 ? 1 : -1) : -x * 0.15, handR: [-0.72, 0.6 + Math.sin(t * 8 + i) * 0.4, 0.3], handL: [0.72, 0.6 - Math.sin(t * 8 + i) * 0.4, 0.3] }; const type = { at: [x, 0, z], head: [0, 0.38, 0], handR: [-0.22, 0.62 + Math.sin(t * 24 + i) * 0.02, 0.62], handL: [0.2, 0.6 + Math.sin(t * 27 + i) * 0.03, 0.62], brows: -0.7, lean: 0.05 + (t > esp ? 0.08 : 0) }; pose(p, t, mixPose(play, type, down)); cells[i].visible = down > 0.5; });
    pitch.sign.visible = t < esc; ball.visible = true; ball.position.set(Math.sin(t * 2.2) * 1.4, ball.r + Math.abs(Math.sin(t * 5)) * 0.6 * (1 - down), 2.6); ball.rotation.set(t * 4 * (1 - down), 0, t * 3 * (1 - down));
    [[esc, esp], [tr, S3.t0], [esp, tr]].forEach(([a, b], i) => { const q = wait[i]; q.visible = t > (i ? a : esc) && t < (i ? S3.t0 : S3.t0); q.position.set([-1.35, 1.35, 0][i], [3.9, 3.9, 4.6][i] + Math.sin(t * 4 + i) * 0.06, 0.8); q.scale.setScalar(Math.max(0.01, back((t - a) / 0.28))); q.rotation.y = Math.sin(t * 3 + i) * 0.4; });
    cam(t, [[S2.t0, [0, 3.4, 13.5, 0, 2.9, 0, 40]], [esc, [0, 2.6, 12.4, 0, 2.5, 0, 40]], [S3.t0, [0, 2.5, 11.4, 0, 2.5, 0.4, 40]]]);
    stage.render(C, [0.5, 0.4, 0.6]);
  }
  // ---- 3 · la web real (mismas capturas del reel 01)
  const slam = S3.t0 + 0.42, T = { day: at('ven') + 0.25, slot: at('libre') + 0.1, pay: at('seña') + 0.1, ok: at('listo') };
  function site(g, w, h, t) {
    const { A, B, C: D } = k.img, im = t < T.day ? A : t < T.slot ? B : D, y = track(t, [[slam + 0.35, 900], [T.day - 0.25, 1290], [T.day + 0.15, 1290], [T.slot - 0.2, 2840], [T.slot + 0.15, 2840], [T.pay - 0.15, 4560], [99, 4560]]);
    g.drawImage(im, 0, y, 780, h, 0, 0, w, h); g.drawImage(A, 0, 0, 780, 122, 0, 0, w, 122); tap(g, t, T.day, 476, 1978 - y); tap(g, t, T.slot, 342, 3692 - y); tap(g, t, T.pay, 390, 5558 - y);
  }
  function web(t) {
    field(); const V = k.VIEW, sh = k.solve(t, { t0: S3.t0, slam, paint: site, happy: T.ok });
    cam(t, [[S3.t0, V.tomas], [slam - 0.05, V.tomas], [slam + 0.4, V.mid], [T.day - 0.2, V.close], [T.pay + 0.25, V.close], [T.ok + 0.15, V.wide], [S4.t0, V.mid]], sh); stage.render(C, [0.55, 0.42, 0.5]);
  }
  // ---- 4 · se llena solo mientras duerme. Panel recreado, sin nombres.
  function panel(g, w, h, t) {
    g.fillStyle = '#f4f6f1'; g.fillRect(0, 0, w, h); g.fillStyle = '#14482c'; g.fillRect(0, 0, w, 62); txt(g, 'Turnos de mañana', 22, 43, 34, '#fff', 700); txt(g, 'ejemplo', w - 22, 42, 26, '#cfe6d8', 600, 'right');
    for (let i = 0; i < 8; i++) { const t0 = S4.t0 + 0.25 + i * 0.3, x = 14 + (i % 2) * 282, y = 78 + Math.floor(i / 2) * 72, s = back((t - t0) / 0.22); rr(g, x, y, 270, 62, 12, '#e3e8df'); txt(g, `${18 + Math.floor(i / 2)}:00`, x + 14, y + 42, 30, '#7a857c', 700); if (t > t0) { g.save(); g.translate(x + 180, y + 31); g.scale(s, s); rr(g, -84, -25, 168, 50, 10, '#2f8a4c'); txt(g, 'Señado ✓', 0, 10, 30, '#fff', 700, 'center'); g.restore(); } }
  }
  function duerme(t) {
    roomOff(); warm.intensity = 6; asleep(t); dad.root.position.x = -0.62; zs.forEach((z) => { z.position.x -= 0.3; }); lap.visible = true; lap.position.set(0.8, 1.04, 0.1); lap.rotation.y = -0.2; lap.scale.setScalar(1.15); lap.open(1); lap.screen.paint(panel, t);
    cam(t, [[S4.t0, [0.75, 2.05, 4.6, 0.72, 1.75, -0.2, 40]], [at('hora'), [0.65, 2.1, 5.2, 0.55, 1.95, -0.3, 40]], [at('hora') + 0.5, [0.1, 2.5, 7.9, 0.1, 2.6, -0.4, 40]], [S5.t0, [0.1, 2.5, 7.3, 0.1, 2.55, -0.4, 40]]]); stage.render(M, [0.48, 0.38, 0.5]);
  }
  // ---- 5 · otros rubros
  function rubros(t) {
    field(); pitch.sign.visible = false; k.showcase(t, shops, ['consultorios', 'peluquerías', 'estética'], S5.t0, S6.t0); stage.render(C, [0.5, 0.42, 0.5]);
  }
  function cierre(t) { field(); pitch.sign.visible = false; k.closing(t, { mates: [{ p: daddy }] }); stage.render(C, [0.55, 0.45, 0.5]); }
  return k.film([gancho, antes, web, duerme, rubros, cierre], [
    k.demo(slam + 0.4, T.ok + 0.1), k.demo(S4.t0 + 0.1, at('hora') + 0.2), { text: 'Antes', t0: at('Antes'), t1: S3.t0, color: '#c8102e' },
  ], { y: 250 });
}
