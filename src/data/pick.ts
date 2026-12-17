// Picks yachts and imagery that suit an article's topic.
import { yachts, type Yacht } from './yachts';
import { photos } from './photos';
const has = (y: Yacht) => (photos[y.slug]?.length ?? 0) > 0;
const rank = (a: Yacht, b: Yacht) => Number(!!b.featured) - Number(!!a.featured) || b.length - a.length;
type Topic = 'croatia' | 'greece' | 'italy' | 'motor' | 'bodrum' | 'marmaris' | 'fethiye' | 'turkey';
const rules: [Topic, RegExp][] = [
  ['croatia', /croatia|dalmat|split|dubrovnik|hvar|hırvat|hirvat|adriatic/i],
  ['italy', /italy|italian|amalfi|sardinia|sicily|italya/i],
  ['motor', /motor[- ]?yacht|motor yat|trawler/i],
  ['greece', /greece|greek|dodecanese|cyclades|ionian|rhodes|kos\b|symi|santorini|mykonos|sifnos|ios-|lefkada|zakynthos|yunan|onikiada/i],
  ['marmaris', /marmaris|bozburun|hisar[oö]n[uü]|datça|datca|selimiye|dirsek/i],
  ['fethiye', /fethiye|g[oö]cek|kekova|lycia|likya|[oö]l[uü]deniz|blue-lagoon|kaş|kas-/i],
  ['bodrum', /bodrum|g[oö]kova/i],
];
export function pickYachts(slug: string, title: string, lang: 'en' | 'tr') {
  const topic: Topic = rules.find(([, r]) => r.test(slug))?.[0] ?? rules.find(([, r]) => r.test(title))?.[0] ?? 'turkey';
  const tr = lang === 'tr';
  const F = tr ? '/tr/boat-category/luks-yatlar/' : '/boat-category/luxury-yachts/';
  const pool = yachts.filter(has);
  let list: Yacht[]; let more = F; let label = tr ? 'Filomuzdan' : 'From our fleet'; let img = 'turkey';
  if (topic === 'croatia') { list = pool.filter((y) => y.region === 'croatia'); more = tr ? '/tr/hirvatistan-destinasyonu/' : '/croatia/'; img = 'croatia'; label = tr ? 'Hırvatistan’daki yatlarımız' : 'Our yachts in Croatia'; }
  else if (topic === 'greece') { list = pool.filter((y) => y.port === 'Bodrum' || y.region === 'greece'); more = tr ? '/tr/yunanistan-destinasyonu/' : '/greece/'; img = 'greece'; label = tr ? 'Yunan adaları için' : 'For the Greek islands'; }
  else if (topic === 'motor') { list = pool.filter((y) => y.type === 'Motor Yacht' || y.type === 'Trawler'); more = tr ? '/tr/boat-category/motor-yatlar/' : '/boat-category/motor-yachts/'; label = tr ? 'Motor yatlar' : 'Motor yachts'; }
  else if (topic === 'bodrum' || topic === 'marmaris') { const port = topic === 'bodrum' ? 'Bodrum' : 'Marmaris'; list = pool.filter((y) => y.port === port); more = topic === 'bodrum' ? (tr ? '/tr/bodrum-baslangicli-mavi-yolculuk-turlari/' : '/blue-cruise-bodrum/') : (tr ? '/tr/marmaris-baslangicli-mavi-tur/' : '/blue-cruise-marmaris/'); label = tr ? `${port} çıkışlı yatlar` : `Yachts based in ${port}`; }
  else if (topic === 'fethiye') { list = pool.filter((y) => y.port === 'Fethiye' || y.port === 'Göcek'); more = tr ? '/tr/gocek-fethiye-mavi-yolculuk/' : '/blue-cruise-gocek/'; label = tr ? 'Fethiye ve Göcek çıkışlı yatlar' : 'Yachts based in Fethiye & Göcek'; }
  else { list = pool.filter((y) => y.region === 'turkey'); if (topic === 'italy') img = 'italy'; }
  if (list.length < 3) list = [...list, ...pool.filter((y) => !list.includes(y))];
  return { topic, list: list.sort(rank).slice(0, 3), more, label, img };
}
