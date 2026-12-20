// Owner rule (2026-12-20): on English pages use G instead of Ğ (and g instead of ğ).
// Turkish pages under /tr/ keep Turkish spelling. Runs on the built HTML so every
// template, data string and JSON-LD block is covered; attribute URLs are left alone.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}
const fix = (s) => s.replace(/Ğ/g, 'G').replace(/ğ/g, 'g');

export default function noGBreve() {
  return {
    name: 'no-g-breve',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let n = 0;
        for await (const f of walk(root)) {
          const rel = relative(root, f).split(sep).join('/');
          if (rel.startsWith('tr/')) continue;
          const html = await readFile(f, 'utf8');
          if (!/[ğĞ]/.test(html)) continue;
          // keep href/src values untouched, fix everything else
          const out = html.replace(/(\s(?:href|src|srcset)=")([^"]*)"|([^]*?)(?=\s(?:href|src|srcset)="|$)/g, (m, a, v, t) => (a ? m : fix(m)));
          if (out !== html) { await writeFile(f, out); n++; }
        }
        logger.info(`replaced Ğ/ğ on ${n} English pages`);
      },
    },
  };
}
