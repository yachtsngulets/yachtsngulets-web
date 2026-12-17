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
  // Golden Yachting 2027 booking chart (owner's request, Dec 2026); daily rates May/Oct, Jun/Sep, Jul/Aug. Not APA.
  { slug: 'golden-glory', name: 'Golden Glory', type: 'Gulet', length: 24, built: null, guests: 12, cabins: 6, crew: null, price: { eur: 1400, per: 'day' }, seasons: [1400, 1750, 2250], port: 'Bodrum', region: 'turkey',
    cabinPlan: '6 double cabins, all en-suite with air conditioning',
    toys: ['Tender (50 HP)', '2 Canoes', '2 Paddleboards', 'Snorkeling & fishing gear'],
    amenities: ['Air conditioning 6 hours a day', 'Flybridge', 'Teak decks', 'Saloon with bar, TV and music system', 'Watermaker and solar panels', 'Underwater lights', 'Wi-Fi in Turkish waters'],
    tagline: 'Six double cabins on a classic 24-meter Bodrum gulet: room for twelve, a flybridge for sunset drinks and a price that keeps everyone smiling.', tone: 5 },
  // Added at the owner's request (Dec 2026) from the partner's brochure and listing; not an APA yacht.
  { slug: 'didi', name: 'Didi', type: 'Gulet', length: 24, built: '2010', guests: 8, cabins: 4, crew: 4, price: { eur: 2000, per: 'day' }, seasons: [2000, 2500, 3500], port: 'Bodrum', region: 'turkey',
    cabinPlan: '2 master, 1 double and 1 twin cabin, all en-suite with air conditioning and TV',
    toys: ['4.2 m Zodiac tender (60 HP)', '2 Canoes', 'Wakeboard', 'Water skis', 'Snorkeling gear'],
    amenities: ['Air conditioning throughout', 'Aft-deck dining', 'Foredeck sunbathing', 'Panoramic saloon', 'Satellite TV', 'Internet in Turkish waters'],
    tagline: 'A 24-meter Bodrum gulet with two master cabins and a contemporary finish: just right for two couples and their friends, or a family of eight.', tone: 4 },
  // Ece Yachting 2027-2028 booking update (owner's request, Dec 2026): daily rates; Rhodes or Kos start/finish only. Not APA.
  { slug: 'ece-arina', name: 'Ece Arina', type: 'Gulet', length: 24, built: '2013 / 2026', guests: 8, cabins: 4, crew: 4, price: { eur: 1850, per: 'day' }, seasons: [2150, 2450, 2750], port: 'Rhodes', region: 'greece',
    cabinPlan: '2 master, 1 double and 1 triple cabin',
    amenities: ['Freshly refitted for 2026', 'Scania 370 HP engine', 'Cruises at 8 knots', 'Greek-flagged, based in Rhodes'],
    tagline: 'A freshly refitted 24-meter gulet that sails from Rhodes or Kos: four cabins, a crew of four and the Dodecanese at your doorstep.', tone: 1 },
];
export const ebPhotos: Record<string, string[]> = {
  'dragon-fly': ['1-jpg-F0f', '2-jpg-4P5', '3-jpg-2OD', '4-jpg-yYW', '5-jpg-DTp', '6-jpg-Ayh', '7-jpg-coV', '8-jpg-3lq', '9-jpg-PEe', '10-jpg-NNq', '11-jpg-9TT', '12-jpg-44F'].map((s) => `${G}2022/10/21/goldenyachting_tekne-kiralama-dragon-fly-${s}.jpg`),
  virtuoso: [1, 2, 3, 4].map((n) => `${M}2026/11/virtuoso-gulet-${n}.jpg`),
  'aegean-schatz': ['jpg-89e', '(2)-jpg-zLU', '(1)-jpg-1T2', '(3)-jpg-cw1', '(5)-jpg-4dF', '(6)-jpg-t1R', '(4)-jpg-d06', '(7)-jpg-DRG', '(8)-jpg-i7b', '(9)-jpg-XN0', '(10)-jpg-a02', '(17)-jpg-RVh'].map((s) => `${G}2024/02/09/goldenyachting_aegean-schatz-gulet-${s}.jpg`),
  'golden-glory': [1, 2, 3, 4, 5, 8, 12, 18, 24, 30, 40, 50].map((n) => `https://www.goldenyachting.com/img/golden/glory-${String(n).padStart(2, '0')}.jpg`),
  didi: ['(1)-jpg-c8v', '(2)-jpg-748', '(3)-jpg-XUV', '(4)-jpg-W88', '(5)-jpg-988', '(6)-jpg-L0C', '(7)-jpg-fr1', '(8)-jpg-4OP', '(9)-jpg-mN0', '(10)-jpg-C80', '(11)-jpg-xHX', '(12)-jpg-dfd'].map((s) => `${G}2019/12/24/goldenyachting_gulet-didi-${s}.jpg`),
  'mar-mar': ['master-04', '11', '02', '06', '13'].map((s) => `${A}${s}-1440-960.jpg`),
  // Owner's public Drive folder (partner photos); fetched at Vercel build, skipped by reach.ts if unreachable.
  'ece-arina': ['1Ugy_A0xmRO4vscQj2Gr0mZAyfSHCONGs', '10p0UkqPLd3x8NolDb4uEG8xhseYe_Db6', '1cJIQ78lCIzuHtsAwnKqfY6xwbPQnOwK2', '1a6uhZfGr9BswsPPzhfdtapUYdqQpAoIT', '1ACKKp0UoyxZmFDg9KOaFwao7JROWuNVi', '1-cPARl1OX6Y58_Q9D1xy9Xs0goBDXMbj', '1LeudLLDZG5MZgC5N3rKBxT9GXLQzUXk4', '1YGhsG_Kvu8YpVoO9U_HXVRWs8BDJBTyA', '10cCJjRePzrMyrYjv68nNC_UGhbCzLqCS', '17D4hvIMkhSMrnZl9KUXqSQxX2nHOVh8V', '1pJWzaDhN40BJkPpNaq9j_T_4NRZ1rW6-', '1Ez7H84ly-3_HuNUz4OIhpP1jsm9ianjq'].map((id) => `https://lh3.googleusercontent.com/d/${id}=w2000`),
};
export const ebTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'dragon-fly': { tagline: 'Bodrum çıkışlı, yalnızca on misafir için otuz dokuz metre: ferah güverteleri ve güçlü motorlarıyla sakin koylara kolayca ulaşan bir gulet.', cabinPlan: '1 master, 2 çift kişilik, 2 twin kabin; hepsi banyolu' },
  virtuoso: { tagline: 'Atina’da konuşlu, ketch armalı bir gulet: Kiklad Adaları ve Saronik Körfezi’nde ağır, altın renkli haftalar için.', cabinPlan: '2 master, 3 VIP çift kişilik, 1 twin kabin' },
  'aegean-schatz': { tagline: 'İstanköy’den (Kos) kalkan bu 32 metrelik gulet, kuzeyde Patmos’tan güneyde Rodos’a kadar tüm Onikiadalar’ı elinizin altına getirir.', cabinPlan: '2 master, 2 çift kişilik, 1 twin kabin' },
  'golden-glory': { tagline: 'Klasik, 24 metrelik bir Bodrum guleti üzerinde altı çift kişilik kabin: on iki kişiye yer, gün batımı için bir flybridge ve herkesi memnun eden bir fiyat.', cabinPlan: '6 çift kişilik kabin; hepsi banyolu ve klimalı' },
  didi: { tagline: 'İki master kabini ve modern dokunuşlarıyla 24 metrelik bir Bodrum gulet’i: iki çift ve arkadaşları ya da sekiz kişilik bir aile için tam ölçüsünde.', cabinPlan: '2 master, 1 çift kişilik, 1 twin kabin; hepsi banyolu, klimalı ve TV’li' },
  'mar-mar': { tagline: 'Üç kabin, Rodos üssü ve sakin bir tempo: ada ada gezmeyi zahmetsiz kılan, altı kişilik samimi bir gulet.' },
  'ece-arina': { tagline: 'Rodos ya da İstanköy’den (Kos) kalkan, 2026 için baştan yenilenmiş 24 metrelik bir gulet: dört kabin, dört kişilik mürettebat ve kapınızın önünde Onikiadalar.', cabinPlan: '2 master, 1 çift kişilik, 1 üç kişilik kabin' },
};
