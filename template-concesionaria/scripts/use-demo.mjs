// Switches the site to one of the sample agencies in demos/<name>/ by copying its sheets into src/data/.
// Used by the Vercel project of each demo: `node scripts/use-demo.mjs nz && npm run build`.
// Without a name it does nothing, so a real client's src/data is never overwritten by accident.
import { readdirSync, copyFileSync, existsSync } from 'node:fs';

const name = process.argv[2];
if (!name) process.exit(0);
const dir = new URL(`../demos/${name}/`, import.meta.url);
if (!existsSync(dir)) throw new Error(`No demo called "${name}" in demos/`);
for (const f of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  copyFileSync(new URL(f, dir), new URL(`../src/data/${f}`, import.meta.url));
  console.log(`demo ${name}: ${f} → src/data/`);
}
