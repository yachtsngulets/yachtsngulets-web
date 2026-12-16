// Generates public/route-maps/<id>.svg for every itinerary: coastline (Natural Earth 1:10m via world-atlas),
// dashed route line and numbered stops. Run: npx tsx tools/route-maps.ts
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { routes, stopsOf } from '../src/data/routes/index';
import { places } from '../src/data/routes/places';

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-10m.json', import.meta.url), 'utf8'));
const land: any = feature(topo, topo.objects.land);
const polys: number[][][][] = land.features.flatMap((f: any) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates));

const W = 800, H = 560;
type Pt = [number, number];
// Sutherland-Hodgman clip of a ring against a lon/lat box.
function clip(ring: Pt[], [x0, y0, x1, y1]: number[]): Pt[] {
  const edges: [(p: Pt) => boolean, (a: Pt, b: Pt) => Pt][] = [
    [(p) => p[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0]],
    [(p) => p[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1]],
  ];
  let out = ring;
  for (const [inside, cut] of edges) {
    const inp = out; out = [];
    if (!inp.length) break;
    let s = inp[inp.length - 1];
    for (const e of inp) {
      if (inside(e)) { if (!inside(s)) out.push(cut(s, e)); out.push(e); }
      else if (inside(s)) out.push(cut(s, e));
      s = e;
    }
  }
  return out;
}

