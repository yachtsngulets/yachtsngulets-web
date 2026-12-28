// English (default, no prefix) and Turkish (/tr/). Turkish URLs keep the old site's Turkish slugs.
import type { Yacht } from './data/yachts';
import { routes, routePath } from './data/routes';
import { legacyFaqs, faqCats } from './data/faq-legacy';
import { salePairs } from './data/sale';
export type Lang = 'en' | 'tr';

// EN path -> TR path for every page that exists in both languages.
const pairs: [string, string][] = [
  ['/', '/tr/'],
  ['/boat-category/luxury-yachts/', '/tr/boat-category/luks-yatlar/'],
  ['/boat-category/gulets/', '/tr/boat-category/guletler/'],
  ['/boat-category/motor-yachts/', '/tr/boat-category/motor-yatlar/'],
  ['/routes/', '/tr/rotalar/'],
  ['/request-a-quote/', '/tr/teklif-isteyin/'],
  ['/thank-you/', '/tr/tesekkurler/'],
  ['/turkey/', '/tr/turkiye-destinasyonu/'],
  ['/blue-cruise-bodrum/', '/tr/bodrum-baslangicli-mavi-yolculuk-turlari/'],
  ['/blue-cruise-marmaris/', '/tr/marmaris-baslangicli-mavi-tur/'],
  ['/blue-cruise-gocek/', '/tr/gocek-fethiye-mavi-yolculuk/'],
  ['/greece/', '/tr/yunanistan-destinasyonu/'],
  ['/croatia/', '/tr/hirvatistan-destinasyonu/'],
  ['/italy/', '/tr/italya-destinasyonu/'],
  ['/contact-us/', '/tr/bize-ulasin/'],
  ['/about-us/', '/tr/hakkimizda/'],
  ['/testimonials/', '/tr/yorumlar/'],
  ['/frequently-asked-questions/', '/tr/sikca-sorulan-sorular/'],
  ['/blog/', '/tr/blog-tr/'],
  ['/privacy/', '/tr/gizlilik-politikasi/'],
  ['/terms/', '/tr/kullanim-kosullari/'],
  ['/sitemap/', '/tr/site-haritasi/'],
  ['/travel-and-yacht-agency-cooperation-with-mirya-yachting/', '/tr/ortak-calisma/'],
  ['/all-boats/', '/tr/butun-tekneler/'],
  ['/excinc/', '/tr/excinc/'],
  ['/excinc/include-exclude-for-gulets/', '/tr/excinc/include-exclude-for-gulets-tr/'],
  ['/excinc/include-exclude-for-yachts/', '/tr/excinc/include-exclude-for-yachts-tr/'],
  ['/team/baris-erdemir/', '/tr/team/baris-erdemir-2/'],
  ['/team/burcu-avci-erdemir/', '/tr/team/burcu-avci-erdemir-2/'],
];
// every itinerary, including those kept at legacy URLs
// old FAQ answers and FAQ categories, kept at their legacy URLs
pairs.push(...legacyFaqs.map((f) => [`/faqs/${f.en.slug}/`, `/tr/faqs/${f.tr.slug}/`] as [string, string]));
pairs.push(...faqCats.map((c) => [`/faq-category/${c.en}/`, `/tr/faq-category/${c.tr}/`] as [string, string]));
pairs.push(...routes.map((r) => [routePath(r), routePath(r, 'tr')] as [string, string]));
// yachts for sale: hub, type pages and listings
pairs.push(...salePairs);
export const trPath = Object.fromEntries(pairs) as Record<string, string>;
const enPath = Object.fromEntries(pairs.map(([a, b]) => [b, a])) as Record<string, string>;

