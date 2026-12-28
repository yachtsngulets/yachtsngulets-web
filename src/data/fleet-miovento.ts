// Mio Vento (Marmaris) added at the owner's request (2026-12-22). Specs, day rates, inclusions and photos from the
// yacht's own site, mioventogulet.com, except that every cabin is en-suite (owner, 2026-12-28). 30% APA (owner's 2027 fleet sheet, 2026-12-23). Page copy lives in boat-extra.ts, terms in terms.ts customTerms.
import type { Yacht } from './yachts';
const V = 'https://mioventogulet.com/';
export const mioYachts: Yacht[] = [
  { slug: 'mio-vento', name: 'Mio Vento', type: 'Gulet', length: 26, built: '2003 / 2025', guests: 8, cabins: 4, crew: 5, price: { eur: 2000, per: 'day' }, seasons: [2000, 2500, 3000], port: 'Marmaris', region: 'turkey',
    cabinPlan: '2 master cabins and 2 guest cabins, all with en-suite bathroom and toilet',
    toys: ['Zodiac tender', 'Water skis', 'Paddleboard', 'Snorkeling gear', 'Fishing gear'],
    amenities: ['Air conditioning in every cabin', 'Refitted in 2025', 'Shaded aft deck with bar and dining table', 'Foredeck sun mattresses', 'TV with Netflix', 'Hi-fi sound system', 'Baby cot on request', '350 HP engine', 'Cruises at 10 knots'],
    tagline: 'A red-hulled, two-masted gulet out of Marmaris, refitted in 2025: four cabins, eight guests and a crew of five to look after them.', tone: 3 },
];
export const mioPhotos: Record<string, string[]> = {
  'mio-vento': [
    'assets/gallery3-3HUAGSc1.webp', 'assets/gallery4-ppd9vptS.webp', 'cabin/mio-vento-gulet-master-cabin-luxury-suite.webp', 'assets/gallery2-3xjXpniT.webp',
    'assets/gallery8-CVzQ_8Bg.webp', 'cabin/mio-vento-gulet-stateroom-luxury-interior.webp', 'assets/gallery16-BGCsLuNA.webp', 'cabin/mio-vento-gulet-twin-cabin-suite-luxury.webp',
    'cabin/mio-vento-gulet-cabin-bathroom-ensuite-shower.webp', 'assets/gallery9-3gyj48az.webp', 'assets/gallery5-DYcALYoe.webp', 'assets/gallery14-BIaVSpss.webp',
  ].map((p) => V + p),
};
export const mioTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'mio-vento': { tagline: 'Marmaris çıkışlı, kırmızı gövdeli, çift direkli ve 2025’te yenilenmiş bir gulet: dört kabin, sekiz misafir ve onlarla ilgilenen beş kişilik mürettebat.', cabinPlan: '2 master ve 2 misafir kabini; hepsinde banyo ve tuvalet' },
};
