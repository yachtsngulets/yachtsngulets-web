// Yachts for sale (/yachts-for-sale/, /tr/satilik-tekneler/).
// OWNER RULE (2026-12-28): the yacht's name is never published. Every listing has a reference (MS-101, MS-102, ...).
// THIS REPOSITORY IS PUBLIC: never write a real name here, in a commit message, in a photo file name or in alt text.
// Photos: run `node tools/sale-photos.mjs <folder> MS-101`; it renames them, strips the metadata and keeps ten at most.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import { yachts } from './yachts';

export type SaleType = 'gulet' | 'motor' | 'sailing';
export type T2 = Record<Lang, string>;
export interface SaleYacht {
  ref: string; type: SaleType; status: 'available' | 'under-offer' | 'sold';
  port: T2; // where she can be viewed
  length: number; beam?: number; draft?: number;
  built?: number; refit?: number;
  cabins: number; guests?: number; crew?: number; baths?: number;
  hull?: T2; engines?: T2; generators?: T2; cruise?: number; max?: number; fuel?: number; water?: number;
  flag?: T2; use?: T2; // e.g. commercial charter licence or private use
  eur?: number; vat?: T2; // no price = price on request; vat says only whether VAT is paid, never a rate
  lede: T2; story: Record<Lang, string[]>; points: Record<Lang, string[]>;
  kit?: Record<Lang, [string, string[]][]>;
  sample?: boolean;
}

/** Real listings. The URL is built from type, port, length and ref: once live, a change to those needs a 301 in vercel.json. */
const listings: SaleYacht[] = [];

// Layout samples: only on Vercel preview builds (noindex) or with SALE_SAMPLES=true. Never on the live site.
const showSamples = process.env.VERCEL_ENV === 'preview' || process.env.SALE_SAMPLES === 'true';
const sampleStory = {
  en: ['This text shows where the yacht’s own story goes: how she was built, how she has been used and what sets her apart from others of her size.', 'A second paragraph covers her condition: the latest refit, engine hours, what has been renewed and what a buyer should budget for next.'],
  tr: ['Bu metin, teknenin kendi hikâyesinin yerini gösterir: nasıl inşa edildi, nasıl kullanıldı ve aynı boydaki teknelerden farkı ne.', 'İkinci paragraf durumunu anlatır: son yenileme, motor saatleri, nelerin değiştiği ve alıcının önümüzdeki dönem için neyi hesaba katması gerektiği.'],
};
const samplePoints = {
  en: ['The strongest selling point goes first', 'Recent refit work, with the year', 'Cabin layout and bathrooms', 'What is included in the sale'],
  tr: ['En güçlü satış noktası ilk sırada', 'Son yenileme işleri ve yılı', 'Kabin düzeni ve banyolar', 'Satışa dahil olanlar'],
};
const sampleKit: SaleYacht['kit'] = {
  en: [['Navigation', ['Radar', 'Chart plotter', 'Autopilot', 'VHF']], ['Comfort', ['Air conditioning', 'Watermaker', 'Ice maker']], ['On deck', ['Tender with outboard', 'Awnings', 'Sun loungers']]],
  tr: [['Seyir', ['Radar', 'Chart plotter', 'Otopilot', 'VHF']], ['Konfor', ['Klima', 'Su yapıcı', 'Buz makinesi']], ['Güverte', ['Motorlu servis botu', 'Tenteler', 'Şezlonglar']]],
};
const common = { story: sampleStory, points: samplePoints, kit: sampleKit, sample: true };
const samples: SaleYacht[] = [
  { ...common, ref: 'MS-901', type: 'gulet', status: 'available', port: { en: 'Bodrum', tr: 'Bodrum' }, length: 28, beam: 7.2, draft: 3, built: 2015, refit: 2024, cabins: 6, guests: 12, crew: 4, baths: 6,
    hull: { en: 'Laminated wood', tr: 'Lamine ahşap' }, engines: { en: '2 × 400 hp', tr: '2 × 400 hp' }, generators: { en: '2', tr: '2' }, cruise: 10, max: 12, fuel: 6000, water: 10000,
    flag: { en: 'Turkish', tr: 'Türk' }, use: { en: 'Commercial charter', tr: 'Ticari kiralama' }, eur: 1250000, vat: { en: 'VAT status on request', tr: 'KDV durumu için sorunuz' },
    lede: { en: 'Sample listing: one sentence that says who this gulet suits and why.', tr: 'Örnek ilan: bu guletin kime, neden uygun olduğunu anlatan tek cümle.' } },
  { ...common, ref: 'MS-902', type: 'gulet', status: 'under-offer', port: { en: 'Göcek', tr: 'Göcek' }, length: 24, built: 2009, refit: 2022, cabins: 4, guests: 8, crew: 3,
    lede: { en: 'Sample listing: shown as under offer, with the price on request.', tr: 'Örnek ilan: opsiyonlu ve fiyatı sorulan bir teknenin görünümü.' } },
  { ...common, ref: 'MS-903', type: 'motor', status: 'available', port: { en: 'Marmaris', tr: 'Marmaris' }, length: 26, beam: 6.3, built: 2018, cabins: 4, guests: 8, crew: 3,
    hull: { en: 'GRP', tr: 'CTP (fiberglas)' }, engines: { en: '2 × 1,400 hp', tr: '2 × 1.400 hp' }, cruise: 20, max: 26, eur: 2400000,
    lede: { en: 'Sample listing: one sentence on speed, space and who she suits.', tr: 'Örnek ilan: hız, alan ve kime uygun olduğu üzerine tek cümle.' } },
  { ...common, ref: 'MS-904', type: 'sailing', status: 'sold', port: { en: 'Fethiye', tr: 'Fethiye' }, length: 18, built: 2012, cabins: 3, guests: 6,
    hull: { en: 'GRP', tr: 'CTP (fiberglas)' }, eur: 480000,
    lede: { en: 'Sample listing: how a yacht looks once she is sold.', tr: 'Örnek ilan: satılmış bir teknenin görünümü.' } },
];

