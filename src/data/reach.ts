import { isKept } from './kept';
// Build-time guard for photos hosted by partners (Dropbox, partner sites). If a partner link stops working,
// that photo is dropped (or the placeholder shown) instead of failing the whole Vercel build.
const own = ['miryaguletcharter.com', 'ebluecruise.com'];
const cache = new Map<string, Promise<boolean>>();
// A photo counts as reachable only if it downloads AND decodes as an image (a host can answer 200 with an
// HTML error page or a truncated file, which made the Vercel image step fail).
const probe = async (u: string) => {
  try {
    const r = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(30000) });
    if (!r.ok) return false;
    const buf = Buffer.from(await r.arrayBuffer());
    const { default: sharp } = await import('sharp');
    const m = await sharp(buf).metadata();
    return !!(m.width && m.height);
  } catch {
    return false;
  }
};
export function reachable(u?: string): Promise<boolean> {
  if (!u) return Promise.resolve(false);
  if (isKept(u)) return Promise.resolve(true);
  const host = new URL(u).hostname.replace(/^www\./, '');
  if (own.includes(host)) return Promise.resolve(true);
  if (!cache.has(u)) cache.set(u, probe(u).then((ok) => { if (!ok) console.warn(`[photos] skipped unreachable partner photo: ${u}`); return ok; }));
  return cache.get(u)!;
}
export const onlyReachable = async (list: string[]) => (await Promise.all(list.map(async (u) => ((await reachable(u)) ? u : null)))).filter((u): u is string => !!u);
