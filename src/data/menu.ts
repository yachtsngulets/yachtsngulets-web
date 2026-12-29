// Main navigation with mega panels (EN + TR). Every href must be a built page.
import { destPhotos } from './photos';
import { liveTypes, ownerForm, saleHub, saleTypes, typeUrl } from './sale';
export type Col = { h: string; links: [string, string][] };
export type Card = { href: string; label: string; sub: string; img: { src: string; alt: string } };
export type Item = { label: string; href: string; cols: Col[]; cards?: Card[]; note?: [string, string, string] };
const F = '/boat-category/luxury-yachts/';
const FT = '/tr/boat-category/luks-yatlar/';
// Type pages exist only while a yacht of that type is listed, so the menu follows the listings.
const sale = (lang: 'en' | 'tr'): Col => ({ h: lang === 'tr' ? 'Satılık' : 'For sale', links: [[saleHub[lang], lang === 'tr' ? 'Tüm satılık tekneler' : 'All yachts for sale'], ...liveTypes.map((t) => [typeUrl(t, lang), saleTypes[t].many[lang]] as [string, string]), [ownerForm[lang], lang === 'tr' ? 'Teknenizi satışa çıkarın' : 'Sell your yacht'] as [string, string]] });
const ALL = '/all-boats/';
const ALLT = '/tr/butun-tekneler/';
const dc = (slug: string, href: string, label: string, sub: string, tr = false): Card => ({ href, label, sub, img: { src: destPhotos[slug].src, alt: tr ? destPhotos[slug].tr : destPhotos[slug].alt } });

