import { routes } from './routes';
// Turkish copy. Original text, not translated from the other Mirya sites (no duplicate content).
import { extraTr } from './fleet-extra';
import { pruvaTr } from './fleet-pruva';
import { ebTr } from './fleet-eblue';
import { hrTr } from './fleet-hr';
import { sandaTr } from './fleet-sanda';
import { mioTr } from './fleet-miovento';
import { remziTr } from './fleet-remzi';
import { ubiTr } from './fleet-ubibene';
import { albatrosTr } from './fleet-albatros';
import { ruzannaTr } from './fleet-ruzanna';
import { libertaTr } from './fleet-laliberta';
import { caferoglu8Tr } from './fleet-caferoglu8';
import { ametistTr } from './fleet-ametist';
import { barbarosTr } from './fleet-barbaros';
export const yachtTr: Record<string, { tagline: string; cabinPlan?: string }> = {
  ...extraTr,
  ...pruvaTr,
  ...ebTr,
  ...hrTr,
  ...sandaTr,
  ...mioTr,
  ...remziTr,
  'belleza-del-mar': { tagline: 'Marmaris çıkışlı, vernikli ahşap bir gulet: ikisi master altı kabin ve on iki kişinin birlikte oturabildiği uzun bir kıç güverte masası.', cabinPlan: '2 master, 3 çift kişilik, 1 twin kabin' },
  ...ubiTr,
  ...albatrosTr,
  ...ruzannaTr,
  ...libertaTr,
  ...caferoglu8Tr,
  ...ametistTr,
  'maske-5': { tagline: 'Fethiye çıkışlı, 2021 yapımı bembeyaz bir gulet: geniş flybridge, hepsi banyolu altı kabin ve gece boyunca açık kalabilen klima.', cabinPlan: '1 master, 4 çift kişilik, 1 ranzalı kabin; hepsi banyolu' },
  'golden-story': { tagline: 'Bodrum çıkışlı, lacivert gövdeli bir trawler: hepsi banyolu dört çift kişilik kabin ve uzun akşam yemeklerine göre bir flybridge.', cabinPlan: '4 çift kişilik kabin, hepsi banyolu' },
  ...barbarosTr,
  'meira': { tagline: 'Elli beş metre, yalnızca on iki misafir için. Ferahlığın tarifi.' },
  'oguz-khan': { tagline: 'Bodrum çıkışlı, 2025’te denize inen 51 metrelik bir başyapıt: on mürettebat, on iki misafir ve kıçta deniz havuzu.', cabinPlan: '1 master süit, 4 çift kişilik ve çift kişilik yatağa dönüşebilen 1 twin' },
  'all-about-u-2': { tagline: 'Elli metrelik bir gösteriş yatında on iki misafire on kişilik mürettebat. İsmi boşuna değil.' },
  'cruise-to-turkey-king-of-the-sea': { tagline: '2024’te denize indi, on kabinli: geniş aileyi bir arada ağırlayan bir süper yat.', cabinPlan: '8 çift kişilik ve 2 üç kişilik kabin' },
  'de-love': { tagline: 'Elli metre, 2024 yapımı ve hepsi master boyda yedi kabin: on dört misafir, eşit konfor.', cabinPlan: '1 master ve 6 VIP kabin, hepsi master boyda' },
  'boa-kingdom': { tagline: 'Kırk metrede beş ferah kabin; pek az guletin ulaşabildiği bir işçilik.' },
  'mare-nostrum': { tagline: 'Beş master kabin ve sekiz kişilik mürettebat: herkes kral gibi uyur, kimse kısa çöpü çekmez.', cabinPlan: '5 master, 1 twin' },
  'la-bella-vita': { tagline: 'Kırk yedi metrelik la dolce vita; istediğinizde uzun mesafeleri de rahatça kat eder.', cabinPlan: '2 master, 2 çift kişilik, 1 üç kişilik, 1 twin' },
  'carpe-diem-v': { tagline: 'Bodrum çıkışlı 47 metrelik ketch; adı gibi: günü yakalayın, sonra ertesi günü.', cabinPlan: '2 master, 2 çift kişilik, 2 twin' },
  'esma-sultan': { tagline: 'Yedi kabin, flybridge ve jakuzi: iki üç aile birlikte yola çıktığında ilk tercih.', cabinPlan: '1 master, 4 VIP çift kişilik, 2 üç kişilik' },
  'babylon': { tagline: '2022 yenilemesi, oyun salonu ve sessiz bir ofis; arada işine göz atması gerekenler için.', cabinPlan: '1 master, 1 VIP, 3 çift kişilik' },
  'queen-of-makri': { tagline: 'Fethiye’den modern bir klasik; gün batımı kadehleri için baş güvertede jakuzi.', cabinPlan: '2 master, 3 çift kişilik, 1 twin' },
  'queen-of-salmakis': { tagline: 'Eşit genişlikte sekiz kabin: kimse kendini geri planda hissetmez.', cabinPlan: '2 master suit, 4 çift kişilik, 2 üç kişilik' },
  'good-life': { tagline: 'Rodos’ta konuşlu, Onikiadalar için ideal: Sömbeki, Patmos ve Halki bir adım ötede.', cabinPlan: '1 master, 2 VIP, 2 çift kişilik' },
  'bella-mare': { tagline: 'İki master kabin ve güneşli bir baş güverte; iki çift ve aileleri için biçilmiş kaftan.', cabinPlan: '2 master, 4 çift kişilik' },
  'canaria': { tagline: 'Esnek kabin düzeniyle Bodrum çıkışlı bir ketch; gençlerle seyahat eden aileler için ideal.', cabinPlan: '1 master, 1 VIP, 2 çift kişilik, 2 üç kişilik' },
  'kaptan-kadir': { tagline: 'Marmaris çıkışlı, beş master kabin: her çifte eşit konfor.', cabinPlan: '5 master, 1 twin' },
  'lycian-queen-gulet': { tagline: 'Likya kıyısında sekiz kabin; ekibimizin büyük kutlamalar için ilk aklına gelen gulet.', cabinPlan: '2 master suit, 4 çift kişilik, 2 üç kişilik' },
  'luce-del-mare-gulet': { tagline: 'Seabob, jet ski ve flybridge: Likya kıyısında hareketli aileler için bir oyun alanı.', cabinPlan: '1 master, 2 çift kişilik, 2 twin' },
  'dolce-mare': { tagline: 'Yıldızların altında film geceleri ve güvertede jakuzi. Adı gibi tatlı.', cabinPlan: '2 master, 2 çift kişilik, 2 twin' },
  'kaptan-mehmet-bugra': { tagline: 'On sekiz kişilik yer ve misafirlerimizin hâlâ övgüyle andığı bir mürettebat.', cabinPlan: '2 master, 4 çift kişilik, 2 üç kişilik' },
  'omnia': { tagline: 'Sauna, masaj masası ve on kişilik mürettebat. Dalmaçya kıyısında yüzen bir wellness inzivası.' },
  'son-de-mar': { tagline: 'Kıçta beach club, üst güvertede jakuzi: Hırvat adaları avucunuzun içinde.' },
  'love-story': { tagline: '2021 yapımı, on iki misafir ve sekiz mürettebat; balayı ve yıldönümleri için doğal bir seçim.' },
  'rara-avis': { tagline: 'Adı gibi nadir bir kuş; Split’ten Dalmaçya adalarını dolaşır.' },
  'navilux': { tagline: 'Altı kabin ve Split üssü; Hvar, Vis ve Korčula için tam yerinde.' },
  'cataleya': { tagline: 'Yirmi bir kişiye kadar dokuz kabin: Hırvatistan’da büyük doğum günleri ve şirket kampları için.' },
  'morning-star': { tagline: 'Boyutu küçük, kalbi büyük. Misafirleri haftalarını “olağanüstü” diye anlatıyor.' },
  'oriy': { tagline: 'Adriyatik koleksiyonumuzun tacındaki mücevher.' },
  'maia': { tagline: '2025 teslimi, elli üç metre, e-foil ve su kaydırağı. Yepyeni ve eşsiz.', cabinPlan: '1 master suit, 2 VIP, 3 çift kişilik (twin’e çevrilebilir)' },
  'acapella': { tagline: 'Üç master kabin ve on bir metrelik bot: adalar emrinizde.', cabinPlan: '3 master, 2 üç kişilik' },
  'ariela': { tagline: 'Yedi kişilik mürettebatıyla kırk metrelik motor yat; ada atlamaya her an hazır.' },
  'deep-water': { tagline: 'Yandan denize uzanan su kaydırağıyla 2022 yapımı bir motor yat. Her yaştan çocuk bayılacak.', cabinPlan: '2 master, 3 çift kişilik, 1 twin' },
  'go': { tagline: 'Adı gibi: öğle yemeği için Bodrum’dan Yunanistan’a geçmeyi çocuk oyuncağına çeviren 2022 yapımı motor yat.' },
  'sanref-falcon-115': { tagline: 'Bodrum çıkışlı; bol hız ve on iki kişilik yer.' },
  'rem': { tagline: 'Marmaris’te konuşlu, beş kabinli ve altı kişilik mürettebatlı 34 metrelik motor yat.' },
  'archsea': { tagline: 'Ana güvertede master süit, flybridge’de jakuzi ve dokuz misafire altı mürettebat: Bodrum çıkışlı motor yat.', cabinPlan: 'Ana güvertede 1 master süit, 1 VIP, 2 twin ve 1 tek kişilik' },
  'tanway': { tagline: 'Çevik ve mahrem; küçük bir aileye ada ada bir hafta yaşatmanın en kolay yolu.' },
};

