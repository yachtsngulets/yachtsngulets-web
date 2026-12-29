// Region pages under the "Destinations" menu (EN + TR). One shared layout: src/components/RegionPage.astro.
// Copy is original to this site. Text supports [link](/url/) and **bold**.
import type { Yacht } from './yachts';
import type { Route } from './routes/types';

export type Item = [string, string, string?]; // name, text, optional link
export type Loc = {
  title: string; desc: string; eb: string; h1: string; lede: string;
  facts: [string, string, string][]; // label, value, anchor id
  why: { h: string; t: string; list: [string, string][] };
  places: { eb: string; h: string; sub: string; list: Item[] };
  sights: { h: string; list: [string, string][] };
  food: { h: string; list: [string, string][] };
  night: { h: string; list: [string, string][] };
  weather: { h: string; sub: string; notes: string[]; foot: string };
  getting: { h: string; t: string };
  faq: [string, string][];
};
export type Region = {
  key: string; name: [string, string]; en: string; tr: string;
  img?: string; // destPhotos key for the hero; otherwise the best yacht photo in the pool
  pool: (y: Yacht) => boolean;
  routes: (r: Route) => boolean;
  order?: string[]; // preferred route order
  limit?: number; // show only a hand-picked selection, with a link to the full fleet
  temps: [number, number][]; // May..Oct: air high, sea
  dest: string; // hidden "destination" value on the form
  l: { en: Loc; tr: Loc };
};

const port = (...p: string[]) => (y: Yacht) => !!y.port && p.includes(y.port);

const bodrum: Region = {
  key: 'bodrum', name: ['Bodrum', 'Bodrum'], en: '/blue-cruise-bodrum/', tr: '/tr/bodrum-baslangicli-mavi-yolculuk-turlari/',
  pool: port('Bodrum'), routes: (r) => r.port === 'Bodrum', dest: 'Bodrum',
  temps: [[25, 20], [30, 23], [33, 25], [33, 26], [29, 25], [25, 22]],
  l: {
    en: {
      title: 'Blue Cruise from Bodrum: Private Gulet & Yacht Charter',
      desc: 'Charter a private gulet or motor yacht from Bodrum with captain and crew. Gökova bays, Knidos and the Greek islands, live weekly prices and a reply within 24 hours.',
      eb: 'Aegean coast · Turkey', h1: 'Blue cruise from Bodrum',
      lede: 'Bodrum is where the gulet was born, and it is still the most glamorous place to step aboard one. Spend an evening in a harbor watched over by a crusader castle, then wake up in a pine-fringed cove of the Gulf of Gökova with nobody else in sight.',
      facts: [
        ['Fly into', 'Milas–Bodrum (BJV), about 40 minutes by car', 'getting'],
        ['Boarding', 'Usually Saturday afternoon; other days on many yachts', 'getting'],
        ['Best months', 'June and September; May and October for value', 'weather'],
        ['Where you sail', 'Gökova, Knidos, Kos and the Dodecanese', 'places'],
        ['Must-see', 'Castle of St. Peter, Gümüşlük at sunset', 'ashore'],
        ['Taste', 'Çökertme kebab, line-caught fish, mandarins', 'ashore'],
        ['Evenings', 'Yalıkavak marina, Türkbükü beach clubs', 'ashore'],
        ['Itineraries', 'Seven-night loops and one-way routes', 'routes'],
      ],
      why: {
        h: 'Why sail from Bodrum',
        t: 'No other Turkish port gives you this much choice in a single week. Turn east and you have the long, green Gulf of Gökova; turn south and the ruins of Knidos stand at the tip of the Datça peninsula; look west and the Greek island of Kos is barely an hour away. Bodrum also has the deepest pool of yachts on the coast, from family-sized gulets to [motor yachts](/boat-category/motor-yachts/) with a jacuzzi on the flybridge.',
        list: [
          ['A real town at either end', 'Arrive a day early for dinner by the castle, or stay on after the cruise. Bodrum has the best hotels and restaurants on the Aegean coast of Turkey.'],
          ['Easy to reach', 'Milas–Bodrum airport has direct summer flights from much of Europe and quick connections through Istanbul from the Americas.'],
          ['Two countries in one week', 'Kos, Kalymnos and Patmos are within easy reach, and your broker arranges the paperwork for crossing into Greece.'],
        ],
      },
      places: {
        eb: 'Where you sail', h: 'Bays and islands near Bodrum', sub: 'The anchorages our guests remember most. Your captain chooses the order each morning, depending on the wind.',
        list: [
          ['Orak Island', 'Water so clear the anchor chain seems to float. A swim stop guests ask to repeat.'],
          ['Sedir Island', 'Home of Cleopatra Beach, whose pale, round-grained sand is protected. You walk past the ruins of ancient Kedrai to reach it.'],
          ['Seven Islands', 'A scatter of wooded islets at the far end of Gökova. No roads, often no phone signal, and the quietest nights of the week.'],
          ['English Harbor', 'A deep, hidden inlet named for the boats that sheltered here in the Second World War. Today there is one small restaurant and very little else.'],
          ['Karaada', 'Just off Bodrum town, with a warm spring in a sea cave. An easy first or last swim of the week.'],
          ['Knidos', 'An ancient city at the very tip of the Datça peninsula, with two harbors, a theater and some of the best sunsets in Turkey.'],
        ],
      },
      sights: { h: 'Before you board', list: [
        ['Castle of St. Peter', 'The Knights Hospitaller built it with stones from the Mausoleum. Inside is the Museum of Underwater Archaeology.'],
        ['Mausoleum of Halicarnassus', 'Little survives of this Wonder of the Ancient World, but the site shows how vast it was.'],
        ['Gümüşlük', 'A fishing village on the ruins of ancient Myndos. Book a table at the water’s edge for sunset.'],
        ['The windmills', 'On the ridge between Bodrum and Gümbet, with the best view over both bays.'],
      ] },
      food: { h: 'Local flavors', list: [
        ['Çökertme kebab', 'Bodrum’s own dish: strips of beef over crisp matchstick potatoes and garlic yogurt.'],
        ['Fish and meze', 'Sea bass and bream grilled simply, with sea beans, smoked eggplant and herb yogurts.'],
        ['Bodrum mandarins', 'Small, sweet and fragrant. You will meet them in juice, jam and dessert.'],
      ] },
      night: { h: 'Evenings ashore', list: [
        ['Yalıkavak Marina', 'Superyachts, designer boutiques and some of the best restaurants on the peninsula.'],
        ['Türkbükü and Gölköy', 'Wooden jetties, beach clubs and long, late dinners on the quieter north shore.'],
        ['Bodrum old town', 'Lanes of handmade leather sandals, linen and ceramics, and a lively waterfront after dark.'],
      ] },
      weather: { h: 'Bodrum weather by month', sub: 'Average daytime highs and sea temperatures through the charter season.',
        notes: ['Green, quiet and the best value', 'Warm sea, long evenings, few boats', 'Peak season; the afternoon breeze keeps it fresh', 'Hottest and busiest; book early', 'The warmest sea of the year; our favorite month', 'Mild days, calm bays, good value'],
        foot: 'Rounded averages. Bodrum sees more of the summer [meltemi wind](/meltemi-winds/) than the southern coast, so captains plan the afternoons in sheltered bays.' },
      getting: { h: 'Getting there and boarding', t: 'Most guests fly into **Milas–Bodrum (BJV)**, about 40 minutes from Bodrum Marina by car; your broker can arrange a private transfer. Some yachts board at Yalıkavak or Turgutreis instead, which is about the same distance. From the Americas, the easiest route is usually an overnight flight to Istanbul and a one-hour hop to Bodrum.\n\nBoarding is usually in the afternoon, and you leave the yacht after breakfast on the last morning. Many yachts can start on any day of the week outside July and August. See our [airport and transfer guide](/how-to-get-transfer-from-milas-and-dalaman-airports-to-ports/) for more detail.' },
      faq: [
        ['How much does it cost to hire a gulet in Bodrum for a week?', 'The live prices above show the current range. A classic gulet for a family starts at around the lowest figure shown, while large luxury gulets and motor yachts can run well into six figures. Food, drinks and VAT are usually on top; your written offer spells out exactly what is included.'],
        ['Can we rent a private yacht in Bodrum just for our family?', 'Yes. Every yacht on this page is chartered privately, with her own captain and crew, for your group only. Nobody else comes aboard.'],
        ['Which large yachts are based in Bodrum?', 'Two very different ones to start with: [Oguz Khan, a 51-meter motor sailer](/boats/oguz-khan/) launched in 2025, with ten crew for twelve guests, and [Archsea, a 31-meter motor yacht](/boats/archsea/) with a main-deck master suite and a jacuzzi on the flybridge, for up to nine.'],
        ['Can we sail from Bodrum to the Greek islands?', 'Yes. Kos, Kalymnos, Leros and Patmos are popular. We arrange the port clearance; you only need a passport valid for Schengen travel, and Greek port fees and cruising tax are added to the price.'],
        ['Is a fortnight from Bodrum too long?', 'Not at all. Two weeks lets you combine Gökova with Knidos and the Gulf of Hisarönü, or Turkey with the Dodecanese, without long passages.'],
        ['Do we need a boating licence to hire a yacht in Bodrum?', 'No. All of our yachts come with a professional captain and crew, so nobody in your group needs a licence or any sailing experience.'],
        ['Can we sail from Bodrum to Patmos and back in 7 nights?', 'Yes. [A week from Bodrum to Patmos by private gulet](/bodrum-to-patmos-and-back-7-nights-private-gulet-small-group/) gives you time for Kos, Kalymnos, Leros, Patmos and Lipsi. In late August the meltemi blows from the north, so the captain sails early in the day and keeps the route flexible. If you can travel within a window of dates rather than on one fixed day, you will have more gulets to choose from.'],
      ],
    },
    tr: {
      title: 'Bodrum Başlangıçlı Mavi Yolculuk Turları ve Özel Gulet Kiralama',
      desc: 'Bodrum’dan kaptan ve mürettebatlı özel gulet veya motor yat kiralayın. Gökova koyları, Knidos ve Yunan adaları; güncel haftalık fiyatlar ve 24 saatte yanıt.',
      eb: 'Ege kıyısı · Türkiye', h1: 'Bodrum başlangıçlı mavi yolculuk',
      lede: 'Gulet Bodrum’da doğdu ve bir gulete binmek için hâlâ en şık adres burası. Akşamı kalenin gölgesindeki limanda geçirin, sabaha Gökova Körfezi’nin çamlarla çevrili bir koyunda, etrafta kimse yokken uyanın.',
      facts: [
        ['Havalimanı', 'Milas–Bodrum (BJV), araçla yaklaşık 40 dakika', 'getting'],
        ['Biniş', 'Genellikle cumartesi öğleden sonra; birçok yatta başka günler de mümkün', 'getting'],
        ['En iyi aylar', 'Haziran ve eylül; uygun fiyat için mayıs ve ekim', 'weather'],
        ['Rota', 'Gökova, Knidos, İstanköy ve Onikiadalar', 'places'],
        ['Görülecekler', 'Bodrum Kalesi, gün batımında Gümüşlük', 'ashore'],
        ['Lezzetler', 'Çökertme kebabı, taze balık, Bodrum mandalinası', 'ashore'],
        ['Akşamlar', 'Yalıkavak marina, Türkbükü beach club’ları', 'ashore'],
        ['Rotalar', 'Yedi gecelik turlar ve tek yön rotalar', 'routes'],
      ],
      why: {
        h: 'Neden Bodrum’dan başlamalı',
        t: 'Türkiye’de bir haftada bu kadar seçenek sunan başka bir liman yok. Doğuya dönerseniz uzun ve yemyeşil Gökova Körfezi, güneye inerseniz Datça yarımadasının ucunda Knidos antik kenti, batıya bakarsanız bir saat mesafedeki İstanköy (Kos). Bodrum, aile boyu guletlerden flybridge’inde jakuzi olan [motor yatlara](/tr/boat-category/motor-yatlar/) kadar kıyının en geniş yat seçeneğine de sahip.',
        list: [
          ['İki ucunda da gerçek bir şehir', 'Bir gün erken gelip kalenin dibinde akşam yemeği yiyin ya da turdan sonra birkaç gün kalın. Ege kıyımızın en iyi otelleri ve restoranları burada.'],
          ['Ulaşım kolay', 'Milas–Bodrum Havalimanı’na yazın Avrupa’nın birçok şehrinden direkt uçuş var, İstanbul üzerinden bağlantı da çok kolay.'],
          ['Bir haftada iki ülke', 'İstanköy, Kalimnos ve Patmos yakın; Yunanistan’a geçiş işlemlerini danışmanınız ayarlar.'],
        ],
      },
      places: {
        eb: 'Nerelere gidilir', h: 'Bodrum çevresindeki koylar ve adalar', sub: 'Misafirlerimizin en çok hatırladığı demir yerleri. Sırayı her sabah rüzgâra göre kaptanınız belirler.',
        list: [
          ['Orak Adası', 'Su o kadar berrak ki zincir havada asılı duruyor gibi. Misafirlerin tekrar gitmek istediği bir yüzme molası.'],
          ['Sedir Adası', 'Kumu koruma altındaki Kleopatra Plajı burada. Plaja antik Kedrai kalıntılarının arasından yürüyerek ulaşılıyor.'],
          ['Yedi Adalar', 'Gökova’nın en ucunda ormanlık adacıklar. Yol yok, çoğu zaman telefon da çekmiyor; haftanın en sessiz geceleri.'],
          ['İngiliz Limanı', 'İkinci Dünya Savaşı’nda teknelerin saklandığı derin ve gizli bir koy. Bugün tek bir küçük restoran var, o kadar.'],
          ['Karaada', 'Bodrum’un hemen karşısında, deniz mağarasında ılık bir kaynak. Haftanın ilk ya da son yüzmesi için ideal.'],
          ['Knidos', 'Datça yarımadasının en ucunda iki limanlı antik kent; tiyatrosu ve Türkiye’nin en güzel gün batımlarından biriyle.'],
        ],
      },
      sights: { h: 'Yatа binmeden önce', list: [
        ['Bodrum Kalesi', 'Rodos Şövalyeleri’nin Mozole’nin taşlarıyla yaptığı kale. İçinde Sualtı Arkeoloji Müzesi var.'],
        ['Halikarnas Mozolesi', 'Antik dünyanın yedi harikasından birinden geriye az şey kalmış, ama alan ne kadar büyük olduğunu gösteriyor.'],
        ['Gümüşlük', 'Antik Myndos’un üzerinde bir balıkçı köyü. Gün batımı için su kenarında bir masa ayırtın.'],
        ['Yel değirmenleri', 'Bodrum ile Gümbet arasındaki sırtta; iki koya da en güzel bakış buradan.'],
      ] },
      food: { h: 'Yerel lezzetler', list: [
        ['Çökertme kebabı', 'Bodrum’un kendi yemeği: çıtır kibrit patates üzerinde et ve sarımsaklı yoğurt.'],
        ['Balık ve meze', 'Sade ızgara levrek ve çipura; deniz börülcesi, közlenmiş patlıcan ve otlu yoğurtlarla.'],
        ['Bodrum mandalinası', 'Küçük, tatlı ve mis kokulu. Suyunda, reçelinde, tatlısında karşınıza çıkacak.'],
      ] },
      night: { h: 'Karada akşamlar', list: [
        ['Yalıkavak Marina', 'Süper yatlar, tasarım butikleri ve yarımadanın en iyi restoranlarından bazıları.'],
        ['Türkbükü ve Gölköy', 'Ahşap iskeleler, beach club’lar ve daha sakin kuzey kıyısında uzun akşam yemekleri.'],
        ['Bodrum çarşısı', 'El yapımı deri sandaletler, keten ve seramik; hava kararınca canlanan bir sahil.'],
      ] },
      weather: { h: 'Aylara göre Bodrum’da hava', sub: 'Sezon boyunca ortalama gündüz sıcaklığı ve deniz suyu sıcaklığı.',
        notes: ['Yeşil, sakin ve en uygun fiyatlı dönem', 'Ilık deniz, uzun akşamlar, az tekne', 'Yüksek sezon; öğleden sonra esen rüzgâr serinletir', 'En sıcak ve en kalabalık ay; erken rezervasyon yapın', 'Yılın en sıcak denizi; bizim favori ayımız', 'Ilık günler, sakin koylar, uygun fiyat'],
        foot: 'Yuvarlanmış ortalamalar. Bodrum, güney kıyısına göre yaz meltemini daha çok alır; kaptanlar öğleden sonraları korunaklı koylarda geçirecek şekilde plan yapar.' },
      getting: { h: 'Ulaşım ve biniş', t: 'Misafirlerin çoğu **Milas–Bodrum Havalimanı’na (BJV)** iner; Bodrum Marina araçla yaklaşık 40 dakika. Danışmanınız özel transfer ayarlayabilir. Bazı yatlar Yalıkavak veya Turgutreis’ten kalkar, mesafe hemen hemen aynıdır.\n\nBiniş genellikle öğleden sonra yapılır, son sabah kahvaltıdan sonra yattan ayrılırsınız. Temmuz ve ağustos dışında birçok yat haftanın her günü başlayabilir.' },
      faq: [
        ['Bodrum’da bir haftalık gulet kiralama ne kadar?', 'Yukarıdaki güncel fiyatlar aralığı gösteriyor. Bir aile için klasik gulet en düşük rakamdan başlar; büyük lüks guletler ve motor yatlar çok daha yükseğe çıkabilir. Yiyecek, içecek ve KDV genellikle ayrıdır; yazılı teklifiniz neyin dahil olduğunu açıkça gösterir.'],
        ['Bodrum’da sadece ailemiz için özel yat kiralayabilir miyiz?', 'Evet. Bu sayfadaki tüm yatlar kaptanı ve mürettebatıyla yalnızca sizin grubunuza kiralanır. Başka kimse yata binmez.'],
        ['Bodrum’da hangi büyük yatlar var?', 'Birbirinden çok farklı iki örnek: 2025’te denize inen, on iki misafire on mürettebatlı [51 metrelik motor sailer Oguz Khan](/tr/boats/oguz-khan-yat/) ve ana güvertede master süiti, flybridge’inde jakuzisi olan, dokuz kişilik [31 metrelik motor yat Archsea](/tr/boats/archsea-yat/).'],
        ['Bodrum’dan Yunan adalarına gidebilir miyiz?', 'Evet. İstanköy, Kalimnos, Leros ve Patmos çok tercih edilir. Liman işlemlerini biz ayarlarız; Schengen için geçerli pasaport yeterlidir. Yunan liman ücretleri ve seyir vergisi fiyata eklenir.'],
        ['Ehliyet gerekiyor mu?', 'Hayır. Tüm yatlarımız profesyonel kaptan ve mürettebatla gelir; grubunuzda kimsenin belgeye ya da deneyime ihtiyacı yoktur.'],
      ],
    },
  },
};

