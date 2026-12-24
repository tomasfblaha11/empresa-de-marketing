// Une cuadros y audio en el mp4 final y saca la portada. Uso (desde videos/): node engine/encode.mjs 01-la-manzana [segundo de la portada]
import { execFileSync } from 'node:child_process';
import { copyFileSync, readdirSync, readFileSync } from 'node:fs';
const [reel, cover = '1'] = process.argv.slice(2), d = `reels/${reel}/out`, { dur } = JSON.parse(readFileSync(`reels/${reel}/tiempos.json`, 'utf8'));
const have = readdirSync(`${d}/frames`).length, need = Math.round(dur * 30);
if (have !== need) throw new Error(`Hay ${have} cuadros y hacen falta ${need}. Correr render.mjs full, o borrar out/frames si el reel se acortó.`);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', `${d}/frames/%05d.jpg`, '-i', `${d}/audio.wav`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', '12M', '-bufsize', '24M', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', String(dur), `${d}/${reel}.mp4`], { stdio: 'inherit' });
copyFileSync(`${d}/frames/${String(Math.round(cover * 30)).padStart(5, '0')}.jpg`, `${d}/portada.jpg`);
console.log(`${d}/${reel}.mp4`);
