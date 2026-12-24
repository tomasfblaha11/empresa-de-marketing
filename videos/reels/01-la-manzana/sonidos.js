// Efectos del reel: [nombre, segundo, volumen, duración]. Van atados a las mismas palabras que la imagen (scene.js).
export default (times, at) => {
  const [, S2, S3, S4, S5, S6] = times.scenes, slam = at('web'), land = at('gigante'), swat = at('Necesitábamos', 1), fix = at('resuelve'), web = at('Comentá'), mk = at('Ceibo');
  return {
    efectos: [
      ['luz', 0.45], ['luz', 0.95], ['luz', 1.45], ['patada', 2.3], ['soplo', at('viejo') - 0.35], ['pop', at('viejo') - 0.05],
      ['timbre', S2.t0 + 0.1, 1, 0.75], ['timbre', S2.t0 + 1.35, 1, 0.75], ['tick', at('teléfono'), 1.6],
      ['lapiz', at('anotaba') - 0.1, 0.8, 1.1], ['lapiz', at('A') + 0.05, 1.2, 1.7], ['error', at('líos') - 0.05], ['timbre', at('líos'), 0.6, 0.9],
      ['soplo', land - 0.42, 1], ['golpe', land - 0.02, 1.1], ['soplo', swat, 1.2], ['golpe', swat + 0.3, 0.6], ['cubos', swat + 0.32, 0.9, 0.4],
      ['tick', at('gente') + 0.1, 1.5], ['pop', at('reservar') - 0.1], ['brillo', at('sola') - 0.02],
      ['soplo', slam - 0.4], ['golpe', slam - 0.02, 1.3], ['brillo', slam + 0.1, 0.7], ['pop', at('escribís')], ['pop', at('te') - 0.05, 1.2],
      ['tick', at('link') + 0.32, 1.6], ['tick', at('elegís') + 0.12, 1.6], ['tick', at('horario') + 0.32, 1.6], ['moneda', at('seña') + 0.15, 1.1], ['brillo', at('listo'), 1.2],
      ['golpe', at('cuaderno', 1) + 0.15, 0.55], ['sorbo', at('cuaderno', 1) + 0.75, 0.9],
      ...Array.from({ length: 10 }, (_, i) => ['tick', at('tenemos') + 0.15 + i * 0.13, 0.9]),
      ['pop', S6.t0 + 0.05], ['cubos', mk - 0.35, 1, 0.95], ['brillo', mk + 0.6, 0.6], ['pop', at('rubro') - 0.55], ['error', at('rubro') - 0.35, 0.5],
      ['golpe', fix, 1], ['brillo', fix + 0.05, 0.9], ['soplo', web - 0.2], ['pop', web + 0.02, 1.4], ['pop', at('WEB'), 1.2],
    ],
    musica: {
      bpm: 104,
      tramos: [
        { desde: 0, acordes: [[57, 60, 64, 67], [53, 57, 60, 64]] },
        { desde: S2.t0, acordes: [[57, 60, 64, 69], [56, 59, 64, 68]], ritmo: 'x.x.x.xx' },
        { desde: S3.t0, acordes: [[53, 57, 60, 65], [55, 59, 62, 67]], ritmo: 'x...x...' },
        { desde: slam, acordes: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]], percusion: true },
      ],
    },
  };
};
