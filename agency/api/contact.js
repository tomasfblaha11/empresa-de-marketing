// Vercel function: POST /api/contact. Receives the proposal form and emails it through Resend.
// Environment (Vercel → Project → Settings → Environment Variables, never in the code):
//   RESEND_API_KEY  required. Key with "Sending access" only.
//   CONTACT_TO      where enquiries go (default: the studio's public email).
//   CONTACT_FROM    sender; until a domain is verified in Resend, onboarding@resend.dev (which can
//                   only deliver to the email the Resend account was opened with).
// Nothing is stored: the enquiry exists only in the email.

const TO = process.env.CONTACT_TO || 'ceiboworks@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Ceibo Works <onboarding@resend.dev>';
const ORIGINS = ['https://ceiboworks.com', 'https://www.ceiboworks.com'];
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 160, phone: 40, sector: 60, plan: 40, message: 2000, page: 120 };

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);
const oneLine = (v) => v.replace(/\s+/g, ' ');

/** Parses and checks the form. Returns { data } or { error }. Exported for tests. */
export function parseEnquiry(fields, now = Date.now()) {
  if (clean(fields.website, 200)) return { spam: true }; // hidden field: only bots fill it
  const opened = Number(fields.t);
  if (opened && now - opened < 3000) return { spam: true }; // sent less than 3 s after opening
  const data = {};
  for (const [k, max] of Object.entries(LIMITS)) data[k] = clean(fields[k], max);
  for (const k of ['name', 'email', 'phone', 'sector', 'plan', 'page']) data[k] = oneLine(data[k]);
  if (!data.name) return { error: 'name' };
  if (!EMAIL.test(data.email)) return { error: 'email' };
  if (!data.sector) return { error: 'sector' };
  return { data };
}

export function emailFor(d) {
  const lines = [
    `Nombre: ${d.name}`,
    `Email: ${d.email}`,
    d.phone ? `WhatsApp o teléfono: ${d.phone}` : null,
    `Rubro: ${d.sector}`,
    d.plan ? `Plan: ${d.plan}` : null,
    d.page ? `Página: ${d.page}` : null,
    '',
    d.message || '(sin mensaje)',
  ].filter((l) => l !== null);
  return {
    from: FROM,
    to: [TO],
    reply_to: d.email,
    subject: `Nueva consulta: ${d.sector} · ${d.name}`.slice(0, 150),
    text: lines.join('\n'),
  };
}

async function readFields(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return await request.json();
  const form = await request.formData();
  return Object.fromEntries([...form.entries()].map(([k, v]) => [k, typeof v === 'string' ? v : '']));
}

function reply(request, status, body) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  if (wantsJson) return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
  // Without JavaScript: a minimal page with a link back.
  const ok = status < 300;
  const html = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Ceibo Works</title><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:15vh auto;padding:0 1rem;line-height:1.6"><h1>${ok ? '¡Gracias!' : 'No pudimos enviar el formulario'}</h1><p>${ok ? 'Recibimos tu consulta y te respondemos en menos de 24 horas.' : `Escribinos a <a href="mailto:${TO}">${TO}</a> y te respondemos igual.`}</p><p><a href="/es/">Volver a Ceibo Works</a></p></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export async function POST(request) {
  const origin = request.headers.get('origin');
  const sameSite = !origin || ORIGINS.includes(origin) || /^https:\/\/ceibo-works[a-z0-9-]*\.vercel\.app$/.test(origin);
  if (!sameSite) return reply(request, 403, { ok: false, error: 'origin' });

  let fields;
  try {
    fields = await readFields(request);
  } catch {
    return reply(request, 400, { ok: false, error: 'body' });
  }
  const result = parseEnquiry(fields);
  if (result.spam) return reply(request, 200, { ok: true }); // look successful to bots
  if (result.error) return reply(request, 400, { ok: false, error: result.error });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('contact: RESEND_API_KEY is not set');
    return reply(request, 503, { ok: false, error: 'not-configured' });
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(emailFor(result.data)),
    });
    if (!res.ok) {
      console.error('contact: Resend answered', res.status);
      return reply(request, 502, { ok: false, error: 'send' });
    }
  } catch (err) {
    console.error('contact: could not reach Resend', err?.name);
    return reply(request, 502, { ok: false, error: 'send' });
  }
  return reply(request, 200, { ok: true });
}

export function GET() {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}
