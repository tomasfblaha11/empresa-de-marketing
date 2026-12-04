// HTML for cards, wheel items and the vehicle page, as strings. The same functions run at build
// time (Astro inserts them with set:html) and in the browser (listing filters, admin changes), so
// what search engines see and what the visitor sees after a change are the same markup.
import dealer from '../data/concesionaria.json';
import { t, lang, nf } from '../i18n';
import { TIPOS, CONDICIONES, COMBUSTIBLES, TRANSMISIONES, nombre, titulo, type Vehiculo } from './types';

export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// Currency signs as people write them in each market (in New Zealand "$" already means NZ$).
const SIGN: Record<string, string> = lang === 'en'
  ? { NZD: '$', AUD: '$', USD: 'US$' }
  : { ARS: '$ ', USD: 'US$ ', CLP: '$ ', UYU: '$U ' };

export function precio(v: Pick<Vehiculo, 'precio' | 'moneda'>) {
  return `${SIGN[v.moneda] ?? ''}${nf.format(v.precio)}`;
}

export const kmText = (v: Pick<Vehiculo, 'km' | 'condicion'>) => (v.condicion === '0km' ? CONDICIONES['0km'] : t.card.km(nf.format(v.km)));

/** Where "contact us" buttons go: WhatsApp when the dealer uses it, otherwise an email with the message ready. */
export function contactHref(msg: string, subject: string) {
  return dealer.whatsapp
    ? `https://wa.me/${dealer.whatsapp}?text=${encodeURIComponent(msg)}`
    : `mailto:${dealer.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
}

/** Link to a vehicle's page; ones made in the admin only exist in this browser, so they use the client-rendered page. */
export function href(v: Vehiculo, base = '/') {
  return v.local ? `${base}vehiculo/ver/?id=${encodeURIComponent(v.id)}` : `${base}vehiculo/${v.id}/`;
}

const icon = {
  anio: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>',
  km: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 17a8 8 0 1 1 15 0"/><path d="m12 13 4-4"/><circle cx="12" cy="13" r="1.3"/></svg>',
  caja: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="18" cy="6" r="1.8"/><circle cx="6" cy="18" r="1.8"/><circle cx="12" cy="18" r="1.8"/><path d="M6 8v8M12 8v8M18 8v4H6"/></svg>',
  fuel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h6A1.5 1.5 0 0 1 14 5.5V20M3.5 20h12M14 9h2.2a1.3 1.3 0 0 1 1.3 1.3v5.2a1.5 1.5 0 0 0 3 0V8.5L18 6M7.5 8h4"/></svg>',
};

export function datos(v: Vehiculo) {
  return `<ul class="datos">
    <li>${icon.anio}<span>${v.anio}</span></li>
    <li>${icon.km}<span>${esc(kmText(v))}</span></li>
    <li>${icon.caja}<span>${TRANSMISIONES[v.transmision]}</span></li>
    <li>${icon.fuel}<span>${COMBUSTIBLES[v.combustible]}</span></li>
  </ul>`;
}

const alt = (v: Vehiculo, i: number) => t.card.alt(`${titulo(v)} ${v.anio}`, i);
const tag = (v: Vehiculo) => `<span class="tag tag-${v.condicion}">${CONDICIONES[v.condicion]}</span>`;

export function cardHTML(v: Vehiculo, base = '/') {
  const [a, b] = v.img;
  return `<article class="card" data-id="${esc(v.id)}">
  <a href="${esc(href(v, base))}" class="card-link">
    <div class="card-photo">
      ${a ? `<img src="${esc(a.sm)}" alt="${esc(alt(v, 0))}" width="800" height="533" loading="lazy" decoding="async">` : '<div class="no-photo"></div>'}
      ${b ? `<img class="alt" src="${esc(b.sm)}" alt="" width="800" height="533" loading="lazy" decoding="async">` : ''}
      ${tag(v)}
      ${v.financiacion ? `<span class="tag tag-fin">${t.card.finance}</span>` : ''}
    </div>
    <div class="card-body">
      <h3 class="card-title">${esc(nombre(v))}</h3>
      <p class="card-version">${esc(v.version)}</p>
      <p class="card-price">${esc(precio(v))}</p>
      ${datos(v)}
    </div>
  </a>
</article>`;
}

export function wheelItemHTML(v: Vehiculo, i: number, base = '/') {
  const a = v.img[0];
  return `<a class="w-item" href="${esc(href(v, base))}" data-i="${i}" style="--i:${i}">
  ${a ? `<img src="${esc(a.lg)}" alt="${esc(alt(v, 0))}" width="1200" height="800" ${i > 1 ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">` : '<div class="no-photo"></div>'}
  <span class="w-caption">${tag(v)}${esc(nombre(v))} · ${v.anio}</span>
</a>`;
}

// Phones get the small photo (800 px) and wide screens the large one; admin photos are a single data URL.
const srcset = (f: { sm: string; lg: string }) =>
  f.sm === f.lg ? '' : `srcset="${esc(f.sm)} 800w, ${esc(f.lg)} 1600w" sizes="(max-width: 900px) 100vw, 58vw"`;

/** The body of a vehicle page (gallery, price, specs, equipment, contact). */
export function detailHTML(v: Vehiculo) {
  const name = titulo(v);
  const d = t.detail;
  const fotos = v.img;
  const spec = (k: string, val: unknown) => (val || val === 0 ? `<div><dt>${k}</dt><dd>${esc(val)}</dd></div>` : '');
  const ghost = (label: string, msg: string) =>
    `<a class="btn btn-ghost" href="${esc(contactHref(msg, name))}" rel="noopener" target="_blank">${label}</a>`;
  return `<div class="detail">
  <div class="gallery" data-gallery>
    <div class="gallery-main">${fotos[0] ? `<img src="${esc(fotos[0].lg)}" ${srcset(fotos[0])} alt="${esc(alt(v, 0))}" width="1600" height="1067" fetchpriority="high">` : '<div class="no-photo"></div>'}</div>
    ${fotos.length > 1 ? `<div class="gallery-thumbs" role="list">${fotos.map((f, i) => `<button type="button" role="listitem" class="thumb${i ? '' : ' is-on'}" data-lg="${esc(f.lg)}" data-sm="${esc(f.sm)}" aria-label="${esc(d.photo(i + 1))}"><img src="${esc(f.sm)}" alt="" width="160" height="107" loading="lazy"></button>`).join('')}</div>` : ''}
  </div>
  <div class="detail-info">
    <p class="eyebrow">${tag(v)} ${TIPOS[v.tipo]} · ${v.anio}</p>
    <h1>${esc(nombre(v))} <span class="detail-version">${esc(v.version)}</span></h1>
    <p class="detail-price">${esc(precio(v))}</p>
    ${v.financiacion || v.permuta ? `<p class="perks">${v.financiacion ? `<span>${d.finance}</span>` : ''}${v.permuta ? `<span>${d.tradeIn}</span>` : ''}</p>` : ''}
    <a class="btn${dealer.whatsapp ? ' btn-wa' : ''}" href="${esc(contactHref(d.msg(name, precio(v)), name))}" rel="noopener" target="_blank">${dealer.whatsapp ? d.enquireWa : d.enquireEmail}</a>
    <div class="detail-more">
      ${v.financiacion ? ghost(d.askFinance, d.msgFinance(name)) : ''}
      ${v.permuta ? ghost(d.askTradeIn, d.msgTradeIn(name)) : ''}
    </div>
    <h2 class="detail-h">${d.specs}</h2>
    <dl class="specs">
      ${spec(d.year, v.anio)}${spec(d.km, kmText(v))}${spec(d.body, TIPOS[v.tipo])}${spec(d.gearbox, TRANSMISIONES[v.transmision])}
      ${spec(d.fuel, COMBUSTIBLES[v.combustible])}${spec(d.color, v.color)}${spec(d.doors, v.puertas)}
    </dl>
    ${v.descripcion ? `<p class="detail-desc">${esc(v.descripcion)}</p>` : ''}
    ${v.equipamiento.length ? `<h2 class="detail-h">${d.equipment}</h2><ul class="feats">${v.equipamiento.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
  </div>
</div>`;
}
