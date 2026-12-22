// Screenshot binaries are stored as base64 text in assets-src/screens/
// because the GitHub snapshot connector only pushes UTF-8 files.
// This decodes them into public/ before dev/build so Vite serves/copies
// them as normal static assets. Generated .webp files are gitignored.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'assets-src', 'screens');
const outDir = join(root, 'public', 'assets', 'screens');
mkdirSync(outDir, { recursive: true });
for (const file of readdirSync(srcDir)) {
  if (!file.endsWith('.b64')) continue;
  const data = Buffer.from(readFileSync(join(srcDir, file), 'utf8'), 'base64');
  writeFileSync(join(outDir, file.slice(0, -4)), data);
}
