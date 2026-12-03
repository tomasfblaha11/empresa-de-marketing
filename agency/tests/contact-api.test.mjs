// Unit tests for the contact function (node --test). Resend is mocked: nothing is sent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseEnquiry, emailFor, POST } from '../api/contact.js';

const now = Date.now();
const ok = { name: 'Ana\nPérez', email: 'ana@example.com', sector: 'Gimnasio', plan: 'Business', message: 'Hola', t: String(now - 10000), page: '/es/ar/' };
const post = (body, headers = {}) => new Request('https://ceiboworks.com/api/contact', { method: 'POST', headers: { origin: 'https://ceiboworks.com', ...headers }, body: new URLSearchParams(body) });

test('parses a valid enquiry and flattens line breaks in single-line fields', () => {
  assert.equal(parseEnquiry(ok, now).data.name, 'Ana Pérez');
});

test('flags spam and rejects missing fields', () => {
  assert.ok(parseEnquiry({ ...ok, website: 'x' }, now).spam);
  assert.ok(parseEnquiry({ ...ok, t: String(now - 500) }, now).spam);
  assert.equal(parseEnquiry({ ...ok, email: 'no' }, now).error, 'email');
  assert.equal(parseEnquiry({ ...ok, name: ' ' }, now).error, 'name');
  assert.equal(parseEnquiry({ ...ok, sector: '' }, now).error, 'sector');
});

test('builds a plain-text email that replies to the visitor', () => {
  const m = emailFor(parseEnquiry(ok, now).data);
  assert.equal(m.reply_to, 'ana@example.com');
  assert.match(m.text, /Plan: Business/);
  assert.doesNotMatch(m.text, /teléfono/);
});

test('refuses other origins and answers 503 without a key', async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await POST(post(ok, { origin: 'https://evil.example' }))).status, 403);
  assert.equal((await POST(post({ ...ok, t: '' }, { accept: 'application/json' }))).status, 503);
});

test('sends through Resend and reports its failures', async (t) => {
  process.env.RESEND_API_KEY = 'test-dummy';
  let sent;
  t.mock.method(globalThis, 'fetch', async (_url, init) => { sent = JSON.parse(init.body); return new Response('{}', { status: 200 }); });
  const res = await POST(post({ ...ok, t: '' }));
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Gracias/);
  assert.equal(sent.to[0], 'ceiboworks@gmail.com');
  t.mock.restoreAll();
  t.mock.method(globalThis, 'fetch', async () => new Response('{}', { status: 422 }));
  assert.equal((await POST(post({ ...ok, t: '' }, { accept: 'application/json' }))).status, 502);
  delete process.env.RESEND_API_KEY;
});
