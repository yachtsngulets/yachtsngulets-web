// Sanda Yachting gulets added at the owner's request (Dec 2026). Specs from the partner's website and service
// brochures; daily rates from the partner's price list (May/Oct, Jun/Sep, Jul/Aug). Not APA: gulet terms apply.
import type { Yacht } from './yachts';
const S = 'https://sandayachting.com/wp-content/uploads/2026/02/';
const shared = {
  toys: ['Tender', 'Sea canoe', 'Snorkeling gear', 'Fishing gear'],
};
export const sandaYachts: Yacht[] = [
  { slug: 'turquoise-seas', name: 'Turquoise Seas', type: 'Gulet', length: 26, built: '1997 / 2021', guests: 16, cabins: 8, crew: 4, price: { eur: 1500, per: 'day' }, seasons: [1500, 2100, 2600], port: 'Marmaris', region: 'turkey',
    cabinPlan: '8 double and twin cabins, all en-suite with shower and air conditioning', ...shared,
    amenities: ['Air conditioning in every cabin (8 hours a day)', 'Refitted in 2021', 'Bar and music system', 'Wi-Fi', 'Sunbeds and beach towels', 'Barbecue, ice maker and dishwasher in the galley', '500 HP MAN engine'],
    tagline: 'Eight cabins and a 2021 refit on a 26-meter Marmaris gulet: the easy answer for a big family reunion or a group of friends sailing together.', tone: 2 },
  { slug: 'sanda-life', name: 'Sanda Life', type: 'Gulet', length: 25, built: '1997 / 2013', guests: 16, cabins: 8, crew: 4, price: { eur: 1300, per: 'day' }, seasons: [1300, 1950, 2300], port: 'Marmaris', region: 'turkey',
    cabinPlan: '4 double and 4 twin cabins, all en-suite with shower and air conditioning', ...shared,
    amenities: ['Air conditioning in every cabin (8 hours a day)', 'Bar and music system', 'Wi-Fi', 'Beach towels', 'Barbecue, ice maker and dishwasher in the galley', '460 HP Iveco engine'],
    tagline: 'A 25-meter gulet with eight en-suite cabins, sailing from Marmaris: room for sixteen at one of the friendliest prices on the coast.', tone: 5 },
];
export const sandaPhotos: Record<string, string[]> = {
  'turquoise-seas': Array.from({ length: 12 }, (_, i) => `${S}Turquoise_Seas_${i + 1}.webp`),
  'sanda-life': Array.from({ length: 12 }, (_, i) => `${S}Sanda_Life_${i + 1}.webp`),
};
export const sandaTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'turquoise-seas': { tagline: '26 metrelik Marmaris guletinde sekiz kabin ve 2021 yenilemesi: kalabalık bir aile buluşması ya da birlikte denize açılan bir arkadaş grubu için en kolay seçim.', cabinPlan: 'Çift ve twin kabinler, toplam 8; hepsinde duşlu banyo ve klima' },
  'sanda-life': { tagline: 'Marmaris çıkışlı, banyolu sekiz kabinli 25 metrelik bir gulet: on altı kişiye kıyının en dostane fiyatlarından biriyle yer.', cabinPlan: '4 çift ve 4 twin kabin; hepsinde duşlu banyo ve klima' },
};