const marmaris: Region = {
  key: 'marmaris', name: ['Marmaris', 'Marmaris'], en: '/blue-cruise-marmaris/', tr: '/tr/marmaris-baslangicli-mavi-tur/',
  pool: port('Marmaris', 'Bozburun'), routes: (r) => r.port === 'Marmaris' || r.port === 'Bozburun', dest: 'Marmaris',
  temps: [[26, 20], [31, 23], [34, 25], [34, 26], [30, 25], [26, 22]],
  l: {
    en: {
      title: 'Blue Cruise from Marmaris: Private Yacht Charter, Bozburun & Datça',
      desc: 'Charter a private gulet or yacht from Marmaris, our home port. Bozburun, the Gulf of Hisarönü, Datça and Rhodes, with live weekly prices and crew included.',
      eb: 'Our home port · Turkey', h1: 'Blue cruise from Marmaris',
      lede: 'Our office looks out over this harbor, and these are the waters we know best. Marmaris sits in a deep bay ringed by pine-covered mountains, the gateway to the wild Bozburun and Datça peninsulas, where fishing villages and empty coves still outnumber hotels.',
      facts: [
        ['Fly into', 'Dalaman (DLM), about 90 minutes by car', 'getting'],
        ['Boarding', 'Usually Saturday afternoon; flexible outside peak weeks', 'getting'],
        ['Best months', 'Late May to mid October; June and September shine', 'weather'],
        ['Where you sail', 'Hisarönü, Bozburun, Datça, Symi and Rhodes', 'places'],
        ['Must-see', 'Knidos, Selimiye village, Kumlubük', 'ashore'],
        ['Taste', 'Pine honey, almonds and Datça olive oil', 'ashore'],
        ['Evenings', 'Netsel Marina and the old town lanes', 'ashore'],
        ['Itineraries', 'Loops to Hisarönü, Gulf of Fethiye, the Dodecanese', 'routes'],
      ],
      why: {
        h: 'Why sail from Marmaris',
        t: 'Marmaris is the quiet insider’s choice. Within an hour of leaving the marina you are among the coves of the Bozburun peninsula, one of the least developed stretches of the Turkish coast, and the Gulf of Hisarönü is among the calmest cruising grounds in the Aegean. Because we are based here, we know each captain and yacht personally.',
        list: [
          ['Sheltered water', 'The gulfs of Hisarönü and Symi are protected from the summer wind, so passages are short and anchorages calm.'],
          ['Villages, not resorts', 'Selimiye, Bozburun and Söğüt are still working villages, with a handful of excellent waterside restaurants.'],
          ['Greece on the horizon', 'Symi and Rhodes are close enough to add to a week, with the clearance arranged for you.'],
        ],
      },
      places: {
        eb: 'Where you sail', h: 'Bays and villages near Marmaris', sub: 'A week from Marmaris usually follows the coast of the Bozburun and Datça peninsulas. These are our favorite stops.',
        list: [
          ['Kumlubük', 'A wide sandy bay just south of Marmaris, a gentle first anchorage on the evening you board.'],
          ['Selimiye', 'A village of stone houses on a perfect natural harbor, with some of the best fish restaurants on the coast.'],
          ['Bozburun', 'The home of Turkish boatbuilding, where gulets are still built by hand on the waterfront.'],
          ['Söğüt and Taşlıca', 'A pair of quiet bays at the end of the peninsula, facing the Greek island of Symi.'],
          ['Bencik', 'A narrow fjord-like inlet near Datça, still and green, a favorite overnight stop.'],
          ['Knidos', 'The ancient city at the western tip of Datça, best reached by sea and best seen at sunset.'],
        ],
      },
      sights: { h: 'Before you board', list: [
        ['Marmaris Castle', 'A small Ottoman fortress above the old harbor, with a museum and wide views over the bay.'],
        ['Old Datça', 'Cobbled lanes, bougainvillea and stone houses, about an hour up the peninsula.'],
        ['Amos and Kedrai', 'Ancient ruins tucked into the hills around the bay, reached by short walks from anchor.'],
        ['Dalyan', 'The river, the Lycian rock tombs and Turtle Beach, an easy day trip on the way to the airport.'],
      ] },
      food: { h: 'Local flavors', list: [
        ['Marmaris pine honey', 'Most of the world’s pine honey comes from these hills. Try it with clotted cream at breakfast.'],
        ['Datça almonds and olive oil', 'Grown on the peninsula and used generously by every cook on the coast.'],
        ['Fish in Selimiye', 'Grilled octopus, fresh catch and meze at tables a few steps from the water.'],
      ] },
      night: { h: 'Evenings ashore', list: [
        ['Netsel Marina', 'Waterfront restaurants and cafés, an elegant place for a last dinner.'],
        ['The old town', 'Narrow lanes behind the castle with small bars and craft shops.'],
        ['Village dinners', 'In Selimiye and Bozburun, the evening is a long fish supper by the harbor.'],
      ] },
      weather: { h: 'Marmaris weather by month', sub: 'Average daytime highs and sea temperatures through the charter season.',
        notes: ['Wildflowers and quiet bays; the best value', 'Warm water and long evenings', 'Hot days; the gulfs stay sheltered', 'Hottest month; shade and swims all day', 'Warmest sea, softer light; a local favorite', 'Mild and peaceful, still good for swimming'],
        foot: 'Rounded averages. The bays south of Marmaris are well protected from the summer wind.' },
      getting: { h: 'Getting there and boarding', t: 'The nearest airport is **Dalaman (DLM)**, about 90 minutes by car; Milas–Bodrum (BJV) is a little over two hours. Your broker can arrange a private transfer. From the Americas, fly to Istanbul and take the short connection to Dalaman.\n\nYachts board at Marmaris or Netsel marina in the afternoon, and you leave after breakfast on the last morning. A day in **Dalyan** on the way to or from the airport is well worth it. See our [airport and transfer guide](/how-to-get-transfer-from-milas-and-dalaman-airports-to-ports/).' },
      faq: [
        ['How much is a private gulet hire from Marmaris for a week?', 'The live prices on this page show today’s range for the whole yacht with crew. Food, drinks and VAT are usually extra; your offer lists exactly what is included.'],
        ['Can we rent a yacht in Marmaris for just a few days?', 'Outside July and August, many yachts take shorter charters of three to five nights. Ask your broker and we will tell you which are free.'],
        ['Do you have a 4-cabin gulet in Marmaris?', 'Yes. [Mio Vento is a 4-cabin gulet based in Marmaris](/boats/mio-vento/), 26 meters long and refitted in 2025, for up to eight guests with a crew of five. Rates start from €2,000 a day for the whole boat.'],
        ['Can we charter a luxury sailing yacht in Marmaris?', 'Yes. [Ubi Bene is a 44-meter luxury sailing yacht based in Marmaris](/boats/ubi-bene/), with two masts and a high-end sailing rig. She has five cabins for twelve guests and a crew of seven. Rates start from €6,000 a day for the whole yacht, plus a 15% APA for running costs.'],
        ['Which large yachts are based in Marmaris?', 'For fourteen guests, look at [De Love, a 50-meter motor sailer gulet](/boats/de-love/) built in 2024 with seven master-size cabins. For twelve who prefer engines to sails, [Deep Water is a 39-meter motor yacht](/boats/deep-water/) with six cabins and a water slide.'],
        ['Can we visit Rhodes or Symi from Marmaris?', 'Yes. We arrange the clearance for entering Greece. Greek port fees and cruising tax are added to the price.'],
        ['Is Marmaris good for a family holiday on a yacht?', 'It is one of the best. The water is calm, passages are short and the village stops are relaxed and welcoming to children.'],
        ['Do we need a boat licence to hire a yacht in Marmaris?', 'No. Every yacht comes with a professional captain and crew.'],
      ],
    },
    tr: {
      title: 'Marmaris Başlangıçlı Mavi Tur: Özel Yat ve Gulet Kiralama',
      desc: 'Ofisimizin bulunduğu Marmaris’ten özel gulet veya yat kiralayın. Bozburun, Hisarönü Körfezi, Datça ve Rodos; güncel haftalık fiyatlar, mürettebat dahil.',
      eb: 'Evimiz · Türkiye', h1: 'Marmaris başlangıçlı mavi tur',
      lede: 'Ofisimiz bu limana bakıyor ve en iyi tanıdığımız sular bunlar. Marmaris, çam kaplı dağlarla çevrili derin bir koyda; balıkçı köylerinin ve ıssız koyların hâlâ otellerden fazla olduğu Bozburun ve Datça yarımadalarının kapısı.',
      facts: [
        ['Havalimanı', 'Dalaman (DLM), araçla yaklaşık 90 dakika', 'getting'],
        ['Biniş', 'Genellikle cumartesi öğleden sonra; yoğun haftalar dışında esnek', 'getting'],
        ['En iyi aylar', 'Mayıs sonundan ekim ortasına; haziran ve eylül harika', 'weather'],
        ['Rota', 'Hisarönü, Bozburun, Datça, Sömbeki ve Rodos', 'places'],
        ['Görülecekler', 'Knidos, Selimiye köyü, Kumlubük', 'ashore'],
        ['Lezzetler', 'Çam balı, badem ve Datça zeytinyağı', 'ashore'],
        ['Akşamlar', 'Netsel Marina ve eski çarşı sokakları', 'ashore'],
        ['Rotalar', 'Hisarönü, Fethiye Körfezi ve Onikiadalar turları', 'routes'],
      ],
      why: {
        h: 'Neden Marmaris’ten başlamalı',
        t: 'Marmaris işin içinden olanların tercihi. Marinadan çıktıktan bir saat sonra Türkiye kıyısının en az yapılaşmış bölgelerinden Bozburun yarımadasının koylarındasınız; Hisarönü Körfezi ise Ege’nin en sakin seyir alanlarından biri. Burada yerleşik olduğumuz için her kaptanı ve her yatı yakından tanıyoruz.',
        list: [
          ['Korunaklı sular', 'Hisarönü ve Sömbeki körfezleri yaz rüzgârından korunur; seyirler kısa, demir yerleri sakindir.'],
          ['Tatil köyü değil, köy', 'Selimiye, Bozburun ve Söğüt hâlâ yaşayan köyler; su kenarında birkaç mükemmel restoranla.'],
          ['Ufukta Yunanistan', 'Sömbeki ve Rodos haftaya eklenecek kadar yakın; işlemleri biz ayarlarız.'],
        ],
      },
      places: {
        eb: 'Nerelere gidilir', h: 'Marmaris çevresindeki koylar ve köyler', sub: 'Marmaris’ten bir hafta genellikle Bozburun ve Datça yarımadalarının kıyısını izler. En sevdiğimiz duraklar:',
        list: [
          ['Kumlubük', 'Marmaris’in hemen güneyinde geniş kumlu bir koy; biniş akşamı için yumuşak bir ilk durak.'],
          ['Selimiye', 'Kusursuz bir doğal limanda taş evli bir köy; kıyının en iyi balık restoranlarından bazılarıyla.'],
          ['Bozburun', 'Türk tekne yapımcılığının merkezi; guletler hâlâ sahilde elde yapılıyor.'],
          ['Söğüt ve Taşlıca', 'Yarımadanın ucunda, Sömbeki adasına bakan iki sakin koy.'],
          ['Bencik', 'Datça yakınlarında fiyort gibi dar ve yeşil bir koy; gece kalmak için favorimiz.'],
          ['Knidos', 'Datça’nın batı ucundaki antik kent; denizden ulaşmak ve gün batımında görmek en güzeli.'],
        ],
      },
      sights: { h: 'Yatа binmeden önce', list: [
        ['Marmaris Kalesi', 'Eski limanın üstünde küçük bir Osmanlı kalesi; müzesi ve geniş koy manzarasıyla.'],
        ['Eski Datça', 'Arnavut kaldırımlı sokaklar, begonviller ve taş evler; yarımadanın yaklaşık bir saat içerisinde.'],
        ['Amos ve Kedrai', 'Koyun çevresindeki tepelere gizlenmiş antik kalıntılar; demir yerinden kısa yürüyüşlerle.'],
        ['Dalyan', 'Nehir, Likya kaya mezarları ve İztuzu Plajı; havalimanı yolunda kolay bir günlük gezi.'],
      ] },
      food: { h: 'Yerel lezzetler', list: [
        ['Marmaris çam balı', 'Dünyadaki çam balının büyük kısmı bu tepelerden çıkıyor. Kahvaltıda kaymakla deneyin.'],
        ['Datça bademi ve zeytinyağı', 'Yarımadada yetişiyor ve kıyıdaki her aşçı cömertçe kullanıyor.'],
        ['Selimiye’de balık', 'Izgara ahtapot, günün balığı ve meze; denize birkaç adım mesafedeki masalarda.'],
      ] },
      night: { h: 'Karada akşamlar', list: [
        ['Netsel Marina', 'Sahil restoranları ve kafeler; son akşam yemeği için zarif bir yer.'],
        ['Eski çarşı', 'Kalenin arkasındaki dar sokaklarda küçük barlar ve el sanatları dükkânları.'],
        ['Köy akşamları', 'Selimiye ve Bozburun’da akşam, limanda uzun bir balık sofrası demek.'],
      ] },
      weather: { h: 'Aylara göre Marmaris’te hava', sub: 'Sezon boyunca ortalama gündüz sıcaklığı ve deniz suyu sıcaklığı.',
        notes: ['Kır çiçekleri ve sakin koylar; en uygun fiyat', 'Ilık deniz ve uzun akşamlar', 'Sıcak günler; körfezler korunaklı kalır', 'En sıcak ay; bütün gün gölge ve yüzme', 'En sıcak deniz, yumuşak ışık; yerlilerin favorisi', 'Ilık ve huzurlu, yüzmek için hâlâ güzel'],
        foot: 'Yuvarlanmış ortalamalar. Marmaris’in güneyindeki koylar yaz rüzgârından iyi korunur.' },
      getting: { h: 'Ulaşım ve biniş', t: 'En yakın havalimanı **Dalaman (DLM)**, araçla yaklaşık 90 dakika; Milas–Bodrum (BJV) iki saatin biraz üzerinde. Danışmanınız özel transfer ayarlayabilir.\n\nYatlar öğleden sonra Marmaris veya Netsel marinadan kalkar, son sabah kahvaltıdan sonra ayrılırsınız. Havalimanı yolunda **Dalyan**’da bir gün geçirmeye değer.' },
      faq: [
        ['Marmaris’ten bir haftalık özel gulet kiralama ne kadar?', 'Bu sayfadaki güncel fiyatlar, mürettebatlı yatın tamamı için bugünkü aralığı gösteriyor. Yiyecek, içecek ve KDV genellikle ayrıdır; teklifiniz neyin dahil olduğunu listeler.'],
        ['Marmaris’te birkaç günlüğüne yat kiralayabilir miyiz?', 'Temmuz ve ağustos dışında birçok yat üç ila beş gecelik kiralamaları kabul ediyor. Danışmanınıza sorun, hangilerinin boş olduğunu söyleyelim.'],
        ['Marmaris’te 4 kabinli gulet var mı?', 'Evet. [Marmaris çıkışlı 4 kabinli gulet Mio Vento](/tr/boats/mio-vento-gulet/) 26 metre boyunda, 2025’te yenilendi ve beş kişilik mürettebatıyla sekiz misafire kadar ağırlıyor. Teknenin tamamı günlük €2.000’den başlıyor.'],
        ['Marmaris’te lüks yelkenli yat kiralayabilir miyiz?', 'Evet. [Marmaris çıkışlı lüks yelkenli yat Ubi Bene](/tr/boats/ubi-bene-gulet/) 44 metre boyunda, iki direkli ve üst düzey yelken donanımına sahip. Beş kabininde on iki misafiri yedi kişilik mürettebatıyla ağırlar. Yatın tamamı günlük €6.000’den başlıyor; üzerine %15 APA eklenir.'],
        ['Marmaris’te hangi büyük yatlar var?', 'On dört kişiyseniz 2024 yapımı, hepsi master boyda yedi kabinli [50 metrelik motor sailer gulet De Love](/tr/boats/de-love-yat/). On iki kişiyseniz ve motor yat istiyorsanız altı kabinli, su kaydıraklı [39 metrelik motor yat Deep Water](/tr/boats/deep-water-yat/).'],
        ['Marmaris’ten Rodos veya Sömbeki’ye gidebilir miyiz?', 'Evet. Yunanistan’a giriş işlemlerini biz ayarlarız. Yunan liman ücretleri ve seyir vergisi fiyata eklenir.'],
        ['Marmaris aileyle yat tatili için uygun mu?', 'En iyilerinden biri. Deniz sakin, seyirler kısa, köy durakları rahat ve çocuklara karşı çok sıcak.'],
      ],
    },
  },
};