// Old Turkish boat URLs were /tr/boats/<name>-gulet/ or /tr/boats/<name>-yat/.
// Live Turkish URLs whose slug does not follow the -gulet/-yat rule below (kept exactly as on the old site).
const trBoatLegacy: Record<string, string> = {
  'all-about-u-2': 'all-about-u2-yat', ariela: 'ariela-2', 'dolce-mare': 'dolce-mare-yat', 'esma-sultan': 'esma-sultan-yat',
  gulmaria: 'gulmaria-yat', 'long-island': 'long-island-yat', 'love-boat': 'love-boat-gulet', 'nevra-queen': 'nevra-queen-gulet',
  'north-wind': 'north-wind-yat', 'prenses-esila': 'prenses-esila-gulet-2', 'queen-of-makri': 'queen-of-makri-yat',
  'ubi-bene': 'ubi-bene-gulet', // a sailing yacht, but published at this URL
};
export const trBoatSlug = (y: Pick<Yacht, 'slug' | 'type'>) => trBoatLegacy[y.slug] ??
  (/-(gulet|yat)$/.test(y.slug) ? y.slug : `${y.slug}-${y.type === 'Luxury Gulet' || y.type === 'Gulet' ? 'gulet' : 'yat'}`);

/** The same page in the other language, or null when there is no counterpart. */
export function altPath(path: string, boats: Pick<Yacht, 'slug' | 'type'>[]): { en: string; tr: string } | null {
  if (trPath[path]) return { en: path, tr: trPath[path] };
  if (enPath[path]) return { en: enPath[path], tr: path };
  let m = path.match(/^\/boats\/([^/]+)\/$/);
  if (m) { const y = boats.find((b) => b.slug === m![1]); return y ? { en: path, tr: `/tr/boats/${trBoatSlug(y)}/` } : null; }
  m = path.match(/^\/tr\/boats\/([^/]+)\/$/);
  if (m) { const y = boats.find((b) => trBoatSlug(b) === m![1]); return y ? { en: `/boats/${y.slug}/`, tr: path } : null; }
  m = path.match(/^\/routes\/([^/]+)\/$/);
  if (m) return { en: path, tr: `/tr/rotalar/${m[1]}/` };
  m = path.match(/^\/tr\/rotalar\/([^/]+)\/$/);
  if (m) return { en: `/routes/${m[1]}/`, tr: path };
  return null;
}

/** Link helper: `L(lang, '/request-a-quote/')` gives the right URL for that language. */
export const L = (lang: Lang, en: string) => (lang === 'tr' ? trPath[en] ?? en : en);
export const boatUrl = (lang: Lang, y: Pick<Yacht, 'slug' | 'type'>) => (lang === 'tr' ? `/tr/boats/${trBoatSlug(y)}/` : `/boats/${y.slug}/`);
export const routeUrl = (lang: Lang, slug: string) => (lang === 'tr' ? `/tr/rotalar/${slug}/` : `/routes/${slug}/`);