const order = { available: 0, 'under-offer': 1, sold: 2 };
export const saleYachts = [...listings, ...(showSamples ? samples : [])].sort((a, b) => order[a.status] - order[b.status]);

/** One sample listing on the live site, so the owner can see the layout there: noindex, and left out of the menu, lists and sitemaps. */
export const demoListing = samples[0];
export const demoSlug: T2 = { en: 'sample-listing', tr: 'ornek-ilan' };

// Names stay out: stop the build if a listing mentions a yacht from our charter fleet.
for (const s of listings) {
  const text = JSON.stringify(s);
  const hit = yachts.find((y) => y.name.length > 3 && new RegExp(`(^|[^\\p{L}])${y.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}]|$)`, 'u').test(text));
  if (hit) throw new Error(`[sale] ${s.ref} contains the name of a charter yacht. Names are never published on sale pages.`);
  if (!/^MS-\d{3}$/.test(s.ref)) throw new Error(`[sale] bad reference ${s.ref}`);
}

// Photos: src/assets/sale/ms101-01.jpg ... ms101-10.jpg. The first one is the cover.
export const MAX_PHOTOS = 10;
const files = import.meta.glob<ImageMetadata>('../assets/sale/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const refKey = (ref: string) => ref.toLowerCase().replace('-', '');
const W = 'https://miryaguletcharter.com/wp-content/uploads/';
const scenery = ['2023/01/gocek1.jpg', '2025/12/turkey-destination.jpg', '2022/12/Rhodes-Island.jpg'].map((p) => W + p);
export function salePhotos(s: SaleYacht): (ImageMetadata | string)[] {
  if (s.sample) { const k = Number(s.ref.slice(-1)) % 3; return Array.from({ length: 6 }, (_, i) => scenery[(i + k) % 3]); }
  return Object.keys(files).filter((f) => f.split('/').pop()!.startsWith(`${refKey(s.ref)}-`)).sort().slice(0, MAX_PHOTOS).map((f) => files[f]);
}

export const saleTypes: Record<SaleType, { slug: T2; one: T2; many: T2; url: T2 }> = {
  gulet: { slug: { en: 'gulets', tr: 'guletler' }, one: { en: 'Gulet', tr: 'Gulet' }, many: { en: 'Gulets for sale', tr: 'Satılık guletler' }, url: { en: 'gulet-for-sale', tr: 'satilik-gulet' } },
  motor: { slug: { en: 'motor-yachts', tr: 'motor-yatlar' }, one: { en: 'Motor yacht', tr: 'Motor yat' }, many: { en: 'Motor yachts for sale', tr: 'Satılık motor yatlar' }, url: { en: 'motor-yacht-for-sale', tr: 'satilik-motor-yat' } },
  sailing: { slug: { en: 'sailing-yachts', tr: 'yelkenli-yatlar' }, one: { en: 'Sailing yacht', tr: 'Yelkenli yat' }, many: { en: 'Sailing yachts for sale', tr: 'Satılık yelkenli yatlar' }, url: { en: 'sailing-yacht-for-sale', tr: 'satilik-yelkenli-yat' } },
};
/** Types with at least one yacht. The others have a page too, but it is noindex and nothing links to it, so Google never sees an empty category. */
export const liveTypes = (Object.keys(saleTypes) as SaleType[]).filter((t) => saleYachts.some((s) => s.type === t));

export const saleHub: T2 = { en: '/yachts-for-sale/', tr: '/tr/satilik-tekneler/' };
const ascii = (s: string) => s.toLowerCase().replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
export const saleSlug = (s: SaleYacht, lang: Lang) => `${saleTypes[s.type].url[lang]}-${ascii(s.port[lang])}-${Math.round(s.length)}m-${refKey(s.ref)}`;
export const saleUrl = (s: SaleYacht, lang: Lang) => `${saleHub[lang]}${saleSlug(s, lang)}/`;
export const typeUrl = (t: SaleType, lang: Lang) => `${saleHub[lang]}${saleTypes[t].slug[lang]}/`;
/** EN/TR pairs for the language switch and hreflang. */
export const salePairs: [string, string][] = [
  [saleHub.en, saleHub.tr],
  [`${saleHub.en}${demoSlug.en}/`, `${saleHub.tr}${demoSlug.tr}/`],
  ...(Object.keys(saleTypes) as SaleType[]).map((t) => [typeUrl(t, 'en'), typeUrl(t, 'tr')] as [string, string]),
  ...saleYachts.map((s) => [saleUrl(s, 'en'), saleUrl(s, 'tr')] as [string, string]),
];
export const num = (n: number, lang: Lang) => n.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US');
