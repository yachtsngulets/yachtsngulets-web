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
};
