// Ametist A (Bodrum), added at the owner's request (2026-12-28). Specs, day rates and inclusions from the page they sent,
// goldenyachting.com/tr/tekneler/gulet-ametist-a. Build year and crew are not stated there. Page copy lives in boat-extra.ts, terms in terms.ts customTerms.
import type { Yacht } from './yachts';
export const ametistYachts: Yacht[] = [
  { slug: 'ametist-a', name: 'Ametist A', type: 'Gulet', length: 30, built: null, guests: 18, cabins: 9, crew: null, price: { eur: 1750, per: 'day' }, seasons: [1750, 2250, 2750], port: 'Bodrum', region: 'turkey',
    cabinPlan: '7 triple and 2 double cabins, all en-suite',
    toys: ['Tender', 'Canoe', 'Snorkeling & fishing gear', 'Board and card games'],
    amenities: ['Air conditioning in every cabin (8 hours a day)', 'Shaded aft deck with bar and dining table', 'Foredeck seating with two tables', 'Foredeck sun mattresses', 'Teak decks', 'Deck shower', 'Saloon with dining table, TV and music system', 'Internet in Turkish waters', 'Wine cooler', 'Coffee machine and ice maker', '360 HP engine'],
    tagline: 'A two-masted, 30-meter gulet from Bodrum with nine en-suite cabins, seven of them triples, and one long table on the aft deck for the whole crowd.', tone: 4 },
];
export const ametistPhotos: Record<string, string[]> = {
  // Best first; every photo checked by eye. goldenyachting_1-jpeg-3mN on the same page shows another gulet (Albatros D), so it is left out.
  'ametist-a': ['at1h-jpg-S2Z', 'at3a-jpg-eyW', 'at1a-jpg-5JX', 'at2c-jpg-78U', 'at14-jpg-zhV', 'at1g-jpg-Ua0', 'at4a-jpg-aQ9', 'at2b-jpg-jKV', 'at17a-jpg-1q9', 'at10e-jpg-2yk', 'at7-jpg-35L', 'at1c-jpg-Nqs']
    .map((n) => `https://foto.goldenyachting.com/templates/goldenyachting/uploads/2023/01/09/goldenyachting_${n}.jpg`),
};
export const ametistTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'ametist-a': { tagline: 'Bodrum çıkışlı, iki direkli, 30 metrelik bir gulet: yedisi üç kişilik, hepsi banyolu dokuz kabin ve kıç güvertede bütün grubu bir araya getiren uzun bir masa.', cabinPlan: '7 üç kişilik, 2 çift kişilik kabin; hepsi banyolu' },
};
