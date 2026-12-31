import { slamCues, chatCues, closeCues, music } from '../../engine/cues.js';
export default (times, at) => { const [S1, S2, S3, S4, S5, S6] = times.scenes; return {
  efectos: [['timbre', 0.02, 0.8, 0.45], ...[0.5, 0.9, 1.3, 1.7, 2.1, 2.5].map((t) => ['pop', t, 1]), ['timbre', 1.5, 0.6, 0.5], ['luz', at('Ya') - 0.1], ['brillo', at('no'), 0.5],
    ['pop', S2.t0 + 0.1], ['tick', at('escribir'), 1.5], ['pop', at('escribir') + 0.2], ['error', at('esperar')], ['moneda', at('transferir')],
    ...slamCues(S3), ['tick', at('ven') + 0.25, 1.6], ['tick', at('libre') + 0.1, 1.6], ['moneda', at('seña') + 0.1, 1.1], ['brillo', at('listo'), 1.1],
    ...Array.from({ length: 8 }, (_, i) => ['tick', S4.t0 + 0.3 + i * 0.25, 1]), ['pop', at('consultorios')], ['pop', at('peluquerías')], ['pop', at('estética')], ...closeCues(times, at, 'TURNOS')],
  musica: music(S2, S3.t0 + 0.4),
}; };
