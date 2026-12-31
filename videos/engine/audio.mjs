// Sonido del reel: voz + efectos + música, todo generado acá (sin archivos de terceros ni licencias).
// Uso (desde videos/): node engine/audio.mjs 01-la-manzana   → out/audio.wav
// Los efectos de cada reel se listan en reels/<reel>/sonidos.js.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const reel = process.argv[2], dir = `reels/${reel}`, SR = 44100, TAU = Math.PI * 2;
const times = JSON.parse(await readFile(`${dir}/tiempos.json`, 'utf8')), N = Math.ceil(times.dur * SR);
const at = (word, n = 0) => { const w = times.words.filter((q) => q.w.replace(/[.,:¿?¡!]/g, '').toLowerCase() === word.toLowerCase())[n]; if (!w) throw new Error('No está la palabra: ' + word); return w.t0; };
const { default: plan } = await import(pathToFileURL(`${process.cwd()}/${dir}/sonidos.js`));
const { efectos, musica } = plan(times, at);
let seed = 7; const noise = () => { seed = (seed * 1664525 + 1013904223) | 0; return seed / 2147483648; };
const fx = new Float32Array(N), mus = new Float32Array(N);
// fn(time in s, 0..1 progress) → sample
const play = (buf, t0, dur, vol, fn) => { const i0 = Math.round(t0 * SR), n = Math.round(dur * SR); for (let i = 0; i < n; i++) if (i0 + i >= 0 && i0 + i < N) buf[i0 + i] += fn(i / SR, i / n) * vol; };
const sweep = (f0, f1, d) => (s) => Math.sin(TAU * (f0 * s + ((f1 - f0) * s * s) / (2 * d)));
const KIT = {
  pop: (t, v) => { const o = sweep(320, 900, 0.09); play(fx, t, 0.09, 0.3 * v, (s, k) => o(s) * (1 - k) ** 2); },
  tick: (t, v) => play(fx, t, 0.035, 0.25 * v, (s, k) => (Math.sin(TAU * 1900 * s) + noise() * 0.4) * (1 - k) ** 3),
  golpe: (t, v) => { play(fx, t, 0.5, 0.75 * v, (s) => Math.sin(TAU * (48 * s + 5 * (1 - Math.exp(-s * 22)))) * Math.exp(-s * 8)); let l = 0; play(fx, t, 0.16, 0.5 * v, (s, k) => (l += (noise() - l) * 0.25) * (1 - k) ** 2); },
  soplo: (t, v, d = 0.35) => { let l = 0; play(fx, t, d, 0.5 * v, (s, k) => (l += (noise() - l) * (0.04 + 0.3 * k)) * Math.sin(Math.PI * k) ** 2); },
  timbre: (t, v, d = 1) => play(fx, t, d, 0.13 * v, (s, k) => (Math.sin(TAU * 1320 * s) + Math.sin(TAU * 1660 * s) + 0.4 * Math.sin(TAU * 3110 * s)) * (0.55 + 0.45 * Math.sign(Math.sin(TAU * 21 * s))) * Math.min(1, s * 60, (1 - k) * 12)),
  lapiz: (t, v, d = 1) => { let l = 0, p = 0; play(fx, t, d, 0.42 * v, (s, k) => { const n = noise(); l += (n - l) * 0.5; p += (l - p) * 0.12; return (l - p) * Math.max(0, Math.sin(TAU * 6.5 * s + Math.sin(s * 9))) * Math.min(1, (1 - k) * 8); }); },
  luz: (t, v) => { play(fx, t, 0.09, 0.4 * v, (s, k) => (noise() * 0.6 + Math.sin(TAU * 130 * s)) * (1 - k) ** 4); play(fx, t + 0.03, 0.7, 0.05 * v, (s, k) => Math.sign(Math.sin(TAU * 100 * s)) * (1 - k) ** 2); },
  brillo: (t, v) => [1047, 1319, 1568, 2093, 2637].forEach((f, i) => play(fx, t + i * 0.055, 0.6, 0.12 * v, (s) => (Math.sin(TAU * f * s) + 0.3 * Math.sin(TAU * f * 2.01 * s)) * Math.exp(-s * 8))),
  moneda: (t, v) => [988, 1319].forEach((f, i) => play(fx, t + i * 0.08, 0.5, 0.15 * v, (s) => Math.sin(TAU * f * s) * Math.exp(-s * 7))),
  error: (t, v) => [233, 185].forEach((f, i) => play(fx, t + i * 0.15, 0.2, 0.12 * v, (s, k) => Math.tanh(3 * Math.sin(TAU * f * s)) * (1 - k))),
  patada: (t, v) => play(fx, t, 0.14, 0.6 * v, (s, k) => Math.sin(TAU * (90 * s + 2 * (1 - Math.exp(-s * 50)))) * (1 - k) ** 3 + noise() * 0.15 * (1 - k) ** 9),
  cubos: (t, v, d = 0.9) => { for (let i = 0; i < 16; i++) KIT.tick(t + (d * i) / 16 + noise() * 0.015, v * (0.5 + i / 28)); },
  sorbo: (t, v) => { let l = 0; play(fx, t, 0.45, 0.3 * v, (s, k) => (l += (noise() - l) * 0.35) * (0.5 + 0.5 * Math.sin(TAU * 27 * s)) * Math.sin(Math.PI * k)); },
};
for (const [name, t, v = 1, d] of efectos) KIT[name](t, v, d);