export const termTr: Record<string, string> = {
  'Tender': 'Bot (tender)', 'Jet ski': 'Jet ski', 'Jet skis': 'Jet skiler', '2 jet skis': '2 jet ski', 'Wakeboard': 'Wakeboard', 'Kneeboard': 'Kneeboard',
  'Water skis': 'Su kayağı', 'Monoski': 'Monoski', 'Ringo': 'Ringo', 'Ringos': 'Ringolar', 'Banana': 'Muz bot', 'Canoe': 'Kano', 'Canoes': 'Kanolar',
  'Kayak': 'Kayak', 'Kayaks': 'Kayaklar', 'Paddleboard': 'SUP', 'Paddleboards': 'SUP’lar', 'Windsurf': 'Rüzgâr sörfü', 'Towable ring': 'Çekme simidi',
  'Snorkeling & fishing gear': 'Şnorkel ve balık tutma ekipmanı', 'Seabob': 'Seabob', 'Seabobs': 'Seabob’lar', '2 Seabobs': '2 Seabob', '2 Seabob F9S': '2 Seabob F9S',
  'Sea-Doo': 'Sea-Doo', '2 Sea-Doo Sparks': '2 Sea-Doo Spark', '2 e-foils': '2 e-foil', '2 sea scooters': '2 deniz scooter’ı', 'Water slide': 'Su kaydırağı',
  'Inflatable waterslide': 'Şişme su kaydırağı', '115 HP tender': '115 HP bot', '5.2 m tender': '5,2 m bot', '6.5 m tender': '6,5 m bot', '8 m tender': '8 m bot',
  '11 m SuperRib tender': '11 m SuperRib bot', 'Air conditioning': 'Klima', '24-hour air conditioning': '24 saat klima', 'Round-the-clock air conditioning': '24 saat klima',
  'Full air conditioning': 'Tam klima', 'Air conditioning in every cabin': 'Her kabinde klima', 'Twin 725 HP engines': 'Çift 725 HP motor', 'Bar': 'Bar', 'Outdoor bar': 'Açık bar',
  'TVs in saloon and cabins': 'Salon ve kabinlerde TV', 'Satellite TV': 'Uydu TV', 'Up to 14 knots': '14 knota kadar', 'Up to 12 knots': '12 knota kadar',
  'Cruises at 11 knots': '11 knot seyir', 'Cruises at 12 knots': '12 knot seyir', 'Long alfresco dining table': 'Uzun açık hava yemek masası', 'Jacuzzi': 'Jakuzi',
  'Foredeck jacuzzi': 'Baş güvertede jakuzi', 'Deck jacuzzi': 'Güvertede jakuzi', 'Upper-deck jacuzzi': 'Üst güvertede jakuzi', 'Flybridge': 'Flybridge',
  'Games room': 'Oyun salonu', 'Office': 'Ofis', 'Teak decks': 'Tik güverte', 'Steel hull, teak decks': 'Çelik gövde, tik güverte', 'Wi-Fi': 'Wi-Fi',
  'Automatic gangway': 'Otomatik iskele', 'Shaded aft deck': 'Gölgeli kıç güverte', 'Shaded aft dining': 'Gölgeli kıç yemek alanı', 'Large bow sun area': 'Geniş baş güneşlenme alanı',
  'Watermaker': 'Su yapıcı', 'Ice maker': 'Buz makinesi', 'Outdoor cinema setup': 'Açık hava sineması', 'Daily housekeeping': 'Günlük kat hizmeti',
  'Finnish sauna': 'Fin saunası', 'Massage table': 'Masaj masası', 'Yoga & fitness gear': 'Yoga ve fitness ekipmanı', 'Beach club': 'Beach club',
  'Wide swim platform': 'Geniş yüzme platformu', 'Sea scooter': 'Deniz scooter’ı', 'TV': 'TV', 'Barbecue': 'Mangal', 'Solar panels': 'Güneş panelleri', 'King-size beds': 'King-size yataklar', 'Modern interiors': 'Modern iç mekânlar',
  'Upper deck with sofas, sun loungers and a bar': 'Koltuklu, şezlonglu ve barlı üst güverte', 'Aft deck table for the whole group': 'Kıç güvertede tüm grubun sığdığı masa', 'Saloon with satellite TV and an American bar': 'Uydu yayınlı TV’si ve Amerikan barı olan salon', 'Music system': 'Müzik sistemi',
  'Backgammon, okey and card games': 'Tavla, okey ve kart oyunları', 'Twin 400 HP engines': 'Çift 400 HP motor', 'Cruises at 10 knots': '10 knot seyir',
  'Air conditioning 4 to 6 hours a day': 'Günde 4–6 saat klima', 'Dining tables on the aft deck, on the foredeck and in the saloon': 'Kıç güvertede, baş güvertede ve salonda yemek masası', 'Upper deck with sun mattresses': 'Güneşlenme minderli üst güverte', 'Saloon with a bar': 'Barlı salon',
  'Dishwasher and washing machine': 'Bulaşık ve çamaşır makinesi', 'Twin 440 HP MAN engines': 'Çift 440 HP MAN motor', 'Cruises at 8 knots': '8 knot seyir',
};
Object.assign(termTr, { 'Air conditioning throughout': 'Tamamında klima', 'Refitted in 2021': '2021’de yenilendi', 'Refitted in 2017': '2017’de yenilendi', 'Refitted in 2023': '2023’te yenilendi', 'Twin 500 HP engines': '2 x 500 HP motor', 'Up to 12 knots': '12 knota kadar hız', 'Tender (130 HP)': 'Bot (130 HP)', 'Tender (70 HP)': 'Bot (70 HP)', 'Tender (60 HP)': 'Bot (60 HP)', '2 Paddleboards': '2 SUP', '2 Ringos': '2 ringo', '2 Canoes': '2 kano', 'Big Mable': 'Big Mable', 'Snorkeling gear': 'Şnorkel ekipmanı' });
Object.assign(termTr, {"5.5 m Zodiac tender (115 HP)": "5,5 m Zodiac bot (115 HP)", "Snorkeling & diving gear": "Şnorkel ve dalış ekipmanı", "Fishing gear": "Balık tutma takımı", "Jet ski on request": "İstek üzerine jet ski", "Aft-deck dining": "Kıç güvertede yemek alanı", "Foredeck sunbathing": "Baş güvertede güneşlenme alanı", "Twin 450 HP engines": "2 x 450 HP motor", "Ketch rig": "Ketch arma", "Twin 400 HP Baudouin engines": "2 x 400 HP Baudouin motor", "Cruises at 10 knots": "10 knot seyir hızı", "Water ski": "Su kayağı", "Windsurf board": "Rüzgâr sörfü", "TV in every cabin": "Her kabinde TV", "Aft bar and dining area": "Kıç güvertede bar ve yemek alanı", "Ice maker and coffee machine": "Buz ve kahve makinesi", "Twin 360 HP engines": "2 x 360 HP motor", "4.3 m tender (40 HP)": "4,3 m bot (40 HP)", "Banana and jet ski on request": "İstek üzerine banana ve jet ski", "Air conditioning in every cabin and the saloon": "Tüm kabinlerde ve salonda klima", "Wi-Fi on board": "Teknede Wi-Fi", "16 sun mattresses": "16 güneşlenme minderi", "Dining for up to 16": "16 kişilik yemek masası", "Cruises at 9 knots": "9 knot seyir hızı", "4.2 m Zodiac tender (60 HP)": "4,2 m Zodiac bot (60 HP)", "Panoramic saloon": "Panoramik salon", "Internet in Turkish waters": "Türk karasularında internet"});
Object.assign(termTr, {"Tender (50 HP)": "Bot (50 HP)", "Air conditioning 6 hours a day": "Günde 6 saat klima", "Flybridge": "Flybridge", "Teak decks": "Tik güverte", "Saloon with bar, TV and music system": "Bar, TV ve müzik sistemli salon", "Watermaker and solar panels": "Su yapıcı ve güneş panelleri", "Underwater lights": "Sualtı aydınlatması", "Wi-Fi in Turkish waters": "Türk karasularında Wi-Fi"});
Object.assign(termTr, { '2 Kayaks': '2 kano', 'Two masts with a full set of working sails': 'İki direk ve tam yelken takımı', 'Shaded aft deck with two dining tables': 'İki yemek masalı gölgeli kıç güverte', 'Saloon with bar and dining table': 'Bar ve yemek masalı salon', 'Wine cooler': 'Şarap soğutucu', 'Coffee machine and ice maker': 'Kahve ve buz makinesi', 'Safe': 'Kasa', 'Internet access': 'İnternet erişimi', 'Cruises at 10 knots, up to 13': '10 knot seyir, en fazla 13 knot' });
Object.assign(termTr, {"Floating sea pool": "Yüzer deniz havuzu", "Canoes": "Kanolar", "6 m tender (150 HP)": "6 m bot (150 HP)", "4.6 m tender (80 HP)": "4,6 m servis botu (80 HP)", "Hot tub and bar on the flybridge": "Flybridge’de jakuzi ve bar", "Saloon with bar, dining table and grand piano": "Barlı, yemek masalı ve kuyruklu piyanolu salon", "Step-free corridor from the swim platform to the cabins": "Yüzme platformundan kabinlere basamaksız koridor", "Teak sun decks": "Tik güneşlenme güverteleri", "Steel hull, two masts": "Çelik gövde, iki direk", "Twin 750 HP engines": "2 x 750 HP motor", "Cruises at 11 to 14 knots": "11-14 knot seyir hızı", "Outdoor sofa and tables for the whole group": "Bütün grup için açık havada koltuk ve masalar", "Twin 750 HP Volvo engines": "2 x 750 HP Volvo motor", "Cruises at 9 to 10 knots": "9-10 knot seyir hızı", "Twin 650 HP MAN engines": "2 x 650 HP MAN motor", "Five-person jacuzzi on the flybridge": "Flybridge’de beş kişilik jakuzi", "Grill bar": "Izgara barı", "Electric awning": "Elektrikli tente", "Bose sound system and home theater": "Bose ses sistemi ve ev sineması", "Watermaker": "Su yapıcı"});
Object.assign(termTr, { 'Foredeck seating with two tables': 'Baş güvertede iki masalı oturma alanı', 'Deck shower': 'Güverte duşu', 'Saloon with dining table, TV and music system': 'Yemek masası, TV ve müzik sistemi olan salon', '360 HP engine': '360 HP motor' });
Object.assign(termTr, { '4.2 m tender (60 HP)': '4,2 m bot (60 HP)', 'Air conditioning 8 hours a day, set to run overnight if you prefer': 'Günde 8 saat klima; isterseniz geceden sabaha kadar çalışacak şekilde ayarlanır' });
Object.assign(termTr, { 'Air conditioning about 6 hours a day, set to run overnight if you prefer': 'Günde ortalama 6 saat klima; isterseniz geceden sabaha kadar çalışacak şekilde ayarlanır' });
Object.assign(termTr, { 'Jet ski at extra cost': 'Ek ücretle jet ski', 'Sundeck with loungers and shade': 'Şezlonglu ve gölgelikli üst güverte', 'Covered aft deck with two dining tables': 'İki yemek masalı, üstü kapalı kıç güverte', 'Saloon with bar and dining tables': 'Barlı ve yemek masalı salon', 'Swim platform': 'Yüzme platformu' });
Object.assign(termTr, { 'Flybridge with a dining table and sun mattresses': 'Yemek masalı ve güneşlenme minderli flybridge', '5.8 m beam': '5,8 m genişlik' });
export const tt = (s: string) => termTr[s] ?? s;
export const portTr: Record<string, string> = { Rhodes: 'Rodos', Kos: 'İstanköy', Athens: 'Atina' };
export const regionTr: Record<string, string> = { turkey: 'Türkiye', greece: 'Yunanistan', croatia: 'Hırvatistan' };