export const menu: Record<'en' | 'tr', Item[]> = {
  en: [
    { label: 'Yachts', href: ALL, cols: [
      { h: 'Our yachts', links: [[F, 'Luxury yachts'], ['/boat-category/gulets/', 'Gulets'], ['/boat-category/motor-yachts/', 'Motor yachts'], [ALL, 'All yachts']] },
      { h: 'The gulet experience', links: [['/turkish-gulets/', 'Meet the Turkish gulet'], ['/gulet-charter/', 'Prices and how to book'], ['/gulet-cruises-turkey/', 'Planning your gulet cruise'], ['/gulet-greek-islands/', 'Sailing on to the Greek islands'], ['/blue-cruise-for-large-groups/', 'Yachts for large groups'], ['/birthday-yacht-celebrations/', 'Birthday yacht charters']] },
      sale('en'),
    ], note: ['Not sure where to start?', 'Tell us your dates and group, and your broker will shortlist the right yachts within 24 hours.', '/request-a-quote/'] },
    { label: 'Destinations', href: '/turkey/', cols: [
      { h: 'Turkey', links: [['/blue-cruise-bodrum/', 'Bodrum'], ['/blue-cruise-marmaris/', 'Marmaris'], ['/blue-cruise-gocek/', 'Göcek & Fethiye'], ['/turkey/', 'All of Turkey']] },
      { h: 'Beyond Turkey', links: [['/greece/', 'Greek Islands'], ['/croatia/', 'Croatia'], ['/italy/', 'Italy']] },
    ], cards: [dc('turkey', '/turkey/', 'Turkey', 'Bodrum · Göcek · Fethiye · Marmaris'), dc('greece', '/greece/', 'Greek Islands', 'Dodecanese · Cyclades · Ionian'), dc('croatia', '/croatia/', 'Croatia', 'Split · Hvar · Dubrovnik'), dc('italy', '/italy/', 'Italy', 'Amalfi · Sardinia · Sicily')] },
    { label: 'Itineraries', href: '/routes/', cols: [
      { h: 'Signature routes', links: [['/7-night-gulet-cruise-itinerary-gocek-fethiye-dalyan-gocek/', 'Göcek, Fethiye & Dalyan'], ['/7-nights-8-days-bodrum-north-dodecanese-islands-itinerary/', 'Bodrum & the North Dodecanese'], ['/one-week-blue-cruise-from-gocek-to-kekova-and-sunken-city-of-simena/', 'Göcek to Kekova'], ['/routes/split-to-dubrovnik/', 'Split to Dubrovnik'], ['/routes/', 'All 37 itineraries']] },
      { h: 'More 7-night ideas', links: [['/7-nights-8-days-bodrum-gulf-of-hisaronu-itinerary/', 'Bodrum & the Gulf of Hisarönü'], ['/7-nights-8-days-marmaris-gulf-of-hisaronu-itinerary/', 'Marmaris & the Gulf of Hisarönü'], ['/7-nights-8-days-bodrum-south-dodecanese-islands-itinerary/', 'Bodrum & the South Dodecanese'], ['/7-days-blue-lagoon-lycian-way-gulet-cruises/', 'The Blue Lagoon & Lycian Way']] },
    ] },
    { label: 'About', href: '/about-us/', cols: [
      { h: 'Mirya Yachting', links: [['/about-us/', 'Our story'], ['/testimonials/', 'Guest reviews'], ['/travel-and-yacht-agency-cooperation-with-mirya-yachting/', 'For travel agencies'], ['/contact-us/', 'Contact us']] },
    ] },
  ],
  tr: [
    { label: 'Yatlar', href: ALLT, cols: [
      { h: 'Yatlarımız', links: [[FT, 'Lüks yatlar'], ['/tr/boat-category/guletler/', 'Guletler'], ['/tr/boat-category/motor-yatlar/', 'Motor yatlar'], [ALLT, 'Tüm yatlar']] },
      sale('tr'),
    ], note: ['Nereden başlayacağınızdan emin değil misiniz?', 'Tarihlerinizi ve grubunuzu yazın, danışmanınız 24 saat içinde size uygun yatları seçsin.', '/tr/teklif-isteyin/'] },
    { label: 'Destinasyonlar', href: '/tr/turkiye-destinasyonu/', cols: [
      { h: 'Türkiye', links: [['/tr/bodrum-baslangicli-mavi-yolculuk-turlari/', 'Bodrum'], ['/tr/marmaris-baslangicli-mavi-tur/', 'Marmaris'], ['/tr/gocek-fethiye-mavi-yolculuk/', 'Göcek ve Fethiye'], ['/tr/turkiye-destinasyonu/', 'Tüm Türkiye']] },
      { h: 'Türkiye dışında', links: [['/tr/yunanistan-destinasyonu/', 'Yunan Adaları'], ['/tr/hirvatistan-destinasyonu/', 'Hırvatistan'], ['/tr/italya-destinasyonu/', 'İtalya']] },
    ], cards: [dc('turkey', '/tr/turkiye-destinasyonu/', 'Türkiye', 'Bodrum · Göcek · Fethiye · Marmaris', true), dc('greece', '/tr/yunanistan-destinasyonu/', 'Yunan Adaları', 'Onikiadalar · Kiklad · İyon', true), dc('croatia', '/tr/hirvatistan-destinasyonu/', 'Hırvatistan', 'Split · Hvar · Dubrovnik', true), dc('italy', '/tr/italya-destinasyonu/', 'İtalya', 'Amalfi · Sardinya · Sicilya', true)] },
    { label: 'Rotalar', href: '/tr/rotalar/', cols: [
      { h: 'İmza rotalarımız', links: [['/tr/rotalar/gocek-round/', 'Göcek, Fethiye ve Dalyan'], ['/tr/rotalar/bodrum-north-dodecanese/', 'Bodrum ve Kuzey Onikiadalar'], ['/tr/rotalar/gocek-to-kekova/', 'Göcek’ten Kekova’ya'], ['/tr/rotalar/split-to-dubrovnik/', 'Split’ten Dubrovnik’e'], ['/tr/rotalar/', 'Tüm rotalar (37)']] },
      { h: '7 gecelik fikirler', links: [['/tr/7-gece-8-gun-bodrum-gokova-korfezi-bodrum-rotasi/', 'Bodrum – Gökova – Bodrum'], ['/tr/7-gece-8-gun-bodrum-guney-dodecanese-adalari/', 'Bodrum ve Güney Onikiadalar']] },
    ] },
    { label: 'Kurumsal', href: '/tr/hakkimizda/', cols: [
      { h: 'Mirya Yachting', links: [['/tr/hakkimizda/', 'Hakkımızda'], ['/tr/yorumlar/', 'Misafir yorumları'], ['/tr/ortak-calisma/', 'Acenteler için'], ['/tr/bize-ulasin/', 'Bize ulaşın']] },
    ] },
  ],
};