const gocek: Region = {
  key: 'gocek', name: ['Göcek & Fethiye', 'Göcek ve Fethiye'], en: '/blue-cruise-gocek/', tr: '/tr/gocek-fethiye-mavi-yolculuk/',
  pool: port('Göcek', 'Fethiye'), routes: (r) => r.port === 'Göcek' || r.port === 'Fethiye', dest: 'Göcek / Fethiye',
  temps: [[27, 21], [32, 24], [35, 26], [35, 27], [32, 26], [27, 23]],
  l: {
    en: {
      title: 'Blue Cruise from Göcek & Fethiye: The Twelve Islands by Private Yacht',
      desc: 'Charter a private gulet or yacht from Göcek or Fethiye. The Twelve Islands, Butterfly Valley, Kekova and the Lycian coast, with live weekly prices and crew.',
      eb: 'Lycian coast · Turkey', h1: 'Blue cruise from Göcek & Fethiye',
      lede: 'The Gulf of Fethiye is the most sheltered cruising ground in Turkey: a bay scattered with pine-covered islands, where the water stays glassy while the wind blows elsewhere. Göcek is twenty-five minutes from the airport, so you can be swimming off the stern the afternoon you land.',
      facts: [
        ['Fly into', 'Dalaman (DLM), 25 minutes to Göcek, 50 to Fethiye', 'getting'],
        ['Boarding', 'Usually Saturday or Sunday afternoon', 'getting'],
        ['Best months', 'May to October; the sea stays warm into autumn', 'weather'],
        ['Where you sail', 'Twelve Islands, Ölüdeniz, Kekova', 'places'],
        ['Must-see', 'Lycian rock tombs, the sunken city of Kekova', 'ashore'],
        ['Taste', 'Fethiye fish market, gözleme, Dalyan blue crab', 'ashore'],
        ['Evenings', 'Göcek’s marina promenade, Kaş old town', 'ashore'],
        ['Itineraries', 'Twelve Islands loops and Lycian coast routes', 'routes'],
      ],
      why: {
        h: 'Why sail from Göcek and Fethiye',
        t: 'If calm water matters most, this is the place. The Gulf of Fethiye shelters dozens of coves within an hour or two of each other, so you spend the day swimming and paddleboarding rather than under way. It is the coast we suggest most often to families with young children and to first-time charterers. Head further east and the Lycian coast leads to Kaş and the sunken city of Kekova.',
        list: [
          ['The calmest week in Turkey', 'Short hops between sheltered anchorages, flat water most afternoons.'],
          ['History in every bay', 'Lycian tombs, Byzantine churches and a submerged city along the way.'],
          ['Close to the airport', 'Dalaman is minutes away, which makes this an easy add-on to a land stay.'],
        ],
      },
      places: {
        eb: 'Where you sail', h: 'Bays and islands of the Gulf of Fethiye', sub: 'The Twelve Islands is a misnomer; there are more. These are the anchorages our guests love most.',
        list: [
          ['Tersane Island', 'A walled cove with the ruins of an old shipyard and a tiny summer restaurant.'],
          ['Cleopatra’s Bay', 'Ancient bath walls lie just below the surface. Snorkel over them before breakfast.'],
          ['Gemiler Island', 'Byzantine churches climb the hillside; the view from the top is worth the walk.'],
          ['Butterfly Valley', 'A gorge with a waterfall, reachable only by sea, below sheer cliffs.'],
          ['Ölüdeniz', 'The famous Blue Lagoon. See our guide on [getting from Fethiye to the Blue Lagoon](/how-far-is-fethiye-to-the-blue-lagoon/).'],
          ['Kekova', 'The sunken city of Simena and a castle above a village with no road access.'],
        ],
      },
      sights: { h: 'Before you board', list: [
        ['Tomb of Amyntas', 'A temple-fronted Lycian tomb carved into the cliff above Fethiye.'],
        ['Kayaköy', 'An abandoned hillside village of stone houses, hauntingly beautiful in late light.'],
        ['Saklıkent Gorge', 'A narrow canyon of cold, clear water, a refreshing half-day inland.'],
        ['Dalyan', 'River boats, rock tombs and Turtle Beach, close to Dalaman airport.'],
      ] },
      food: { h: 'Local flavors', list: [
        ['Fethiye fish market', 'Choose your fish at the stalls and have it cooked at the tables around them.'],
        ['Gözleme', 'Thin flatbread folded around cheese and herbs, cooked on a griddle by village women.'],
        ['Dalyan blue crab', 'Caught in the lagoon and served simply with lemon.'],
      ] },
      night: { h: 'Evenings ashore', list: [
        ['Göcek', 'A relaxed marina village with elegant restaurants and a long waterfront promenade.'],
        ['Fethiye harbor', 'Lively without being loud, with good rooftop bars over the bay.'],
        ['Kaş', 'On longer routes, a bohemian old town of boutiques and wine bars.'],
      ] },
      weather: { h: 'Göcek and Fethiye weather by month', sub: 'Average daytime highs and sea temperatures through the charter season.',
        notes: ['Warm enough to swim; quiet and good value', 'Long days, warm water', 'Hot; sheltered bays and cool swims', 'The warmest sea on the coast', 'Still summer; softer light and fewer boats', 'The sea stays warm late into the month'],
        foot: 'Rounded averages. The Gulf of Fethiye is the most sheltered cruising area in Turkey.' },
      getting: { h: 'Getting there and boarding', t: 'Fly into **Dalaman (DLM)**. Göcek marina is about 25 minutes away and Fethiye about 50, so a private transfer is short and easy. From the Americas, connect through Istanbul.\n\nBoarding is usually in the afternoon; many yachts in Göcek start on any day outside peak weeks. See our [airport and transfer guide](/how-to-get-transfer-from-milas-and-dalaman-airports-to-ports/).' },
      faq: [
        ['How much does it cost to hire a gulet in Göcek or Fethiye?', 'The prices on this page are live weekly rates for the whole yacht with crew. Food, drinks and VAT are usually extra; your offer lists exactly what applies.'],
        ['Is Göcek good for a family yacht holiday with young children?', 'It is our first suggestion for families. The water is calm, distances are short and there is a beach or a shallow cove nearly every day.'],
        ['Can we rent a yacht in Göcek and finish in Bodrum or Marmaris?', 'Yes, one-way charters are possible on many yachts, usually with a small repositioning fee.'],
        ['How far is Kekova from Göcek?', 'About a day and a half of easy cruising. A one-way week from Göcek to Kekova, or a fortnight there and back, works beautifully.'],
        ['Do we need a boating licence?', 'No. Every yacht comes with her own captain and crew.'],
        ['Are there small gulets for couples and small families on this coast?', 'Yes. Three- and four-cabin gulets from Fethiye, such as [Elena](/boats/elena/) and [Feyyaz Bey](/boats/feyyaz-bey/), suit a small party that wants a slow week of calm bays and long swims. You charter the whole boat, so the price of the yacht stays the same however many of you come; only food and drinks change with the headcount.'],
      ],
    },
    tr: {
      title: 'Göcek ve Fethiye Başlangıçlı Mavi Yolculuk: Özel Yat Kiralama',
      desc: 'Göcek veya Fethiye’den özel gulet ya da yat kiralayın. On İki Adalar, Kelebekler Vadisi, Kekova ve Likya kıyısı; güncel haftalık fiyatlar, mürettebat dahil.',
      eb: 'Likya kıyısı · Türkiye', h1: 'Göcek ve Fethiye’den mavi yolculuk',
      lede: 'Fethiye Körfezi Türkiye’nin en korunaklı seyir alanı: başka yerlerde rüzgâr eserken suyun cam gibi kaldığı, çam kaplı adalarla dolu bir körfez. Göcek havalimanına yirmi beş dakika; indiğiniz öğleden sonra kıçtan denize atlıyor olabilirsiniz.',
      facts: [
        ['Havalimanı', 'Dalaman (DLM); Göcek’e 25, Fethiye’ye 50 dakika', 'getting'],
        ['Biniş', 'Genellikle cumartesi veya pazar öğleden sonra', 'getting'],
        ['En iyi aylar', 'Mayıstan ekime; deniz sonbaharda da ılık', 'weather'],
        ['Rota', 'On İki Adalar, Ölüdeniz, Kekova', 'places'],
        ['Görülecekler', 'Likya kaya mezarları, Kekova batık şehri', 'ashore'],
        ['Lezzetler', 'Fethiye balık pazarı, gözleme, Dalyan mavi yengeci', 'ashore'],
        ['Akşamlar', 'Göcek marina sahili, Kaş eski şehir', 'ashore'],
        ['Rotalar', 'On İki Adalar turları ve Likya kıyısı rotaları', 'routes'],
      ],
      why: {
        h: 'Neden Göcek ve Fethiye’den başlamalı',
        t: 'Sakin deniz sizin için en önemlisiyse doğru adres burası. Fethiye Körfezi birbirine bir iki saat mesafede onlarca koyu barındırır; gününüz seyirle değil yüzme ve SUP ile geçer. Küçük çocuklu ailelere ve ilk kez yat kiralayanlara en sık önerdiğimiz bölge bu. Daha doğuya giderseniz Likya kıyısı sizi Kaş’a ve Kekova’nın batık şehrine götürür.',
        list: [
          ['Türkiye’nin en sakin haftası', 'Korunaklı demir yerleri arasında kısa geçişler, çoğu öğleden sonra düz deniz.'],
          ['Her koyda tarih', 'Yol boyunca Likya mezarları, Bizans kiliseleri ve batık bir şehir.'],
          ['Havalimanına yakın', 'Dalaman dakikalar mesafede; kara tatiline eklemek çok kolay.'],
        ],
      },
      places: {
        eb: 'Nerelere gidilir', h: 'Fethiye Körfezi’nin koyları ve adaları', sub: 'Adı On İki Adalar ama aslında daha fazlası var. Misafirlerimizin en sevdiği demir yerleri:',
        list: [
          ['Tersane Adası', 'Eski bir tersanenin kalıntıları ve yazın açılan minik bir restoranla çevrili bir koy.'],
          ['Kleopatra Koyu', 'Antik hamam duvarları suyun hemen altında. Kahvaltıdan önce üzerinde şnorkelle yüzün.'],
          ['Gemiler Adası', 'Yamaca tırmanan Bizans kiliseleri; tepedeki manzara yürüyüşe değer.'],
          ['Kelebekler Vadisi', 'Sadece denizden ulaşılan, sarp kayalıkların altında şelaleli bir vadi.'],
          ['Ölüdeniz', 'Ünlü lagün; turkuazın en saf hali.'],
          ['Kekova', 'Batık Simena şehri ve yolu olmayan bir köyün üstünde bir kale.'],
        ],
      },
      sights: { h: 'Yatа binmeden önce', list: [
        ['Amyntas Kaya Mezarı', 'Fethiye’nin üstündeki kayalığa oyulmuş tapınak cepheli Likya mezarı.'],
        ['Kayaköy', 'Yamaçta terk edilmiş taş evli bir köy; akşam ışığında büyüleyici.'],
        ['Saklıkent Kanyonu', 'Soğuk ve berrak suyuyla dar bir kanyon; serinletici bir yarım gün.'],
        ['Dalyan', 'Nehir tekneleri, kaya mezarları ve İztuzu Plajı; Dalaman’a yakın.'],
      ] },
      food: { h: 'Yerel lezzetler', list: [
        ['Fethiye balık pazarı', 'Balığınızı tezgâhtan seçin, etraftaki masalarda pişirsinler.'],
        ['Gözleme', 'Köy kadınlarının sacda pişirdiği peynirli, otlu ince hamur.'],
        ['Dalyan mavi yengeci', 'Lagünde yakalanır, limonla sade servis edilir.'],
      ] },
      night: { h: 'Karada akşamlar', list: [
        ['Göcek', 'Şık restoranları ve uzun sahil yürüyüş yoluyla rahat bir marina köyü.'],
        ['Fethiye limanı', 'Gürültülü olmadan canlı; körfeze bakan güzel teras barlar.'],
        ['Kaş', 'Uzun rotalarda butikler ve şarap barlarıyla bohem bir eski şehir.'],
      ] },
      weather: { h: 'Aylara göre Göcek ve Fethiye’de hava', sub: 'Sezon boyunca ortalama gündüz sıcaklığı ve deniz suyu sıcaklığı.',
        notes: ['Yüzmeye yetecek kadar ılık; sakin ve uygun fiyatlı', 'Uzun günler, ılık deniz', 'Sıcak; korunaklı koylar ve serin yüzmeler', 'Kıyının en sıcak denizi', 'Hâlâ yaz; yumuşak ışık ve daha az tekne', 'Deniz ay sonuna kadar ılık kalır'],
        foot: 'Yuvarlanmış ortalamalar. Fethiye Körfezi Türkiye’nin en korunaklı seyir alanıdır.' },
      getting: { h: 'Ulaşım ve biniş', t: '**Dalaman Havalimanı’na (DLM)** inin. Göcek marina yaklaşık 25, Fethiye 50 dakika; özel transfer kısa ve kolay.\n\nBiniş genellikle öğleden sonradır; Göcek’teki birçok yat yoğun haftalar dışında haftanın her günü başlayabilir.' },
      faq: [
        ['Göcek veya Fethiye’de gulet kiralama ne kadar?', 'Bu sayfadaki fiyatlar mürettebatlı yatın tamamı için güncel haftalık fiyatlardır. Yiyecek, içecek ve KDV genellikle ayrıdır; teklifiniz neyin geçerli olduğunu listeler.'],
        ['Göcek küçük çocuklu aileler için uygun mu?', 'Ailelere ilk önerimiz. Deniz sakin, mesafeler kısa ve neredeyse her gün bir plaj ya da sığ bir koy var.'],
        ['Göcek’ten başlayıp Bodrum veya Marmaris’te bitirebilir miyiz?', 'Evet, birçok yatta tek yön kiralama mümkün; genellikle küçük bir dönüş ücreti eklenir.'],
        ['Kekova Göcek’e ne kadar uzak?', 'Rahat bir seyirle yaklaşık bir buçuk gün. Göcek’ten Kekova’ya tek yön bir hafta ya da gidiş dönüş iki hafta çok güzel olur.'],
      ],
    },
  },
};

