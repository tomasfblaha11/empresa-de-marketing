// Words over the picture: word-by-word captions and a small label per scene, drawn on a 2D canvas.
// Safe area for Instagram: nothing important above y 230, below y 1560 or right of x 960.
import { back, clamp, easeIn } from './vox.js';
const FONT = '"Instrument Sans Variable"', INK = '#1f2421', PAPER = '#fbf8ee', RED = '#c8102e';

// Groups of up to three words that never cross a sentence end.
export function groupWords(words) {
  const out = []; let cur = [];
  const flush = () => { if (cur.length) out.push(cur); cur = []; };
  for (const w of words) {
    if (cur.length && (cur[0].s !== w.s || cur.length === 3 || [...cur, w].map((x) => x.w).join(' ').length > 17)) flush();
    cur.push(w); if (/[.,:?!]$/.test(w.w)) flush();
  }
  flush();
  return out.map((g, i, all) => ({ words: g, t0: g[0].t0, t1: Math.min(all[i + 1]?.[0].t0 ?? 1e9, g.at(-1).t1 + 0.5) }));
}
// A tag with stepped "pixel" corners.
function tag(g, x, y, w, h, color, p = 8) {
  g.fillStyle = color; g.fillRect(x + p, y, w - 2 * p, h); g.fillRect(x, y + p, w, h - 2 * p);
}
export function drawCaptions(g, groups, t, cy = 1420) {
  const c = groups.find((q, i) => t >= q.t0 - 0.03 - (i ? 0 : 0.2) && t < q.t1); if (!c) return;
  let size = 88; const gap = 14, pad = 24;
  const widths = () => { g.font = `700 ${size}px ${FONT}`; return c.words.map((w) => g.measureText(w.w.replace(/[.,:]$/, '')).width + pad * 2); };
  let ws = widths(); const total = () => ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  if (total() > 850) { size *= 850 / total(); ws = widths(); }
  let x = 520 - total() / 2;
  g.textBaseline = 'middle'; g.textAlign = 'center';
  c.words.forEach((w, i) => {
    const k = w.t0 < 0.2 ? 1 : clamp((t - w.t0 + 0.03) / 0.16), h = size * 1.32;
    if (k > 0) {
      const s = 0.7 + 0.3 * back(k), tilt = ((i * 7 + c.t0 * 13) % 3 - 1) * 0.012;
      g.save(); g.translate(x + ws[i] / 2, cy); g.rotate(tilt); g.scale(s, s);
      tag(g, -ws[i] / 2 + 5, -h / 2 + 9, ws[i], h, 'rgba(10,14,20,.45)');
      tag(g, -ws[i] / 2, -h / 2, ws[i], h, w.f ? RED : PAPER);
      g.fillStyle = w.f ? '#fff' : INK; g.font = `700 ${size}px ${FONT}`; g.fillText(w.w.replace(/[.,:]$/, ''), 0, size * 0.04);
      g.restore();
    }
    x += ws[i] + gap;
  });
}
// Label at the top of a scene: { text, t0, t1 }
export function drawLabel(g, l, t) {
  if (t < l.t0 || t > l.t1) return;
  const k = back((t - l.t0) / 0.3) * (1 - easeIn((t - l.t1 + 0.2) / 0.2)), size = l.size ?? 54;
  g.font = `650 ${size}px ${FONT}`; g.textBaseline = 'middle'; g.textAlign = 'center';
  const w = g.measureText(l.text).width + 60, h = size * 1.6;
  g.save(); g.translate(540, l.y ?? 300); g.scale(k, k);
  tag(g, -w / 2 + 4, -h / 2 + 8, w, h, 'rgba(10,14,20,.4)'); tag(g, -w / 2, -h / 2, w, h, l.color ?? INK);
  g.fillStyle = l.ink ?? '#fff'; g.fillText(l.text, 0, size * 0.05); g.restore();
}

// Gancho: la frase entera en pantalla desde el cuadro 0, con cada palabra marcada en rojo cuando se dice.
// Se parte en páginas en cada punto o signo de pregunta. big: tamaño de las páginas cortas.
export function hookPages(words) {
  const pages = [[]]; words.forEach((w) => { pages.at(-1).push(w); if (/[.?!]$/.test(w.w)) pages.push([]); });
  return pages.filter((p) => p.length);
}
export function drawHook(g, pages, t, end, { y = 250, big = 190 } = {}) {
  const i = Math.max(0, pages.findLastIndex((p) => t >= p[0].t0 - 0.12)), p = pages[i]; if (t >= end) return;
  const short = p.length <= 3; let size = short ? big : 84, lines;
  const clean = (w) => w.w.replace(/[.,]$/, ''), pad = size * 0.18, gap = size * 0.13, width = (w) => g.measureText(clean(w)).width + pad * 2;
  for (;;) {
    g.font = `700 ${size}px ${FONT}`; lines = [[]]; let x = 0;
    for (const w of p) { const q = width(w); if (x && x + q > 900) { lines.push([]); x = 0; } lines.at(-1).push([w, q]); x += q + gap; }
    if (Math.max(...lines.map((l) => l.reduce((a, [, q]) => a + q + gap, -gap))) <= 930 || size < 50) break; size *= 0.93;
  }
  const h = size * 1.24, pop = i ? 0.6 + 0.4 * back((t - p[0].t0 + 0.12) / 0.22) : 1 + 0.05 * Math.exp(-t * 7);
  g.save(); g.translate(540, y); g.scale(pop, pop); g.textBaseline = 'middle'; g.textAlign = 'center';
  lines.forEach((l, r) => {
    let x = -l.reduce((a, [, q]) => a + q + gap, -gap) / 2;
    for (const [w, q] of l) {
      const said = t >= w.t0 - 0.03, now = said && t < w.t1 + 0.05, red = said && (w.f || now), b = now ? 1.06 : 1;
      g.save(); g.translate(x + q / 2, h / 2 + r * (h + gap)); g.scale(b, b);
      tag(g, -q / 2 + 6, -h / 2 + 10, q, h, 'rgba(10,14,20,.5)', 9); tag(g, -q / 2, -h / 2, q, h, red ? RED : PAPER, 9);
      g.fillStyle = red ? '#fff' : INK; g.font = `700 ${size}px ${FONT}`; g.fillText(clean(w), 0, size * 0.04); g.restore(); x += q + gap;
    }
  });
  g.restore();
}
