import { slamCues, chatCues, closeCues, music } from '../../engine/cues.js';
export default (times, at) => { const [S1, S2, S3, S4, S5, S6] = times.scenes; return {
  efectos: [['patada', 0.02], ...Array.from({ length: 9 }, (_, i) => ['patada', 0.24 + i * 0.24, 0.45]), ...[0.1, 0.22, 0.34, 0.46].map((d) => ['pop', at('gimnasio') + 0.4 + d]), ['soplo', at('primero') - 0.1], ['golpe', at('primero') + 0.4, 0.8], ['brillo', at('primero') + 0.42],
    ['tick', at('diez'), 1.6], ['timbre', at('precios') - 0.1, 0.8, 0.5], ['pop', at('precios')], ['timbre', at('horarios') - 0.1, 0.8, 0.5], ['pop', at('horarios')], ['error', at('clase') - 0.1, 0.8],
    ...slamCues(S3), ['soplo', at('grilla') - 0.2, 0.7], ['tick', at('planes') - 0.25, 1.6], ['moneda', at('precio')],
    ...chatCues([at('reserva') - 0.1, at('funcional') - 0.1, at('siete') - 0.25]), ['brillo', at('siete') + 0.3], ['timbre', at('manda') - 0.1, 0.5, 0.35], ['pop', at('recordatorio') + 0.35],
    ['golpe', at('lunes', 1) - 0.1, 0.9], ...[0.26, 0.79, 1.31].map((d) => ['patada', at('lunes', 1) - 0.1 + d]), ...closeCues(times, at, 'GYM')],
  musica: music(S2, S3.t0 + 0.4, 112),
}; };
