// Build-time guard for photos hosted by partners (Dropbox, partner sites). If a partner link stops working,
// that photo is dropped (or the placeholder shown) instead of failing the whole Vercel build.
const own = ['miryaguletcharter.com', 'yachtsngulets.com', 'ebluecruise.com'];
const cache = new Map<string, Promise<boolean>>();
const probe = async (u: string) => {
  try {
    const r = await fetch(u, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(20000) });
    if (r.ok) return true;
    const g = await fetch(u, { headers: { Range: 'bytes=0-0' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
    return g.ok;
  } catch {
    return false;
  }
};
export function reachable(u?: string): Promise<boolean> {
  if (!u) return Promise.resolve(false);
  const host = new URL(u).hostname.replace(/^www\./, '');
  if (own.includes(host)) return Promise.resolve(true);
  if (!cache.has(u)) cache.set(u, probe(u).then((ok) => { if (!ok) console.warn(`[photos] skipped unreachable partner photo: ${u}`); return ok; }));
  return cache.get(u)!;
}
export const onlyReachable = async (list: string[]) => (await Promise.all(list.map(async (u) => ((await reachable(u)) ? u : null)))).filter((u): u is string => !!u);
