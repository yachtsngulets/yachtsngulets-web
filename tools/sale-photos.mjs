// Prepares photos for a yacht for sale: node tools/sale-photos.mjs <folder> MS-101
// Takes the images in file-name order (the first is the cover), ten at most, resizes them, drops all metadata
// (camera, GPS, original name) and saves them as src/assets/sale/ms101-01.jpg and so on.
// Check by eye that no name shows on the hull, stern, tender, towels or life rings: this script cannot see that.
import { mkdir, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const [dir, ref] = process.argv.slice(2);
if (!dir || !/^MS-\d{3}$/.test(ref ?? '')) { console.error('Usage: node tools/sale-photos.mjs <folder> MS-101'); process.exit(1); }
const key = ref.toLowerCase().replace('-', '');
const out = new URL('../src/assets/sale/', import.meta.url).pathname;
const all = (await readdir(dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
if (!all.length) { console.error('No images found.'); process.exit(1); }
await mkdir(out, { recursive: true });
for (const f of await readdir(out)) if (f.startsWith(`${key}-`)) await rm(join(out, f));
const list = all.slice(0, 10);
for (const [i, f] of list.entries()) {
  await sharp(join(dir, f)).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(out, `${key}-${String(i + 1).padStart(2, '0')}.jpg`));
}
console.log(`${ref}: ${list.length} photos saved${all.length > 10 ? `, ${all.length - 10} left out (ten is the limit)` : ''}.`);
