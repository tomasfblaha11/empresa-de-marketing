// Renderer and "toy photo" finish: bloom on lights, tilt-shift blur towards the top and bottom, warm grade, vignette.
import * as THREE from 'three';
export const W = 1080, H = 1920;

export function makeStage() {
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 160);
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  const mk = (k) => new THREE.WebGLRenderTarget(W / k, H / k, { type: THREE.HalfFloatType, depthBuffer: false });
  const q = [mk(4), mk(4), mk(12), mk(12), mk(3), mk(3)];
  const pass = (fs) => new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'varying vec2 v; uniform sampler2D a, b, c, e; uniform vec2 d; uniform vec3 k;' + fs, depthTest: false, depthWrite: false,
    uniforms: { a: { value: null }, b: { value: null }, c: { value: null }, e: { value: null }, d: { value: new THREE.Vector2() }, k: { value: new THREE.Vector3() } },
  });
  const copy = pass('void main(){ gl_FragColor = vec4(min(texture2D(a, v).rgb, vec3(6.)), 1.); }');
  const bright = pass('void main(){ vec3 x = min(texture2D(a, v).rgb, vec3(5.)); float m = max(x.r, max(x.g, x.b)); gl_FragColor = vec4(x * smoothstep(1., 1.9, m), 1.); }');
  const blur = pass('void main(){ vec3 s = vec3(0.); float w = 0.; for (int i = -5; i <= 5; i++) { float g = exp(-float(i * i) / 10.); s += texture2D(a, v + d * float(i)).rgb * g; w += g; } gl_FragColor = vec4(s / w, 1.); }');
  const final = pass(`vec3 aces(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main(){ vec3 x = mix(texture2D(a, v).rgb, texture2D(e, v).rgb, smoothstep(k.y, k.y + .3, abs(v.y - k.x)) * k.z);
      x += texture2D(b, v).rgb * .38 + texture2D(c, v).rgb * .5;
      x = aces(x * .82); x = pow(x, vec3(1. / 2.2));
      x = mix(vec3(dot(x, vec3(.3, .59, .11))), x, 1.1);
      vec2 p = v - .5; x *= 1. - .42 * dot(p, p);
      gl_FragColor = vec4(x, 1.); }`);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), final); quad.frustumCulled = false;
  const ps = new THREE.Scene(); ps.add(quad); const pc = new THREE.Camera();
  const run = (m, to, tex, dx = 0, dy = 0) => { quad.material = m; Object.entries(tex).forEach(([n, v]) => { m.uniforms[n].value = v; }); m.uniforms.d.value.set(dx, dy); renderer.setRenderTarget(to); renderer.render(ps, pc); };
  // focus: [height in frame 0..1, half height that stays sharp, strength]
  const render = (scene, focus = [0.55, 0.3, 0.8]) => {
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    run(bright, q[0], { a: rt.texture });
    run(blur, q[1], { a: q[0].texture }, 4 / W, 0); run(blur, q[0], { a: q[1].texture }, 0, 4 / H);
    run(blur, q[3], { a: q[0].texture }, 12 / W, 0); run(blur, q[2], { a: q[3].texture }, 0, 12 / H);
    run(copy, q[4], { a: rt.texture });
    run(blur, q[5], { a: q[4].texture }, 3 / W, 0); run(blur, q[4], { a: q[5].texture }, 0, 3 / H);
    final.uniforms.k.value.set(...focus);
    run(final, null, { a: rt.texture, b: q[0].texture, c: q[2].texture, e: q[4].texture });
  };
  const look = (pos, target, fov = 34) => { camera.position.set(...pos); camera.lookAt(...target); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); } };
  return { canvas, renderer, camera, render, look };
}

// Lights of one set. key is the only light that throws shadows.
export function lights(scene, { sky = '#101a33', fog = [22, 70], hemi = ['#8fa6e0', '#3a4a3a', 1.1], key = ['#ffe2b0', 2.6, [5, 10, 7]], area = 9, target = [0, 0, 0] } = {}) {
  scene.background = new THREE.Color(sky); scene.fog = new THREE.Fog(sky, ...fog);
  const h = new THREE.HemisphereLight(...hemi), k = new THREE.DirectionalLight(key[0], key[1]);
  k.position.set(...key[2]).add(new THREE.Vector3(...target)); k.target.position.set(...target); k.castShadow = true;
  k.shadow.mapSize.set(2048, 2048); Object.assign(k.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 0.5, far: 60 });
  k.shadow.bias = -0.0008; k.shadow.normalBias = 0.03; k.shadow.radius = 3;
  scene.add(h, k, k.target); return { hemi: h, key: k };
}
export const lamp = (scene, color, power, x, y, z, reach = 12) => { const l = new THREE.PointLight(color, power, reach, 1.6); l.position.set(x, y, z); scene.add(l); return l; };
