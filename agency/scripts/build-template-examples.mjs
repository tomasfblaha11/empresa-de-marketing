// Builds the niche templates (real estate, gym) as browsable samples inside the agency site:
// ./public/examples/<slug>/. Each sample uses the template's own demo data; the template's
// src/data is restored afterwards, whatever happens.
// Usage (from agency/): node scripts/build-template-examples.mjs   (needs each template's node_modules)
import { readdirSync, readFileSync, writeFileSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const agency = resolve(import.meta.dirname, '..');
const samples = [
  { slug: 'real-estate', template: 'template-inmobiliaria', demo: 'nz' }, // English, New Zealand
  { slug: 'inmobiliaria', template: 'template-inmobiliaria' }, // Spanish, Paraná
  { slug: 'gimnasio', template: 'template-gimnasio' }, // Spanish, Paraná
];

for (const s of samples) {
  const dir = resolve(agency, '..', s.template);
  const data = join(dir, 'src/data');
  const saved = Object.fromEntries(readdirSync(data).map((f) => [f, readFileSync(join(data, f), 'utf8')]));
  try {
    if (s.demo) {
      const demo = join(dir, 'demos', s.demo);
      if (!existsSync(demo)) throw new Error(`No demo "${s.demo}" in ${s.template}`);
      for (const f of readdirSync(demo)) copyFileSync(join(demo, f), join(data, f));
    }
    const out = join(agency, 'public/examples', s.slug);
    rmSync(out, { recursive: true, force: true });
    console.log(`Building sample "${s.slug}" from ${s.template}...`);
    execFileSync('npx', ['astro', 'build'], {
      cwd: dir,
      stdio: ['ignore', 'ignore', 'inherit'],
      env: { ...process.env, SITE_BASE: `/examples/${s.slug}/`, SITE_OUT_DIR: out },
    });
  } finally {
    for (const [f, text] of Object.entries(saved)) writeFileSync(join(data, f), text);
  }
}
console.log('Template samples built into public/examples/');
