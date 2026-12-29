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
  hours?: T2; papers?: T2; survey?: T2; handover?: T2; // engine hours, certificates, last survey, when the buyer can take her
  flag?: T2; use?: T2; // e.g. commercial charter licence or private use
  eur?: number; vat?: T2; // no price = price on request; vat says only whether VAT is paid, never a rate
  lede: T2; story: Record<Lang, string[]>; points: Record<Lang, string[]>;
  kit?: Record<Lang, [string, string[]][]>;
  shots?: T2[]; // what each photo shows, in photo order: used only as alt text
  sample?: boolean;
}

/** Real listings. The URL is built from type, port, length and ref: once live, a change to those needs a 301 in vercel.json. */
const listings: SaleYacht[] = [
  { ref: 'MS-101', 
    shots: [{ en: 'Under way, seen from ahead', tr: 'Seyir hâlinde, baştan görünüm' }, { en: 'Teak deck with tables, sofas and sun loungers', tr: 'Masa, koltuk ve şezlonglarıyla tik güverte' }, { en: 'Foredeck with jacuzzi, sun beds and jet ski', tr: 'Jakuzi, güneşlenme minderleri ve jet ski ile baş güverte' }, { en: 'Shaded aft deck with the dining table laid', tr: 'Gölgeli kıç güvertede hazır yemek masası' }, { en: 'Sun loungers on the teak deck', tr: 'Tik güvertede şezlonglar' }, { en: 'Dining table in the saloon', tr: 'Salondaki yemek masası' }, { en: 'Master cabin with a curved sofa', tr: 'Oval koltuklu master kabin' }, { en: 'Double bed and sofa in a master cabin', tr: 'Master kabinde çift kişilik yatak ve koltuk' }, { en: 'Double cabin with portholes', tr: 'Lumbozlu çift kişilik kabin' }, { en: 'Cabin bathroom', tr: 'Kabin banyosu' }],
    type: 'gulet', status: 'available', port: { en: 'Bodrum', tr: 'Bodrum' }, length: 38, beam: 8.2, draft: 3.95, built: 2008, refit: 2023, cabins: 6, guests: 12, crew: 7, baths: 6,
    hull: { en: 'Wood', tr: 'Ahşap' }, engines: { en: '2 × Scania, 500 hp', tr: '2 × Scania, 500 hp' }, hours: { en: 'Over 4,000', tr: '4.000 üzeri' }, generators: { en: '2 × Cummins Onan, 27 kW', tr: '2 × Cummins Onan, 27 kW' }, cruise: 10, max: 12, fuel: 4000, water: 5000,
    flag: { en: 'Turkish', tr: 'Türk' }, use: { en: 'Commercial charter', tr: 'Ticari kiralama' }, papers: { en: 'Yacht operating license, no Lloyd’s class', tr: 'Yat işletme belgesi var, Lloyd belgesi yok' }, survey: { en: 'June 2026', tr: 'Haziran 2026' }, handover: { en: 'Immediate', tr: 'Hemen' },
    eur: 2000000, vat: { en: 'VAT exempt', tr: 'KDV’den muaf' },
    lede: { en: 'A 38-meter wooden gulet with six cabins, wide decks and a working charter business: the bookings already signed can come with her.', tr: 'Altı kabinli, geniş güverteli, 38 metrelik ahşap bir gulet. Üstelik işleyen bir kiralama işiyle birlikte: imzalanmış rezervasyonları da devralabilirsiniz.' },
    story: {
      en: ['Built in 2008, she has worked as a crewed charter gulet out of Bodrum and is well known in the market. Twelve guests sleep in two master cabins and four doubles, with six bathrooms between them. The crew of seven have their own quarters forward, with eight berths.',
        'In 2023 the planking was opened up along the rubbing strake to check for rot. Only one spot needed a local repair, and the hull was then repainted from top to bottom. Parts of the deck were renewed in 2026, and her last survey dates from June 2026. The owner carries out routine maintenance every year.',
        'As of December 28, 2026, twelve charter weeks were under contract, and the owner is willing to transfer them with the yacht. She can be handed over straight away.'],
      tr: ['2008 yapımı tekne, Bodrum çıkışlı mürettebatlı kiralamada çalıştı ve piyasada iyi tanınıyor. On iki misafir iki master ve dört çift kişilik kabinde konaklıyor, teknede altı banyo var. Yedi kişilik mürettebatın baş altında sekiz yataklı kendi bölümü bulunuyor.',
        '2023’te dış borda, çürük kontrolü için kuşak hizasından açıldı. Yalnızca tek noktada lokal değişim gerekti, ardından gövdenin altı ve üstü komple boyandı. Güvertede 2026’da lokal yenilemeler yapıldı, son sörvey de Haziran 2026 tarihli. Düzenli bakımları her yıl yapılıyor.',
        '28 Aralık 2026 itibarıyla 12 haftalık kiralama sözleşmesi imzalanmış durumda ve tekne bu işleriyle birlikte devredilebilir. Teslim hemen yapılabilir.'] },
    points: {
      en: ['Twelve charter weeks under contract, transferable to the buyer', 'Six cabins, two masters and four doubles, with six bathrooms', 'Hull checked and fully repainted in 2023, deck work in 2026', 'Jacuzzi on the foredeck and a wide upper sun deck', 'Sold with the equipment and water toys on board'],
      tr: ['Alıcıya devredilebilen 12 haftalık kiralama sözleşmesi', 'İki master ve dört çift kişilik olmak üzere altı kabin, altı banyo', '2023’te kontrol edilip komple boyanan gövde, 2026’da güverte yenilemesi', 'Baş güvertede jakuzi, üstte geniş bir güneşlenme güvertesi', 'Üzerindeki donanım ve su oyuncaklarıyla birlikte satılıyor'] },
    kit: {
      en: [['Navigation', ['Radar', 'Chart plotter', 'Autopilot', 'VHF', 'AIS', 'Satellite / internet']], ['Comfort', ['Air conditioning', 'Watermaker', 'Ice maker', 'Washing machine', 'Dishwasher', 'TV and music system', 'Jacuzzi']], ['Deck and water', ['Tender', 'Jet ski', '2 iAqua sea scooters', 'Canoe and paddleboard', 'Water skis and wakeboard', 'Big Mable and banana', 'Snorkeling gear', 'Awnings and sun loungers', 'Swim platform']]],
      tr: [['Seyir', ['Radar', 'Chart plotter', 'Otopilot', 'VHF', 'AIS', 'Uydu / internet']], ['Konfor', ['Klima', 'Su yapıcı', 'Buz makinesi', 'Çamaşır makinesi', 'Bulaşık makinesi', 'TV ve müzik sistemi', 'Jakuzi']], ['Güverte ve su', ['Servis botu', 'Jet ski', '2 adet iAqua su altı scooterı', 'Kano ve paddle board', 'Su kayağı ve wakeboard', 'Big Mable ve banana', 'Şnorkel takımı', 'Tente ve şezlonglar', 'Yüzme platformu']]] } },
  { ref: 'MS-102', 
    shots: [{ en: 'Seen from above, with her tenders alongside', tr: 'Yukarıdan görünüm, servis botları bordada' }, { en: 'Aft deck with an oval dining table', tr: 'Oval yemek masasıyla kıç güverte' }, { en: 'Varnished deckhouse and sun beds', tr: 'Vernikli üst yapı ve güneşlenme minderleri' }, { en: 'Foredeck with a curved sofa and sun beds', tr: 'Oval koltuk ve minderlerle baş güverte' }, { en: 'Wood-paneled saloon with bar', tr: 'Ahşap kaplı salon ve bar' }, { en: 'Saloon seating and bar counter', tr: 'Salonda oturma grubu ve bar tezgâhı' }, { en: 'Double cabin with sofa and paneled walls', tr: 'Koltuklu, ahşap kaplı çift kişilik kabin' }, { en: 'Double cabin with a chaise longue', tr: 'Uzanma koltuklu çift kişilik kabin' }, { en: 'Double cabin with desk and portholes', tr: 'Masalı ve lumbozlu çift kişilik kabin' }, { en: 'Bathroom washbasin', tr: 'Banyo lavabosu' }],
    type: 'gulet', status: 'available', port: { en: 'Bodrum', tr: 'Bodrum' }, length: 32, beam: 7.45, draft: 3.55, built: 1999, refit: 2026, cabins: 5, guests: 10, crew: 5, baths: 5,
    hull: { en: 'Wood', tr: 'Ahşap' }, engines: { en: '1 × Caterpillar, 534 hp', tr: '1 × Caterpillar, 534 hp' }, hours: { en: 'Not known', tr: 'Bilinmiyor' }, generators: { en: '2 × Cummins Onan, 22.5 kW and 27 kW', tr: '2 × Cummins Onan, 22,5 kW ve 27 kW' }, cruise: 9, max: 11, fuel: 3500, water: 4000,
    flag: { en: 'Turkish', tr: 'Türk' }, use: { en: 'Commercial charter', tr: 'Ticari kiralama' }, papers: { en: 'Yacht operating license, no Lloyd’s class', tr: 'Yat işletme belgesi var, Lloyd belgesi yok' }, survey: { en: 'June 2026', tr: 'Haziran 2026' }, handover: { en: 'Immediate', tr: 'Hemen' },
    eur: 1100000, vat: { en: 'VAT exempt', tr: 'KDV’den muaf' },
    lede: { en: 'A classic Bodrum-built gulet of 32 meters with five cabins and iroko planking, fresh from a 2026 refit that stripped and re-caulked her hull below the waterline.', tr: 'Beş kabinli, dış kaplaması iroko, 32 metrelik klasik bir Bodrum guleti. 2026’da su altı gövdesi komple açılıp yeniden kalafatlandı.' },
    story: {
      en: ['She was built in Bodrum in 1999 in the town’s classic gulet style, with iroko planking on the outside. Ten guests sleep in one master cabin and four doubles, with five bathrooms between them. The crew of five have five berths of their own forward.',
        'The 2026 refit went where it matters most on a wooden yacht. The hull below the waterline was stripped completely and re-caulked, and the topsides and superstructure were repainted. Her last survey dates from June 2026, and the owner reports no upcoming maintenance.',
        'As of December 28, 2026, four charters were under contract, and she can be transferred together with that business. She is sold with everything on board and can be handed over straight away.'],
      tr: ['1999’da Bodrum’da, klasik Bodrum guleti çizgisinde inşa edildi. Dış kaplaması iroko. On misafir bir master ve dört çift kişilik kabinde konaklıyor, teknede beş banyo var. Beş kişilik mürettebatın baş altında beş yataklı kendi bölümü bulunuyor.',
        '2026 bakımı, ahşap bir teknede en önemli yere odaklandı: su altındaki gövde komple açılıp yeniden kalafatlandı, borda ve üst yapı baştan boyandı. Son sörvey Haziran 2026 tarihli. Tekne sahibinin verdiği bilgiye göre yaklaşan bir bakım ihtiyacı yok.',
        '28 Aralık 2026 itibarıyla dört kiralama sözleşmesi imzalanmış durumda ve tekne bu işleriyle birlikte devredilebilir. Üzerindeki her şeyle satılıyor, teslim hemen yapılabilir.'] },
    points: {
      en: ['Hull below the waterline stripped and re-caulked in 2026', 'Topsides and superstructure repainted in 2026', 'Classic Bodrum build with iroko planking', 'Four charters under contract, transferable to the buyer', 'Sold with everything on board'],
      tr: ['2026’da komple açılıp yeniden kalafatlanan su altı gövdesi', '2026’da boyanan borda ve üst yapı', 'İroko dış kaplamalı klasik Bodrum yapımı', 'Alıcıya devredilebilen dört kiralama sözleşmesi', 'Üzerindeki her şeyle birlikte satılıyor'] },
    kit: {
      en: [['Navigation', ['Radar', 'Chart plotter', 'Autopilot', 'VHF', 'AIS', 'Satellite / internet']], ['Comfort', ['Air conditioning', 'Watermaker', 'Ice maker', 'Washing machine', 'Dishwasher', 'TV and music system']], ['Deck and water', ['Tender', 'Jet ski', 'Canoe and paddleboard', 'Water skis and wakeboard', 'Big Mable and ringo', 'Snorkeling gear', 'Awnings and sun loungers']]],
      tr: [['Seyir', ['Radar', 'Chart plotter', 'Otopilot', 'VHF', 'AIS', 'Uydu / internet']], ['Konfor', ['Klima', 'Su yapıcı', 'Buz makinesi', 'Çamaşır makinesi', 'Bulaşık makinesi', 'TV ve müzik sistemi']], ['Güverte ve su', ['Servis botu', 'Jet ski', 'Kano ve paddle board', 'Su kayağı ve wakeboard', 'Big Mable ve ringo', 'Şnorkel takımı', 'Tente ve şezlonglar']]] } },
  { ref: 'MS-103', 
    shots: [{ en: 'At anchor in a clear bay, seen from above', tr: 'Berrak bir koyda demirli, yukarıdan görünüm' }, { en: 'Shaded aft deck with a long dining table', tr: 'Uzun yemek masasıyla gölgeli kıç güverte' }, { en: 'Wheel, bench seating and wine cooler on deck', tr: 'Güvertede dümen, oturma alanı ve şarap dolabı' }, { en: 'Foredeck with sun beds', tr: 'Güneşlenme minderleriyle baş güverte' }, { en: 'Side deck and curved seating at sunset', tr: 'Gün batımında yan güverte ve oval oturma alanı' }, { en: 'Wooden saloon with sofa and table', tr: 'Koltuk ve masasıyla ahşap salon' }, { en: 'Double cabin with a painting above the bed', tr: 'Yatağın üzerinde tablo olan çift kişilik kabin' }, { en: 'Double cabin with a sofa', tr: 'Koltuklu çift kişilik kabin' }, { en: 'Cabin with double bed and wardrobe', tr: 'Çift kişilik yataklı, gardıroplu kabin' }, { en: 'Bathroom with glass shower', tr: 'Cam duşakabinli banyo' }],
    type: 'gulet', status: 'available', port: { en: 'Bodrum', tr: 'Bodrum' }, length: 28, beam: 7.2, draft: 2.6, built: 1999, refit: 2023, cabins: 6, guests: 12, crew: 4, baths: 6,
    hull: { en: 'Wood', tr: 'Ahşap' }, engines: { en: '1 × Caterpillar, 480 hp', tr: '1 × Caterpillar, 480 hp' }, hours: { en: 'Not known', tr: 'Bilinmiyor' }, generators: { en: '2 × Cummins Onan, 22 kW and 9.5 kW', tr: '2 × Cummins Onan, 22 kW ve 9,5 kW' }, cruise: 8, max: 11, fuel: 2000, water: 12000,
    flag: { en: 'Turkish', tr: 'Türk' }, use: { en: 'Commercial charter', tr: 'Ticari kiralama' }, papers: { en: 'Yacht operating license, no Lloyd’s class', tr: 'Yat işletme belgesi var, Lloyd belgesi yok' }, survey: { en: 'June 2026', tr: 'Haziran 2026' }, handover: { en: 'Immediate', tr: 'Hemen' },
    eur: 800000, vat: { en: 'VAT exempt', tr: 'KDV’den muaf' },
    lede: { en: 'Six cabins and room for twelve on a 28-meter wooden gulet: a roomy yacht for a large family, or a charter business with weeks already signed.', tr: '28 metrede altı kabin ve on iki kişilik yer: geniş bir aile için ferah bir ahşap gulet, ya da haftaları şimdiden satılmış bir kiralama işi.' },
    story: {
      en: ['Built in 1999, she makes generous use of her 28 meters. Twelve guests sleep in two master cabins and four doubles, with six bathrooms. The crew of four have four berths of their own forward.',
        'In 2023 the cabin paneling was renewed, part of the bulwark rail was replaced where it was needed, the deck caulking was redone and the yacht was painted. Her last survey dates from June 2026.',
        'As of December 28, 2026, six charter weeks were under contract. She is sold with everything on board and can be handed over straight away.'],
      tr: ['1999 yapımı tekne, 28 metresini cömertçe kullanıyor. On iki misafir iki master ve dört çift kişilik kabinde konaklıyor, teknede altı banyo var. Dört kişilik mürettebatın baş altında dört yataklı kendi bölümü bulunuyor.',
        '2023’te kabin kaplamaları yenilendi, küpeştenin bir bölümü lokal olarak değiştirildi, güverte sikaları yenilendi ve tekne boyandı. Son sörvey Haziran 2026 tarihli.',
        '28 Aralık 2026 itibarıyla altı haftalık kiralama sözleşmesi imzalanmış durumda. Üzerindeki her şeyle satılıyor, teslim hemen yapılabilir.'] },
    points: {
      en: ['Six cabins, two masters and four doubles, with six bathrooms', 'Roomy layout, ideal for large families', 'Cabin paneling, deck caulking and paint renewed in 2023', 'Six charter weeks under contract', 'Sold with everything on board'],
      tr: ['İki master ve dört çift kişilik olmak üzere altı kabin, altı banyo', 'Geniş ailelere uygun ferah yerleşim', '2023’te yenilenen kabin kaplamaları, güverte sikaları ve boya', 'İmzalanmış altı haftalık kiralama sözleşmesi', 'Üzerindeki her şeyle birlikte satılıyor'] },
    kit: {
      en: [['Navigation', ['VHF', 'AIS', 'Satellite / internet']], ['Comfort', ['Air conditioning', 'Watermaker', 'Ice maker', 'Washing machine', 'Dishwasher', 'TV and music system']], ['Deck and water', ['Tender', 'Canoe and paddleboard', 'Snorkeling gear', 'Awnings and sun loungers']]],
      tr: [['Seyir', ['VHF', 'AIS', 'Uydu / internet']], ['Konfor', ['Klima', 'Su yapıcı', 'Buz makinesi', 'Çamaşır makinesi', 'Bulaşık makinesi', 'TV ve müzik sistemi']], ['Güverte ve su', ['Servis botu', 'Kano ve paddle board', 'Şnorkel takımı', 'Tente ve şezlonglar']]] } },
  { ref: 'MS-104',
    shots: [{ en: 'At anchor below a pine-covered hillside at dusk', tr: 'Akşam ışığında, çamlık bir yamacın önünde demirli' }, { en: 'Shaded sun beds on the upper deck', tr: 'Üst güvertede gölgeli güneşlenme minderleri' }, { en: 'Saloon with U-shaped seating and table', tr: 'U oturma gruplu ve masalı salon' }, { en: 'Master cabin with sofas on both sides', tr: 'İki yanı koltuklu master kabin' }, { en: 'Master cabin with its own bathroom', tr: 'Banyolu master kabin' }, { en: 'Second master cabin with sofa and wardrobes', tr: 'Koltuklu ve dolaplı ikinci master kabin' }, { en: 'Double cabin with paneled walls', tr: 'Ahşap kaplı çift kişilik kabin' }, { en: 'Twin cabin with two beds and portholes', tr: 'İki ayrı yataklı, lumbozlu kabin' }, { en: 'Bathroom with washbasin', tr: 'Lavabolu banyo' }, { en: 'Glass shower cabin', tr: 'Cam duşakabin' }],
    type: 'gulet', status: 'available', port: { en: 'Bozburun', tr: 'Bozburun' }, length: 24, beam: 7.2, draft: 3.5, built: 2023, cabins: 6, guests: 12, crew: 4, baths: 6,
    hull: { en: 'Laminated wood, oak frames', tr: 'Lamine ahşap, meşe iskelet' }, engines: { en: '2 × Baudouin, 360 hp', tr: '2 × Baudouin, 360 hp' }, hours: { en: 'About 300 on each engine', tr: 'Her motorda yaklaşık 300' }, generators: { en: '2 × Baudouin, 25 kW', tr: '2 × Baudouin, 25 kW' }, cruise: 9, max: 14, fuel: 2000, water: 5000,
    flag: { en: 'Turkish', tr: 'Türk' }, use: { en: 'Commercial charter', tr: 'Ticari kiralama' }, papers: { en: 'Yacht and tourism operating licenses, no Lloyd’s class. No CE certificate at present: it can be prepared during the sale for an extra €7,500', tr: 'Yat işletme ve turizm işletme belgeleri var, Lloyd belgesi yok. CE belgesi şu an yok, satış işlemleri sırasında +7.500 € karşılığında hazırlanır' }, survey: { en: '2026', tr: '2026' }, handover: { en: 'End of October, after the season', tr: 'Ekim sonu, sezon bitince' },
    eur: 900000, vat: { en: 'VAT to be settled at the time of sale', tr: 'KDV satış sırasında belirlenecek' },
    lede: { en: 'A young gulet with very little wear: built in 2023 on oak frames, with twin engines that have run only about 300 hours each, and six cabins in 24 meters.', tr: 'Genç ve yorulmamış bir gulet: 2023 yapımı, iskeleti komple meşe, iki motoru da yalnızca 300 saat civarında çalışmış. 24 metrede altı kabin.' },
    story: {
      en: ['She was built in 2023 in laminated wood, and her entire frame is oak. Twelve guests sleep in two master cabins, two doubles and two twins, with six bathrooms between them. The crew of four have two cabins of their own.',
        'Since then she has carried guests on blue cruises in the Gulf of Hisarönü, 10 to 12 weeks a year. That is a light workload for a charter gulet, and the engine hours reflect it. Her last survey dates from 2026, and the owner reports no upcoming maintenance.',
        'With her twin engines she can be sold to a buyer abroad. According to her owner, that is not true of every 24-meter gulet. She has no CE certificate at present, but one can be prepared during the sale process for an additional €7,500. Everything on board is included, right down to the bed linen, and she will be handed over at the end of October, once the season is over.'],
      tr: ['2023’te lamine ahşaptan inşa edildi, iskeletinin tamamı meşe. On iki misafir iki master, iki çift kişilik ve iki ayrı yataklı kabinde konaklıyor, teknede altı banyo var. Dört kişilik mürettebatın iki özel kabini bulunuyor.',
        'O günden bu yana Hisarönü Körfezi’nde mavi yolculuk yapıyor, yılda 10-12 hafta çalışıyor. Bir kiralama guleti için hafif bir tempo bu, motor saatleri de bunu gösteriyor. Son sörvey 2026 tarihli. Tekne sahibinin verdiği bilgiye göre yaklaşan bir bakım ihtiyacı yok.',
        'Çift motorlu olan tekne yurt dışına da satılabiliyor. Sahibinin belirttiğine göre bu, 24 metrelik her gulet için geçerli değil. CE belgesi şu an yok, satış olması hâlinde işlemler sırasında +7.500 € ödenirse hazırlanacak. Çarşaf takımlarına kadar üzerindeki her şey satışa dahil. Teslim, sezon bitince ekim sonunda yapılacak.'] },
    points: {
      en: ['Built in 2023, with a full oak frame', 'Twin 360 hp engines with about 300 hours each', 'Suitable for sale abroad, with a CE certificate available during the sale for an extra €7,500', 'Six cabins, two masters, two doubles and two twins, with six bathrooms', 'Sold with everything on board, down to the bed linen'],
      tr: ['2023 yapımı, iskeleti komple meşe', 'Her biri yaklaşık 300 saatte, 360 hp çift motor', 'Yurt dışına satışa uygun, CE belgesi satış sırasında +7.500 € karşılığında hazırlanır', 'İki master, iki çift kişilik ve iki ayrı yataklı olmak üzere altı kabin, altı banyo', 'Çarşaf takımına kadar üzerindeki her şeyle birlikte satılıyor'] },
    kit: {
      en: [['Navigation', ['VHF', 'AIS', 'Satellite / internet']], ['Comfort', ['Air conditioning', 'Watermaker', 'Ice maker', 'Washing machine', 'Dishwasher', 'TV and music system']], ['Deck and water', ['Tender', 'Canoe and paddleboard', 'Awnings']]],
      tr: [['Seyir', ['VHF', 'AIS', 'Uydu / internet']], ['Konfor', ['Klima', 'Su yapıcı', 'Buz makinesi', 'Çamaşır makinesi', 'Bulaşık makinesi', 'TV ve müzik sistemi']], ['Güverte ve su', ['Servis botu', 'Kano ve paddle board', 'Tente']]] } },
];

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

