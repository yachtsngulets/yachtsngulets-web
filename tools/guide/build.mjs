// Builds public/guides/turkish-riviera-charter-guide.pdf from tools/guide/guide.html.
// Usage: node tools/guide/build.mjs   (needs network for the photos and Playwright's Chromium)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const dir = path.dirname(fileURLToPath(import.meta.url));
const M = 'https://miryaguletcharter.com/wp-content/uploads/';
const photos = ['2026/11/boa-kingdom-motorsailer-2-scaled.jpg', '2025/12/turkey-destination.jpg', '2025/12/photo-50-esma-.jpg', '2025/12/photo-51-esma.jpg'];
await mkdir(path.join(dir, 'img'), { recursive: true });
for (const p of photos) {
  const out = path.join(dir, 'img', path.basename(p));
  try { await access(out); continue; } catch {}
  const r = await fetch(M + p);
  if (!r.ok) throw new Error(`${p}: ${r.status}`);
  await writeFile(out, Buffer.from(await r.arrayBuffer()));
}
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + path.join(dir, 'guide.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const pdfDir = path.join(dir, '../../public/guides');
await mkdir(pdfDir, { recursive: true });
await page.pdf({ path: path.join(pdfDir, 'turkish-riviera-charter-guide.pdf'), width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('ok');
