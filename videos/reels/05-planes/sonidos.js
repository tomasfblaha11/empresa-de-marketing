import { slamCues, chatCues, closeCues, music } from '../../engine/cues.js';
export default (times, at) => { const [S1, S2, S3, S4, S5, S6] = times.scenes; return {
  efectos: [['moneda', 0.02, 1.2], ...[0.45, 0.9, 1.35, 1.8, 2.25].map((t) => ['moneda', t, 0.6]), ['soplo', at('una', 1) - 0.4], ['golpe', at('una', 1) - 0.05, 1.2], ['cubos', at('una', 1), 0.8, 0.4],
    ...[S2, S3, S4].flatMap(slamCues), ['moneda', at('50') - 0.05, 1.2], ['tick', at('200'), 1.6], ['moneda', at('90') - 0.05, 1.2], ['tick', at('350'), 1.6], ['moneda', at('180') - 0.05, 1.2], ['tick', at('900'), 1.6],
    ...[0, 1, 2, 3].map((i) => ['pop', at('Tu') - 0.1 + i * 0.12, 0.8]), ...chatCues([at('contesta') - 0.6, at('horarios') - 0.05, at('dirección') + 0.1, at('conoce') - 0.6, at('negocio') + 0.1, at('preguntas') + 0.1, at('toma') - 0.05]),
    ...[0, 1, 2, 3, 4].map((i) => ['tick', at('Sumás') + 0.15 + i * 0.13, 1.2]), ['pop', at('stock') + 0.45], ['brillo', at('sabe')],
    ...[0, 1, 2].map((i) => ['pop', S5.t0 + 0.05 + i * 0.16]), ['golpe', at('gratis') - 0.1, 0.9], ['brillo', at('gratis')], ...closeCues(times, at, 'PLANES')],
  musica: { bpm: 108, tramos: [{ desde: 0, acordes: [[57, 60, 64, 67], [53, 57, 60, 64]], percusion: true }, { desde: S2.t0, acordes: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]], percusion: true }] },
}; };
