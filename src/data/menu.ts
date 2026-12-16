// Main navigation with mega panels (EN + TR). Every href must be a built page.
import { destPhotos } from './photos';
export type Col = { h: string; links: [string, string][] };
export type Card = { href: string; label: string; sub: string; img: { src: string; alt: string } };
export type Item = { label: string; href: string; cols: Col[]; cards?: Card[]; note?: [string, string, string] };
const F = '/boat-category/luxury-yachts/';
const q = (k: string, v: string) => `${F}?${k}=${encodeURIComponent(v)}`;
const FT = '/tr/boat-category/luks-yatlar/';
const qt = (k: string, v: string) => `${FT}?${k}=${encodeURIComponent(v)}`;
const dc = (slug: string, href: string, label: string, sub: string, tr = false): Card => ({ href, label, sub, img: { src: destPhotos[slug].src, alt: tr ? destPhotos[slug].tr : destPhotos[slug].alt } });

export const menu: Record<'en' | 'tr', Item[]> = {
  en: [
    { label: 'Yachts', href: F, cols: [
      { h: 'By style', links: [[F, 'The full fleet'], [q('type', 'Luxury Gulet'), 'Luxury gulets'], [q('type', 'Gulet'), 'Classic gulets'], [q('type', 'Motor Sailer'), 'Motor sailers'], ['/boat-category/motor-yachts/', 'Motor yachts & trawlers']] },
      { h: 'By home port', links: [[q('port', 'Bodrum'), 'Bodrum'], [q('port', 'Marmaris'), 'Marmaris'], [q('port', 'Fethiye,Göcek'), 'Fethiye & Göcek'], [q('port', 'Split'), 'Split, Croatia']] },
      { h: 'By group size', links: [[q('guests', '6'), 'Couples & small groups'], [q('guests', '10'), '10 guests or more'], [q('guests', '12'), '12 guests or more'], [q('guests', '16'), 'Large groups, 16+']] },
    ], note: ['Not sure where to start?', 'Tell us your dates and group, and your broker will shortlist the right yachts within 24 hours.', '/request-a-quote/'] },
    { label: 'Destinations', href: '/turkey/', cols: [
      { h: 'Turkey guides', links: [['/blue-cruise-turkey/', 'Blue cruise Turkey'], ['/blue-cruise-bodrum/', 'Blue cruise from Bodrum'], ['/blue-cruise-marmaris/', 'Blue cruise from Marmaris'], ['/blue-cruise-gocek/', 'Blue cruise from Göcek'], ['/gulet-cruises-turkey/', 'Gulet cruises in Turkey']] },
      { h: 'Greece & beyond', links: [['/blue-cruise-greece/', 'Blue cruise Greece'], ['/gulet-greek-islands/', 'Gulets in the Greek islands'], ['/the-closest-greek-islands-to-turkey-your-gateway-to-paradise/', 'Greek islands closest to Turkey'], ['/blue-voyage-destinations/', 'Turkey, Greece or Croatia?']] },
    ], cards: [dc('turkey', '/turkey/', 'Turkey', 'Bodrum · Göcek · Fethiye · Marmaris'), dc('greece', '/greece/', 'Greek Islands', 'Dodecanese · Cyclades · Ionian'), dc('croatia', '/croatia/', 'Croatia', 'Split · Hvar · Dubrovnik'), dc('italy', '/italy/', 'Italy', 'Amalfi · Sardinia · Sicily')] },
    { label: 'Itineraries', href: '/routes/', cols: [
      { h: 'Signature routes', links: [['/7-night-gulet-cruise-itinerary-gocek-fethiye-dalyan-gocek/', 'Göcek, Fethiye & Dalyan'], ['/7-nights-8-days-bodrum-north-dodecanese-islands-itinerary/', 'Bodrum & the North Dodecanese'], ['/one-week-blue-cruise-from-gocek-to-kekova-and-sunken-city-of-simena/', 'Göcek to Kekova'], ['/routes/split-to-dubrovnik/', 'Split to Dubrovnik'], ['/routes/', 'All 37 itineraries']] },
      { h: 'More 7-night ideas', links: [['/7-nights-8-days-bodrum-gulf-of-hisaronu-itinerary/', 'Bodrum & the Gulf of Hisarönü'], ['/7-nights-8-days-marmaris-gulf-of-hisaronu-itinerary/', 'Marmaris & the Gulf of Hisarönü'], ['/7-nights-8-days-bodrum-south-dodecanese-islands-itinerary/', 'Bodrum & the South Dodecanese'], ['/7-days-blue-lagoon-lycian-way-gulet-cruises/', 'The Blue Lagoon & Lycian Way']] },
    ] },
    { label: 'Plan Your Trip', href: '/how-to-book-a-private-blue-cruise-holiday/', cols: [
      { h: 'Before you book', links: [['/how-to-book-a-private-blue-cruise-holiday/', 'How booking works'], ['/how-much-does-it-cost-to-charter-a-yacht-in-turkey/', 'What a charter costs in Turkey'], ['/how-much-does-it-cost-to-charter-a-yacht-in-greece-2025-guide/', 'What a charter costs in Greece'], ['/basics-about-gulet-charters/', 'Gulet charter basics'], ['/frequently-asked-questions/', 'FAQ, APA & payments']] },
      { h: 'Good to know', links: [['/best-time-to-charter-a-yacht-in-turkey/', 'Best time to sail Turkey'], ['/meltemi-winds/', 'The meltemi winds'], ['/top-6-international-airports-in-turkey-gates-to-vacation/', 'Airports & transfers'], ['/gulet-or-motor-yacht/', 'Gulet or motor yacht?'], ['/blog/', 'The Journal']] },
    ], note: ['Plan with a broker', 'Fifteen seasons on these coasts. Ask us anything, from cabins to children to kosher menus.', '/request-a-quote/'] },
    { label: 'About', href: '/about-us/', cols: [
      { h: 'Mirya Yachting', links: [['/about-us/', 'Our story'], ['/testimonials/', 'Guest reviews'], ['/travel-and-yacht-agency-cooperation-with-mirya-yachting/', 'For travel agencies'], ['/contact-us/', 'Contact us']] },
    ] },
  ],
  tr: [
    { label: 'Yatlar', href: FT, cols: [
      { h: 'Tipe göre', links: [[FT, 'Tüm filo'], [qt('type', 'Luxury Gulet'), 'Lüks guletler'], [qt('type', 'Gulet'), 'Klasik guletler'], [qt('type', 'Motor Sailer'), 'Motor sailer'], ['/tr/boat-category/motor-yatlar/', 'Motor yatlar ve trawler']] },
      { h: 'Limana göre', links: [[qt('port', 'Bodrum'), 'Bodrum'], [qt('port', 'Marmaris'), 'Marmaris'], [qt('port', 'Fethiye,Göcek'), 'Fethiye ve Göcek'], [qt('port', 'Split'), 'Split, Hırvatistan']] },
      { h: 'Kişi sayısına göre', links: [[qt('guests', '6'), 'Çiftler ve küçük gruplar'], [qt('guests', '10'), '10 kişi ve üzeri'], [qt('guests', '12'), '12 kişi ve üzeri'], [qt('guests', '16'), 'Büyük gruplar, 16+']] },
    ], note: ['Nereden başlayacağınızdan emin değil misiniz?', 'Tarihlerinizi ve grubunuzu yazın, danışmanınız 24 saat içinde size uygun yatları seçsin.', '/tr/teklif-isteyin/'] },
    { label: 'Destinasyonlar', href: '/tr/turkiye-destinasyonu/', cols: [
      { h: 'Türkiye rehberleri', links: [['/tr/bodrum-baslangicli-mavi-yolculuk-turlari/', 'Bodrum’dan mavi yolculuk'], ['/tr/marmaris-baslangicli-mavi-tur/', 'Marmaris’ten mavi tur'], ['/tr/ege-kiyilarinda-gezilecek-en-populer-koylar/', 'Ege’nin en güzel koyları'], ['/tr/apa-nedir/', 'APA nedir?']] },
    ], cards: [dc('turkey', '/tr/turkiye-destinasyonu/', 'Türkiye', 'Bodrum · Göcek · Fethiye · Marmaris', true), dc('greece', '/tr/yunanistan-destinasyonu/', 'Yunan Adaları', 'Onikiadalar · Kiklad · İyon', true), dc('croatia', '/tr/hirvatistan-destinasyonu/', 'Hırvatistan', 'Split · Hvar · Dubrovnik', true), dc('italy', '/tr/italya-destinasyonu/', 'İtalya', 'Amalfi · Sardinya · Sicilya', true)] },
    { label: 'Rotalar', href: '/tr/rotalar/', cols: [
      { h: 'İmza rotalarımız', links: [['/tr/rotalar/gocek-round/', 'Göcek, Fethiye ve Dalyan'], ['/tr/rotalar/bodrum-north-dodecanese/', 'Bodrum ve Kuzey Onikiadalar'], ['/tr/rotalar/gocek-to-kekova/', 'Göcek’ten Kekova’ya'], ['/tr/rotalar/split-to-dubrovnik/', 'Split’ten Dubrovnik’e'], ['/tr/rotalar/', 'Tüm rotalar (37)']] },
      { h: '7 gecelik fikirler', links: [['/tr/7-gece-8-gun-bodrum-gokova-korfezi-bodrum-rotasi/', 'Bodrum – Gökova – Bodrum'], ['/tr/7-gece-8-gun-bodrum-guney-dodecanese-adalari/', 'Bodrum ve Güney Onikiadalar']] },
    ] },
    { label: 'Planlama', href: '/tr/sikca-sorulan-sorular/', cols: [
      { h: 'Rezervasyondan önce', links: [['/tr/sikca-sorulan-sorular/', 'Sıkça sorulan sorular'], ['/tr/apa-nedir/', 'APA nedir?'], ['/tr/teklif-isteyin/', 'Teklif isteyin'], ['/tr/blog-tr/', 'Blog ve rehberler']] },
    ], note: ['Bir danışmanla planlayın', 'Bu kıyılarda on beş sezon. Kabinlerden çocuklara, menüden rotaya her şeyi sorabilirsiniz.', '/tr/teklif-isteyin/'] },
    { label: 'Kurumsal', href: '/tr/hakkimizda/', cols: [
      { h: 'Mirya Yachting', links: [['/tr/hakkimizda/', 'Hakkımızda'], ['/tr/yorumlar/', 'Misafir yorumları'], ['/tr/travel-and-yacht-agency-cooperation-with-mirya-yachting/', 'Acenteler için'], ['/tr/bize-ulasin/', 'Bize ulaşın']] },
    ] },
  ],
};
