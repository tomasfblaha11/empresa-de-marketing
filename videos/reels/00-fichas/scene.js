// Ficha del elenco: frente, costado y espalda. Sirve para revisar un cambio de aspecto antes de renderizar un reel.
//   node engine/render.mjs 00-fichas stills 0,1,2,3
import * as THREE from 'three';
import { Vox, at } from 'engine/vox.js';
import { makeStage, lights } from 'engine/stage.js';
import { makePerson, pose, TOMAS, PADRE } from 'engine/cast.js';
export default function build() {
  const stage = makeStage(), scene = new THREE.Scene();
  lights(scene, { sky: '#8fb7a3', fog: [40, 90], hemi: ['#ffffff', '#7f8f80', 1.7], key: ['#fff0d0', 2.4, [4, 8, 7]], area: 5 });
  scene.add(at(new Vox().box(-24, 0, -20, 24, 0, 24, '#7fae93').mesh(0.25), 0, -0.125, 0));
  const a = makePerson(TOMAS), b = makePerson(PADRE); scene.add(a.root, b.root);
  const turns = [0, -0.7, -Math.PI / 2, Math.PI];
  return {
    canvas: stage.canvas,
    render(t) {
      const r = turns[Math.floor(t) % 4];
      pose(a, 1, { at: [-1, 0, 0], turn: r, happy: 0.6 }); pose(b, 1, { at: [1, 0, 0], turn: r, happy: 0.6 });
      stage.look([0, 1.9, 11.4], [0, 1.45, 0], 34); stage.render(scene, [0.5, 0.5, 0]);
    },
    overlay() {},
  };
}
