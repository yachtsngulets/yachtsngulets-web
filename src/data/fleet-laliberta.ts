// La Liberta (Marmaris), a gulet added at the owner's request (2027-01-01). Equipment, engines and photos from the yacht's own site,
// lalibertayachting.com; length, beam, crew and cabin layout from broker listings that agree with each other.
// price null: no current rate confirmed yet, so the page says "on request". Page copy lives in boat-extra-laliberta.ts.
import type { Yacht } from './yachts';
const up = 'https://lalibertayachting.com/wp-content/uploads/2025/06/';
export const libertaYachts: Yacht[] = [
  { slug: 'la-liberta', name: 'La Liberta', type: 'Gulet', length: 24, built: '2023', guests: 12, cabins: 6, crew: 5, price: null, port: 'Marmaris', region: 'turkey',
    cabinPlan: '2 master, 3 double and 1 triple cabin, all en-suite',
    toys: ['Jet ski', 'Seabob', 'Paddleboard', 'Canoe', 'Snorkeling gear', 'Tender'],
    amenities: ['Air conditioning in every cabin', 'Shaded aft deck with bar and dining table', 'Flybridge with tables and sofas', 'Foredeck sun mattresses', 'Foredeck seating under an awning', 'Outdoor cinema setup', 'Children’s play area', 'PlayStation', 'Barbecue', 'Ice maker', 'Deck shower', 'Wi-Fi', 'Watermaker', 'Solar panels', '7.5 m beam', 'Twin 350 HP Baudouin engines', 'Cruises at up to 10 knots'],
    tagline: 'A 2023-built gulet from Marmaris with six en-suite cabins for twelve, a bar on the aft deck and movie nights under the stars.', tone: 1 },
];
export const libertaPhotos: Record<string, string[]> = {
  // Best first; every photo checked by eye.
  'la-liberta': ['laliberta-tekne-33', '06082025_150627', '06082025_151533', 'laliberta-tekne-16', '06082025_151747', '06082025_151218', 'laliberta-tekne-1', '06082025_151624', '06082025_152128-1', 'laliberta-tekne-13', '06082025_152054', 'laliberta-tekne-9'].map((n) => `${up}${n}-scaled.jpg`),
};
export const libertaTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  'la-liberta': { tagline: 'Marmaris çıkışlı, 2023 yapımı bir gulet: on iki kişiye hepsi banyolu altı kabin, kıç güvertede bar ve yıldızların altında sinema geceleri.', cabinPlan: '2 master, 3 çift kişilik, 1 üç kişilik kabin; hepsi banyolu' },
};
