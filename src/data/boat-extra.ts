// Yacht-specific page copy: overrides the generic title, description, H1 line, story and FAQ on a yacht page and
// adds extra sections. Section text supports [link](/url/), **bold**, blank-line paragraphs and "- " bullets.
type Copy = { title: string; desc: string; sub: string; story: string[]; secs: [h: string, t: string][]; faq: [q: string, a: string][] };
export type BoatExtra = { en: Copy; tr: Copy; alts?: Record<string, [en: string, tr: string]> };
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const inl = (t: string) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
export const extraMd = (t: string) => t.split(/\n\n+/).map((b) => (b.startsWith('- ')
  ? `<ul>${b.split('\n').map((l) => `<li>${inl(l.slice(2))}</li>`).join('')}</ul>` : `<p>${inl(b)}</p>`)).join('');

export const boatExtra: Record<string, BoatExtra> = {
  'mio-vento': {
    en: {
      title: 'Mio Vento: 4-Cabin Gulet Charter in Marmaris, Turkey',
      desc: 'Charter Mio Vento, a 26 m gulet in Marmaris with 4 cabins for 8 guests and a crew of 5. Refitted in 2025, from €2,000 a day. See photos, rates and cabins.',
      sub: '4-cabin gulet charter in Marmaris',
      story: [
        'You will spot Mio Vento before you can read her name: a bright red hull, two tall masts and a long foredeck laid with sun mattresses. She was built in 2003 and refitted in 2025, so you get the lines of a traditional wooden gulet with cabins and bathrooms that look and feel new.',
        'She is 26 meters (85 feet) long and takes no more than eight guests in four cabins. With five crew on board, that is better than one crew member for every two guests, a ratio you would normally look for on a much larger yacht.',
        'Life happens on the shaded aft deck, where the bar, the lounge cushions and a long wooden table share the same view. Below, the saloon has sofas, a TV with Netflix and warm timber floors for the odd hour out of the sun.',
      ],
      secs: [
        ['Four cabins, and who sleeps where', 'Mio Vento has two master cabins, each with its own bathroom, and two guest cabins that share one between them. Every cabin is air-conditioned, and a baby cot can be set up on request.\n\n- **Two families:** parents take the master cabins, children the two guest cabins.\n- **One extended family:** grandparents and parents each get an en-suite.\n- **Six friends:** two couples in the masters, and a guest cabin each for the other two.\n- **Four couples:** it works well if two of you are happy to share a bathroom. If everyone wants an en-suite, ask us about other boats; our [cabin guide for couples traveling together](/gulet-charter-for-couples-4-couples-8-couples-cabin-guide/) explains what to look for.\n\nBeds can be set up differently from cabin to cabin, so tell us who is coming and we will confirm the layout with your offer.'],
        ['What a week on Mio Vento costs', 'The rate is for the whole boat, not per person: €14,000 for seven days in May or October, €17,500 in June or September and €21,000 in July or August. Split between eight, that is €1,750 to €2,625 each.\n\nFull board is €105 per person a day, or you can provision the galley yourselves and pay for drinks as you go. VAT is added. To compare her with other yachts, see [what a week on a private yacht costs](/how-much-does-it-cost-to-charter-a-yacht-in-turkey/).'],
        ['Where to sail from Marmaris', 'Marmaris is our home port, and Mio Vento’s too. The classic week follows the pine-covered Bozburun peninsula to Selimiye and the [Gulf of Hisarönü](/7-nights-8-days-marmaris-gulf-of-hisaronu-itinerary/), with short passages and sheltered anchorages. If you would rather head east, take the [round trip to the Gulf of Fethiye](/one-week-gulet-cruise-from-marmaris-to-the-gulf-of-fethiye-return/).\n\nFor bays, weather and airport transfers, read our [guide to a blue cruise from Marmaris](/blue-cruise-marmaris/).'],
        ['Other 4-cabin gulets to compare', 'If Mio Vento is taken for your dates, these four-cabin gulets are also based in Marmaris:\n\n- [Blu Dream](/boats/blu-dream/), 25 meters, for up to eight guests\n- [Grand Sailor](/boats/grand-sailor/), 24 meters, for up to eight guests\n- [Yuksel Deniz](/boats/yuksel-deniz/), 26 meters, for up to ten guests\n\nStarting from Bodrum instead? Look at [Didi](/boats/didi/) or [Smyrna](/boats/smyrna/).'],
      ],
      faq: [
        ['How many guests can Mio Vento take?', 'Up to eight guests in four air-conditioned cabins: two master cabins with their own bathrooms and two guest cabins that share a bathroom.'],
        ['How much does it cost to charter Mio Vento?', 'The whole boat costs €2,000 a day in May and October, €2,500 in June and September and €3,000 in July and August. Food, drinks and VAT are extra.'],
        ['Is this a good 4-cabin boat in Turkey for a family?', 'Yes. Eight guests have the whole gulet and five crew to themselves, the bays around Marmaris are sheltered, and a baby cot is available on request.'],
        ['Where does Mio Vento start from?', 'Marmaris is her home port. Dalaman is the nearest airport, about 90 minutes away by car. Ask us if you would like to start in Göcek, Fethiye or Bodrum, as a delivery fee may apply.'],
        ['Can I rent Mio Vento for just a few days?', 'Yes, the minimum is three days. Short charters are easiest to place outside July and August.'],
        ['Can we hire a 4-cabin gulet in Marmaris for a fortnight?', 'Yes. Two weeks lets you combine the Bozburun and Datça peninsulas with Göcek and the Fethiye coast at an easy pace.'],
        ['Can we sail to the Greek islands?', 'Symi and Rhodes are close to Marmaris, but a Turkish-flagged yacht needs both Turkish and Greek survey approvals to go. Tell us early if Greece matters to you and we will confirm it for your dates before you book.'],
        ['Do we need a boat licence?', 'No. Mio Vento always sails with her own captain and crew.'],
        ['Can we book a single cabin?', 'No. She is chartered as a whole boat, so your group has her to itself.'],
      ],
    },
    tr: {
      title: 'Mio Vento Gulet: Marmaris 4 Kabinli Gulet Kiralama',
      desc: 'Marmaris çıkışlı 26 metrelik Mio Vento guleti: 4 kabin, 8 misafir, 5 kişilik mürettebat. 2025’te yenilendi, günlük €2.000’den başlar. Fotoğraf ve fiyatlar.',
      sub: 'Marmaris’te 4 kabinli gulet kiralama',
      story: [
        'Mio Vento’yu adını okumadan önce tanırsınız: parlak kırmızı gövde, iki uzun direk ve güneşlenme minderleriyle kaplı geniş bir baş güverte. 2003’te yapıldı, 2025’te yenilendi; geleneksel ahşap gulet çizgileri yeni görünen kabin ve banyolarla bir arada.',
        '26 metre boyunda ve dört kabinde en fazla sekiz misafir ağırlıyor. Teknede beş kişilik mürettebat var; yani her iki misafire birden fazla mürettebat düşüyor. Bu oranı genellikle çok daha büyük yatlarda görürsünüz.',
        'Gün, gölgeli kıç güvertede geçiyor: bar, oturma minderleri ve uzun ahşap masa aynı manzaraya bakıyor. İçerideki salonda koltuklar ve Netflix’li TV var.',
      ],
      secs: [
        ['Dört kabin, kim nerede kalır?', 'Mio Vento’da kendi banyosu olan iki master kabin ve bir banyoyu paylaşan iki misafir kabini var. Tüm kabinler klimalı; isterseniz bebek yatağı da hazırlanır.\n\n- **İki aile:** ebeveynler master kabinlerde, çocuklar misafir kabinlerinde.\n- **Geniş aile:** büyükanne-büyükbaba ve anne-baba için ayrı banyolu birer kabin.\n- **Altı arkadaş:** iki çift master kabinlerde, diğer iki kişiye birer misafir kabini.\n- **Dört çift:** iki çift banyo paylaşmaya razıysa rahatlıkla olur. Herkes kendi banyosunu isterse size başka tekneler önerelim.\n\nYatak düzeni kabinden kabine değişebilir; kimlerin geleceğini yazın, düzeni teklifinizle birlikte teyit edelim.'],
        ['Mio Vento ile bir hafta ne kadar?', 'Fiyat kişi başı değil, teknenin tamamı içindir: yedi gün Mayıs ve Ekim’de €14.000, Haziran ve Eylül’de €17.500, Temmuz ve Ağustos’ta €21.000. Sekiz kişiye bölündüğünde kişi başı €1.750 ile €2.625 arasındadır.\n\nTam pansiyon kişi başı günlük €105’tir. Dilerseniz mutfak alışverişini kendiniz yapar, içecekleri tükettikçe ödersiniz. KDV ayrıca eklenir.'],
        ['Marmaris’ten nereye gidilir?', 'Marmaris hem bizim hem Mio Vento’nun ana limanı. Klasik bir hafta, çamlarla kaplı Bozburun yarımadasını izleyerek Selimiye ve Hisarönü Körfezi’ne uzanır; seyirler kısa, demir yerleri korunaklıdır. Doğuya dönmek isterseniz Fethiye Körfezi de bir haftaya sığar.\n\nKoylar, hava ve ulaşım için [Marmaris başlangıçlı mavi tur rehberimize](/tr/marmaris-baslangicli-mavi-tur/), günlük programlar için [rotalar sayfamıza](/tr/rotalar/) bakın.'],
        ['Marmaris’teki diğer 4 kabinli guletler', 'Mio Vento tarihlerinizde doluysa, Marmaris’te dört kabinli şu guletlere de bakabilirsiniz:\n\n- [Blu Dream](/tr/boats/blu-dream-gulet/), 25 metre, 8 misafir\n- [Grand Sailor](/tr/boats/grand-sailor-gulet/), 24 metre, 8 misafir\n- [Yuksel Deniz](/tr/boats/yuksel-deniz-gulet/), 26 metre, 10 misafir'],
      ],
      faq: [
        ['Mio Vento kaç misafir alır?', 'Klimalı dört kabinde sekiz misafire kadar. İki master kabinin kendi banyosu var; iki misafir kabini bir banyoyu paylaşıyor.'],
        ['Mio Vento kiralama fiyatı ne kadar?', 'Teknenin tamamı Mayıs ve Ekim’de günlük €2.000, Haziran ve Eylül’de €2.500, Temmuz ve Ağustos’ta €3.000’dir. Yiyecek, içecek ve KDV ayrıdır.'],
        ['4 kabinli gulet aile için uygun mu?', 'Evet. Tekne ve beş kişilik mürettebat yalnızca sizin grubunuza aittir, Marmaris çevresindeki koylar korunaklıdır ve istenirse bebek yatağı hazırlanır.'],
        ['Mio Vento nereden kalkar?', 'Ana limanı Marmaris’tir. En yakın havalimanı Dalaman, araçla yaklaşık 90 dakika sürer. Göcek, Fethiye veya Bodrum’dan başlamak isterseniz sorun; transfer ücreti çıkabilir.'],
        ['Birkaç günlüğüne kiralayabilir miyiz?', 'Evet, en az üç gün. Kısa kiralamalar Temmuz ve Ağustos dışında daha kolay ayarlanır.'],
        ['Yunan adalarına gidebilir miyiz?', 'Sömbeki ve Rodos Marmaris’e yakındır, ancak Türk bayraklı bir teknenin gidebilmesi için hem Türk hem Yunan sörvey onayı gerekir. Planınızda Yunanistan varsa baştan söyleyin, rezervasyondan önce tarihleriniz için teyit edelim.'],
        ['Tek kabin kiralayabilir miyiz?', 'Hayır. Mio Vento bütün olarak kiralanır ve yalnızca sizin grubunuza ait olur.'],
      ],
    },
    // Keyed by the start of the photo's file name.
    alts: {
      'gallery3-': ['Mio Vento, a red-hulled two-masted gulet, at anchor off a pine-covered shore', 'Kırmızı gövdeli, çift direkli Mio Vento guleti çamlık bir kıyının önünde demirde'],
      'gallery4-': ['Shaded aft deck of the gulet Mio Vento with a long wooden dining table', 'Mio Vento guletinin uzun ahşap yemek masalı gölgeli kıç güvertesi'],
      'gallery2-': ['Aft-deck bar on the gulet Mio Vento', 'Mio Vento guletinin kıç güvertesindeki bar'],
      'gallery8-': ['Saloon of the gulet Mio Vento with sofas and timber floor', 'Mio Vento guletinin koltuklu, ahşap zeminli salonu'],
      'gallery16-': ['Sun mattresses under an awning on Mio Vento’s foredeck', 'Mio Vento’nun baş güvertesinde tente altında güneşlenme minderleri'],
      'gallery9-': ['Outdoor dining on Mio Vento with a view of the bay', 'Mio Vento’da koy manzaralı açık hava yemek alanı'],
      'gallery5-': ['Sofa corner in the saloon of the gulet Mio Vento', 'Mio Vento guletinin salonundaki oturma köşesi'],
      'gallery14-': ['Gulet Mio Vento at anchor at sunset', 'Mio Vento guleti gün batımında demirde'],
      'mio-vento-gulet-stateroom': ['Double cabin on the 4-cabin gulet Mio Vento', '4 kabinli Mio Vento guletinde çift kişilik kabin'],
      'mio-vento-gulet-twin-cabin': ['Cabin with two beds on the gulet Mio Vento', 'Mio Vento guletinde iki yataklı kabin'],
    },
  },
  'ubi-bene': {
    en: {
      title: 'Ubi Bene Yacht Charter: 44 m, 5-Cabin Gulet in Marmaris',
      desc: 'Charter Ubi Bene, a 44 m luxury sailing gulet in Marmaris: 5 en-suite cabins, 12 guests, 7 crew. Refitted in 2025, from €6,000 a day with fuel included.',
      sub: '5-cabin luxury gulet charter in Marmaris',
      story: [
        'Most gulets carry sails. Ubi Bene uses them. With both masts dressed in white canvas above a long black hull, she looks and behaves like a proper sailing yacht, and her captain is glad to switch off the engines when the breeze is right.',
        'She is 44 meters (144 feet) long and 8.8 meters wide, yet has only five guest cabins. On a boat this size many owners would fit six or seven. Here the extra space went into larger cabins, a bright white saloon with a bar, and decks where twelve people can spread out without bumping elbows.',
        'Seven crew look after your group. The day tends to settle around the shaded aft deck, with its two dining tables and twin wheels, and drifts forward to the foredeck cushions when the sun starts to drop. Built in 2009 and refitted in 2025, she takes her name from an old Latin saying: where life is good, there is home.',
      ],
      secs: [
        ['Five cabins, and who sleeps where', 'Ubi Bene has one master, two VIP doubles and two triples. Every cabin has its own bathroom, and the air conditioning runs around the clock.\n\n- **Three generations:** grandparents in the master, parents in the VIP cabins, up to six children or cousins in the triples.\n- **Two families:** each set of parents takes a large double, the children share the triples, and there is a cabin to spare for a nanny or a grandparent.\n- **Five couples:** three have a double, and two couples stay in the triple cabins. Tell us early and we will confirm how those beds can be set up.\n\nTraveling with friends rather than family? Our [cabin guide for couples](/gulet-charter-for-couples-4-couples-8-couples-cabin-guide/) shows what to ask before you book.'],
        ['What it costs to charter Ubi Bene', 'The rate is for the whole yacht and her crew: €42,000 for seven days in May or October, €45,500 in June or September and €49,000 in July or August. With twelve on board, that works out at roughly €3,500 to €4,100 each.\n\nThere is no APA. Fuel for cruising in Turkish waters and Turkish port fees are included, which takes much of the guesswork out of the budget. Full board is €130 per person a day, or €150 with soft drinks; you can also stock the galley yourselves. VAT and jet ski use are extra. To see how that compares, read [what a week on a private yacht costs](/how-much-does-it-cost-to-charter-a-yacht-in-turkey/).'],
        ['Where to sail from Marmaris', 'A yacht that sails this well deserves a route with some open water. From Marmaris you can follow the Bozburun peninsula into the [Gulf of Hisarönü](/7-nights-8-days-marmaris-gulf-of-hisaronu-itinerary/), where mornings are calm and the afternoon breeze is made for canvas. One-way weeks to [Bodrum](/routes/marmaris-to-bodrum/) or [Fethiye](/routes/marmaris-to-fethiye/) cover more ground.\n\nThe Greek islands are close too: [Rhodes and Symi](/7-nights-8-days-marmaris-south-dodecanese-islands-itinerary/) fit neatly into seven nights. For bays, weather and airport transfers, see our [guide to a blue cruise from Marmaris](/blue-cruise-marmaris/).'],
        ['Other 5-cabin luxury gulets to compare', 'If Ubi Bene is taken for your dates, these five-cabin yachts are the closest matches:\n\n- [Long Island](/boats/long-island/), 39 meters, Marmaris\n- [White Soul](/boats/white-soul/), 38 meters, Marmaris\n- [North Wind](/boats/north-wind/), 47 meters, built in 2023, Marmaris\n- [Babylon](/boats/babylon/), 41 meters, Bodrum'],
      ],
      faq: [
        ['How many guests can Ubi Bene take?', 'Up to twelve guests in five en-suite cabins: one master, two VIP doubles and two triples.'],
        ['How much does it cost to charter Ubi Bene?', 'The whole yacht costs €6,000 a day in May and October, €6,500 in June and September and €7,000 in July and August. Fuel in Turkish waters and Turkish port fees are included; food, drinks, jet ski use and VAT are extra.'],
        ['Is Ubi Bene a gulet or a sailing yacht?', 'A bit of both. She was built in Turkey with the wide decks and comfort of a gulet, but she carries a full set of working sails on two masts. Some brokers list her as a motor sailer or a sailing yacht.'],
        ['Does she actually sail?', 'Yes, whenever the wind allows. Under engine she cruises at about 10 knots, with a top speed of 13.'],
        ['Where does Ubi Bene start from?', 'Marmaris is her home port. Dalaman is the nearest airport, about 90 minutes away by car. Ask us if you would like to start in Göcek, Fethiye or Bodrum, as a delivery fee may apply.'],
        ['Can we sail to the Greek islands on Ubi Bene?', 'Symi and Rhodes are close to Marmaris. A Turkish-flagged yacht needs both Turkish and Greek survey approvals to go, so tell us early and we will confirm it for your dates before you book. Fuel, port fees and customs costs outside Turkish waters are extra.'],
        ['Can I rent Ubi Bene for just a few days?', 'Often, yes. She is priced by the day, and charters of three or four days are easiest to place outside July and August.'],
        ['Is a 5-cabin gulet the right size for two or three families?', 'For ten to twelve people it usually is. The two triple cabins are handy for children, and with a 44-meter yacht there is always a quiet corner for the adults.'],
        ['Do we need a boat licence to hire her?', 'No. She always sails with her own captain and crew.'],
      ],
    },
    tr: {
      title: 'Ubi Bene Gulet: Marmaris 5 Kabinli Lüks Yat Kiralama',
      desc: 'Marmaris çıkışlı 44 metrelik lüks yelkenli gulet Ubi Bene: 5 banyolu kabin, 12 misafir, 7 mürettebat. 2025’te yenilendi, yakıt dahil günlük €6.000’den başlar.',
      sub: 'Marmaris’te 5 kabinli lüks gulet kiralama',
      story: [
        'Guletlerin çoğunda yelken vardır; Ubi Bene onları gerçekten kullanır. Uzun siyah gövdesinin üzerinde iki direği birden beyaz yelkenle donandığında tam bir yelkenli yat gibi görünür ve öyle davranır. Rüzgâr uygunsa kaptan motorları susturur.',
        '44 metre boyunda, 8,8 metre genişliğinde ama yalnızca beş misafir kabini var. Bu boyda bir tekneye çoğu zaman altı yedi kabin sığdırılır. Burada kazanılan yer daha geniş kabinlere, barlı ve aydınlık bir salona ve on iki kişinin rahatça yayılabildiği güvertelere ayrılmış.',
        'Grubunuzla yedi kişilik bir mürettebat ilgilenir. Gün genellikle iki yemek masası ve çift dümeni olan gölgeli kıç güvertede geçer, güneş alçalınca baş taraftaki minderlere taşınır. 2009’da yapılan ve 2025’te yenilenen yat, adını eski bir Latince sözden alır: nerede iyiysen, yuvan orasıdır.',
      ],
      secs: [
        ['Beş kabin, kim nerede kalır?', 'Ubi Bene’de bir master, iki VIP çift kişilik ve iki üç kişilik kabin var. Her kabinin kendi banyosu bulunur, klima 24 saat çalışır.\n\n- **Üç kuşak bir arada:** büyükanne ve büyükbaba master kabinde, ebeveynler VIP kabinlerde, altı çocuğa kadar üç kişilik kabinlerde.\n- **İki aile:** ebeveynler geniş çift kişilik kabinlerde, çocuklar üç kişilik kabinlerde; bir kabin de bakıcıya veya büyükanneye kalır.\n- **Beş çift:** üç çift çift kişilik kabinlerde, iki çift üç kişilik kabinlerde kalır. Baştan yazın, bu kabinlerdeki yatak düzenini teyit edelim.'],
        ['Ubi Bene kiralama fiyatı', 'Fiyat, mürettebatıyla birlikte yatın tamamı içindir: yedi gün Mayıs ve Ekim’de €42.000, Haziran ve Eylül’de €45.500, Temmuz ve Ağustos’ta €49.000. On iki kişiye bölündüğünde kişi başı yaklaşık €3.500 ile €4.100 arasındadır.\n\nAPA yoktur. Türk karasularındaki seyir yakıtı ve liman ücretleri dahildir; bütçenizi baştan bilirsiniz. Tam pansiyon kişi başı günlük €130, alkolsüz içeceklerle €150’dir. Dilerseniz kumanyayı kendiniz yükletebilirsiniz. KDV ve jet ski kullanımı ayrıdır.'],
        ['Marmaris’ten nereye gidilir?', 'Böyle iyi yelken yapan bir yata biraz açık deniz yakışır. Marmaris’ten Bozburun yarımadasını izleyip [Hisarönü Körfezi’ne](/tr/rotalar/marmaris-hisaronu/) girebilirsiniz; sabahlar sakin, öğleden sonra rüzgârı yelkenliktir. Tek yön haftalarda [Bodrum](/tr/rotalar/marmaris-to-bodrum/) veya [Fethiye](/tr/rotalar/marmaris-to-fethiye/) daha uzun bir rota sunar.\n\nYunan adaları da yakın: [Rodos ve Sömbeki](/tr/rotalar/marmaris-south-dodecanese/) yedi geceye rahat sığar. Koylar, hava ve ulaşım için [Marmaris başlangıçlı mavi tur rehberimize](/tr/marmaris-baslangicli-mavi-tur/) bakın.'],
        ['Diğer 5 kabinli lüks guletler', 'Ubi Bene tarihlerinizde doluysa en yakın seçenekler şunlar:\n\n- [Long Island](/tr/boats/long-island-yat/), 39 metre, Marmaris\n- [White Soul](/tr/boats/white-soul-gulet/), 38 metre, Marmaris\n- [North Wind](/tr/boats/north-wind-yat/), 47 metre, 2023 yapımı, Marmaris\n- [Babylon](/tr/boats/babylon-gulet/), 41 metre, Bodrum'],
      ],
      faq: [
        ['Ubi Bene kaç misafir alır?', 'Hepsi banyolu beş kabinde on iki misafire kadar: bir master, iki VIP çift kişilik ve iki üç kişilik kabin.'],
        ['Ubi Bene kiralama fiyatı ne kadar?', 'Yatın tamamı Mayıs ve Ekim’de günlük €6.000, Haziran ve Eylül’de €6.500, Temmuz ve Ağustos’ta €7.000’dir. Türk karasularındaki yakıt ve liman ücretleri dahildir; yiyecek, içecek, jet ski kullanımı ve KDV ayrıdır.'],
        ['Ubi Bene gulet mi, yelkenli yat mı?', 'İkisinden de biraz. Türkiye’de, bir guletin geniş güverteleri ve konforuyla yapıldı; iki direğinde ise gerçekten kullanılan tam bir yelken takımı var. Motorsailer veya yelkenli yat olarak da anılır.'],
        ['Gerçekten yelken yapıyor mu?', 'Evet, rüzgâr elverdikçe. Motorla yaklaşık 10 knot seyreder, en yüksek hızı 13 knottur.'],
        ['Ubi Bene nereden kalkar?', 'Ana limanı Marmaris’tir. En yakın havalimanı Dalaman, araçla yaklaşık 90 dakika sürer. Göcek, Fethiye veya Bodrum’dan başlamak isterseniz sorun; tekne transfer ücreti çıkabilir.'],
        ['Yunan adalarına gidebilir miyiz?', 'Sömbeki ve Rodos Marmaris’e yakındır. Türk bayraklı bir teknenin gidebilmesi için hem Türk hem Yunan sörvey onayı gerekir. Baştan söyleyin, rezervasyondan önce tarihleriniz için teyit edelim. Türk karasuları dışındaki yakıt, liman ve gümrük masrafları ayrıdır.'],
        ['Birkaç günlüğüne kiralayabilir miyiz?', 'Çoğu zaman evet. Günlük fiyatlandırılır; üç dört günlük kiralamalar Temmuz ve Ağustos dışında daha kolay ayarlanır.'],
        ['Tek kabin kiralayabilir miyiz?', 'Hayır. Ubi Bene bütün olarak kiralanır ve yalnızca sizin grubunuza ait olur.'],
      ],
    },
  },
  'remzi-yilmaz': {
    en: {
      title: 'Remzi Yılmaz: 6-Cabin Gulet Charter in Marmaris, Turkey',
      desc: 'Charter Remzi Yılmaz, a 27 m gulet in Marmaris with 6 en-suite cabins for 12 guests and a crew of 4. Refitted in 2025, from €14,000 a week. Photos and rates.',
      sub: '6-cabin gulet charter in Marmaris',
      story: [
        'Remzi Yılmaz has the look people picture when they hear the word gulet: a dark navy hull, varnished rails and two tall masts. She was built in 2012, renewed from the cabins to the deck in 2021 and refitted again in 2025.',
        'She is 27 meters (89 feet) long and sleeps twelve guests in six cabins, each with its own bathroom and shower. A crew of four runs the boat: captain, cook, deckhand and steward.',
        'Most of the day happens outdoors. The long aft table sits beside a traditional wooden helm, with deep cushions behind it for the hours after lunch. There is a second seating corner on the bow, and sun mattresses in between under an awning that folds away when you want the full sun.',
      ],
      secs: [
        ['Six cabins, and who sleeps where', 'The master has an oval bed and its own sofa. Four more cabins are doubles and one is a twin. All six are en-suite and air-conditioned.\n\n- **Two or three families:** parents take the doubles, two of the children share the twin.\n- **Five couples and two friends:** a double for each couple and the twin for the other two.\n- **Six couples:** one couple would have twin beds, so tell us early and we will suggest alternatives if that is a deal-breaker. Our [cabin guide for couples traveling together](/gulet-charter-for-couples-4-couples-8-couples-cabin-guide/) shows what to look for.\n\nThe air conditioning runs six to eight hours a day. If you like to sleep with it on all night, that can be arranged at extra cost.'],
        ['What a week on Remzi Yılmaz costs', 'The rate covers the whole boat and her crew, not a single person: €14,000 a week in May and October, €17,500 in June and September and €21,000 in July and August. Shared between twelve, that is roughly €1,170 to €1,750 each.\n\nFuel for normal cruising and harbor fees in Turkey are included, though entry to the marina in Göcek is often charged separately. Food, drinks and VAT are extra. To see how she compares, read [what a week on a private yacht costs](/how-much-does-it-cost-to-charter-a-yacht-in-turkey/).'],
        ['Where to sail from Marmaris', 'For quiet bays and long lunches at anchor, follow the Bozburun peninsula into the [Gulf of Hisarönü](/7-nights-8-days-marmaris-gulf-of-hisaronu-itinerary/). With one-way plans you can finish in [Bodrum](/routes/marmaris-to-bodrum/) or [Fethiye](/routes/marmaris-to-fethiye/).\n\nIf the Greek islands are on your list, [Rhodes and Symi](/7-nights-8-days-marmaris-south-dodecanese-islands-itinerary/) are the natural choice from here. For bays, weather and airport transfers, see our [guide to a blue cruise from Marmaris](/blue-cruise-marmaris/).'],
        ['Other 6-cabin gulets to compare', 'If Remzi Yılmaz is taken for your dates, these six-cabin gulets are also based in Marmaris:\n\n- [Belleza Del Mar](/boats/belleza-del-mar/), 27 meters, with two master cabins\n- [Prenses Bugce](/boats/prenses-bugce/), 31 meters\n- [Prenses Esila](/boats/prenses-esila/), 32 meters, built in 2019'],
      ],
      faq: [
        ['How many guests can Remzi Yılmaz take?', 'Up to twelve guests in six en-suite cabins: one master, four doubles and one twin.'],
        ['How much does it cost to charter Remzi Yılmaz?', 'The whole boat costs €14,000 a week in May and October, €17,500 in June and September and €21,000 in July and August. Food, drinks and VAT are extra.'],
        ['Where does Remzi Yılmaz start from?', 'Marmaris is her home port. Dalaman is the nearest airport, about 90 minutes away by car. Ask us if you would like to start somewhere else, as a delivery fee may apply.'],
        ['Can we sail to the Greek islands?', 'Remzi Yılmaz cruises the Greek islands as well as the Turkish coast, and Symi and Rhodes are close to Marmaris. A Turkish-flagged yacht needs both Turkish and Greek survey approvals to go, so tell us early and we will confirm it for your dates before you book.'],
        ['Is there air conditioning at night?', 'Every cabin is air-conditioned for six to eight hours a day. Running it through the night is possible at extra cost.'],
        ['Does she actually sail?', 'Yes. She carries a mainsail, jib and genoa, and the captain can put them up when the wind is right. The rest of the time she cruises under engine at about 9 knots.'],
        ['Can I rent Remzi Yılmaz for just a few days?', 'She is usually rented by the week in summer. Shorter charters are easiest to place in spring and autumn, so send us your dates and we will check.'],
        ['Do we need a boat licence to hire her?', 'No. She always sails with her own captain and crew.'],
        ['Can we book a single cabin?', 'No. She is chartered as a whole boat, so your group has her to itself.'],
      ],
    },
    tr: {
      title: 'Remzi Yılmaz Gulet: Marmaris 6 Kabinli Gulet Kiralama',
      desc: 'Marmaris çıkışlı 27 metrelik Remzi Yılmaz guleti: 6 banyolu kabin, 12 misafir, 4 kişilik mürettebat. 2025’te yenilendi, haftalık €14.000’den başlar.',
      sub: 'Marmaris’te 6 kabinli gulet kiralama',
      story: [
        'Remzi Yılmaz, gulet deyince akla gelen görüntünün ta kendisi: lacivert gövde, vernikli küpeşteler ve iki uzun direk. 2012’de yapıldı, 2021’de kabinlerinden güvertesine kadar yenilendi, 2025’te bir kez daha bakımdan geçti.',
        '27 metre boyunda ve her birinin kendi banyosu ve duşu olan altı kabinde on iki misafir ağırlıyor. Teknede dört kişilik mürettebat var: kaptan, aşçı, gemici ve servis görevlisi.',
        'Günün çoğu dışarıda geçiyor. Kıç güvertedeki uzun masa geleneksel ahşap dümenin yanında, arkasında da öğle sonrası için geniş minderler var. Baş tarafta ikinci bir oturma köşesi, arada ise katlanır tentenin altında güneşlenme minderleri bulunuyor.',
      ],
      secs: [
        ['Altı kabin, kim nerede kalır?', 'Master kabinde oval bir yatak ve ayrı bir oturma köşesi var. Dört kabin çift kişilik, bir kabin iki yataklı. Altısı da banyolu ve klimalı.\n\n- **İki veya üç aile:** ebeveynler çift kişilik kabinlerde, çocuklardan ikisi twin kabinde.\n- **Beş çift ve iki arkadaş:** her çifte bir çift kişilik kabin, diğer ikisine twin kabin.\n- **Altı çift:** çiftlerden biri ayrı yataklarda kalır. Bu sizin için sorunsa baştan yazın, başka tekneler önerelim.\n\nKlima günde altı ila sekiz saat çalışır. Gece boyunca açık kalmasını isterseniz ek ücretle ayarlanabilir.'],
        ['Remzi Yılmaz ile bir hafta ne kadar?', 'Fiyat kişi başı değil, mürettebatıyla birlikte teknenin tamamı içindir: haftalık Mayıs ve Ekim’de €14.000, Haziran ve Eylül’de €17.500, Temmuz ve Ağustos’ta €21.000. On iki kişiye bölündüğünde kişi başı yaklaşık €1.170 ile €1.750 arasındadır.\n\nNormal seyir yakıtı ve Türkiye’deki liman ücretleri dahildir; Göcek’te marina girişi çoğu zaman ayrıca ödenir. Yiyecek, içecek ve KDV ayrıdır.'],
        ['Marmaris’ten nereye gidilir?', 'Sakin koylar ve demirde uzun öğle yemekleri için Bozburun yarımadasını izleyip [Hisarönü Körfezi’ne](/tr/rotalar/marmaris-hisaronu/) girin. Tek yön bir rotayla haftayı [Bodrum’da](/tr/rotalar/marmaris-to-bodrum/) veya [Fethiye’de](/tr/rotalar/marmaris-to-fethiye/) bitirebilirsiniz.\n\nYunan adalarını istiyorsanız buradan en doğal seçim [Rodos ve Sömbeki](/tr/rotalar/marmaris-south-dodecanese/). Koylar, hava ve ulaşım için [Marmaris başlangıçlı mavi tur rehberimize](/tr/marmaris-baslangicli-mavi-tur/) bakın.'],
        ['Marmaris’teki diğer 6 kabinli guletler', 'Remzi Yılmaz tarihlerinizde doluysa, Marmaris’te altı kabinli şu guletlere de bakabilirsiniz:\n\n- [Belleza Del Mar](/tr/boats/belleza-del-mar-gulet/), 27 metre, iki master kabinli\n- [Prenses Bugce](/tr/boats/prenses-bugce-gulet/), 31 metre\n- [Prenses Esila](/tr/boats/prenses-esila-gulet-2/), 32 metre, 2019 yapımı'],
      ],
      faq: [
        ['Remzi Yılmaz kaç misafir alır?', 'Hepsi banyolu altı kabinde on iki misafire kadar: bir master, dört çift kişilik ve bir twin kabin.'],
        ['Remzi Yılmaz kiralama fiyatı ne kadar?', 'Teknenin tamamı haftalık Mayıs ve Ekim’de €14.000, Haziran ve Eylül’de €17.500, Temmuz ve Ağustos’ta €21.000’dir. Yiyecek, içecek ve KDV ayrıdır.'],
        ['Remzi Yılmaz nereden kalkar?', 'Ana limanı Marmaris’tir. En yakın havalimanı Dalaman, araçla yaklaşık 90 dakika sürer. Başka bir limandan başlamak isterseniz sorun; transfer ücreti çıkabilir.'],
        ['Yunan adalarına gidebilir miyiz?', 'Remzi Yılmaz Türkiye kıyılarının yanı sıra Yunan adalarına da gidiyor; Sömbeki ve Rodos Marmaris’e yakın. Türk bayraklı bir teknenin gidebilmesi için hem Türk hem Yunan sörvey onayı gerekir. Baştan söyleyin, rezervasyondan önce tarihleriniz için teyit edelim.'],
        ['Gece klima çalışıyor mu?', 'Tüm kabinlerde klima günde altı ila sekiz saat çalışır. Gece boyunca kullanım ek ücretle mümkündür.'],
        ['Birkaç günlüğüne kiralayabilir miyiz?', 'Yaz aylarında genellikle haftalık kiralanır. Daha kısa kiralamalar ilkbahar ve sonbaharda kolay ayarlanır; tarihlerinizi yazın, bakalım.'],
        ['Tek kabin kiralayabilir miyiz?', 'Hayır. Remzi Yılmaz bütün olarak kiralanır ve yalnızca sizin grubunuza ait olur.'],
      ],
    },
    alts: {
      'remzi-yilmaz-gulet-marmaris-01': ['Remzi Yılmaz, a navy-hulled two-masted gulet, at anchor below a forested hillside', 'Lacivert gövdeli, çift direkli Remzi Yılmaz guleti ormanlık bir yamacın önünde demirde'],
      'remzi-yilmaz-gulet-marmaris-08': ['Shaded aft deck of the gulet Remzi Yılmaz with cushions and a dining table', 'Remzi Yılmaz guletinin minderli, yemek masalı gölgeli kıç güvertesi'],
      'remzi-yilmaz-gulet-marmaris-22': ['Master cabin with an oval bed and sofa on the gulet Remzi Yılmaz', 'Remzi Yılmaz guletinde oval yataklı ve koltuklu master kabin'],
      'remzi-yilmaz-gulet-marmaris-13': ['Table laid for a meal on the aft deck of Remzi Yılmaz in a harbor', 'Remzi Yılmaz’ın kıç güvertesinde, limanda kurulmuş yemek masası'],
      'remzi-yilmaz-gulet-marmaris-06': ['Bow seating corner on the gulet Remzi Yılmaz', 'Remzi Yılmaz guletinin baş güvertesindeki oturma köşesi'],
      'remzi-yilmaz-gulet-marmaris-17': ['Dining corner in the wood-paneled saloon of Remzi Yılmaz', 'Remzi Yılmaz’ın ahşap kaplı salonundaki yemek köşesi'],
      'remzi-yilmaz-gulet-marmaris-23': ['Double cabin on the gulet Remzi Yılmaz', 'Remzi Yılmaz guletinde çift kişilik kabin'],
      'remzi-yilmaz-gulet-marmaris-25': ['Twin cabin on the 6-cabin gulet Remzi Yılmaz', '6 kabinli Remzi Yılmaz guletinde twin kabin'],
      'remzi-yilmaz-gulet-marmaris-27': ['En-suite bathroom with a glass shower on Remzi Yılmaz', 'Remzi Yılmaz’da cam duşakabinli kabin banyosu'],
      'remzi-yilmaz-gulet-marmaris-03': ['Sun mattresses under a folding awning on Remzi Yılmaz', 'Remzi Yılmaz’da katlanır tente altında güneşlenme minderleri'],
      'remzi-yilmaz-gulet-marmaris-15': ['Sunset over the mountains from the bow of Remzi Yılmaz', 'Remzi Yılmaz’ın baş güvertesinden dağların ardında gün batımı'],
      'remzi-yilmaz-gulet-marmaris-30': ['Silhouette of the gulet Remzi Yılmaz against the setting sun', 'Batan güneşin önünde Remzi Yılmaz guletinin silueti'],
    },
  },
};
