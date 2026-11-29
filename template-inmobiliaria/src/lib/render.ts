// HTML for cards, wheel items and the property page, as strings. The same functions run at build
// time (Astro inserts them with set:html) and in the browser (listing filters, admin changes), so
// what search engines see and what the visitor sees after a change are the same markup.
import agency from '../data/inmobiliaria.json';
import { t, lang, nf } from '../i18n';
import { TIPOS, OPERACIONES, type Propiedad } from './types';

export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// Currency signs as people write them in each market (in New Zealand "$" already means NZ$).
const SIGN: Record<string, string> = lang === 'en'
  ? { NZD: '$', AUD: '$', USD: 'US$', ARS: 'AR$' }
  : { USD: 'US$ ', ARS: '$ ', NZD: 'NZ$ ', AUD: 'A$ ' };
const period = agency.alquilerPeriodo === 'semana' ? t.perWeek : t.perMonth;

export function precio(p: Pick<Propiedad, 'precio' | 'moneda' | 'operacion'>) {
  const s = `${SIGN[p.moneda] ?? ''}${nf.format(p.precio)}`;
  return p.operacion === 'alquiler' ? `${s}${lang === 'es' ? ' ' : ''}${period}` : s;
}

/** Where "contact us" buttons go: WhatsApp when the agency uses it, otherwise an email with the message ready. */
export function contactHref(msg: string, subject: string) {
  return agency.whatsapp
    ? `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(msg)}`
    : `mailto:${agency.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
}

/** Link to a property's page; ones made in the admin only exist in this browser, so they use the client-rendered page. */
export function href(p: Propiedad, base = '/') {
  return p.local ? `${base}propiedad/ver/?id=${encodeURIComponent(p.id)}` : `${base}propiedad/${p.id}/`;
}

const icon = {
  cama: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18v-6.5A2.5 2.5 0 0 1 5.5 9h13a2.5 2.5 0 0 1 2.5 2.5V18M3 15h18M6 9V6.5h5V9"/></svg>',
  bano: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2ZM7 12V6a2 2 0 0 1 4 0M8 19l-1 2M16 19l1 2"/></svg>',
  area: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
};

export function datos(p: Propiedad) {
  const out: string[] = [];
  if (p.dormitorios) out.push(`<li>${icon.cama}<span>${t.card.beds(p.dormitorios)}</span></li>`);
  if (p.banos) out.push(`<li>${icon.bano}<span>${t.card.baths(p.banos)}</span></li>`);
  const m2 = p.m2Cubiertos || p.m2Terreno;
  if (m2) out.push(`<li>${icon.area}<span>${nf.format(m2)} m²${p.m2Cubiertos ? '' : t.card.land}</span></li>`);
  return `<ul class="datos">${out.join('')}</ul>`;
}

const alt = (p: Propiedad, i: number) => t.card.alt(TIPOS[p.tipo], p.barrio, i);

export function cardHTML(p: Propiedad, base = '/') {
  const [a, b] = p.img;
  return `<article class="card" data-id="${esc(p.id)}">
  <a href="${esc(href(p, base))}" class="card-link">
    <div class="card-photo">
      ${a ? `<img src="${esc(a.sm)}" alt="${esc(alt(p, 0))}" width="640" height="480" loading="lazy" decoding="async">` : '<div class="no-photo"></div>'}
      ${b ? `<img class="alt" src="${esc(b.sm)}" alt="" width="640" height="480" loading="lazy" decoding="async">` : ''}
      <span class="tag tag-${p.operacion}">${OPERACIONES[p.operacion]}</span>
    </div>
    <div class="card-body">
      <p class="card-price">${esc(precio(p))}</p>
      <h3 class="card-title">${esc(p.titulo)}</h3>
      <p class="card-place">${icon.pin}${esc(p.barrio)}, ${esc(p.ciudad)}</p>
      ${datos(p)}
    </div>
  </a>
</article>`;
}

export function wheelItemHTML(p: Propiedad, i: number, base = '/') {
  const a = p.img[0];
  return `<a class="w-item" href="${esc(href(p, base))}" data-i="${i}" style="--i:${i}">
  ${a ? `<img src="${esc(a.lg)}" alt="${esc(alt(p, 0))}" width="1200" height="800" ${i > 1 ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">` : '<div class="no-photo"></div>'}
  <span class="w-caption"><span class="tag tag-${p.operacion}">${OPERACIONES[p.operacion]}</span>${esc(p.barrio)}</span>
</a>`;
}

/** The body of a property page (gallery, price, data, description, contact). */
export function detailHTML(p: Propiedad) {
  const contact = contactHref(t.detail.msg(p.titulo, precio(p)), p.titulo);
  const fotos = p.img.length ? p.img : [];
  return `<div class="detail">
  <div class="gallery" data-gallery>
    <div class="gallery-main">${fotos[0] ? `<img src="${esc(fotos[0].lg)}" alt="${esc(alt(p, 0))}" width="1600" height="1067" fetchpriority="high">` : '<div class="no-photo"></div>'}</div>
    ${fotos.length > 1 ? `<div class="gallery-thumbs" role="list">${fotos.map((f, i) => `<button type="button" role="listitem" class="thumb${i ? '' : ' is-on'}" data-lg="${esc(f.lg)}" aria-label="${esc(t.detail.photo(i + 1))}"><img src="${esc(f.sm)}" alt="" width="160" height="120" loading="lazy"></button>`).join('')}</div>` : ''}
  </div>
  <div class="detail-info">
    <p class="eyebrow"><span class="tag tag-${p.operacion}">${OPERACIONES[p.operacion]}</span> ${TIPOS[p.tipo]} · ${esc(p.barrio)}, ${esc(p.ciudad)}</p>
    <h1>${esc(p.titulo)}</h1>
    <p class="detail-price">${esc(precio(p))}</p>
    ${p.expensas ? `<p class="muted">${t.detail.fees}: ${esc(precio({ precio: p.expensas, moneda: p.moneda, operacion: 'venta' }))}</p>` : ''}
    ${datos(p)}
    <p class="detail-desc">${esc(p.descripcion)}</p>
    ${p.caracteristicas.length ? `<ul class="feats">${p.caracteristicas.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
    <a class="btn${agency.whatsapp ? ' btn-wa' : ''}" href="${esc(contact)}" rel="noopener" target="_blank">${agency.whatsapp ? t.detail.enquireWa : t.detail.enquireEmail}</a>
  </div>
</div>`;
}
