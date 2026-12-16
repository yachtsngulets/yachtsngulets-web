// Barbaros Yachting motor yacht added at the owner's request (Dec 2026). Specs and 2027 nightly rates from the
// partner's listing (Apr-May/Oct-Nov, Jun/Sep, Jul-Aug). The listing quotes a 30% APA on top of the charter fee.
import type { Yacht } from './yachts';
const B = 'https://firebasestorage.googleapis.com/v0/b/barbaros-europe-west4/o/images%2Fyachts%2F7%2F';
export const barbarosYachts: Yacht[] = [
  { slug: 'puravida', name: 'Puravida', type: 'Motor Yacht', length: 18.5, built: '2025', guests: 4, cabins: 2, crew: 2, price: { eur: 3000, per: 'day' }, seasons: [3000, 3500, 3750], port: 'Bodrum', region: 'turkey',
    cabinPlan: '1 master and 1 double cabin, both en-suite with air conditioning',
    toys: ['Snorkeling gear', 'Fishing gear'],
    amenities: ['Built in 2025', 'Twin Volvo Penta D8 engines (1,200 HP)', 'Cruises at 15 knots, up to 25', 'Burmese teak decks', 'Swim platform', 'Air conditioning', 'Ice maker', 'Deck sound system', 'Smart TV', 'Wi-Fi', 'Laundry', 'Up to 8 guests on day charters'],
    tagline: 'A brand-new 18.5-meter motor yacht out of Bodrum: two en-suite cabins, a teak deck and 25 knots on tap, made for couples who would rather be at the next bay than on the way there.', tone: 1 },
];
export const barbarosPhotos: Record<string, string[]> = {
  puravida: ['1767006966090_Ext5', '1767006959411_Ext1', '1767006930752_2', '1767006945543_10', '1767006940771_7', '1767006962356_Ext3', '1767006960831_Ext2', '1767006964506_Ext4', '1767006928322_1', '1767006932819_3', '1767006938677_6', '1767006934824_4'].map((s) => `${B}${s}_1600.webp?alt=media`),
};
export const barbarosTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  puravida: { tagline: 'Bodrum çıkışlı, yepyeni 18,5 metrelik bir motoryat: banyolu iki kabin, tik güverte ve 25 knot hız; yolda değil bir sonraki koyda olmak isteyen çiftler için.', cabinPlan: '1 master ve 1 çift kişilik kabin; ikisinde de banyo ve klima' },
};
