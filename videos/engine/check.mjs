// Control final del mp4. Uso (desde videos/): node engine/check.mjs 01-la-manzana
// Revisa formato, duración, volumen, cuadros negros o congelados, y arma out/hoja-final.jpg para mirarlo de un vistazo.
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
const reel = process.argv[2], f = `reels/${reel}/out/${reel}.mp4`, { dur } = JSON.parse(readFileSync(`reels/${reel}/tiempos.json`, 'utf8')); let bad = 0;
const say = (ok, name, value) => { if (!ok) bad++; console.log(`${ok ? 'OK   ' : 'FALLA'} ${name}: ${value}`); };
const p = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f])), v = p.streams.find((s) => s.codec_type === 'video'), a = p.streams.find((s) => s.codec_type === 'audio');
say(v.width === 1080 && v.height === 1920, 'tamaño', `${v.width}x${v.height}`); say(v.codec_name === 'h264' && v.pix_fmt === 'yuv420p' && v.r_frame_rate === '30/1', 'video', `${v.codec_name} ${v.pix_fmt} ${v.r_frame_rate}`);
say(a?.codec_name === 'aac', 'audio', a?.codec_name); say(Math.abs(p.format.duration - dur) < 0.15 && dur <= 90, 'duración', `${(+p.format.duration).toFixed(2)} s`); say(statSync(f).size < 100e6, 'peso', `${(statSync(f).size / 1e6).toFixed(1)} MB`);
const log = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vf', 'blackdetect=d=0.1:pix_th=0.06,freezedetect=n=0.0005:d=0.8', '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const I = +log.match(/I:\s+(-?[\d.]+) LUFS/)[1], pk = +log.match(/Peak:\s+(-?[\d.]+) dBFS/)[1];
say(I > -16 && I < -12.5, 'volumen', `${I} LUFS`); say(pk < -0.5, 'pico', `${pk} dBFS`); say(!/black_start/.test(log), 'cuadros negros', /black_start/.test(log) ? log.match(/black_start.*/)[0] : 'no'); say(!/freeze_start/.test(log), 'imagen congelada', log.match(/freeze_start.*/)?.[0] ?? 'no');
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-vf', `fps=20/${dur},scale=300:-1,tile=7x3`, '-frames:v', '1', `reels/${reel}/out/hoja-final.jpg`]);
process.exit(bad ? 1 : 0);
