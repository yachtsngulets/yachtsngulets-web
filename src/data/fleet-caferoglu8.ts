// Caferoglu 8 (Marmaris), a gulet added at the owner's request (2026-12-28). Photos and specs: maviyolculuk.org/tr/Yat/marmaris/gulet/caferoglu-8;
// 2027 day rates and inclusions: guletbookers.com/gulet-caferoglu-8. Page copy lives in boat-extra.ts, terms in terms.ts customTerms.
import type { Yacht } from './yachts';
export const caferoglu8Yachts: Yacht[] = [
  { slug: 'caferoglu-8', name: 'Caferoglu 8', type: 'Gulet', length: 35, built: '2006 / 2020', guests: 16, cabins: 8, crew: 4, price: { eur: 1750, per: 'day' }, seasons: [1750, 2000, 2600], port: 'Marmaris', region: 'turkey',
    cabinPlan: '2 master, 4 double and 2 twin cabins',
    toys: ['Canoe', 'Snorkeling & fishing gear'],
    amenities: ['Air conditioning 4 to 6 hours a day', 'Dining tables on the aft deck, on the foredeck and in the saloon', 'Upper deck with sun mattresses', 'Teak decks', 'Saloon with a bar', 'Wi-Fi', 'Music system', 'Ice maker', 'Hair dryer', 'Dishwasher and washing machine', 'Backgammon, okey and card games', 'Twin 440 HP MAN engines', 'Cruises at 8 knots'],
    tagline: 'A 35-meter wooden gulet from Marmaris with eight cabins for sixteen, and three separate tables big enough to argue over where dinner should be.', tone: 2 },
];
export const caferoglu8Photos: Record<string, string[]> = {
  'caferoglu-8': [
    // Best first; every photo checked by eye. Left out: 03 (anchor winch), 05 (same table as 06), 14 (toilet).
    '01-m8004s-caferoğlu-8-maviyolculuk.org', '07-m8004s-caferoğlu-8-maviyolculuk.org-ön-güverte-yemek-masası', '09-m8004s-caferoğlu-8-maviyolculuk.org-salon-2', '12-m8004s-caferoğlu-8-maviyolculuk.org-vip-kabin',
    '06-m8004s-caferoğlu-8-maviyolculuk.org-yemek-masası', '02-m8004s-caferoğlu-8-maviyolculuk.org', '11-m8004s-caferoğlu-8-maviyolculuk.org-double', '13-m8004s-caferoğlu-8-maviyolculuk.org-twin-kabin',
    '04-m8004s-caferoğlu-8-maviyolculuk.org-üst-güverte', '08-m8004s-caferoğlu-8-maviyolculuk.org-salon', '10-m8004s-caferoğlu-8-maviyolculuk.org-master-kabin', '15-m8004s-caferoğlu-8-maviyolculuk.org-banyo-2',
  ].map((n) => `https://maviyolculuk.org/uploads/images/yacht-images/${encodeURIComponent(n)}.webp`),
};
export const caferoglu8Tr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'caferoglu-8': { tagline: 'Marmaris çıkışlı 35 metrelik ahşap gulet: on altı kişiye sekiz kabin, kıçta, başta ve salonda üç ayrı yemek masası.', cabinPlan: '2 master, 4 çift kişilik, 2 twin kabin' },
};