// Música: pulsaciones de marimba y bajo. Cada tramo: { desde, acordes: [[midi…]…] }; cambia de ánimo con la historia.
const hz = (m) => 440 * 2 ** ((m - 69) / 12), beat = 60 / musica.bpm;
const mar = (t, m, v) => play(mus, t, 0.7, v, (s) => (Math.sin(TAU * hz(m) * s) + 0.35 * Math.sin(TAU * hz(m) * 4 * s) * Math.exp(-s * 25)) * Math.exp(-s * 6.5) * Math.min(1, s * 400));
const bass = (t, m, v) => play(mus, t, beat * 1.7, v, (s, k) => Math.tanh(1.6 * Math.sin(TAU * hz(m) * s)) * Math.min(1, s * 90) * (1 - k) ** 1.2);
musica.tramos.forEach((tr, j) => {
  const end = musica.tramos[j + 1]?.desde ?? times.dur, PAT = [0, 2, 1, 3, 2, 1, 3, 1];
  for (let b = 0, t = tr.desde; t < end - 0.05; b++, t += beat / 2) {
    const ch = tr.acordes[Math.floor(b / 8) % tr.acordes.length], i = b % 8;
    if (!tr.ritmo || tr.ritmo[i] === 'x') mar(t, ch[PAT[i] % ch.length] + 12, 0.15);
    if (i === 0 || i === 5) bass(t, ch[0] - 12, 0.15);
    if (tr.percusion && t + 0.1 < end) { if (i % 4 === 2) { let l = 0; play(mus, t, 0.1, 0.13, (s, k) => { const n = noise(); l += (n - l) * 0.4; return (n - l) * (1 - k) ** 3; }); } if (i % 4 === 0) play(mus, t, 0.2, 0.3, (s) => Math.sin(TAU * (50 * s + 2.2 * (1 - Math.exp(-s * 35)))) * Math.exp(-s * 16)); }
  }
});
for (let i = 0; i < SR * 0.9; i++) mus[N - 1 - i] *= i / (SR * 0.9);

const wav = async (name, d) => { const b = Buffer.alloc(44 + d.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + d.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(d.length * 2, 40); d.forEach((x, i) => b.writeInt16LE(Math.round(Math.tanh(x) * 32000), 44 + i * 2)); await writeFile(`${dir}/out/${name}.wav`, b); };
await mkdir(`${dir}/out`, { recursive: true }); await wav('efectos', fx); await wav('musica', mus);
const clips = times.scenes, n = clips.length;
// La música y los efectos bajan solos cuando hay voz. Volumen final: -14 LUFS (lo que usa Instagram).
const graph = clips.map((s, i) => `[${i}]aresample=${SR},aformat=channel_layouts=mono,adelay=${Math.round(s.voz * 1000)}[v${i}]`).join(';')
  + `;${clips.map((_, i) => `[v${i}]`).join('')}amix=inputs=${n}:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.6,apad=whole_dur=${times.dur},asplit=3[voz][k1][k2]`
  + `;[${n}]volume=0.8[fx0];[fx0][k1]sidechaincompress=threshold=0.05:ratio=2.5:attack=5:release=160[fx];[${n + 1}]volume=0.55[m0];[m0][k2]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[mus]`
  + `;[voz][fx][mus]amix=inputs=3:normalize=0,atrim=0:${times.dur},loudnorm=I=-14:TP=-1.5:LRA=9,volume=1.2dB,alimiter=limit=0.84:level=false,aresample=${SR}[a]`;
execFileSync('ffmpeg', ['-v', 'error', '-y', ...clips.flatMap((s) => ['-i', `${dir}/${s.clip}`]), '-i', `${dir}/out/efectos.wav`, '-i', `${dir}/out/musica.wav`, '-filter_complex', graph, '-map', '[a]', '-ac', '2', `${dir}/out/audio.wav`], { stdio: 'inherit' });
console.log(`${dir}/out/audio.wav`);