const turkey: Region = {
  key: 'turkey', name: ['Turkey', 'Türkiye'], en: '/turkey/', tr: '/tr/turkiye-destinasyonu/', img: 'turkey', limit: 12,
  pool: (y) => y.region === 'turkey', routes: (r) => ['gocek-round', 'bodrum-gokova', 'marmaris-hisaronu', 'gocek-to-kekova', 'bodrum-north-dodecanese', 'fethiye-kas-kekova'].includes(r.id), dest: 'Turkey',
  temps: [[26, 20], [31, 23], [34, 25], [34, 26], [30, 25], [26, 22]],
  l: {
    en: {
      title: 'Where to Sail in Turkey: Bodrum, Göcek, Fethiye & Marmaris',
      desc: 'Compare Turkey’s cruising regions, Bodrum, Marmaris, Göcek and Fethiye, with live yacht prices, sample routes, weather by month and travel tips.',
      eb: 'The Turquoise Coast', h1: 'Where to sail in Turkey',
      lede: 'Turkey’s southwest coast is where the gulet was born, and still the best place to sail one. Four departure ports, each with its own character, line a coast of pine-clad mountains, ancient ruins and coves so clear you can see the anchor on the seabed.',
      facts: [
        ['Fly into', 'Milas–Bodrum (BJV) or Dalaman (DLM)', 'getting'],
        ['Boarding', 'Usually Saturday afternoon', 'getting'],
        ['Best months', 'Late May to mid October', 'weather'],
        ['Regions', 'Bodrum, Marmaris, Göcek and Fethiye', 'places'],
        ['Must-see', 'Knidos, Kekova, Ephesus on a longer stay', 'ashore'],
        ['Taste', 'Meze, line-caught fish, Aegean olive oil', 'ashore'],
        ['Evenings', 'Yalıkavak, Göcek and Kaş', 'ashore'],
        ['Itineraries', 'Thirty-plus routes, loops and one-way', 'routes'],
      ],
      why: {
        h: 'Why Turkey for a yacht holiday',
        t: 'Nowhere else in the Mediterranean combines this many sheltered anchorages, this much history and this level of service at sea. The gulet tradition means skilled, generous crews and kitchens that cook from scratch three times a day. Fuel and Turkish harbor fees are included on most of our gulets, which keeps the final bill simple. When you are ready to choose, start with our guide to [luxury yacht charter in Turkey](/).',
        list: [
          ['Calm water', 'The gulfs of Gökova, Hisarönü and Fethiye are sheltered from the summer wind.'],
          ['Value', 'A crewed yacht here costs noticeably less than the same week in the Western Mediterranean.'],
          ['Greece next door', 'The Dodecanese islands are close enough to fold into the same week.'],
        ],
      },
      places: {
        eb: 'Choose your base', h: 'Turkey’s four departure ports', sub: 'Each has its own pace. Your broker will help you pick the one that suits your group.',
        list: [
          ['Bodrum', 'Glamorous and lively, the gateway to Gökova, Knidos and Kos.', '/blue-cruise-bodrum/'],
          ['Marmaris', 'Our home port, with the wild Bozburun and Datça peninsulas on the doorstep.', '/blue-cruise-marmaris/'],
          ['Göcek & Fethiye', 'The calmest water in Turkey, the Twelve Islands and the Lycian coast.', '/blue-cruise-gocek/'],
          ['The Greek islands', 'Kos, Symi and Rhodes are close enough to add to a Turkish week.', '/greece/'],
        ],
      },
      sights: { h: 'History by the sea', list: [
        ['Knidos', 'An ancient city with two harbors at the tip of the Datça peninsula.'],
        ['Kekova', 'A Lycian city half sunk beneath the sea, best seen from a tender.'],
        ['Bodrum Castle', 'A crusader fortress and a world-class museum of underwater archaeology.'],
        ['Kaunos and Dalyan', 'Rock tombs carved into the cliffs above a reed-lined river.'],
      ] },
      food: { h: 'At the table', list: [
        ['Breakfast', 'A Turkish breakfast on deck is a spread: cheeses, olives, honey, eggs and fresh bread.'],
        ['Meze', 'A dozen small dishes built on vegetables, herbs, yogurt and olive oil.'],
        ['Fish', 'Simply grilled, often bought that morning from a fisherman alongside.'],
      ] },
      night: { h: 'Evenings ashore', list: [
        ['Yalıkavak', 'The smartest marina on the coast.'],
        ['Göcek', 'Relaxed and elegant, with a long waterfront.'],
        ['Kaş', 'Bohemian lanes, boutiques and wine bars.'],
      ] },
      weather: { h: 'Turkish coast weather by month', sub: 'Typical daytime highs and sea temperatures along the southwest coast.',
        notes: ['Quiet, green and the best value', 'Warm sea, long evenings', 'Peak season, hot and sunny', 'Hottest and busiest; book early', 'Warmest sea; our favorite month', 'Mild, calm and good value'],
        foot: 'Rounded averages. Read more in our guide to the [best time to charter a yacht in Turkey](/best-time-to-charter-a-yacht-in-turkey/).' },
      getting: { h: 'Getting there', t: 'Two airports serve the coast: **Milas–Bodrum (BJV)** for Bodrum, and **Dalaman (DLM)** for Marmaris, Göcek and Fethiye. From the Americas, fly to Istanbul and connect; the domestic flight takes about an hour. Your broker arranges private transfers to the marina. See our guide to [airports in Turkey](/top-6-international-airports-in-turkey-gates-to-vacation/).' },
      faq: [
        ['Which part of Turkey is best for a yacht holiday?', 'Göcek and Fethiye for the calmest water and families; Bodrum for glamour and the Greek islands; Marmaris for quiet villages and untouched coves.'],
        ['When is the best time to hire a yacht in Turkey?', 'June and September for warm water and fewer boats. July and August are hottest and busiest; May and October are quieter and better value.'],
        ['Is it safe to holiday on a yacht in Turkey?', 'Yes. The coast is calm and welcoming, and every yacht we offer is licensed, insured and inspected in person by our team.'],
        ['Do we need a visa for Turkey?', 'US, Canadian and most European visitors can enter visa-free for short stays; check the current rules for your passport before you travel.'],
        ['Can we send a private crewed yacht inquiry for summer 2027 before our dates are fixed?', 'Please do. A month, a rough group size and a preferred coast are enough to start. We will show you which yachts still have open weeks, and once you have a favorite we can place an option on it while your group settles the dates.'],
      ],
    },
    tr: {
      title: 'Türkiye’de Yat Kiralama ve Mavi Yolculuk Rotaları',
      desc: 'Bodrum, Göcek, Fethiye ve Marmaris’ten mürettebatlı lüks gulet ve motor yat kiralama. Bölgeleri karşılaştırın; güncel fiyatlar, rotalar ve aylara göre hava.',
      eb: 'Turkuaz Kıyı', h1: 'Türkiye’de mavi yolculuk',
      lede: 'Gulet Türkiye’nin güneybatı kıyısında doğdu ve onu yaşamanın hâlâ en güzel yeri burası. Her biri kendi karakteriyle dört kalkış limanı; çam kaplı dağlar, antik kentler ve demiri dipte görebileceğiniz kadar berrak koylar.',
      facts: [
        ['Havalimanı', 'Milas–Bodrum (BJV) veya Dalaman (DLM)', 'getting'],
        ['Biniş', 'Genellikle cumartesi öğleden sonra', 'getting'],
        ['En iyi aylar', 'Mayıs sonundan ekim ortasına', 'weather'],
        ['Bölgeler', 'Bodrum, Marmaris, Göcek ve Fethiye', 'places'],
        ['Görülecekler', 'Knidos, Kekova, uzun konaklamada Efes', 'ashore'],
        ['Lezzetler', 'Meze, taze balık, Ege zeytinyağı', 'ashore'],
        ['Akşamlar', 'Yalıkavak, Göcek ve Kaş', 'ashore'],
        ['Rotalar', 'Otuzdan fazla gidiş dönüş ve tek yön rota', 'routes'],
      ],
      why: {
        h: 'Neden Türkiye',
        t: 'Akdeniz’de bu kadar korunaklı koyu, bu kadar tarihi ve denizde bu kalitede hizmeti bir arada sunan başka bir yer yok. Gulet geleneği; usta, cömert mürettebat ve günde üç kez taze pişen sofralar demek. Guletlerimizin çoğunda yakıt ve Türk liman ücretleri dahildir; hesap sade kalır.',
        list: [
          ['Sakin deniz', 'Gökova, Hisarönü ve Fethiye körfezleri yaz rüzgârından korunur.'],
          ['Değer', 'Mürettebatlı bir yat burada, Batı Akdeniz’deki aynı haftadan belirgin şekilde daha uygundur.'],
          ['Komşuda Yunanistan', 'Onikiadalar aynı haftaya eklenecek kadar yakın.'],
        ],
      },
      places: {
        eb: 'Üssünüzü seçin', h: 'Türkiye’nin dört kalkış limanı', sub: 'Her birinin kendi temposu var. Grubunuza en uygun olanı seçmenize danışmanınız yardım eder.',
        list: [
          ['Bodrum', 'Şık ve hareketli; Gökova, Knidos ve İstanköy’ün kapısı.', '/tr/bodrum-baslangicli-mavi-yolculuk-turlari/'],
          ['Marmaris', 'Evimiz; vahşi Bozburun ve Datça yarımadaları hemen yanı başında.', '/tr/marmaris-baslangicli-mavi-tur/'],
          ['Göcek ve Fethiye', 'Türkiye’nin en sakin denizi, On İki Adalar ve Likya kıyısı.', '/tr/gocek-fethiye-mavi-yolculuk/'],
          ['Yunan adaları', 'İstanköy, Sömbeki ve Rodos bir Türkiye haftasına eklenecek kadar yakın.', '/tr/yunanistan-destinasyonu/'],
        ],
      },
      sights: { h: 'Deniz kıyısında tarih', list: [
        ['Knidos', 'Datça yarımadasının ucunda iki limanlı antik kent.'],
        ['Kekova', 'Yarısı denizin altında kalmış bir Likya kenti; botla görmek en güzeli.'],
        ['Bodrum Kalesi', 'Haçlı kalesi ve dünya çapında bir sualtı arkeolojisi müzesi.'],
        ['Kaunos ve Dalyan', 'Sazlıklı bir nehrin üstünde kayalara oyulmuş mezarlar.'],
      ] },
      food: { h: 'Sofrada', list: [
        ['Kahvaltı', 'Güvertede Türk kahvaltısı bir şölendir: peynirler, zeytin, bal, yumurta ve taze ekmek.'],
        ['Meze', 'Sebze, ot, yoğurt ve zeytinyağı üzerine kurulu bir düzine küçük tabak.'],
        ['Balık', 'Sade ızgara; çoğu zaman o sabah yanaşan bir balıkçıdan alınmış.'],
      ] },
      night: { h: 'Karada akşamlar', list: [
        ['Yalıkavak', 'Kıyının en şık marinası.'],
        ['Göcek', 'Rahat ve zarif, uzun bir sahille.'],
        ['Kaş', 'Bohem sokaklar, butikler ve şarap barları.'],
      ] },
      weather: { h: 'Aylara göre Türkiye kıyısında hava', sub: 'Güneybatı kıyısı boyunca tipik gündüz sıcaklığı ve deniz suyu sıcaklığı.',
        notes: ['Sakin, yeşil ve en uygun fiyat', 'Ilık deniz, uzun akşamlar', 'Yüksek sezon, sıcak ve güneşli', 'En sıcak ve en kalabalık; erken rezervasyon', 'En sıcak deniz; favori ayımız', 'Ilık, sakin ve uygun fiyatlı'],
        foot: 'Yuvarlanmış ortalamalar.' },
      getting: { h: 'Ulaşım', t: 'Kıyıya iki havalimanı hizmet verir: Bodrum için **Milas–Bodrum (BJV)**, Marmaris, Göcek ve Fethiye için **Dalaman (DLM)**. İstanbul’dan iç hat uçuşu yaklaşık bir saat sürer. Danışmanınız marinaya özel transfer ayarlar.' },
      faq: [
        ['Türkiye’nin hangi bölgesi yat tatili için en iyisi?', 'En sakin deniz ve aileler için Göcek ve Fethiye; şıklık ve Yunan adaları için Bodrum; sessiz köyler ve el değmemiş koylar için Marmaris.'],
        ['Türkiye’de yat kiralamak için en iyi zaman ne zaman?', 'Ilık deniz ve az tekne için haziran ve eylül. Temmuz ve ağustos en sıcak ve kalabalık; mayıs ve ekim daha sakin ve uygun fiyatlı.'],
        ['Yatlarınız güvenli mi?', 'Evet. Sunduğumuz her yat ruhsatlı, sigortalı ve ekibimiz tarafından yerinde incelenmiştir.'],
      ],
    },
  },
};

