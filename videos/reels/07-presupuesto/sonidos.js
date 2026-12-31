import { slamCues, chatCues, closeCues, music } from '../../engine/cues.js';
export default (times, at) => { const [S1, S2, S3, S4, S5, S6] = times.scenes; return {
  efectos: [['luz', 0.02, 1.2], ...[0.09, 0.51, 0.93, 1.35].map((t) => ['timbre', t, 0.7, 0.3]), ...[0.09, 0.51, 0.93, 1.35].map((t) => ['pop', t]), ['error', at('perdiste') + 0.1], ...[0, 1, 2, 3, 4].map((i) => ['tick', at('perdiste') + 0.3 + i * 0.28, 0.7]),
    ['luz', S2.t0 + 0.3], ['luz', at('escalera')], ...[0, 1, 2, 3, 4].map((i) => ['pop', at('Abajo') + 0.05 + i * 0.19]), ['timbre', at('seis') - 0.05, 0.7, 0.5], ['soplo', at('Cuando')], ['golpe', at('Cuando') + 0.45, 0.8], ['pop', at('dos')], ['error', at('otro')],
    ...slamCues(S3), ...chatCues([at('contesta') - 0.05, at('dirección') + 0.1]), ['luz', at('foto') + 0.05, 0.6], ['pop', at('foto') + 0.05],
    ['brillo', S4.t0 + 0.2, 0.8], ['golpe', at('noche') - 0.4, 0.8], ...[0, 1, 2, 3, 4, 5].map((i) => ['tick', at('tenés') - 0.25 + i * 0.16, 1.2]), ...[0, 1, 2, 3, 4, 5].map((i) => ['moneda', at('pasás') - 0.05 + i * 0.1, 0.5]),
    ['pop', at('plomeros')], ['pop', at('gasistas')], ['pop', at('jardineros')], ...closeCues(times, at, 'PRESUPUESTO')],
  musica: music(S2, S3.t0 + 0.4),
}; };
