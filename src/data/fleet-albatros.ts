// Albatros Explorer (Fethiye), a trawler added at the owner's request (2026-12-27). Specs, 2027 day rates and inclusions from
// the page they sent, albatrosyachting.com/yat/trawler-albatros-explorer. Page copy lives in boat-extra.ts, terms in terms.ts customTerms.
import type { Yacht } from './yachts';
export const albatrosYachts: Yacht[] = [
  { slug: 'albatros-explorer', name: 'Albatros Explorer', type: 'Trawler', length: 23, built: '2023', guests: 12, cabins: 6, crew: 4, price: { eur: 2700, per: 'day' }, april: 2700, seasons: [3200, 3750, 4500], port: 'Fethiye', region: 'turkey',
    cabinPlan: '1 master, 4 double and 1 twin cabin, all en-suite',
    toys: ['Zodiac tender', 'Canoe', 'Paddleboard', 'Snorkeling & fishing gear'],
    amenities: ['Air conditioning in every cabin', 'Upper deck with sofas, sun loungers and a bar', 'Aft deck table for the whole group', 'Saloon with satellite TV and an American bar', 'Music system', 'Wi-Fi', 'Coffee machine and ice maker', 'Backgammon, okey and card games', 'Twin 400 HP engines', 'Cruises at 10 knots'],
    tagline: 'A 2023 trawler from Fethiye that fits six en-suite cabins into twenty-three meters, with a sun deck up top and a crew of four.', tone: 2 },
];
export const albatrosPhotos: Record<string, string[]> = {
  'albatros-explorer': [
    // Best first; every photo checked by eye. Photos with the operator's watermark left out.
    '6b2b7683aa6b8-1798010499', '6abe597979e6f_1790859641', '6abe597a094e2_1790859642', '6abe597c3b580_1790859644', '6abe5981ea0cc_1790859649', '6b2b76a737130-1798010535', '6abe59801f8e1_1790859648', '6abe59835426f_1790859651', '6abe5985b360e_1790859653', '6abe597dc02b8_1790859645', '6abe597ad5af9_1790859642', '6abe597647887_1790859638',
  ].map((n) => `https://www.albatrosyachting.com/storage/images/fleet/${n}_fleet.jpg`),
};
export const albatrosTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'albatros-explorer': { tagline: 'Fethiye çıkışlı, 2023 yapımı bir trawler: yirmi üç metrede hepsi banyolu altı kabin, üst katta güneşlenme güvertesi ve dört kişilik mürettebat.', cabinPlan: '1 master, 4 çift kişilik, 1 twin kabin; hepsi banyolu' },
};