const greece: Region = {
  key: 'greece', name: ['Greek Islands', 'Yunan Adaları'], en: '/greece/', tr: '/tr/yunanistan-destinasyonu/', img: 'greece',
  pool: (y) => y.region === 'greece', routes: (r) => r.region === 'greece', order: ['kos-north-dodecanese', 'kos-to-rhodes', 'rhodes-round', 'rhodes-to-kos', 'bodrum-north-dodecanese', 'bodrum-south-dodecanese'], dest: 'Greece',
  temps: [[24, 19], [28, 22], [31, 24], [31, 25], [28, 24], [24, 22]],
  l: {
    en: {
      title: 'Luxury Yacht Charter in the Greek Islands',
      desc: 'Charter a crewed yacht in the Greek islands: the Dodecanese from Bodrum or Marmaris, Rhodes and Kos, or the Cyclades. Live prices, routes and weather by month.',
      eb: 'Dodecanese · Cyclades', h1: 'Yacht charter in the Greek Islands',
      lede: 'From the Dodecanese, just across the water from Bodrum, to the whitewashed villages of the Cyclades, Greece rewards those who arrive by sea. Many of our guests start in Turkey and cross over, enjoying two countries in a single week.',
      facts: [
        ['Fly into', 'Kos (KGS), Rhodes (RHO) or Bodrum (BJV)', 'getting'],
        ['Boarding', 'Bodrum, Marmaris, Kos or Rhodes', 'getting'],
        ['Best months', 'June to September', 'weather'],
        ['Islands', 'Kos, Kalymnos, Patmos, Symi, Rhodes', 'places'],
        ['Must-see', 'Lindos, the Monastery of St. John on Patmos', 'ashore'],
        ['Taste', 'Grilled octopus, Symi shrimp, island cheeses', 'ashore'],
        ['Evenings', 'Symi harbor, Rhodes old town', 'ashore'],
        ['Itineraries', 'Dodecanese loops from Turkey and Greece', 'routes'],
      ],
      why: {
        h: 'Why the Greek islands',
        t: 'Every island has its own harbor, its own church on the hill and its own taverna where the owner remembers you the following year. The Dodecanese, lying just off the Turkish coast, are the easiest to reach and the most sheltered; the Cyclades are wilder and windier, best for experienced sailors in July and August. Read our guide to the [closest Greek islands to Turkey](/the-closest-greek-islands-to-turkey-your-gateway-to-paradise/).',
        list: [
          ['Two countries, one week', 'Board one of our yachts in Bodrum or Marmaris and spend part of the week in Greece, or start in Kos or Rhodes.'],
          ['Island character', 'Venetian harbors, Byzantine monasteries and fishing villages.'],
          ['Paperwork handled', 'Your broker arranges the clearance for crossing between Turkey and Greece.'],
        ],
      },
      places: {
        eb: 'Where you sail', h: 'Islands we love', sub: 'The Dodecanese suit a week from Turkey; the Cyclades suit a longer charter from Athens.',
        list: [
          ['Kos', 'Close to Bodrum, with a lively harbor town and fine beaches.', '/kos-island-in-greece/'],
          ['Symi', 'A harbor of pastel neoclassical houses, one of the prettiest arrivals in Greece.', '/island-of-symi-greece-a-jewel-of-the-dodecanese/'],
          ['Patmos', 'The island of the Apocalypse, crowned by a fortified monastery.'],
          ['Kalymnos', 'The sponge divers’ island, with dramatic cliffs and quiet coves.'],
          ['Rhodes', 'A medieval walled city and the acropolis of Lindos above a perfect bay.'],
          ['The Cyclades', 'Mykonos, Paros, Naxos and Santorini need longer open-sea crossings, so we sail them as an unhurried 12-day voyage. See [the Cyclades](/cyclades-islands/).'],
        ],
      },
      sights: { h: 'Ashore', list: [
        ['Rhodes old town', 'The largest inhabited medieval town in Europe.'],
        ['Lindos', 'An acropolis high above a whitewashed village and a turquoise bay.'],
        ['Patmos', 'The Monastery of St. John and the Cave of the Apocalypse.'],
        ['Kos', 'The plane tree of Hippocrates and the Asklepieion above the town.'],
      ] },
      food: { h: 'Local flavors', list: [
        ['Grilled octopus', 'Hung to dry in the sun outside the taverna, then charred over coals.'],
        ['Symi shrimp', 'Tiny, sweet and fried whole, eaten shell and all.'],
        ['Island cheeses', 'Every island makes its own; ask what is local.'],
      ] },
      night: { h: 'Evenings ashore', list: [
        ['Symi', 'A harborfront of tavernas and bars under the lit-up houses.'],
        ['Rhodes', 'Dinner inside the medieval walls.'],
        ['Kos', 'The liveliest nights in the Dodecanese.'],
      ] },
      weather: { h: 'Greek islands weather by month', sub: 'Typical daytime highs and sea temperatures in the Dodecanese.',
        notes: ['Fresh and green; cool sea', 'Warm and settled', 'Hot; the meltemi blows in the Cyclades', 'Hottest; the Dodecanese stay calmer', 'Warm sea, softer wind', 'Mild, quiet and lovely'],
        foot: 'Rounded averages. The summer [meltemi](/meltemi-winds/) is stronger in the Cyclades than in the Dodecanese.' },
      getting: { h: 'Getting there', t: 'Most guests sailing the Dodecanese fly into **Milas–Bodrum (BJV)** or **Dalaman (DLM)** and board in Turkey, or fly to **Kos (KGS)** or **Rhodes (RHO)**. Greek port fees and cruising tax are added to the charter price, and you need a passport valid for Schengen travel. See [how much a charter costs in Greece](/how-much-does-it-cost-to-charter-a-yacht-in-greece-2025-guide/).' },
      faq: [
        ['Can we start in Turkey and sail to the Greek islands?', 'Yes, it is one of our most popular routes. We arrange clearance; Greek port fees and cruising tax are added.'],
        ['Which Greek islands are best for a first yacht holiday?', 'The Dodecanese: short distances, sheltered water and a wonderful variety of islands.'],
        ['How much does it cost to hire a yacht in Greece?', 'Starting in Turkey is often better value. Ask your broker for a side-by-side comparison for your dates.'],
        ['Do we need a licence to rent a yacht in Greece?', 'Not with us. Every yacht comes with a professional captain and crew.'],
        ['Can we rent a private crewed yacht for 10 to 14 guests and visit both Turkey and the Dodecanese?', 'Yes. Up to twelve guests is straightforward on any of our yachts approved for Greek waters. For thirteen or fourteen, the yacht also needs Lloyd’s Register class certification, which many of our larger gulets hold. Tell us your exact number early and we will only suggest yachts that can take all of you to the islands.'],
      ],
    },
    tr: {
      title: 'Yunan Adalarında Lüks Yat Kiralama',
      desc: 'Onikiadalar’dan Kiklad’lara mürettebatlı lüks yat kiralama. Bodrum ve Marmaris çıkışlı Yunan adaları rotaları; güncel fiyatlar ve aylara göre hava.',
      eb: 'Onikiadalar · Kiklad', h1: 'Yunan Adalarında yat kiralama',
      lede: 'Bodrum’un hemen karşısındaki Onikiadalar’dan bembeyaz köyleriyle Kiklad’lara kadar Yunanistan, denizden gelenleri ödüllendirir. Misafirlerimizin çoğu Türkiye’den başlayıp karşıya geçer; bir haftada iki ülke.',
      facts: [
        ['Havalimanı', 'İstanköy (KGS), Rodos (RHO) veya Bodrum (BJV)', 'getting'],
        ['Biniş', 'Bodrum, Marmaris, İstanköy veya Rodos', 'getting'],
        ['En iyi aylar', 'Hazirandan eylüle', 'weather'],
        ['Adalar', 'İstanköy, Kalimnos, Patmos, Sömbeki, Rodos', 'places'],
        ['Görülecekler', 'Lindos, Patmos’ta Aziz Yuhanna Manastırı', 'ashore'],
        ['Lezzetler', 'Izgara ahtapot, Sömbeki karidesi, ada peynirleri', 'ashore'],
        ['Akşamlar', 'Sömbeki limanı, Rodos eski şehir', 'ashore'],
        ['Rotalar', 'Türkiye ve Yunanistan çıkışlı Onikiadalar turları', 'routes'],
      ],
      why: {
        h: 'Neden Yunan adaları',
        t: 'Her adanın kendi limanı, tepede kendi kilisesi ve sizi ertesi yıl hatırlayan bir tavernası var. Türkiye kıyısının hemen açığındaki Onikiadalar en kolay ulaşılan ve en korunaklı olanlar; Kiklad’lar daha vahşi ve rüzgârlıdır.',
        list: [
          ['Bir haftada iki ülke', 'Bodrum veya Marmaris’te yatınıza binip haftanın bir kısmını Yunanistan’da geçirin ya da İstanköy veya Rodos’tan başlayın.'],
          ['Adaların karakteri', 'Venedik limanları, Bizans manastırları ve balıkçı köyleri.'],
          ['İşlemler bizde', 'Türkiye ile Yunanistan arasındaki geçiş işlemlerini danışmanınız ayarlar.'],
        ],
      },
      places: {
        eb: 'Nerelere gidilir', h: 'Sevdiğimiz adalar', sub: 'Onikiadalar Türkiye’den bir hafta için, Kiklad’lar Atina’dan daha uzun bir kiralama için ideal.',
        list: [
          ['İstanköy (Kos)', 'Bodrum’a yakın; hareketli bir liman kasabası ve güzel plajlar.'],
          ['Sömbeki (Symi)', 'Pastel renkli neoklasik evlerle çevrili bir liman; Yunanistan’ın en güzel varışlarından.'],
          ['Patmos', 'Tepesinde tahkimli bir manastır olan Vahiy adası.'],
          ['Kalimnos', 'Süngercilerin adası; sarp kayalıklar ve sakin koylar.'],
          ['Rodos', 'Orta Çağ surlarıyla çevrili bir şehir ve kusursuz bir koyun üstünde Lindos akropolü.'],
          ['Kiklad Adaları', 'Mikonos, Paros, Naxos ve Santorini açık deniz geçişleri gerektirdiği için 12 günlük, acelesiz bir rota olarak planlanır.'],
        ],
      },
      sights: { h: 'Karada', list: [
        ['Rodos eski şehir', 'Avrupa’nın hâlâ yaşanan en büyük Orta Çağ kenti.'],
        ['Lindos', 'Bembeyaz bir köyün ve turkuaz bir koyun üstünde yükselen akropol.'],
        ['Patmos', 'Aziz Yuhanna Manastırı ve Vahiy Mağarası.'],
        ['İstanköy', 'Hipokrat’ın çınarı ve kentin üstündeki Asklepion.'],
      ] },
      food: { h: 'Yerel lezzetler', list: [
        ['Izgara ahtapot', 'Tavernanın önünde güneşte kurutulur, sonra közde pişirilir.'],
        ['Sömbeki karidesi', 'Minik, tatlı ve bütün olarak kızartılır; kabuğuyla yenir.'],
        ['Ada peynirleri', 'Her ada kendi peynirini yapar; yerel olanı sorun.'],
      ] },
      night: { h: 'Karada akşamlar', list: [
        ['Sömbeki', 'Işıklı evlerin altında taverna ve barlarla dolu bir liman.'],
        ['Rodos', 'Orta Çağ surlarının içinde akşam yemeği.'],
        ['İstanköy', 'Onikiadalar’ın en hareketli geceleri.'],
      ] },
      weather: { h: 'Aylara göre Yunan adalarında hava', sub: 'Onikiadalar’da tipik gündüz sıcaklığı ve deniz suyu sıcaklığı.',
        notes: ['Taze ve yeşil; deniz serin', 'Ilık ve dengeli', 'Sıcak; Kiklad’larda meltem eser', 'En sıcak ay; Onikiadalar daha sakin', 'Ilık deniz, yumuşak rüzgâr', 'Ilık, sakin ve çok güzel'],
        foot: 'Yuvarlanmış ortalamalar. Yaz meltemi Kiklad’larda Onikiadalar’a göre daha güçlüdür.' },
      getting: { h: 'Ulaşım', t: 'Onikiadalar’ı gezecek misafirlerin çoğu **Milas–Bodrum (BJV)** veya **Dalaman (DLM)**’a inip Türkiye’den biner ya da **İstanköy (KGS)** veya **Rodos (RHO)**’a uçar. Yunan liman ücretleri ve seyir vergisi fiyata eklenir; Schengen için geçerli pasaport gerekir.' },
      faq: [
        ['Türkiye’den başlayıp Yunan adalarına gidebilir miyiz?', 'Evet, en sevilen rotalarımızdan biri. İşlemleri biz ayarlarız; Yunan liman ücretleri ve seyir vergisi eklenir.'],
        ['İlk yat tatili için hangi Yunan adaları uygun?', 'Onikiadalar: kısa mesafeler, korunaklı deniz ve çok çeşitli adalar.'],
        ['Yunanistan’da yat kiralamak için belge gerekir mi?', 'Bizimle gerekmez. Her yat profesyonel kaptan ve mürettebatla gelir.'],
      ],
    },
  },
};