export const destTr: Record<string, { path: string; name: string; title: string; h1: string; desc: string; lede: string; when: string; ports: string[]; highlights: [string, string][] }> = {
  turkey: {
    path: '/tr/turkiye-destinasyonu/', name: 'Türkiye', title: 'Türkiye’de Yat Kiralama ve Mavi Yolculuk Rotaları', h1: 'Türkiye’de mavi yolculuk',
    desc: 'Bodrum, Göcek, Fethiye ve Marmaris’ten mürettebatlı lüks gulet ve motor yat kiralama. Ekibimizin yerinde incelediği yatlar, 24 saatte kişiye özel teklif.',
    lede: 'Guletin doğduğu yer burası ve onu yaşamanın hâlâ en güzel adresi. Çam ormanları, dibini güverteden görebileceğiniz kadar berrak koylara iniyor.',
    when: 'Mayıs sonundan ekim ortasına. Haziran ve eylül en tatlı dönem: deniz ılık, koylar sakin.',
    ports: ['Bodrum', 'Göcek', 'Fethiye', 'Marmaris'],
    highlights: [
      ['Göcek ve On İki Adalar', 'Korunaklı koylardan oluşan bir labirent; aileler ve ilk kez yat kiralayanlar için ideal. Sakin deniz, kısa seyirler, uzun öğle yemekleri.'],
      ['Fethiye ve Likya kıyısı', 'Kelebekler Vadisi, Kekova’nın batık şehri ve limanın üstündeki kaya mezarları. Tarih göz önünde saklı.'],
      ['Bodrum Yarımadası', 'Şık beach club’lar, seçkin restoranlar ve İstanköy (Kos) ile Kalimnos’a kolay geçiş.'],
      ['Marmaris ve Bozburun Yarımadası', 'Sakin balıkçı köyleri, Hisarönü Körfezi ve kıyının en gözden uzak demir yerleri.'],
    ],
  },
  greece: {
    path: '/tr/yunanistan-destinasyonu/', name: 'Yunan Adaları', title: 'Yunan Adalarında Lüks Yat Kiralama', h1: 'Yunan Adalarında yat kiralama',
    desc: 'Onikiadalar’dan Kiklad’lara mürettebatlı lüks yat kiralama. Bodrum ve Marmaris çıkışlı Yunan adaları rotaları, pasaport işlemleri dahil planlama.',
    lede: 'Bodrum’un hemen karşısındaki Onikiadalar’dan bembeyaz köyleriyle Kiklad’lara kadar Yunanistan, denizden gelenleri ödüllendirir.',
    when: 'Hazirandan eylüle. Temmuz ve ağustosta Kiklad’larda meltem güçlenir; bu yüzden Onikiadalar çoğu zaman daha akıllıca bir seçimdir.',
    ports: ['İstanköy (Kos)', 'Rodos', 'Atina', 'Mikonos'],
    highlights: [
      ['Onikiadalar', 'İstanköy, Sömbeki, Patmos ve Leros: Venedik limanları, sakin koylar ve Türkiye’den kolay tek yön rota.'],
      ['Kiklad Adaları', 'Mikonos, Paros ve Santorini; ışıltı ve gün batımı arayanlar için.'],
      ['Saronik Körfezi', 'Atina’ya kısa mesafede, arabasız ve büyüleyici Hidra ile Spetses.'],
    ],
  },
  croatia: {
    path: '/tr/hirvatistan-destinasyonu/', name: 'Hırvatistan', title: 'Hırvatistan’da Yat Kiralama: Split Çıkışlı Lüks Yatlar', h1: 'Hırvatistan’da yat kiralama',
    desc: 'Split’ten Hvar, Vis, Korčula ve Dubrovnik’e mürettebatlı motor sailer ve motor yat kiralama. Yerinde incelenmiş yatlar, 24 saatte teklif.',
    lede: 'Binden fazla ada, surlarla çevrili Orta Çağ kasabaları ve Avrupa’nın en berrak sularından bazıları. Dalmaçya kıyısı kısa seyirleri, uzun öğle yemekleri ve her akşam yeni bir liman kasabasıyla yatçıların gözdesi.',
    when: 'Mayıs sonundan ekim başına. Temmuz ve ağustos en hareketli dönem; haziran ve eylül ılık deniz ve daha fazla nefes alanı sunar.',
    ports: ['Split', 'Dubrovnik'],
    highlights: [
      ['Split’ten Dubrovnik’e', 'Klasik tek yön hafta: Hvar’ın canlı limanı, Korčula’nın eski şehri, Mljet milli parkı ve Dubrovnik surlarının altında büyük final.'],
      ['Hvar, Vis ve Pakleni Adaları', 'Gündüz beach club’lar; Adriyatik’in sakin yüzünü sevenler için gizli koylar ve Mavi Mağara gezileri.'],
      ['Kornati Adaları', 'Sekseni aşkın adadan oluşan yalın ve çarpıcı bir milli park; kalabalıktan uzak rotaları sevenlere.'],
      ['Neden Hırvatistan', 'Adalar arasında sakin ve korunaklı sular, kısa günlük seyirler, enfes deniz ürünleri ve Plavac Mali şarapları.'],
    ],
  },
  italy: {
    path: '/tr/italya-destinasyonu/', name: 'İtalya', title: 'İtalya’da Lüks Yat Kiralama', h1: 'İtalya’da yat kiralama',
    desc: 'Amalfi Kıyısı, Capri ve Sardinya’da talep üzerine mürettebatlı lüks yat kiralama. Güvendiğimiz partnerlerle kişiye özel planlama.',
    lede: 'Amalfi Kıyısı, Capri ve Sardinya’nın zümrüt suları. İtalya, la dolce vita’nın en ışıltılı hâli ve en güzel özel bir yatın güvertesinden görünür.',
    when: 'Hazirandan eylüle. Temmuz ve ağustos Amalfi ve Sardinya’da sezonun zirvesidir.',
    ports: ['Napoli', 'Amalfi Kıyısı', 'Sardinya'],
    highlights: [
      ['Amalfi Kıyısı ve Capri', 'Positano, Amalfi ve Capri açıklarındaki Faraglioni kayaları; öğle yemeği uçurum kenarında bir trattoria’da.'],
      ['Sardinya', 'Costa Smeralda ve La Maddalena takımadaları; Avrupa’nın en berrak sularından bazıları.'],
    ],
  },
};

