// APA yachts from the owner's ebluecruise.com list that were missing here (added Dec 2026 at the owner's request).
// Specs from ebluecruise.com; "from" price = low-season weekly rate. Taglines are original to this site.
import type { Yacht } from './yachts';
const G = 'https://foto.goldenyachting.com/templates/goldenyachting/uploads/';
const M = 'https://miryaguletcharter.com/wp-content/uploads/';
const A = 'https://akasiayachting.com/wp-content/uploads/images/akasiayachting.com/2024/05/mar-mar-';

export const ebYachts: Yacht[] = [
  { slug: 'dragon-fly', name: 'Dragon Fly', type: 'Luxury Gulet', length: 39, built: null, guests: 10, cabins: 5, crew: null, price: { eur: 31500, per: 'week' }, port: 'Bodrum', region: 'turkey',
    cabinPlan: '1 master, 2 double and 2 twin cabins, all en-suite', toys: ['5.5 m Zodiac tender (115 HP)', '2 Canoes', '2 Paddleboards', 'Water skis', 'Ringo', 'Snorkeling & diving gear', 'Fishing gear', 'Jet ski on request'],
    amenities: ['Full air conditioning', 'Teak decks', 'Aft-deck dining', 'Foredeck sunbathing', 'Twin 450 HP engines'],
    tagline: 'Thirty-nine meters for just ten guests out of Bodrum: a gulet with room to spread out and the horsepower to reach the quieter bays.', tone: 2 },
  { slug: 'virtuoso', name: 'Virtuoso', type: 'Luxury Gulet', length: 35, built: '2004 / 2017', guests: 12, cabins: 6, crew: 6, price: { eur: 35000, per: 'week' }, port: 'Athens', region: 'greece',
    cabinPlan: '2 master, 3 VIP double and 1 twin cabin', amenities: ['Air conditioning in every cabin', 'Ketch rig', 'Twin 400 HP Baudouin engines', 'Cruises at 10 knots'],
    tagline: 'A ketch-rigged gulet based in Athens, made for slow, golden weeks in the Cyclades and the Saronic Gulf.', tone: 4 },
  { slug: 'aegean-schatz', name: 'Aegean Schatz', type: 'Luxury Gulet', length: 32, built: null, guests: 10, cabins: 5, crew: null, price: { eur: 29050, per: 'week' }, port: 'Kos', region: 'greece',
    cabinPlan: '2 master, 2 double and 1 twin cabin', toys: ['2 Paddleboards', 'Water ski', '2 Ringos', 'Windsurf board', 'Snorkeling & fishing gear'],
    amenities: ['Full air conditioning', 'TV in every cabin', 'Aft bar and dining area', 'Ice maker and coffee machine', 'Twin 360 HP engines'],
    tagline: 'Starting from Kos, this 32-meter gulet puts the whole Dodecanese within easy reach, from Patmos in the north to Rhodes in the south.', tone: 1 },
  { slug: 'mar-mar', name: 'Mar & Mar', type: 'Gulet', length: 24, built: '1994 / 2021', guests: 6, cabins: 3, crew: null, price: { eur: 10500, per: 'week' }, port: 'Rhodes', region: 'greece',
    toys: ['Paddleboard', 'Fishing gear'], amenities: ['Refitted in 2021', 'Cruises at 9 knots'],
    tagline: 'Three cabins, a Rhodes base and an easy pace: an intimate gulet for six that makes island-hopping feel effortless.', tone: 3 },
];
export const ebPhotos: Record<string, string[]> = {
  'dragon-fly': ['1-jpg-F0f', '2-jpg-4P5', '3-jpg-2OD', '4-jpg-yYW', '5-jpg-DTp', '6-jpg-Ayh', '7-jpg-coV', '8-jpg-3lq', '9-jpg-PEe', '10-jpg-NNq', '11-jpg-9TT', '12-jpg-44F'].map((s) => `${G}2022/10/21/goldenyachting_tekne-kiralama-dragon-fly-${s}.jpg`),
  virtuoso: [1, 2, 3, 4].map((n) => `${M}2026/11/virtuoso-gulet-${n}.jpg`),
  'aegean-schatz': ['jpg-89e', '(2)-jpg-zLU', '(1)-jpg-1T2', '(3)-jpg-cw1', '(5)-jpg-4dF', '(6)-jpg-t1R', '(4)-jpg-d06', '(7)-jpg-DRG', '(8)-jpg-i7b', '(9)-jpg-XN0', '(10)-jpg-a02', '(17)-jpg-RVh'].map((s) => `${G}2024/02/09/goldenyachting_aegean-schatz-gulet-${s}.jpg`),
  'mar-mar': ['master-04', '11', '02', '06', '13'].map((s) => `${A}${s}-1440-960.jpg`),
};
export const ebTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'dragon-fly': { tagline: 'Bodrum çıkışlı, yalnızca on misafir için otuz dokuz metre: ferah güverteleri ve güçlü motorlarıyla sakin koylara kolayca ulaşan bir gulet.', cabinPlan: '1 master, 2 çift kişilik, 2 twin kabin; hepsi banyolu' },
  virtuoso: { tagline: 'Atina’da konuşlu, ketch armalı bir gulet: Kiklad Adaları ve Saronik Körfezi’nde ağır, altın renkli haftalar için.', cabinPlan: '2 master, 3 VIP çift kişilik, 1 twin kabin' },
  'aegean-schatz': { tagline: 'İstanköy’den (Kos) kalkan bu 32 metrelik gulet, kuzeyde Patmos’tan güneyde Rodos’a kadar tüm Onikiadalar’ı elinizin altına getirir.', cabinPlan: '2 master, 2 çift kişilik, 1 twin kabin' },
  'mar-mar': { tagline: 'Üç kabin, Rodos üssü ve sakin bir tempo: ada ada gezmeyi zahmetsiz kılan, altı kişilik samimi bir gulet.' },
};