/** Newest listings first (references only count up), without the sold ones. The homepage shows these. */
export const newestForSale = (n: number) => saleYachts.filter((s) => s.status !== 'sold').sort((a, b) => b.ref.localeCompare(a.ref)).slice(0, n);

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

/** Pages with the form for owners who want to sell. */
export const ownerForm: T2 = { en: '/sell-your-yacht/', tr: '/tr/tekne-bilgi-formu/' };
export const saleHub: T2 = { en: '/yachts-for-sale/', tr: '/tr/satilik-tekneler/' };
const ascii = (s: string) => s.toLowerCase().replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
export const saleSlug = (s: SaleYacht, lang: Lang) => `${saleTypes[s.type].url[lang]}-${ascii(s.port[lang])}-${Math.round(s.length)}m-${refKey(s.ref)}`;
export const saleUrl = (s: SaleYacht, lang: Lang) => `${saleHub[lang]}${saleSlug(s, lang)}/`;
export const typeUrl = (t: SaleType, lang: Lang) => `${saleHub[lang]}${saleTypes[t].slug[lang]}/`;
/** EN/TR pairs for the language switch and hreflang. */
export const salePairs: [string, string][] = [
  [saleHub.en, saleHub.tr],
  // buyer guides (src/data/articles-sale.ts)
  ['/how-to-buy-a-gulet-in-turkey/', '/tr/satilik-gulet-alirken-nelere-dikkat-edilmeli/'],
  ['/what-does-a-gulet-cost-to-buy-and-run/', '/tr/gulet-fiyatlari-ve-yillik-giderler/'],
  // owners who want to sell, and their guide (src/data/articles-sell.ts)
  [ownerForm.en, ownerForm.tr],
  ['/how-to-sell-a-yacht-in-turkey/', '/tr/tekne-nasil-satilir/'],
  [`${saleHub.en}${demoSlug.en}/`, `${saleHub.tr}${demoSlug.tr}/`],
  ...(Object.keys(saleTypes) as SaleType[]).map((t) => [typeUrl(t, 'en'), typeUrl(t, 'tr')] as [string, string]),
  ...saleYachts.map((s) => [saleUrl(s, 'en'), saleUrl(s, 'tr')] as [string, string]),
];
export const num = (n: number, lang: Lang) => n.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US');
