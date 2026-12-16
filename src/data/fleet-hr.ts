// Croatian partner yachts (added Dec 2026 at the owner's request). Specs from the owner's brochure and 2027 price list.
import type { Yacht } from './yachts';
const D = 'https://www.dropbox.com/scl/fo/bum3fiqn2vu2nphj9hxmg/';
const K = '?rlkey=h4jg834tuapo7g3qk9yprjaor&raw=1';

export const hrYachts: Yacht[] = [
  { slug: 'tango', name: 'Tango', type: 'Gulet', length: 28, built: null, guests: 12, cabins: 6, crew: 3, price: { eur: 16700, per: 'week' }, seasons: [16700, 18500, 20400], port: 'Split', region: 'croatia',
    cabinPlan: '6 en-suite doubles with French beds, plus an optional twin',
    toys: ['4.3 m tender (40 HP)', '2 Paddleboards', '2 Canoes', 'Water skis', 'Wakeboard', 'Ringo', 'Snorkeling & fishing gear', 'Banana and jet ski on request'],
    amenities: ['Air conditioning in every cabin and the saloon', 'Wi-Fi on board', 'Teak decks', '16 sun mattresses', 'Dining for up to 16', 'Cruises at 10 knots'],
    tagline: 'A twelve-guest gulet out of Split with six en-suite doubles: an easygoing, well-priced way to see Hvar, Vis and the Dalmatian islands.', tone: 2 },
];
export const hrPhotos: Record<string, string[]> = {
  tango: [
    'AFrolE5WlnzW86hYfVUgzLE/009a_Gulet%20TANGO_side%202000.jpg', 'AJfYlkASj9U4YL9LYes-sFY/0011_Gulet%20TANGO_front_2000.jpg',
    'ADiiGnhimClWpOPXrBJaFj8/014_Gulet%20TANGO_sun%20deck_2000.jpg', 'AB4FRbhHi9a1AJ-FmlC5xl0/018_deck%20dining_2000.jpg',
    'AIqbAeZ62P75mKzSx5mgJdo/0012_Gulet%20TANGO_sun%20matresses%202000.jpg', 'AEupsspuuoEFlvhHHpG4YGE/0010a_Gulet%20TANGO_sups%202000.jpg',
    'APfbN_M5Ps1R7U2kuDGGYMw/013_bow_2000.jpg', 'ANi9F2AFbZ2DFH9lpjcN6TM/020_Gulet%20TANGO_salon_2000.jpg',
    'AFvBa2_luqKcwBsat9TtlRs/032_Gulet%20TANGO_cabin_2000.jpg', 'AE2DFqOn8-sqcLPVb8J3PcU/033_Gulet%20TANGO_cabin_2000.jpg',
    'ANz6yeRMFRnk3gz8nxPtflw/038_Gulet%20TANGO_cabin_2000.jpg', 'AKIgX5a-WdE-6KdYiJg_2Ks/042_Gulet%20TANGO_toilet-shower_2000.jpg',
  ].map((p) => D + p + K),
};
export const hrTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  tango: { tagline: 'Split çıkışlı, altı banyolu çift kişilik kabiniyle on iki misafirlik bir gulet: Hvar, Vis ve Dalmaçya adalarını görmenin rahat ve uygun fiyatlı yolu.', cabinPlan: '6 banyolu çift kişilik kabin (Fransız yatak), istenirse ek twin kabin' },
};
