// Owner rule (2026-12-22): every outbound link to another website is rel="nofollow",
// except links to ebluecruise.com and miryaguletcharter.com (both the owner's own sites).
// Runs on the built HTML so templates, article copy and data strings are all covered,
// and new links follow the rule without anyone having to remember it.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FOLLOWED = ['yachtsngulets.com', 'ebluecruise.com', 'miryaguletcharter.com'];

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

const attr = (name) => new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i');
const HREF = attr('href');
const REL = attr('rel');
const value = (m) => (m ? (m[1] ?? m[2] ?? m[3]) : '');

function isOutbound(href) {
  if (!/^\s*(?:https?:)?\/\//i.test(href)) return false;
  let host;
  try { host = new URL(href.trim(), 'https://yachtsngulets.com').hostname.toLowerCase(); } catch { return true; }
  return !FOLLOWED.some((d) => host === d || host.endsWith(`.${d}`));
}

/** Adds nofollow to one opening <a>/<area> tag when it leaves the owner's sites. */
export function fixTag(tag) {
  if (!isOutbound(value(tag.match(HREF)))) return tag;
  const rel = tag.match(REL);
  if (!rel) return tag.replace(/^<(a|area)\b/i, '$& rel="nofollow"');
  const tokens = value(rel).split(/\s+/).filter(Boolean);
  if (tokens.some((t) => t.toLowerCase() === 'nofollow')) return tag;
  return tag.replace(REL, () => ` rel="${[...tokens, 'nofollow'].join(' ')}"`);
}

// Scripts and comments are matched first so their contents are left alone.
const TAGS = /<!--[^]*?-->|<script\b[^]*?<\/script>|<(?:a|area)\s(?:"[^"]*"|'[^']*'|[^'">])*>/gi;
export const fixHtml = (html) => html.replace(TAGS, (m) => (/^<(?:a|area)\s/i.test(m) ? fixTag(m) : m));

export default function nofollowExternal() {
  return {
    name: 'nofollow-external',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let n = 0;
        for await (const f of walk(fileURLToPath(dir))) {
          const html = await readFile(f, 'utf8');
          const out = fixHtml(html);
          if (out !== html) { await writeFile(f, out); n++; }
        }
        logger.info(`outbound links set to nofollow on ${n} pages`);
      },
    },
  };
}