export const ui = {
  en: {
    home: 'Home', fleet: 'The Fleet', cta: 'Plan my charter', currency: 'Currency', menu: 'Menu', skip: 'Skip to content',
    faq: 'FAQ', contact: 'Contact', otherLang: 'Türkçe', otherLangLabel: 'Bu sayfanın Türkçesi',
    nlH: 'The inside track', nlP: 'A few emails a season: first word on newly listed yachts, priority weeks and itineraries off the beaten path. No fluff, unsubscribe anytime.',
    nlEmail: 'Email address', nlPh: 'Your email address', nlBtn: 'Join the list', nlNote: 'We will send a confirmation email first (double opt-in).',
    ftrAbout: (n: string, y: number) => `Private, crewed luxury yacht charters in Turkey, the Greek Islands and Croatia. ${n} is a licensed travel agency based in Marmaris since ${y}.`,
    charter: 'Charter', explore: 'Explore', talk: 'Talk to us', gulets: 'Gulets', motor: 'Motor Yachts', itins: 'Itineraries',
    turkey: 'Turkey', greece: 'Greek Islands', croatia: 'Croatia', journal: 'Journal', hours: 'Our office is open', hoursT: '9 am to 9 pm Turkey time',
    privacy: 'Privacy', terms: 'Terms', draft: 'Draft preview', wa: 'Hello, I would like to plan a private yacht charter.',
    from: 'From', per: { week: 'week', day: 'day' }, onReq: 'Price on request',
    m: 'm', cabins: 'cabins', guests: 'guests', crew: 'crew',
    type: { 'Luxury Gulet': 'Luxury Gulet', Gulet: 'Gulet', 'Sailing Yacht': 'Luxury Sailing Yacht', 'Motor Sailer': 'Motor Sailer', 'Motor Yacht': 'Motor Yacht', Trawler: 'Trawler Yacht' } as Record<string, string>,
    fDest: 'Destination', fAny: 'Anywhere', fGuests: 'Guests', fAnyG: 'Any', fStyle: 'Style', fAll: 'All yachts', filter: 'Filter yachts',
    yachts: (n: number) => `${n} ${n === 1 ? 'yacht' : 'yachts'}`,
    none: 'No yachts match those filters yet. Tell us what you have in mind and we will find the right fit:',
  },
  tr: {
    home: 'Ana sayfa', fleet: 'Filomuz', cta: 'Teklif isteyin', currency: 'Para birimi', menu: 'Menü', skip: 'İçeriğe geç',
    faq: 'SSS', contact: 'İletişim', otherLang: 'English', otherLangLabel: 'This page in English',
    nlH: 'Önce siz haberdar olun', nlP: 'Sezonda birkaç e-posta: filoya yeni katılan yatlar, öncelikli haftalar ve kalabalıktan uzak rotalar. Gereksiz hiçbir şey yok, dilediğiniz an ayrılabilirsiniz.',
    nlEmail: 'E-posta adresi', nlPh: 'E-posta adresiniz', nlBtn: 'Listeye katılın', nlNote: 'Önce bir onay e-postası göndeririz (çift onay).',
    ftrAbout: (n: string, y: number) => `Türkiye, Yunan Adaları ve Hırvatistan’da mürettebatlı, özel lüks yat kiralama. ${n}, ${y} yılından bu yana Marmaris merkezli lisanslı bir seyahat acentesidir.`,
    charter: 'Kiralama', explore: 'Keşfedin', talk: 'Bize ulaşın', gulets: 'Guletler', motor: 'Motor Yatlar', itins: 'Rotalar',
    turkey: 'Türkiye', greece: 'Yunan Adaları', croatia: 'Hırvatistan', journal: 'Blog', hours: 'Ofisimiz açık:', hoursT: 'Türkiye saatiyle 09:00–21:00',
    privacy: 'Gizlilik', terms: 'Koşullar', draft: 'Taslak önizleme', wa: 'Merhaba, özel bir yat kiralamak istiyorum.',
    from: '', per: { week: 'haftalık', day: 'günlük' }, onReq: 'Fiyat için sorunuz',
    m: 'm', cabins: 'kabin', guests: 'misafir', crew: 'mürettebat',
    type: { 'Luxury Gulet': 'Lüks Gulet', Gulet: 'Gulet', 'Sailing Yacht': 'Lüks Yelkenli Yat', 'Motor Sailer': 'Motor Sailer', 'Motor Yacht': 'Motor Yat', Trawler: 'Trawler Yat' } as Record<string, string>,
    fDest: 'Destinasyon', fAny: 'Tümü', fGuests: 'Misafir', fAnyG: 'Fark etmez', fStyle: 'Tip', fAll: 'Tüm yatlar', filter: 'Yatları filtreleyin',
    yachts: (n: number) => `${n} yat`,
    none: 'Bu filtrelere uyan yat şu an yok. Aklınızdakini anlatın, size en uygununu bulalım:',
  },
};

export const trNav = [
  { label: 'Filomuz', href: '/tr/butun-tekneler/' },
  { label: 'Türkiye', href: '/tr/turkiye-destinasyonu/' },
  { label: 'Yunanistan', href: '/tr/yunanistan-destinasyonu/' },
  { label: 'Hırvatistan', href: '/tr/hirvatistan-destinasyonu/' },
  { label: 'Rotalar', href: '/tr/rotalar/' },
  { label: 'APA nedir?', href: '/tr/apa-nedir/' },
  { label: 'Blog', href: '/tr/blog-tr/' },
  { label: 'Hakkımızda', href: '/tr/hakkimizda/' },
];
