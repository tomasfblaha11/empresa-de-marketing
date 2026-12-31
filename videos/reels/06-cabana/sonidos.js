import { slamCues, chatCues, closeCues, music } from '../../engine/cues.js';
export default (times, at) => { const [S1, S2, S3, S4, S5, S6] = times.scenes; return {
  efectos: [['moneda', 0.02, 1.2], ...[0.52, 1.22, 1.92, 2.62, 3.3].map((t) => ['golpe', t, 0.45]), ...[0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45, 2.8, 3.15].map((t) => ['moneda', t, 0.55]),
    ...[0, 1, 2, 3].map((i) => ['pop', S2.t0 + 0.1 + i * 0.12, 0.8]), ['moneda', at('paga') - 0.05, 1.1], ['soplo', at('parte') - 0.3], ['golpe', at('comisión') - 0.1, 1.2], ['error', at('comisión') + 0.05], ...[0, 1, 2, 3].map((i) => ['moneda', at('Todas') + i * 0.17, 0.6]),
    ...slamCues(S3), ['soplo', at('cabañas') - 0.4, 0.7], ['pop', at('cabañas') - 0.1], ['pop', at('cabañas') + 0.08], ['tick', at('reserva', 1) - 0.1, 1.6], ['brillo', at('directo')],
    ['timbre', at('preguntan') - 0.1, 0.5, 0.4], ...chatCues([at('lugar') - 0.2, at('disponibilidad') - 0.05, at('precio') - 0.05, at('llegar') - 0.1]),
    ...[0, 1, 2, 3].map((i) => ['tick', S5.t0 + 0.15 + i * 0.17, 1.2]), ['tick', at('confirmes') - 0.05, 1.6], ['brillo', at('confirmes')], ['sorbo', at('levantás'), 0.5], ...closeCues(times, at, 'CABAÑA')],
  musica: music(S2, S3.t0 + 0.4),
}; };
