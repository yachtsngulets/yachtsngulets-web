// Remzi Yılmaz (Marmaris) added at the owner's request (2026-12-22). Specs, weekly rates and photos from the owner's
// own site, ebluecruise.com/all-boats/remzi-yilmaz. 30% APA (owner's 2027 fleet sheet, 2026-12-23), see terms.ts customTerms. Page copy lives in boat-extra.ts.
import type { Yacht } from './yachts';
export const remziYachts: Yacht[] = [
  { slug: 'remzi-yilmaz', name: 'Remzi Yılmaz', type: 'Gulet', length: 27, built: '2012 / 2025', guests: 12, cabins: 6, crew: 4, price: { eur: 14000, per: 'week' }, seasons: [14000, 17500, 21000], port: 'Marmaris', region: 'turkey',
    cabinPlan: '1 master, 4 double and 1 twin cabin, all en-suite',
    toys: ['Paddleboard', 'Towable ring', 'Water skis', 'Snorkeling & fishing gear'],
    amenities: ['Air conditioning in every cabin (20 to 24 hours a day)', 'Aft-deck dining', 'Bow seating area', 'Sun mattresses under a folding awning', 'Coffee bar in the saloon', 'Satellite TV', 'Internet in Turkish waters', 'Solar panels', 'Cruises at 9 knots'],
    tagline: 'A navy-hulled, two-masted gulet from Marmaris with six en-suite cabins, refitted in 2025: room for twelve without the price tag of a much larger yacht.', tone: 2 },
];
export const remziPhotos: Record<string, string[]> = {
  'remzi-yilmaz': ['01', '08', '22', '13', '06', '17', '23', '25', '27', '03', '15', '30'].map((n) => `https://ebluecruise.com/yachts/remzi-yilmaz/remzi-yilmaz-gulet-marmaris-${n}.webp`),
};
export const remziTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'remzi-yilmaz': { tagline: 'Marmaris çıkışlı, lacivert gövdeli, çift direkli ve 2025’te yenilenmiş bir gulet: hepsi banyolu altı kabinde on iki kişiye yer, çok daha büyük bir yatın fiyatını ödemeden.', cabinPlan: '1 master, 4 çift kişilik, 1 twin kabin; hepsi banyolu' },
};
