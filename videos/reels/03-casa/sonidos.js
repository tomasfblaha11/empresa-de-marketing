import { slamCues, chatCues, closeCues, music } from '../../engine/cues.js';
export default (times, at) => { const [S1, S2, S3, S4, S5, S6] = times.scenes; return {
  efectos: [['timbre', 0.02, 0.9, 0.5], ['timbre', at('escriben') - 0.1, 0.7, 0.4], ['timbre', at('depto') + 0.1, 0.7, 0.4], ['soplo', at('Quién') - 0.35], ['golpe', at('Quién') - 0.05, 0.9],
    ['error', at('cerrada')], ['pop', at('nadie'), 0.8], ...[0, 1, 2, 3, 4, 5].map((i) => ['tick', at('esa') + 0.2 + i * 0.28, 0.7]), ['luz', at('otra') - 0.1],
    ...slamCues(S3), ['tick', at('barrio'), 1.6], ['tick', at('barrio') + 0.4, 1.6], ['tick', at('precio') + 0.15, 1.6], ['brillo', at('solos'), 0.9],
    ...chatCues([S4.t0 + 0.2, at('ficha') - 0.1, at('visita') - 0.15, at('sábado') + 0.1]), ['brillo', at('diez') + 0.15],
    ['soplo', at('abrís') - 0.05, 0.7], ['pop', at('visita', 1) - 0.1, 1.2], ['brillo', at('visita', 1), 0.8], ...closeCues(times, at, 'CASA')],
  musica: music(S2, S3.t0 + 0.4),
}; };
