// Ubi Bene (Marmaris): a luxury sailing yacht, NOT a gulet (owner, 2026-12-23). Added at the owner's request (2026-12-23). Specs and day rates from
// mukayachting.com/yat/ubi-bene (owner, 2026-12-23: Muka's data is right and the rates hold for 2027). Terms: the yacht's
// own APA terms sent by the owner (2026-12-23), 15%: food, drinks, ports outside Marmaris, extra fuel. No meal prices. Page copy lives in boat-extra.ts, terms in terms.ts customTerms.
import type { Yacht } from './yachts';
export const ubiYachts: Yacht[] = [
  { slug: 'ubi-bene', name: 'Ubi Bene', type: 'Sailing Yacht', length: 44, built: '2009 / 2025', guests: 12, cabins: 5, crew: 7, price: { eur: 6000, per: 'day' }, seasons: [6000, 6500, 7000], port: 'Marmaris', region: 'turkey',
    cabinPlan: '1 master, 2 VIP double and 2 triple cabins, all en-suite',
    toys: ['Jet ski', 'Seabob', 'Water skis', 'Ringo', '2 Kayaks', 'Paddleboard', 'Snorkeling & fishing gear', 'Tender'],
    amenities: ['24-hour air conditioning', 'Refitted in 2025', 'High-end sailing rig on two masts', 'Shaded aft deck with two dining tables', 'Foredeck sun mattresses', 'Saloon with bar and dining table', 'Wine cooler', 'Coffee machine and ice maker', 'Hi-fi sound system', 'Safe', 'Internet access', 'Cruises at 10 knots, up to 13'],
    tagline: 'Forty-four meters, two tall masts and a high-end sailing rig: an elegant black-hulled luxury sailing yacht from Marmaris, with seven crew for twelve guests.', tone: 1 },
];
// Photos from Muka Yachting's site (owner's go-ahead, 2026-12-23). File names there often do not match the picture, so every
// photo has its own alt text in boat-extra.ts.
export const ubiPhotos: Record<string, string[]> = {
  'ubi-bene': [
    'deck-teak-flooring',
    'sailing-yacht-black-hull-profile',
    'deck-relaxation-area',
    'twin-cabin-single-beds',
    'corridor-cabin-access',
    'yacht-bow-deck-sunbathing',
    'vip-cabin-double-bed',
    'gulet-aft-deck-lounge',
    'salon-interior-luxury',
    'stateroom-luxury-accommodation',
    'gulet-aerial-drone-view-mediterranean',
    'salon-seating-area',
  ].map((n) => `https://www.mukayachting.com/images/ubi-bene-web/ubi-bene-${n}.jpg`),
};
export const ubiTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'ubi-bene': { tagline: 'Kırk dört metre, iki uzun direk ve üst düzey yelken donanımı: Marmaris çıkışlı, siyah gövdeli, zarif bir lüks yelkenli yat. On iki misafire yedi kişilik mürettebat.', cabinPlan: '1 master, 2 VIP çift kişilik, 2 üç kişilik kabin; hepsi banyolu' },
};
