// Ruzanna 1 (Fethiye), a trawler added at the owner's request (2026-12-30). Specs, 2027 day rates, inclusions and photos from
// the page they sent, their own miryaguletcharter.com/trawler-ruzanna-1. Page copy lives in boat-extra.ts, terms in terms.ts customTerms.
import type { Yacht } from './yachts';
export const ruzannaYachts: Yacht[] = [
  { slug: 'ruzanna-1', name: 'Ruzanna 1', type: 'Trawler', length: 20, built: '2017 / 2023', guests: 6, cabins: 3, crew: 3, price: { eur: 1250, per: 'day' }, april: 1250, seasons: [1250, 1500, 1750], port: 'Fethiye', region: 'turkey', turkeyOnly: true,
    cabinPlan: '3 double cabins, all en-suite',
    toys: ['Service tender', 'Single canoe', 'Paddleboard', 'Snorkeling & fishing gear'],
    amenities: ['Air conditioning in every cabin (4 to 6 hours a day)', 'Upper deck with sun mattresses, armchairs and deckchairs', 'Shaded aft deck with a dining table', 'Foredeck seating under an awning', 'Swim ladder and deck shower', 'TV in every cabin', 'Saloon with a corner sofa and satellite TV', 'Bluetooth music system', 'Wi-Fi in Turkish waters', 'Dishwasher and ice maker', 'Watermaker', 'Solar panels', 'Cruises at 10 knots'],
    tagline: 'A 20-meter trawler from Fethiye for six: three en-suite double cabins, a crew of three and an upper deck you will not want to leave.', tone: 4 },
];
export const ruzannaPhotos: Record<string, string[]> = {
  // Best first; every photo checked by eye.
  'ruzanna-1': ['01', '03', '02', '08', '04', '05', '10', '13', '09', '12', '14', '06'].map((n) => `https://miryaguletcharter.com/wp-content/uploads/2026/12/trawler-ruzanna-1-${n}.webp`),
};
export const ruzannaTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'ruzanna-1': { tagline: 'Fethiye çıkışlı, altı kişilik 20 metrelik bir trawler: hepsi banyolu üç çift kişilik kabin, üç kişilik mürettebat ve inmek istemeyeceğiniz bir üst güverte.', cabinPlan: '3 çift kişilik kabin, hepsi banyolu' },
};
