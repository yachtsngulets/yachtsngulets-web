import type { Route } from './types';
import { bodrumRoutes } from './bodrum';
import { marmarisRoutes } from './marmaris';
import { fethiyeRoutes } from './fethiye';
import { gocekRoutes, bozburunRoutes } from './gocek-bozburun';
import { greeceRoutes, croatiaRoutes } from './greece-croatia';
import { places } from './places';
export type { Route } from './types';

export const routes: Route[] = [...bodrumRoutes, ...marmarisRoutes, ...fethiyeRoutes, ...gocekRoutes, ...bozburunRoutes, ...greeceRoutes, ...croatiaRoutes];
export const routeById = (id: string) => routes.find((r) => r.id === id);
export const routePath = (r: Route, lang: 'en' | 'tr' = 'en') => (lang === 'tr' ? r.tr ?? `/tr/rotalar/${r.id}/` : r.en ?? `/routes/${r.id}/`);
export const routeMap = (r: Route, lang: 'en' | 'tr' = 'en') => `/route-maps/${r.id}${lang === 'tr' ? '-tr' : ''}.svg`;
const i = (lang: 'en' | 'tr') => (lang === 'tr' ? 1 : 0);
export const placeName = (key: string, lang: 'en' | 'tr' = 'en') => { const p = places[key]; return p ? (lang === 'tr' ? p[3] ?? p[2] : p[2]) : key; };
// Ordered, de-duplicated stops for the map and the card stop list.
export const stopsOf = (r: Route) => {
  const out: string[] = [];
  for (const d of r.days) for (const k of d[0].split('+')) if (out[out.length - 1] !== k) out.push(k);
  return out;
};
export const t = (b: [string, string], lang: 'en' | 'tr') => b[i(lang)];

// Departure groups for the hub page, in display order.
export const portGroups: { port: string; region: Route['region']; h: [string, string]; p: [string, string] }[] = [
  { port: 'Bodrum', region: 'turkey', h: ['Bodrum itineraries', 'Bodrum çıkışlı rotalar'], p: ['Cosmopolitan Bodrum is the gateway to the Gulf of Gökova, the Datça peninsula and the Greek islands of Kos and Kalymnos. Ideal if you want lively evenings ashore and a choice of Turkey-only or two-country weeks.', 'Kozmopolit Bodrum, Gökova Körfezi’ne, Datça yarımadasına ve İstanköy ile Kalimnos gibi Yunan adalarına açılan kapı. Karada hareketli akşamlar ve yalnızca Türkiye ya da iki ülkeli haftalar isteyenler için ideal.'] },
  { port: 'Marmaris', region: 'turkey', h: ['Marmaris itineraries', 'Marmaris çıkışlı rotalar'], p: ['Our home port sits between the Aegean and the Mediterranean, a short sail from Rhodes and the sheltered Gulf of Hisarönü. Easy passages and wonderful village stops.', 'Ana limanımız Ege ile Akdeniz arasında; Rodos’a ve korunaklı Hisarönü Körfezi’ne kısa bir seyir mesafesinde. Kolay seyirler ve harika köy molaları.'] },
  { port: 'Fethiye', region: 'turkey', h: ['Fethiye itineraries', 'Fethiye çıkışlı rotalar'], p: ['Fethiye opens onto the Twelve Islands, Ölüdeniz and the Lycian coast toward Kaş and Kekova. Flat water and short hops make it a favorite for families.', 'Fethiye, On İki Adalar’a, Ölüdeniz’e ve Kaş ile Kekova’ya uzanan Likya kıyısına açılır. Durgun su ve kısa geçişler onu ailelerin gözdesi yapar.'] },
  { port: 'Göcek', region: 'turkey', h: ['Göcek itineraries', 'Göcek çıkışlı rotalar'], p: ['Twenty-five minutes from Dalaman airport, Göcek is the calmest sailing area in Turkey, with pine-fringed islands and sheltered coves in every direction.', 'Dalaman havalimanına yirmi beş dakika uzaklıktaki Göcek, çam kaplı adaları ve her yönde korunaklı koylarıyla Türkiye’nin en sakin seyir bölgesi.'] },
  { port: 'Bozburun', region: 'turkey', h: ['Bozburun itineraries', 'Bozburun çıkışlı rotalar'], p: ['The quiet corner of the coast, where gulets are still built by hand. Bozburun faces Symi across the water, so Turkey and Greece are both close at hand.', 'Guletlerin hâlâ elde yapıldığı, kıyının sakin köşesi. Bozburun denizin karşısında Sömbeki’ye bakar; hem Türkiye hem Yunanistan elinizin altında.'] },
  { port: 'Kos', region: 'greece', h: ['Kos itineraries', 'İstanköy çıkışlı rotalar'], p: ['Start in Greece for a Dodecanese-only week: Kalymnos, Leros, Patmos and Lipsi to the north, Nisyros and Tilos to the south.', 'Yalnızca Onikiadalar’dan oluşan bir hafta için Yunanistan’dan başlayın: kuzeyde Kalimnos, Leros, Patmos ve Lipsi, güneyde İncirli ve Tilos.'] },
  { port: 'Rhodes', region: 'greece', h: ['Rhodes itineraries', 'Rodos çıkışlı rotalar'], p: ['The medieval old town of Rhodes is a fine place to begin or end a week among Symi, Halki and Tilos.', 'Rodos’un Ortaçağ eski şehri, Sömbeki, Herke ve Tilos arasında geçecek bir haftaya başlamak ya da bitirmek için harika bir yer.'] },
  { port: 'Split', region: 'croatia', h: ['Split itineraries', 'Split çıkışlı rotalar'], p: ['Split is the hub of central Dalmatia, with Brač, Hvar and Vis on the doorstep. Running costs on Croatian charters are billed separately.', 'Split, Brač, Hvar ve Vis’in kapı komşusu olduğu Orta Dalmaçya’nın merkezi. Hırvatistan kiralamalarında işletme giderleri ayrıca faturalanır.'] },
  { port: 'Dubrovnik', region: 'croatia', h: ['Dubrovnik itineraries', 'Dubrovnik çıkışlı rotalar'], p: ['Begin under Dubrovnik’s walls for the Elaphiti islands, Mljet and Korčula.', 'Elafit adaları, Mljet ve Korčula için Dubrovnik surlarının dibinden başlayın.'] },
];
