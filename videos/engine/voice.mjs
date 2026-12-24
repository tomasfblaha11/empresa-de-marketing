// Locución: una toma de ElevenLabs por escena, con el tiempo de cada palabra.
// Uso (desde videos/): NODE_USE_ENV_PROXY=1 node engine/voice.mjs 01-la-manzana [--yes]
// Sin --yes solo muestra qué frases faltan y cuántos caracteres gastaría.
// La clave no se lee acá: en la nube la agrega el proxy; en otra PC, ELEVENLABS_API_KEY.
import { readFile, writeFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const [reel, flag] = process.argv.slice(2);
if (!reel) throw new Error('Falta el reel, por ejemplo: 01-la-manzana');
const dir = `reels/${reel}`;
const g = JSON.parse(await readFile(`${dir}/guion.json`, 'utf8'));
const key = process.env.ELEVENLABS_API_KEY ?? 'proxy-injected';
const words = [], scenes = [];
let t = g.inicio, missing = 0;

for (const [i, s] of g.escenas.entries()) {
  if (/[[\]]/.test(s.texto)) throw new Error(`Escena ${s.id}: quedan [corchetes] sin completar`);
  const hash = createHash('sha1').update(JSON.stringify([g.voz.id, g.voz.modelo, g.voz.ajustes, s.texto])).digest('hex').slice(0, 10);
  const base = `${dir}/voz/${s.id}-${hash}`;
  if (!(await access(`${base}.json`).then(() => true, () => false))) {
    if (flag !== '--yes') { console.log(`falta ${s.id}: ${s.texto.length} caracteres`); missing += s.texto.length; continue; }
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${g.voz.id}/with-timestamps?output_format=mp3_44100_128`, {
      method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: s.texto, model_id: g.voz.modelo, voice_settings: g.voz.ajustes,
        previous_text: g.escenas[i - 1]?.texto, next_text: g.escenas[i + 1]?.texto }),
    });
    if (!res.ok) throw new Error(`${s.id}: ${res.status} ${await res.text()}`);
    const j = await res.json();
    await writeFile(`${base}.mp3`, Buffer.from(j.audio_base64, 'base64'));
    await writeFile(`${base}.json`, JSON.stringify(j.alignment));
  }
  const a = JSON.parse(await readFile(`${base}.json`, 'utf8'));
  const own = []; let cur = null;
  a.characters.forEach((c, k) => {
    if (/\s/.test(c)) { cur = null; return; }
    if (!cur) own.push(cur = { w: '', t0: a.character_start_times_seconds[k] });
    cur.w += c; cur.t1 = a.character_end_times_seconds[k];
  });
  const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${base}.mp3`]).toString());
  const end = Math.min(dur, own.at(-1).t1 + 0.12);
  for (const w of own) {
    const shown = s.mostrar?.[w.w] ?? w.w;
    words.push({ w: shown, t0: +(t + w.t0).toFixed(3), t1: +(t + w.t1).toFixed(3), s: s.id, ...(s.fuerte?.includes(shown) && { f: 1 }) });
  }
  scenes.push({ id: s.id, voz: +t.toFixed(3), fin: +(t + end).toFixed(3), clip: `voz/${s.id}-${hash}.mp3` });
  t += end + s.pausa;
}
if (missing) { console.log(`Total: ${missing} caracteres. Repetir con --yes para generarlos.`); process.exit(); }
// El corte de cámara cae un instante antes de la primera palabra de la escena.
scenes.forEach((s, i) => { s.t0 = i ? +(s.voz - 0.12).toFixed(3) : 0; });
const dur = +(t + g.cola).toFixed(2);
scenes.forEach((s, i) => { s.t1 = scenes[i + 1]?.t0 ?? dur; });
await writeFile(`${dir}/tiempos.json`, JSON.stringify({ dur, scenes, words }, null, 1));
for (const s of scenes) console.log(`${s.t0.toFixed(2)} → ${s.t1.toFixed(2)}  ${s.id}: ${words.filter((w) => w.s === s.id).map((w) => `${w.w}@${w.t0.toFixed(1)}`).join(' ')}`);
console.log('Duración', dur);
