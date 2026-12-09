// Makes fast-loading copies of the site's photos.
// Drop a PNG or JPG into public/assets/(hero|home|about|categories|machines/...) and run:
//   npm run images
// For every photo it writes a .webp next to it, at most 1000 px wide (enough for
// sharp screens at the size the site shows it). The site loads the .webp first and
// falls back to the original file if there is no .webp.
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = 'public/assets';
const SKIP = new Set(['brand', 'brands', 'icons']); // logos and favicons stay as they are
const MAX_W = { hero: 1000, default: 1000 };

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP.has(e.name)) yield* walk(p); }
    else if (/\.(png|jpe?g)$/i.test(e.name)) yield p;
  }
}

let before = 0, after = 0, n = 0;
for await (const file of walk(ROOT)) {
  const out = file.slice(0, -extname(file).length) + '.webp';
  const src = await stat(file);
  try { if ((await stat(out)).mtimeMs >= src.mtimeMs) continue; } catch {}
  const img = sharp(file);
  const { width = 0, hasAlpha } = await img.metadata();
  const max = file.includes('/hero/') ? MAX_W.hero : MAX_W.default;
  await img.resize({ width: Math.min(width, max), withoutEnlargement: true })
    .webp({ quality: 80, alphaQuality: 90, effort: 6, smartSubsample: true })
    .toFile(out);
  const o = await stat(out);
  before += src.size; after += o.size; n++;
  console.log(`${file} ${(src.size / 1024).toFixed(0)} KB → ${(o.size / 1024).toFixed(0)} KB${hasAlpha ? ' (transparent)' : ''}`);
}
console.log(n ? `Done: ${n} photos, ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB` : 'All photos already optimised.');