export const itinTr: Record<string, { name: string; from: string; to: string; lede: string; days: [string, string][] }> = Object.fromEntries(
  routes.map((r) => [r.id, { name: r.name[1], from: r.from[1], to: r.to[1], lede: r.lede[1], days: r.days.map((d) => [d[2], d[4]] as [string, string]) }]));

export const faqsTr: [string, string][] = [
  ['Mürettebatlı yat kiralamaya neler dahil?', 'Her zaman yatın tamamı, profesyonel mürettebat, nevresim ve havlular ile yata ait su oyuncakları. Gerisi yata göre değişir. Büyük motoryat ve motorsailerlarımızda yiyecek, içecek, yakıt ve liman ücretleri APA ile karşılanır. Klasik Türk guletlerinde normal seyir yakıtı ve Türk limanı ücretleri dahildir; yiyecek ve içecek ayrıca veya paket olarak fiyatlanır. Hırvatistan’da yakıt dahil tüm masraflar ayrı ayrı, kendi ücretiyle faturalanır. Her tekne sayfasında o yatın koşulları yazar ve sözleşmeden önce yazılı teklifinizde netleşir.'],
  ['APA nedir?', 'APA (Advance Provisioning Allowance), kiralama bedelinin genellikle yüzde 25 ile 35’i arasında peşin ödenen ve yiyecek, içecek, yakıt ve liman ücretleri için kullanılan avanstır. Kaptan şeffaf bir döküm tutar, harcanmayan tutar iade edilir. Ayrıntılar için <a href="/tr/apa-nedir/">APA nedir?</a> sayfamıza bakın.'],
  ['Ne kadar önceden rezervasyon yapmalıyız?', 'Temmuz ve ağustosta en çok talep gören yatlar için 9 ile 12 ay önce yaygındır. Haziran ve eylül için genellikle 3 ile 6 ay yeterlidir.'],
  ['Özel beslenme ihtiyaçlarımız karşılanabilir mi?', 'Elbette. Binişten önce bir tercih formu doldurursunuz, aşçı menüyü buna göre hazırlar: vegan, glütensiz, çocuk menüleri ve daha fazlası.'],
  ['Hangi havalimanına uçmalıyız?', 'Göcek ve Fethiye için Dalaman (DLM), Bodrum için Milas-Bodrum (BJV), Marmaris için Dalaman. Özel transfer ayarlayabiliriz.'],
  ['Türkiye ve Yunanistan’ı birleştirebilir miyiz?', 'Evet. Evrak işlerini kaptan halleder; misafirlerimizin çoğu bir haftada iki ülkeyi gezer. Pasaportunuz için vize gerekip gerekmediğini kontrol etmeyi unutmayın.'],
  ['Ödemeler nasıl yapılır?', 'Sözleşme imzalandığında genellikle yüzde 50 kapora ile yat ayrılır; kalan tutar ve APA kiralamadan önce ödenir. Sözleşmeler euro üzerinden yapılır.'],
];

