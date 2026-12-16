// Partner yachts from the Pruva Yachts 2027 calendar (added Dec 2026 at the owner's request).
// Specs from the partner's broker PDFs; "from" price = low-season (May/Oct) day rate. Taglines are original to this site.
import type { Yacht } from './yachts';
const P = 'https://imagedelivery.net/ShLE0SC3l2BDQec9WC5Yxg/fleet_';
const set = (s: string, n: number) => [`${P}${s}_${s}-featured-big/public`, ...Array.from({ length: n }, (_, i) => `${P}${s}_${s}-${i + 1}/public`)];

export const pruvaYachts: Yacht[] = [
  { slug: 'lady-christa', name: 'Lady Christa', type: 'Gulet', length: 36, built: null, guests: 10, cabins: 5, crew: 6, price: { eur: 3200, per: 'day' }, port: 'Bodrum', region: 'turkey',
    cabinPlan: '1 master, 2 double and 2 twin cabins', toys: ['Tender (130 HP)', '2 Seabobs', 'Water skis', 'Wakeboard', '2 Paddleboards', '2 Ringos', 'Big Mable', '2 Canoes', 'Snorkeling gear'],
    amenities: ['Air conditioning throughout', 'Refitted in 2021', 'Twin 500 HP engines', 'Up to 12 knots'],
    tagline: 'Thirty-six meters, six crew and a pair of Seabobs: a ketch built for ten guests who like their days lively and their evenings slow.', tone: 1 },
  { slug: 'ros-mare', name: 'Ros Mare', type: 'Gulet', length: 27, built: null, guests: 8, cabins: 4, crew: 4, price: { eur: 1600, per: 'day' }, port: 'Bodrum', region: 'turkey',
    cabinPlan: '1 master, 1 VIP and 2 twin cabins', toys: ['Tender (70 HP)', 'Water skis', 'Wakeboard', 'Paddleboard', 'Ringo', 'Canoe', 'Snorkeling gear'],
    amenities: ['Air conditioning throughout', 'Refitted in 2017', 'Up to 12 knots'],
    tagline: 'A 27-meter Bodrum gulet with a VIP cabin and a quick turn of speed, sized just right for two families.', tone: 3 },
  { slug: 'primadonna', name: 'Primadonna', type: 'Gulet', length: 21.5, built: '1998 / 2023', guests: 6, cabins: 3, crew: 3, price: { eur: 1300, per: 'day' }, port: 'Bodrum', region: 'turkey',
    cabinPlan: '3 master cabins', toys: ['Tender (60 HP)', '2 Canoes', '2 Ringos', 'Paddleboard', 'Water skis', 'Snorkeling & fishing gear'],
    amenities: ['Air conditioning throughout', 'Refitted in 2023'],
    tagline: 'Three master cabins and no compromises: an intimate, freshly refitted gulet for six guests out of Bodrum.', tone: 5 },
];
export const pruvaPhotos: Record<string, string[]> = { 'lady-christa': set('lady-christa', 16), 'ros-mare': set('ros-mare', 18), primadonna: set('primadonna', 20) };
export const pruvaTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'lady-christa': { tagline: 'Otuz altı metre, altı kişilik mürettebat ve iki Seabob: günleri hareketli, akşamları sakin geçsin isteyen on misafir için bir ketch.', cabinPlan: '1 master, 2 çift kişilik, 2 twin kabin' },
  'ros-mare': { tagline: 'VIP kabini ve çevik hızıyla iki aile için tam ölçüsünde, 27 metrelik bir Bodrum guleti.', cabinPlan: '1 master, 1 VIP, 2 twin kabin' },
  primadonna: { tagline: 'Üç master kabin, hiçbir ödün yok: Bodrum çıkışlı, yeni yenilenmiş, altı misafirlik samimi bir gulet.', cabinPlan: '3 master kabin' },
};