const croatia: Region = {
  key: 'croatia', name: ['Croatia', 'Hırvatistan'], en: '/croatia/', tr: '/tr/hirvatistan-destinasyonu/', img: 'croatia',
  pool: (y) => y.region === 'croatia', routes: (r) => r.region === 'croatia', order: ['split-to-dubrovnik', 'split-round', 'dubrovnik-round', 'dubrovnik-to-split'], dest: 'Croatia',
  temps: [[23, 18], [27, 22], [30, 24], [30, 25], [26, 23], [21, 20]],
  l: {
    en: {
      title: 'Yacht Charter Croatia: Luxury Crewed Yachts from Split',
      desc: 'Yacht charter in Croatia from Split: crewed gulets and motor yachts to Hvar, Vis, Korčula and Dubrovnik. Live prices, sample routes and weather by month.',
      eb: 'Dalmatian coast', h1: 'Yacht charter in Croatia',
      lede: 'More than a thousand islands, walled medieval towns and some of the clearest water in Europe. The Dalmatian coast is made for short hops, long lunches and a new harbor town every evening, and Split is the natural place to begin.',
      facts: [
        ['Fly into', 'Split (SPU), about 30 minutes to the marina', 'getting'],
        ['Boarding', 'Usually Saturday afternoon in Split', 'getting'],
        ['Best months', 'June and September; July and August are busiest', 'weather'],
        ['Islands', 'Hvar, Vis, Brač, Korčula, Mljet', 'places'],
        ['Must-see', 'Diocletian’s Palace, Dubrovnik’s walls', 'ashore'],
        ['Taste', 'Dalmatian peka, oysters from Ston, Plavac Mali wine', 'ashore'],
        ['Evenings', 'Hvar town, Korčula, Dubrovnik', 'ashore'],
        ['Itineraries', 'Split and Dubrovnik loops, one-way either direction', 'routes'],
      ],
      why: {
        h: 'Why sail in Croatia',
        t: 'Croatia packs extraordinary variety into short distances: Roman palaces, Venetian bell towers, vineyards running down to the sea and national parks you can only reach by boat. Distances between islands are short, so most days include a long swim stop and a harbor town for dinner. Note that in Croatia, fuel, marina fees and food are billed separately from the charter fee; your offer itemizes each one.',
        list: [
          ['A new town every night', 'Hvar, Korčula and Vis each have their own character.'],
          ['Clear, cool water', 'Some of the cleanest sea in the Mediterranean.'],
          ['Easy to combine', 'Fly into Split and out of Dubrovnik on a one-way week.'],
        ],
      },
      places: {
        eb: 'Where you sail', h: 'Islands and towns along the coast', sub: 'A week from Split usually takes in four or five of these.',
        list: [
          ['Hvar', 'Glamorous harbor, lavender fields and the Pakleni islands just offshore.'],
          ['Vis', 'Remote and unspoiled, with the Blue Cave on nearby Biševo.'],
          ['Brač', 'Home of Zlatni Rat, the famous shifting spit of pebble beach.'],
          ['Korčula', 'A walled town on a peninsula, said to be the birthplace of Marco Polo.'],
          ['Mljet', 'A national park of saltwater lakes and a monastery on an islet.'],
          ['Dubrovnik and the Elafiti', 'The walled city, with the quiet Elafiti islands a short hop away. Start or finish a one-way week here.', '/croatian-city-of-dubrovnik/'],
        ],
      },
      sights: { h: 'Ashore', list: [
        ['Diocletian’s Palace', 'A Roman emperor’s retirement home that became the heart of Split.'],
        ['Dubrovnik’s walls', 'Walk the full circuit early in the morning.'],
        ['Krka waterfalls', 'A short trip inland from Šibenik.'],
        ['Stari Grad Plain', 'Ancient Greek field boundaries on Hvar, still farmed today.'],
      ] },
      food: { h: 'Local flavors', list: [
        ['Peka', 'Lamb or octopus slow-cooked under a bell of embers; order it in the morning.'],
        ['Ston oysters', 'From the bay below the longest walls in Europe.'],
        ['Dalmatian wine', 'Plavac Mali reds and Pošip whites from the islands.'],
      ] },
      night: { h: 'Evenings ashore', list: [
        ['Hvar town', 'Cocktails on the harbor and the liveliest nights on the coast.'],
        ['Korčula', 'Sunset from the old town walls.'],
        ['Split', 'The palace lanes after dark.'],
      ] },
      weather: { h: 'Croatia weather by month', sub: 'Typical daytime highs and sea temperatures around Split.',
        notes: ['Fresh, green and quiet', 'Warm and long-lit', 'Peak season, warm sea', 'Hottest and busiest', 'Warm sea, calm harbors', 'Mild; the season winds down'],
        foot: 'Rounded averages. Read more in our guides to [Croatian beaches](/croatia-beaches/) and [cities in Croatia](/cities-in-croatia/).' },
      getting: { h: 'Getting there', t: 'Fly into **Split (SPU)**, about 30 minutes from the marina, or into **Dubrovnik (DBV)** for one-way routes. Croatia is in the Schengen area and uses the euro. See our guide to [Split](/croatian-city-of-split/).' },
      faq: [
        ['How much does it cost to hire a yacht in Croatia for a week?', 'See the live prices on this page. In Croatia, fuel, marina fees and food are billed separately, and your offer lists each one.'],
        ['Can we rent a yacht from Split to Dubrovnik one way?', 'Yes, one-way weeks are popular. A repositioning fee may apply.'],
        ['Can one yacht in Croatia take a group of 18?', 'Yes. [Tajna Mora](/boats/tajna-mora/) sleeps 18 in nine cabins and [Cataleya](/boats/cataleya/) sleeps 21. Both sail from Split with a full crew, and you charter the whole boat.'],
        ['When is the best time for a yacht holiday in Croatia?', 'June and September. July and August are hottest and busiest.'],
        ['Do we need a boating licence?', 'No. All of our yachts in Croatia come with a professional captain and crew.'],
      ],
    },
    tr: {
      title: 'Hırvatistan’da Yat Kiralama: Split Çıkışlı Lüks Yatlar',
      desc: 'Split’ten Hvar, Vis, Korčula ve Dubrovnik’e mürettebatlı gulet ve motor yat kiralama. Güncel fiyatlar, örnek rotalar ve aylara göre hava.',
      eb: 'Dalmaçya kıyısı', h1: 'Hırvatistan’da yat kiralama',
      lede: 'Binden fazla ada, surlarla çevrili Orta Çağ kasabaları ve Avrupa’nın en berrak sularından bazıları. Dalmaçya kıyısı kısa seyirler, uzun öğle yemekleri ve her akşam yeni bir liman kasabası için yapılmış; başlamak için doğal adres Split.',
      facts: [
        ['Havalimanı', 'Split (SPU), marinaya yaklaşık 30 dakika', 'getting'],
        ['Biniş', 'Genellikle cumartesi öğleden sonra Split’te', 'getting'],
        ['En iyi aylar', 'Haziran ve eylül; temmuz ve ağustos en yoğun', 'weather'],
        ['Adalar', 'Hvar, Vis, Brač, Korčula, Mljet', 'places'],
        ['Görülecekler', 'Diocletianus Sarayı, Dubrovnik surları', 'ashore'],
        ['Lezzetler', 'Dalmaçya pekası, Ston istiridyesi, Plavac Mali şarabı', 'ashore'],
        ['Akşamlar', 'Hvar, Korčula, Dubrovnik', 'ashore'],
        ['Rotalar', 'Split ve Dubrovnik turları, iki yönde tek yön', 'routes'],
      ],
      why: {
        h: 'Neden Hırvatistan',
        t: 'Hırvatistan kısa mesafelere olağanüstü bir çeşitlilik sığdırıyor: Roma sarayları, Venedik çan kuleleri, denize inen bağlar ve sadece tekneyle ulaşılan milli parklar. Hırvatistan’da yakıt, marina ücretleri ve yiyecek kiralama bedelinden ayrı faturalanır; teklifiniz her birini ayrı ayrı gösterir.',
        list: [
          ['Her akşam yeni bir kasaba', 'Hvar, Korčula ve Vis’in her birinin kendi karakteri var.'],
          ['Berrak, serin deniz', 'Akdeniz’in en temiz denizlerinden.'],
          ['Kolay birleştirme', 'Tek yön bir haftada Split’e inip Dubrovnik’ten dönün.'],
        ],
      },
      places: {
        eb: 'Nerelere gidilir', h: 'Kıyı boyunca adalar ve kasabalar', sub: 'Split’ten bir hafta genellikle bunlardan dört beşini kapsar.',
        list: [
          ['Hvar', 'Şık liman, lavanta tarlaları ve hemen açığındaki Pakleni adaları.'],
          ['Vis', 'Uzak ve bozulmamış; yakınındaki Biševo’da Mavi Mağara.'],
          ['Brač', 'Ünlü Zlatni Rat plajının adası.'],
          ['Korčula', 'Bir yarımada üzerinde surlarla çevrili kasaba.'],
          ['Mljet', 'Tuzlu göller ve adacıkta bir manastırla milli park.'],
          ['Dubrovnik ve Elafiti', 'Surlu şehir ve hemen yakınındaki sakin Elafiti adaları. Tek yön bir haftaya burada başlayın ya da burada bitirin.'],
        ],
      },
      sights: { h: 'Karada', list: [
        ['Diocletianus Sarayı', 'Split’in kalbine dönüşmüş bir Roma imparatorunun emeklilik sarayı.'],
        ['Dubrovnik surları', 'Turun tamamını sabah erkenden yürüyün.'],
        ['Krka şelaleleri', 'Šibenik’ten kısa bir iç gezi.'],
        ['Stari Grad Ovası', 'Hvar’da hâlâ ekilen antik Yunan tarlaları.'],
      ] },
      food: { h: 'Yerel lezzetler', list: [
        ['Peka', 'Kor dolu bir kapağın altında ağır ağır pişen kuzu veya ahtapot; sabahtan sipariş edin.'],
        ['Ston istiridyesi', 'Avrupa’nın en uzun surlarının altındaki koydan.'],
        ['Dalmaçya şarabı', 'Adalardan Plavac Mali kırmızıları ve Pošip beyazları.'],
      ] },
      night: { h: 'Karada akşamlar', list: [
        ['Hvar', 'Limanda kokteyller ve kıyının en hareketli geceleri.'],
        ['Korčula', 'Eski şehir surlarından gün batımı.'],
        ['Split', 'Karanlık çökünce saray sokakları.'],
      ] },
      weather: { h: 'Aylara göre Hırvatistan’da hava', sub: 'Split çevresinde tipik gündüz sıcaklığı ve deniz suyu sıcaklığı.',
        notes: ['Taze, yeşil ve sakin', 'Ilık ve uzun günler', 'Yüksek sezon, ılık deniz', 'En sıcak ve en kalabalık', 'Ilık deniz, sakin limanlar', 'Ilık; sezon kapanıyor'],
        foot: 'Yuvarlanmış ortalamalar.' },
      getting: { h: 'Ulaşım', t: '**Split (SPU)**’a inin, marina yaklaşık 30 dakika; tek yön rotalar için **Dubrovnik (DBV)**. Hırvatistan Schengen bölgesinde ve euro kullanıyor.' },
      faq: [
        ['Hırvatistan’da bir haftalık yat kiralama ne kadar?', 'Bu sayfadaki güncel fiyatlara bakın. Hırvatistan’da yakıt, marina ücretleri ve yiyecek ayrı faturalanır; teklifiniz her birini listeler.'],
        ['Split’ten Dubrovnik’e tek yön kiralayabilir miyiz?', 'Evet, tek yön haftalar çok tercih ediliyor. Dönüş ücreti uygulanabilir.'],
        ['Hırvatistan’da 18 kişi tek teknede kalabilir mi?', 'Evet. [Tajna Mora](/tr/boats/tajna-mora-gulet/) dokuz kabinde 18, [Cataleya](/tr/boats/cataleya-yat/) 21 misafir ağırlar. İkisi de Split’ten, mürettebatıyla ve bütün olarak kiralanır.'],
        ['Hırvatistan’da yat tatili için en iyi zaman?', 'Haziran ve eylül. Temmuz ve ağustos en sıcak ve kalabalık.'],
      ],
    },
  },
};