// Turkish locative suffix for port names: Bodrum’da, Fethiye’de, Marmaris’te, Göcek’te.
export function loc(w: string) {
  const v = [...w.toLowerCase()].reverse().find((c) => 'aeıioöuü'.includes(c)) ?? 'a';
  const back = 'aıou'.includes(v);
  const hard = 'çfhkpsşt'.includes(w.slice(-1).toLowerCase());
  return `${w}’${hard ? 't' : 'd'}${back ? 'a' : 'e'}`;
}
Object.assign(termTr, {
  'Sea canoe': 'Deniz kanosu',
  'Air conditioning in every cabin (8 hours a day)': 'Tüm kabinlerde klima (günde 8 saat)',
  'Bar and music system': 'Bar ve müzik sistemi',
  'Sunbeds and beach towels': 'Şezlonglar ve plaj havluları',
  'Barbecue, ice maker and dishwasher in the galley': 'Mutfakta barbekü, buz makinesi ve bulaşık makinesi',
  '500 HP MAN engine': '500 HP MAN motor',
  'Beach towels': 'Plaj havluları',
  '460 HP Iveco engine': '460 HP Iveco motor',
});
Object.assign(termTr, {
  'Built in 2025': '2025 yapımı',
  'Twin Volvo Penta D8 engines (1,200 HP)': '2 x Volvo Penta D8 motor (toplam 1.200 HP)',
  'Cruises at 15 knots, up to 25': '15 knot seyir, 25 knot azami hız',
  'Burmese teak decks': 'Birmanya tiki güverte',
  'Swim platform': 'Yüzme platformu',
  'Deck sound system': 'Güverte ses sistemi',
  'Smart TV': 'Akıllı TV',
  'Laundry': 'Çamaşır makinesi',
  'Up to 8 guests on day charters': 'Günlük turlarda 8 misafire kadar',
});
Object.assign(termTr, { 'Freshly refitted for 2026': '2026 için yenilendi', 'Scania 370 HP engine': 'Scania 370 HP motor', 'Cruises at 8 knots': '8 knot seyir hızı', 'Greek-flagged, based in Rhodes': 'Yunan bayraklı, Rodos’ta konuşlu' });
Object.assign(termTr, { 'Zodiac tender': 'Zodiac bot', 'Refitted in 2025': '2025’te yenilendi', 'Shaded aft deck with bar and dining table': 'Bar ve yemek masalı gölgeli kıç güverte', 'Foredeck sun mattresses': 'Baş güvertede güneşlenme minderleri', 'TV with Netflix': 'Netflix’li TV', 'Hi-fi sound system': 'Hi-fi ses sistemi', 'Baby cot on request': 'İstek üzerine bebek yatağı', '350 HP engine': '350 HP motor' });
Object.assign(termTr, { 'Air conditioning in every cabin (20 to 24 hours a day)': 'Tüm kabinlerde klima (günde 20-24 saat)', 'Bow seating area': 'Baş güvertede oturma köşesi', 'Sun mattresses under a folding awning': 'Katlanır tente altında güneşlenme minderleri', 'Coffee bar in the saloon': 'Salonda kahve barı', 'Solar panels': 'Güneş panelleri' });
Object.assign(termTr, { 'Inflatable water toys': 'Şişme su oyuncakları', 'Board and card games': 'Kutu ve kart oyunları', 'Water skis, wakeboard and ringo at extra cost': 'Ek ücretle su kayağı, wakeboard ve ringo', 'Air conditioning up to 8 hours a day': 'Günde 8 saate kadar klima', 'Shaded aft deck with a dining table for the whole group': 'Tüm grubun sığdığı yemek masalı gölgeli kıç güverte', 'Bluetooth music system': 'Bluetooth müzik sistemi', 'Satellite smart TV': 'Uydu yayınlı akıllı TV', 'Coffee machines and ice maker': 'Kahve makineleri ve buz makinesi', 'Hair dryer': 'Saç kurutma makinesi', 'Laundry and iron': 'Çamaşır makinesi ve ütü', '450 HP engine': '450 HP motor' });
Object.assign(termTr, { 'Tender (75 HP)': 'Bot (75 HP)', 'Air conditioning with no daily limit': 'Saat sınırı olmayan klima', 'Flybridge with loungers and sofas': 'Şezlonglu ve oturma gruplu flybridge', 'Twin 280 HP Iveco engines': '2 x 280 HP Iveco motor' });
Object.assign(termTr, { 'Service tender': 'Servis botu', 'Single canoe': 'Tek kişilik kano', 'Air conditioning in every cabin (4 to 6 hours a day)': 'Tüm kabinlerde klima (günde 4-6 saat)', 'Upper deck with sun mattresses, armchairs and deckchairs': 'Güneşlenme minderli, koltuklu ve şezlonglu üst güverte', 'Shaded aft deck with a dining table': 'Yemek masalı gölgeli kıç güverte', 'Foredeck seating under an awning': 'Baş güvertede tente altında oturma alanı', 'Swim ladder and deck shower': 'Yüzme merdiveni ve güverte duşu', 'Saloon with a corner sofa and satellite TV': 'Köşe koltuklu, uydu TV’li salon', 'Dishwasher and ice maker': 'Bulaşık makinesi ve buz makinesi' });
Object.assign(termTr, { 'Flybridge with tables and sofas': 'Masalı ve koltuklu flybridge', 'Children’s play area': 'Çocuk oyun alanı', 'Coffee machines': 'Kahve makineleri', 'Air conditioning in every cabin (12 hours a day)': 'Tüm kabinlerde klima (günde 12 saat)', 'PlayStation': 'PlayStation', '7.5 m beam': '7,5 m en', 'Twin 350 HP Baudouin engines': '2 x 350 HP Baudouin motor', 'Cruises at up to 10 knots': 'En fazla 10 knot hız' });
