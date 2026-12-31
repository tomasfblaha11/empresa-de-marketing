// Piezas de sonido que se repiten en los reels hechos con kit.js: la entrada del celular gigante, el cierre y la música.
export const slamCues = (S) => [['soplo', S.t0 + 0.05], ['golpe', S.t0 + 0.4, 1.2], ['brillo', S.t0 + 0.5, 0.6]];
export const chatCues = (list) => list.map((t) => ['pop', t, 1.1]);
export const closeCues = (times, at, word) => { const mk = at('Ceibo'), fix = at('ordena'), web = at('Comentá'); return [['pop', times.scenes.at(-1).t0 + 0.05], ['golpe', fix, 1], ['brillo', fix + 0.05, 0.9], ['cubos', mk - 0.35, 1, 0.95], ['brillo', mk + 0.6, 0.6], ['soplo', web - 0.2], ['pop', web + 0.02, 1.4], ['pop', at(word, times.words.filter((w) => w.w.replace(/[.,:¿?¡!]/g, '').toLowerCase() === word.toLowerCase()).length - 1), 1.2]]; };
// Problema en tono menor hasta "turn" (cuando aparece la solución); después, los mismos acordes alegres del reel 01.
export const music = (S2, turn, bpm = 104) => ({ bpm, tramos: [
  { desde: 0, acordes: [[57, 60, 64, 67], [53, 57, 60, 64]], percusion: true },
  { desde: S2.t0, acordes: [[57, 60, 64, 69], [56, 59, 64, 68]], ritmo: 'x.x.x.xx' },
  { desde: turn, acordes: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]], percusion: true },
] });