const italy: Region = {
  key: 'italy', name: ['Italy', 'İtalya'], en: '/italy/', tr: '/tr/italya-destinasyonu/', img: 'italy',
  pool: (y) => y.region === 'italy', routes: () => false, dest: 'Italy',
  temps: [[23, 18], [27, 22], [30, 25], [31, 26], [27, 24], [23, 21]],
  l: {
    en: {
      title: 'Luxury Yacht Charter in Italy',
      desc: 'Crewed yacht charter in Italy: the Amalfi Coast, Capri, Sardinia and Sicily, arranged through trusted partners. Weather by month and how to plan your week.',
      eb: 'Amalfi · Sardinia · Sicily', h1: 'Yacht charter in Italy',
      lede: 'Lemon groves above the Amalfi Coast, the emerald coves of Sardinia, the volcanic Aeolian islands off Sicily. Italy is the Mediterranean at its most cinematic, and seeing it from your own yacht is the finest way to avoid the crowds.',
      facts: [
        ['Fly into', 'Naples (NAP), Olbia (OLB) or Catania (CTA)', 'getting'],
        ['Boarding', 'Naples, Salerno, Olbia or Palermo', 'getting'],
        ['Best months', 'June and September', 'weather'],
        ['Regions', 'Amalfi and Capri, Sardinia, Aeolian islands', 'places'],
        ['Must-see', 'Capri, Positano, La Maddalena', 'ashore'],
        ['Taste', 'Mozzarella di bufala, Sicilian granita, Vermentino', 'ashore'],
        ['Evenings', 'Capri’s piazzetta, Porto Cervo', 'ashore'],
        ['How it works', 'Arranged on request through trusted partners', 'enquire'],
      ],
      why: {
        h: 'Why sail in Italy',
        t: 'In Italy, the yacht is the private box from which to enjoy the show: anchor off Positano for lunch, take the tender to Capri for the evening and wake up somewhere quiet. We arrange Italian charters through a small number of trusted partners, so tell us your dates and group and your broker will come back with options.',
        list: [
          ['Iconic coastlines', 'Amalfi, Capri and the Costa Smeralda.'],
          ['World-class food', 'Every harbor has a trattoria worth the trip.'],
          ['Hand-picked partners', 'Only yachts and crews we know and trust.'],
        ],
      },
      places: {
        eb: 'Where you sail', h: 'Italy’s finest cruising grounds', sub: 'Each makes a superb week on its own.',
        list: [
          ['Amalfi Coast and Capri', 'Positano, Amalfi and the Faraglioni rocks off Capri.'],
          ['Sardinia', 'The Costa Smeralda and the islands of La Maddalena.'],
          ['Aeolian islands', 'Stromboli, Panarea and Salina, off the north coast of Sicily.'],
          ['Pontine islands', 'Ponza and Palmarola, a quiet secret near Rome.'],
        ],
      },
      sights: { h: 'Ashore', list: [
        ['Capri', 'The Blue Grotto and the gardens of Augustus.'],
        ['Pompeii', 'A morning from Naples or Sorrento.'],
        ['Stromboli', 'An active volcano that lights the night sky.'],
      ] },
      food: { h: 'Local flavors', list: [
        ['Mozzarella di bufala', 'Fresh from Campania, still warm if you are lucky.'],
        ['Granita', 'Sicilian almond or lemon, with a brioche for breakfast.'],
        ['Vermentino', 'Sardinia’s crisp white wine.'],
      ] },
      night: { h: 'Evenings ashore', list: [
        ['Capri', 'An aperitivo in the piazzetta.'],
        ['Porto Cervo', 'Sardinia’s glamorous marina.'],
        ['Positano', 'Dinner on a terrace above the sea.'],
      ] },
      weather: { h: 'Italy weather by month', sub: 'Typical daytime highs and sea temperatures on the southern coasts.',
        notes: ['Fresh and quiet', 'Warm and settled', 'Peak season', 'Hottest and busiest', 'Warm sea, fewer crowds', 'Mild, the season winds down'],
        foot: 'Rounded averages.' },
      getting: { h: 'Getting there', t: 'Fly into **Naples (NAP)** for Amalfi and Capri, **Olbia (OLB)** for Sardinia, or **Catania (CTA)** or **Palermo (PMO)** for Sicily. Your broker confirms the boarding port with your yacht.' },
      faq: [
        ['Do you have yachts in Italy?', 'We arrange Italian charters on request through trusted partners. Send us your dates and group size and we will reply within 24 hours.'],
        ['When is the best time to hire a yacht in Italy?', 'June and September; July and August are hottest and busiest.'],
        ['Do we need a licence to rent a yacht in Italy?', 'Not with us. Every yacht comes with a professional captain and crew.'],
      ],
    },
    tr: {
      title: 'İtalya’da Lüks Yat Kiralama',
      desc: 'İtalya’da mürettebatlı yat kiralama: Amalfi Kıyısı, Capri, Sardinya ve Sicilya; güvendiğimiz partnerler aracılığıyla. Aylara göre hava ve planlama.',
      eb: 'Amalfi · Sardinya · Sicilya', h1: 'İtalya’da yat kiralama',
      lede: 'Amalfi Kıyısı’nın üstünde limon bahçeleri, Sardinya’nın zümrüt koyları, Sicilya açıklarında volkanik Aeolian adaları. İtalya Akdeniz’in en sinematik hali ve kalabalıktan uzak görmenin en güzel yolu kendi yatınızdan.',
      facts: [
        ['Havalimanı', 'Napoli (NAP), Olbia (OLB) veya Katanya (CTA)', 'getting'],
        ['Biniş', 'Napoli, Salerno, Olbia veya Palermo', 'getting'],
        ['En iyi aylar', 'Haziran ve eylül', 'weather'],
        ['Bölgeler', 'Amalfi ve Capri, Sardinya, Aeolian adaları', 'places'],
        ['Görülecekler', 'Capri, Positano, La Maddalena', 'ashore'],
        ['Lezzetler', 'Manda mozzarellası, Sicilya granitası, Vermentino', 'ashore'],
        ['Akşamlar', 'Capri meydanı, Porto Cervo', 'ashore'],
        ['Nasıl çalışır', 'Güvendiğimiz partnerlerle talep üzerine', 'enquire'],
      ],
      why: {
        h: 'Neden İtalya',
        t: 'İtalya’da yat, gösteriyi izlediğiniz özel locadır: öğle yemeği için Positano açığında demirleyin, akşam botla Capri’ye geçin, sabah sakin bir yerde uyanın. İtalya kiralamalarını güvendiğimiz az sayıda partnerle ayarlıyoruz; tarihlerinizi ve grubunuzu yazın, danışmanınız seçeneklerle dönsün.',
        list: [
          ['İkonik kıyılar', 'Amalfi, Capri ve Costa Smeralda.'],
          ['Dünya çapında mutfak', 'Her limanda gitmeye değer bir trattoria.'],
          ['Özenle seçilmiş partnerler', 'Sadece tanıdığımız ve güvendiğimiz yatlar ve mürettebat.'],
        ],
      },
      places: {
        eb: 'Nerelere gidilir', h: 'İtalya’nın en güzel seyir bölgeleri', sub: 'Her biri tek başına harika bir hafta.',
        list: [
          ['Amalfi Kıyısı ve Capri', 'Positano, Amalfi ve Capri açığındaki Faraglioni kayaları.'],
          ['Sardinya', 'Costa Smeralda ve La Maddalena adaları.'],
          ['Aeolian adaları', 'Sicilya’nın kuzeyinde Stromboli, Panarea ve Salina.'],
          ['Pontine adaları', 'Roma yakınlarında sakin bir sır: Ponza ve Palmarola.'],
        ],
      },
      sights: { h: 'Karada', list: [
        ['Capri', 'Mavi Mağara ve Augustus bahçeleri.'],
        ['Pompeii', 'Napoli veya Sorrento’dan bir sabah.'],
        ['Stromboli', 'Gece gökyüzünü aydınlatan aktif bir yanardağ.'],
      ] },
      food: { h: 'Yerel lezzetler', list: [
        ['Manda mozzarellası', 'Campania’dan taze; şanslıysanız hâlâ ılık.'],
        ['Granita', 'Kahvaltıda brioche ile Sicilya bademli veya limonlu granita.'],
        ['Vermentino', 'Sardinya’nın serin beyaz şarabı.'],
      ] },
      night: { h: 'Karada akşamlar', list: [
        ['Capri', 'Piazzetta’da aperitivo.'],
        ['Porto Cervo', 'Sardinya’nın şık marinası.'],
        ['Positano', 'Denize bakan bir terasta akşam yemeği.'],
      ] },
      weather: { h: 'Aylara göre İtalya’da hava', sub: 'Güney kıyılarında tipik gündüz sıcaklığı ve deniz suyu sıcaklığı.',
        notes: ['Taze ve sakin', 'Ilık ve dengeli', 'Yüksek sezon', 'En sıcak ve en kalabalık', 'Ilık deniz, daha az kalabalık', 'Ilık; sezon kapanıyor'],
        foot: 'Yuvarlanmış ortalamalar.' },
      getting: { h: 'Ulaşım', t: 'Amalfi ve Capri için **Napoli (NAP)**, Sardinya için **Olbia (OLB)**, Sicilya için **Katanya (CTA)** veya **Palermo (PMO)**. Biniş limanını danışmanınız yatınızla birlikte teyit eder.' },
      faq: [
        ['İtalya’da yatınız var mı?', 'İtalya kiralamalarını talep üzerine güvendiğimiz partnerlerle ayarlıyoruz. Tarihlerinizi ve kişi sayınızı gönderin, 24 saat içinde dönelim.'],
        ['İtalya’da yat kiralamak için en iyi zaman?', 'Haziran ve eylül; temmuz ve ağustos en sıcak ve kalabalık.'],
      ],
    },
  },
};

export const regions: Region[] = [bodrum, marmaris, gocek, turkey, greece, croatia, italy];
export const regionByKey = Object.fromEntries(regions.map((r) => [r.key, r])) as Record<string, Region>;
export const regionByPath = Object.fromEntries(regions.flatMap((r) => [[r.en, r], [r.tr, r]])) as Record<string, Region>;