mkdirSync(new URL('../public/route-maps/', import.meta.url), { recursive: true });
for (const r of routes) for (const lang of ['en', 'tr'] as const) {
  const stops = stopsOf(r);
  const pts = stops.map((k) => { const p = places[k]; if (!p) throw new Error(`No coordinates for ${k} (${r.id})`); return p; });
  const lats = pts.map((p) => p[0]), lons = pts.map((p) => p[1]);
  let [la0, la1, lo0, lo1] = [Math.min(...lats), Math.max(...lats), Math.min(...lons), Math.max(...lons)];
  const midLat = (la0 + la1) / 2, k = Math.cos((midLat * Math.PI) / 180);
  // pad, then grow the box to the 800x560 aspect ratio
  let spanX = Math.max((lo1 - lo0) * k, 0.25) * 1.35, spanY = Math.max(la1 - la0, 0.2) * 1.45;
  if (spanX / spanY > W / H) spanY = (spanX * H) / W; else spanX = (spanY * W) / H;
  const cx = ((lo0 + lo1) / 2) * k, cy = (la0 + la1) / 2;
  const box = [cx / k - spanX / 2 / k, cy - spanY / 2, cx / k + spanX / 2 / k, cy + spanY / 2];
  const X = (lon: number) => ((lon * k - (cx - spanX / 2)) / spanX) * W;
  const Y = (lat: number) => ((cy + spanY / 2 - lat) / spanY) * H;
  const big = [box[0] - 0.05, box[1] - 0.05, box[2] + 0.05, box[3] + 0.05];
  let d = '';
  for (const poly of polys) for (const ring of poly) {
    const c = clip(ring as Pt[], big);
    if (c.length < 3) continue;
    let last = '';
    c.forEach(([lon, lat], i) => { const s = `${X(lon).toFixed(1)},${Y(lat).toFixed(1)}`; if (s !== last) d += (i ? 'L' : 'M') + s; last = s; });
    d += 'Z';
  }
  const xy = pts.map((p) => [X(p[1]), Y(p[0])] as Pt);
  // --- sea-only routing: rasterize land, then A* between consecutive stops so the line never cuts across land
  const G = 4, GW = W / G, GH = H / G;
  const landGrid = new Uint8Array(GW * GH);
  const rings: Pt[][] = [];
  for (const poly of polys) for (const ring of poly) { const c = clip(ring as Pt[], big); if (c.length >= 3) rings.push(c.map(([lo, la]) => [X(lo) / G, Y(la) / G] as Pt)); }
  for (let gy = 0; gy < GH; gy++) {
    const yy = gy + 0.5; const xs: number[] = [];
    for (const ring of rings) for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[i], [bx, by] = ring[j];
      if ((ay > yy) !== (by > yy)) xs.push(ax + ((yy - ay) * (bx - ax)) / (by - ay));
    }
    xs.sort((a, b) => a - b);
    for (let n = 0; n + 1 < xs.length; n += 2) for (let gx = Math.max(0, Math.ceil(xs[n] - 0.5)); gx < Math.min(GW, xs[n + 1] - 0.5); gx++) landGrid[gy * GW + gx] = 1;
  }
  // distance-to-land penalty keeps the line off the shore
  const near = new Float32Array(GW * GH);
  for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) {
    let pen = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const x2 = gx + dx, y2 = gy + dy; if (x2 >= 0 && y2 >= 0 && x2 < GW && y2 < GH && landGrid[y2 * GW + x2]) pen = Math.max(pen, 3 - Math.max(Math.abs(dx), Math.abs(dy))); }
    near[gy * GW + gx] = pen;
  }
  const seaPath = (a: Pt, b: Pt): Pt[] => {
    const ax = Math.min(GW - 1, Math.max(0, Math.floor(a[0] / G))), ay = Math.min(GH - 1, Math.max(0, Math.floor(a[1] / G)));
    const bx = Math.min(GW - 1, Math.max(0, Math.floor(b[0] / G))), by = Math.min(GH - 1, Math.max(0, Math.floor(b[1] / G)));
    const ok = (x: number, y: number) => !landGrid[y * GW + x] || Math.hypot(x - ax, y - ay) <= 4 || Math.hypot(x - bx, y - by) <= 4;
    const N = GW * GH, gScore = new Float32Array(N).fill(Infinity), came = new Int32Array(N).fill(-1), done = new Uint8Array(N);
    const open: number[] = []; const s0 = ay * GW + ax, goal = by * GW + bx; gScore[s0] = 0; open.push(s0);
    const h = (i: number) => Math.hypot((i % GW) - bx, Math.floor(i / GW) - by);
    while (open.length) {
      let bi = 0; for (let i = 1; i < open.length; i++) if (gScore[open[i]] + h(open[i]) < gScore[open[bi]] + h(open[bi])) bi = i;
      const cur = open.splice(bi, 1)[0]; if (cur === goal) break; if (done[cur]) continue; done[cur] = 1;
      const cx2 = cur % GW, cy2 = Math.floor(cur / GW);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue; const nx = cx2 + dx, ny = cy2 + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH || !ok(nx, ny)) continue;
        const ni = ny * GW + nx; const g2 = gScore[cur] + Math.hypot(dx, dy) * (1 + near[ni] * 0.8);
        if (g2 < gScore[ni]) { gScore[ni] = g2; came[ni] = cur; if (!done[ni]) open.push(ni); }
      }
    }
    if (came[goal] < 0) return [a, b];
    const cells: Pt[] = []; for (let c = goal; c >= 0 && c !== s0; c = came[c]) cells.push([(c % GW) * G + G / 2, Math.floor(c / GW) * G + G / 2]);
    cells.reverse();
    // string-pulling: keep a point only when the straight segment would cross land
    const clear = (p: Pt, q: Pt) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2); for (let i = 1; i < n; i++) { const x = (p[0] + ((q[0] - p[0]) * i) / n) / G | 0, y = (p[1] + ((q[1] - p[1]) * i) / n) / G | 0; if (!ok(x, y) || near[y * GW + x] >= 2) return false; } return true; };
    const full = [a, ...cells, b]; const out: Pt[] = [a]; let i = 0;
    while (i < full.length - 1) { let j = full.length - 1; while (j > i + 1 && !clear(full[i], full[j])) j--; out.push(full[j]); i = j; }
    return out;
  };
  const path: Pt[] = [xy[0]];
  for (let i = 1; i < xy.length; i++) path.push(...seaPath(xy[i - 1], xy[i]).slice(1));
  // smooth with quadratic curves through midpoints
  let line = `M${path[0][0].toFixed(1)},${path[0][1].toFixed(1)}`;
  for (let i = 1; i < path.length - 1; i++) { const m = [(path[i][0] + path[i + 1][0]) / 2, (path[i][1] + path[i + 1][1]) / 2]; line += `Q${path[i][0].toFixed(1)},${path[i][1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }
  line += `L${path[path.length - 1][0].toFixed(1)},${path[path.length - 1][1].toFixed(1)}`;
  const round = stops[0] === stops[stops.length - 1];
  // greedy label placement: right, left, above, below; pick the first spot that overlaps nothing placed so far
  const boxes: number[][] = xy.map(([x, y]) => [x - 11, y - 11, x + 11, y + 11]);
  const hit = (b: number[]) => boxes.reduce((s, o) => s + Math.max(0, Math.min(b[2], o[2]) - Math.max(b[0], o[0])) * Math.max(0, Math.min(b[3], o[3]) - Math.max(b[1], o[1])), 0);
  const seen = new Set<string>(); let num = 0;
  const marks = xy.map(([x, y], i) => {
    const first = i === 0, lastStop = i === xy.length - 1;
    if (round && lastStop) return '';
    if (seen.has(stops[i]) && !(lastStop && !round)) return '';
    seen.add(stops[i]); if (!first && !lastStop) num++;
    const label = (lang === 'tr' ? places[stops[i]][3] ?? places[stops[i]][2] : places[stops[i]][2]).replace(/&/g, '&amp;');
    const tw = label.length * 7.2 + 14;
    const cands = [[x + 14, y - 11], [x - 14 - tw, y - 11], [x - tw / 2, y - 37], [x - tw / 2, y + 15], [x + 12, y - 33], [x + 12, y + 11], [x - 12 - tw, y - 33], [x - 12 - tw, y + 11]]
      .map(([rx, ry]) => [rx, ry, rx + tw, ry + 22]).filter((b) => b[0] >= 2 && b[2] <= W - 2 && b[1] >= 2 && b[3] <= H - 16);
    const best = (cands.length ? cands : [[x + 14, y - 11, x + 14 + tw, y + 11]]).reduce((a, b) => (hit(b) < hit(a) ? b : a));
    boxes.push(best);
    const port = first || lastStop;
    const dot = port
      ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#F2694A" stroke="#fff" stroke-width="2.5"/>`
      : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="#0B2B3C" stroke="#C9A96E" stroke-width="2"/><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${num}</text>`;
    return { dot, tag: `<rect x="${best[0].toFixed(1)}" y="${best[1].toFixed(1)}" width="${tw.toFixed(0)}" height="22" rx="11" fill="${port ? '#F2694A' : '#0B2B3C'}" opacity=".92"/><text x="${(best[0] + 7).toFixed(1)}" y="${(best[1] + 15).toFixed(1)}" font-size="12" font-weight="600" fill="#fff">${label}</text>` };
  }).filter((m): m is { dot: string; tag: string } => !!m && typeof m !== 'string');
  const markSvg = marks.map((m) => m.tag).join('') + marks.map((m) => m.dot).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Inter,system-ui,-apple-system,Segoe UI,sans-serif"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6ECEE"/><stop offset="1" stop-color="#BFE0E3"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s)"/><path d="${d}" fill="#F4EFE7" stroke="#C9B994" stroke-width="1" stroke-linejoin="round"/><path d="${line}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="${line}" fill="none" stroke="#1F8F95" stroke-width="2.5" stroke-dasharray="7 6" stroke-linecap="round" stroke-linejoin="round"/>${markSvg}<text x="${W - 10}" y="${H - 10}" text-anchor="end" font-size="10" fill="#5b7480">Mirya Yachting · ${lang === 'tr' ? 'harita verisi' : 'map data'} © Natural Earth</text></svg>`;
  writeFileSync(new URL(`../public/route-maps/${r.id}${lang === 'tr' ? '-tr' : ''}.svg`, import.meta.url), svg);
}
console.log(`${routes.length} route maps written`);
