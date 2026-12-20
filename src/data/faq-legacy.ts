// The old site's individual FAQ answers (/faqs/<slug>/ and /tr/faqs/<slug>/) and FAQ categories
// (/faq-category/<slug>/, /tr/faq-category/<slug>/), kept at their original URLs and rewritten
// for private crewed charters. Slugs must never change: they are live URLs from the old site.

export type FaqCat = { en: string; tr: string; nameEn: string; nameTr: string; ledeEn: string; ledeTr: string };
export const faqCats: FaqCat[] = [
  { en: 'chartering-services', tr: 'kiralama-ve-hizmetler', nameEn: 'Booking & charter services', nameTr: 'Kiralama ve hizmetler', ledeEn: 'Payments, pricing, insurance and what your charter fee covers.', ledeTr: 'Ödemeler, fiyatlar, sigorta ve kiralama bedelinin kapsadıkları.' },
  { en: 'crew', tr: 'murettebat', nameEn: 'The crew', nameTr: 'Mürettebat', ledeEn: 'Who looks after you on board, and how gratuities work.', ledeTr: 'Teknede sizinle kimin ilgilendiği ve bahşişin nasıl işlediği.' },
  { en: 'equipment', tr: 'techizat', nameEn: 'On-board equipment', nameTr: 'Teknedeki donanım', ledeEn: 'Air conditioning, Wi-Fi, water toys and what to pack.', ledeTr: 'Klima, Wi-Fi, su oyuncakları ve yanınıza almanız gerekenler.' },
  { en: 'food-beverages', tr: 'yiyecek-ve-icecekler', nameEn: 'Food & drinks', nameTr: 'Yiyecek ve içecekler', ledeEn: 'Menus, provisioning lists, drinks and special diets.', ledeTr: 'Menüler, alışveriş listeleri, içecekler ve özel diyetler.' },
  { en: 'health-safety', tr: 'saglik-ve-guvenlik', nameEn: 'Health & safety', nameTr: 'Sağlık ve güvenlik', ledeEn: 'Seasickness, children on board and staying safe at sea.', ledeTr: 'Deniz tutması, teknede çocuklar ve denizde güvenlik.' },
  { en: 'itinerary-destinations-ports', tr: 'rota-varis-noktalari-limanlar', nameEn: 'Itineraries, destinations & ports', nameTr: 'Rotalar, destinasyonlar ve limanlar', ledeEn: 'Planning your route, one-way trips and crossing to Greece.', ledeTr: 'Rotanızı planlamak, tek yön seyirler ve Yunanistan’a geçiş.' },
  { en: 'passengers', tr: 'yolcular', nameEn: 'Guests', nameTr: 'Misafirler', ledeEn: 'Group sizes, pets, sailing experience and what to expect.', ledeTr: 'Grup büyüklüğü, evcil hayvanlar, denizcilik deneyimi ve beklentiler.' },
  { en: 'rules-on-board', tr: 'gemideki-kurallar', nameEn: 'Life on board', nameTr: 'Teknedeki kurallar', ledeEn: 'A few simple house rules that keep everyone comfortable.', ledeTr: 'Herkesin rahat etmesini sağlayan birkaç basit kural.' },
  { en: 'technical', tr: 'teknik', nameEn: 'Technical', nameTr: 'Teknik', ledeEn: 'Power, sockets and other practical details.', ledeTr: 'Elektrik, prizler ve diğer pratik ayrıntılar.' },
  { en: 'transfers', tr: 'transferler', nameEn: 'Airports & transfers', nameTr: 'Havalimanları ve transferler', ledeEn: 'Which airport to fly into and getting to your yacht.', ledeTr: 'Hangi havalimanına uçmalı ve yatınıza nasıl ulaşmalı.' },
  { en: 'weather', tr: 'hava-durumu', nameEn: 'Weather & seasons', nameTr: 'Hava durumu ve sezonlar', ledeEn: 'Temperatures month by month and when to go.', ledeTr: 'Aylara göre sıcaklıklar ve ne zaman gidilmeli.' },
];

export type LegacyFaq = { cat: string; en: { slug: string; q: string; a: string[] }; tr: { slug: string; q: string; a: string[] } };

export const legacyFaqs: LegacyFaq[] = [
  {
    cat: 'chartering-services',
    en: { slug: 'after-confirming-my-yacht-rental-holiday-how-long-do-i-have-to-make-the-first-payment', q: 'After I confirm my charter, how long do I have to make the first payment?', a: [
      'Once you have chosen your yacht and dates, we send the charter agreement. The first payment, usually 50 percent of the charter fee, is due when you sign, and it is what actually secures the yacht. Until it arrives, the yacht can still be offered to other guests.',
      'Send us a copy of the bank transfer as soon as it goes out, so we can let the owner know the funds are on the way. The balance, plus any APA, is due before the charter begins; your agreement shows the exact dates.'] },
    tr: { slug: 'yat-kiralama-tatilimi-onayladiktan-sonra-ilk-odemeyi-ne-kadar-surede-yapmam-gerekiyor', q: 'Kiralamamı onayladıktan sonra ilk ödemeyi ne kadar sürede yapmalıyım?', a: [
      'Yatınızı ve tarihlerinizi seçtiğinizde kiralama sözleşmesini gönderiyoruz. İlk ödeme, genellikle kiralama bedelinin yüzde 50’si, sözleşme imzalanırken yapılır ve yatı asıl bu ödeme rezerve eder. Ödeme ulaşana kadar yat başka misafirlere de teklif edilebilir.',
      'Havaleyi gönderdiğiniz anda dekontu bize iletin; böylece tekne sahibine ödemenin yolda olduğunu bildirebiliriz. Kalan tutar ve varsa APA, kiralama başlamadan önce ödenir; kesin tarihler sözleşmenizde yazar.'] },
  },
  {
    cat: 'passengers',
    en: { slug: 'am-i-allowed-to-bring-my-pet-on-board', q: 'Can I bring my pet on board?', a: [
      'As a rule, no. Charter yachts keep strict hygiene standards for every guest who follows you, and allergens can linger in cabins and soft furnishings long after a pet has gone home.',
      'Life on board is also hard on most animals: confined space, motion and long days in the sun. If your plans depend on it, ask us; a very small number of owners will consider it case by case.'] },
    tr: { slug: 'evcil-hayvanimi-ucaga-getirebilir-miyim', q: 'Evcil hayvanımı tekneye getirebilir miyim?', a: [
      'Genel kural olarak hayır. Kiralık yatlar, sizden sonra gelecek her misafir için sıkı hijyen standartları uygular; alerjenler hayvan gittikten sonra da kabinlerde ve döşemelerde uzun süre kalabilir.',
      'Teknedeki hayat çoğu hayvan için de zordur: dar alan, hareket ve güneş altında uzun günler. Planınız buna bağlıysa bize sorun; çok az sayıda tekne sahibi bunu tek tek değerlendirebiliyor.'] },
  },
  {
    cat: 'health-safety',
    en: { slug: 'are-children-under-the-age-of-2-permitted-on-board-yacht-rentals', q: 'Are children under two allowed on board?', a: [
      'Yes. On a private charter the whole yacht is yours, and babies and toddlers are very welcome. Families charter with us every summer.',
      'Tell us their ages when you inquire, so the crew can have child-size life jackets on board and, on request, a travel cot or safety netting along the rails. Little ones should always be supervised on deck, and your captain will brief you on the yacht’s safety equipment when you board.'] },
    tr: { slug: 'yat-kiralamalarinda-2-yasindan-kucuk-cocuklarin-gemiye-binmesine-izin-veriliyor-mu', q: 'İki yaşından küçük çocuklar tekneye binebilir mi?', a: [
      'Evet. Özel kiralamada teknenin tamamı sizindir; bebekler ve küçük çocuklar çok hoş karşılanır. Her yaz ailelerle çalışıyoruz.',
      'Talep gönderirken çocukların yaşlarını belirtin; mürettebat çocuk boyu can yeleklerini ve isterseniz bebek yatağı ya da küpeşteler için güvenlik filesini hazırlasın. Küçükler güvertede her zaman gözetim altında olmalı; kaptanınız binişte teknenin güvenlik donanımını anlatır.'] },
  },
  {
    cat: 'passengers',
    en: { slug: 'are-you-required-to-have-sailing-qualifications', q: 'Do we need any sailing qualifications?', a: [
      'None at all. Every yacht we offer comes with a licensed captain and a professional crew, so the sailing, anchoring and navigation are in their hands.',
      'If you would like to lend a hand with the sails or take the helm for a while, most captains are happy to show you the ropes. Otherwise, simply sit back and enjoy the view.'] },
    tr: { slug: 'yelken-yetkisine-sahip-olmak-zorunlu-mu', q: 'Yelken ehliyeti ya da denizcilik belgesi gerekir mi?', a: [
      'Hiç gerekmez. Sunduğumuz her yat lisanslı bir kaptan ve profesyonel mürettebatla gelir; seyir, demirleme ve navigasyon onların işidir.',
      'Yelkenlere yardım etmek ya da bir süre dümene geçmek isterseniz çoğu kaptan memnuniyetle gösterir. İstemezseniz arkanıza yaslanıp manzaranın tadını çıkarın.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'can-return-trip-itineraries-be-one-way-only', q: 'Can a charter be one way?', a: [
      'Often, yes. Bodrum to Göcek or Marmaris to Fethiye are popular one-way weeks, and they let you see more of the coast without doubling back.',
      'Whether it is possible depends on the yacht’s next booking. Where the yacht has to return empty, the owner usually adds a repositioning fee. Tell us your preferred start and end ports and we will quote it upfront.'] },
    tr: { slug: 'gidis-donus-guzergahlari-tek-yon-olabilir-mi', q: 'Kiralama tek yön olabilir mi?', a: [
      'Çoğu zaman evet. Bodrum’dan Göcek’e ya da Marmaris’ten Fethiye’ye tek yön haftalar çok sevilir; geri dönmeden kıyının daha fazlasını görürsünüz.',
      'Mümkün olup olmadığı yatın bir sonraki rezervasyonuna bağlıdır. Teknenin boş dönmesi gerekiyorsa sahibi genellikle bir transfer ücreti ekler. Başlangıç ve bitiş limanlarınızı söyleyin, teklifte baştan gösterelim.'] },
  },
  {
    cat: 'equipment',
    en: { slug: 'can-we-bring-along-our-own-snorkeling-and-scuba-equipment', q: 'Can we bring our own snorkeling and scuba gear?', a: [
      'Your own snorkeling gear is a good idea: most yachts carry masks and fins, but a mask that fits you perfectly makes all the difference.',
      'Scuba diving is a different matter. In Turkey, diving is only allowed in designated areas and with a licensed dive center, and many stretches of coast are protected. If diving is on your wish list, tell us early and we will arrange a dive day with a certified operator along your route.'] },
    tr: { slug: 'kendi-snorkelli-dalis-ve-tuplu-dalis-ekipmanlarimizi-getirebilir-miyiz', q: 'Kendi şnorkel ve tüplü dalış ekipmanlarımızı getirebilir miyiz?', a: [
      'Kendi şnorkel takımınızı getirmeniz iyi olur: çoğu teknede maske ve palet bulunur ama yüzünüze tam oturan bir maske her şeyi değiştirir.',
      'Tüplü dalış ise farklıdır. Türkiye’de dalış yalnızca izinli bölgelerde ve lisanslı bir dalış merkeziyle yapılabilir; kıyının pek çok bölümü koruma altındadır. Dalış istiyorsanız erken haber verin, rotanız üzerinde sertifikalı bir firmayla dalış günü ayarlayalım.'] },
  },
  {
    cat: 'food-beverages',
    en: { slug: 'can-we-bring-our-own-drinks-on-board', q: 'Can we bring our own drinks on board?', a: [
      'On most private charters in Turkey, yes: many guests bring a few favorite bottles, or have us shop for them before boarding. On APA yachts, drinks are usually stocked from your APA to your own list.',
      'In Croatia, most yachts sell drinks from the bar list and charge a corkage fee for anything brought aboard. Each yacht’s terms are spelled out in your written offer, so there are no surprises.'] },
    tr: { slug: 'ucaga-kendi-iceceklerimizi-getirebilir-miyiz', q: 'Tekneye kendi içeceklerimizi getirebilir miyiz?', a: [
      'Türkiye’deki özel kiralamaların çoğunda evet: birçok misafir sevdiği birkaç şişeyi getirir ya da binişten önce bizim almamızı ister. APA’lı yatlarda içecekler genellikle APA’dan, sizin listenize göre alınır.',
      'Hırvatistan’da çoğu yat içecekleri bar listesinden satar ve dışarıdan getirilenler için mantar ücreti alır. Her yatın koşulları yazılı teklifinizde açıkça yer alır.'] },
  },
  {
    cat: 'food-beverages',
    en: { slug: 'can-you-cater-to-special-diets', q: 'Can you cater to special diets?', a: [
      'Absolutely. Vegetarian, vegan, gluten-free, dairy-free, kosher-style or simply picky young eaters: before you board, you fill in a preference sheet and the chef plans the week around it.',
      'Allergies are taken seriously. Please list them clearly, and remind the captain on the first day.'] },
    tr: { slug: 'ozel-diyetlere-uygun-musunuz', q: 'Özel diyetlere uygun menü hazırlanabilir mi?', a: [
      'Kesinlikle. Vejetaryen, vegan, glütensiz, laktozsuz ya da seçici küçük misafirler: binişten önce bir tercih formu doldurursunuz ve şef haftanın menüsünü buna göre planlar.',
      'Alerjileri ciddiye alıyoruz. Lütfen açıkça yazın ve ilk gün kaptana da hatırlatın.'] },
  },
  {
    cat: 'chartering-services',
    en: { slug: 'complaints', q: 'What if something is not right during the charter?', a: [
      'Tell us straight away, not after you get home. Most issues, from a stubborn air-conditioning unit to a change of menu, can be fixed within hours once the captain or your broker knows about them.',
      'Your broker is reachable by phone and WhatsApp throughout the charter, and our office in Marmaris is never far from the yacht.'] },
    tr: { slug: 'sikayetler', q: 'Kiralama sırasında bir şey yolunda gitmezse?', a: [
      'Hemen bize söyleyin, eve döndükten sonra değil. İnatçı bir klimadan menü değişikliğine kadar çoğu sorun, kaptan ya da danışmanınız haberdar olduğunda birkaç saat içinde çözülür.',
      'Danışmanınıza kiralama boyunca telefon ve WhatsApp’tan ulaşabilirsiniz; Marmaris’teki ofisimiz de yata hiçbir zaman uzak değildir.'] },
  },
  {
    cat: 'crew',
    en: { slug: 'crew-gratuity', q: 'How much should we tip the crew?', a: [
      'Gratuities are customary but always at your discretion. Around 10 to 15 percent of the charter fee is typical for a crew that has looked after you well.',
      'It is usually handed to the captain at the end of the week in an envelope and shared among the whole crew. You are of course free to thank individual crew members personally as well.'] },
    tr: { slug: 'murettebat-bahsisi', q: 'Mürettebata ne kadar bahşiş verilir?', a: [
      'Bahşiş gelenekseldir ama her zaman size kalmıştır. Sizinle iyi ilgilenen bir mürettebat için kiralama bedelinin yaklaşık yüzde 10–15’i olağandır.',
      'Genellikle hafta sonunda bir zarfla kaptana verilir ve tüm mürettebat arasında paylaştırılır. Dilerseniz mürettebattan birine ayrıca teşekkür etmeniz de mümkündür.'] },
  },
  {
    cat: 'chartering-services',
    en: { slug: 'do-i-need-insurance', q: 'Do I need travel insurance?', a: [
      'The yacht is fully insured by her owner, including third-party liability. That does not cover you personally, so we strongly recommend a travel policy with cancellation and curtailment cover.',
      'Medical, personal accident and personal belongings cover are worth having too. They are not included in the charter fee.'] },
    tr: { slug: 'sigortaya-ihtiyacim-var-mi', q: 'Seyahat sigortası yaptırmam gerekir mi?', a: [
      'Yat, sahibi tarafından üçüncü şahıs mali mesuliyet dahil tam sigortalıdır. Ancak bu sizi kişisel olarak kapsamaz; iptal ve seyahatin kısalmasını da kapsayan bir seyahat sigortası öneriyoruz.',
      'Sağlık, ferdi kaza ve kişisel eşya teminatı da faydalıdır. Bunlar kiralama bedeline dahil değildir.'] },
  },
  {
    cat: 'crew',
    en: { slug: 'do-the-crews-speak-english-on-board', q: 'Does the crew speak English?', a: [
      'On the yachts we offer, the captain and at least one crew member speak good conversational English, and on our larger yachts most of the crew do.',
      'Tell us if fluent English, or another language, matters to your group. We know the crews personally and will steer you to the right yacht.'] },
    tr: { slug: 'gemideki-murettebat-ingilizce-konusuyor-mu', q: 'Mürettebat İngilizce konuşuyor mu?', a: [
      'Sunduğumuz yatlarda kaptan ve en az bir mürettebat iyi düzeyde İngilizce konuşur; büyük yatlarımızda mürettebatın çoğu konuşur.',
      'Grubunuz için akıcı İngilizce ya da başka bir dil önemliyse söyleyin. Mürettebatları yakından tanıyoruz, sizi doğru yata yönlendiririz.'] },
  },
  {
    cat: 'chartering-services',
    en: { slug: 'do-we-have-to-pay-in-euros', q: 'Do we have to pay in euros?', a: [
      'Charters are contracted in euros. You can pay from a US dollar or sterling account, but the amount that reaches us must match the euro figure on your invoice, so allow for your bank’s exchange rate and fees.',
      'Let us know in advance if you will send funds in another currency, so we can give you the right account details. All payments must reach us before the charter starts.'] },
    tr: { slug: 'euro-olarak-mi-odeme-yapmamiz-gerekiyor', q: 'Ödemeyi euro olarak mı yapmalıyız?', a: [
      'Kiralamalar euro üzerinden sözleşmeye bağlanır. Dolar ya da sterlin hesabından ödeyebilirsiniz ama bize ulaşan tutar faturadaki euro tutarına eşit olmalı; bankanızın kurunu ve masraflarını hesaba katın.',
      'Farklı bir para biriminde göndereceksiniz önceden haber verin, doğru hesap bilgilerini iletelim. Tüm ödemeler kiralama başlamadan bize ulaşmalıdır.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'do-we-visit-the-greek-islands', q: 'Can we visit the Greek islands?', a: [
      'Yes. From Bodrum, Marmaris or Fethiye, islands such as Kos, Symi, Rhodes and Kastellorizo are only a short hop away, and a week that combines both countries is one of our most popular.',
      'Crossing involves customs and passport formalities, which your captain handles, plus Greek port fees and cruising tax, which are paid on top. Check visa requirements for your passport before you go.'] },
    tr: { slug: 'yunan-adalarini-ziyaret-ediyor-muyuz', q: 'Yunan adalarına gidebilir miyiz?', a: [
      'Evet. Bodrum, Marmaris ya da Fethiye’den İstanköy, Sömbeki, Rodos ve Meis gibi adalar çok yakındır; iki ülkeyi birleştiren haftalar en sevilen rotalarımızdandır.',
      'Geçişte gümrük ve pasaport işlemleri gerekir, bunları kaptanınız yürütür. Yunan liman ücretleri ve seyir vergisi ayrıca ödenir. Gitmeden önce pasaportunuz için vize şartlarını kontrol edin.'] },
  },
  {
    cat: 'transfers',
    en: { slug: 'do-you-arrange-airport-transfers', q: 'Do you arrange airport transfers?', a: [
      'Yes. We book private transfers with licensed, insured drivers between the airport, your hotel and the marina, timed to your flights.',
      'Transfers are not included in the charter fee unless your offer says so; we quote them alongside your charter.'] },
    tr: { slug: 'havaalani-transferi-duzenliyor-musunuz', q: 'Havalimanı transferi ayarlıyor musunuz?', a: [
      'Evet. Havalimanı, oteliniz ve marina arasında, uçuşlarınıza göre zamanlanmış, lisanslı ve sigortalı özel transferler ayarlıyoruz.',
      'Teklifinizde aksi yazmıyorsa transferler kiralama bedeline dahil değildir; kiralamanızla birlikte fiyatlandırırız.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'do-you-arrange-land-excursions', q: 'Can you arrange excursions ashore?', a: [
      'Gladly. Ephesus from Bodrum, the Dalyan river and its rock tombs, a jeep safari in the hills above Fethiye or a private guide in Rhodes old town: tell us what interests you and we will build it into your itinerary.',
      'Excursions are priced separately and best booked before you board, especially in July and August.'] },
    tr: { slug: 'kara-gezileri-duzenliyor-musunuz', q: 'Kara turları ayarlıyor musunuz?', a: [
      'Memnuniyetle. Bodrum’dan Efes, Dalyan kanalı ve kral mezarları, Fethiye’nin yamaçlarında jeep safari ya da Rodos eski şehrinde özel rehber: ilgi alanlarınızı söyleyin, rotanıza ekleyelim.',
      'Turlar ayrıca fiyatlandırılır; özellikle Temmuz ve Ağustos’ta binişten önce ayırtmak en iyisidir.'] },
  },
  {
    cat: 'food-beverages',
    en: { slug: 'how-does-ordering-drinks-work-turkey', q: 'How do drinks work on a charter in Turkey?', a: [
      'There are two common ways. Either you send us a shopping list and we stock the yacht with your choice of wines, spirits and soft drinks before you arrive, or you choose a drinks package priced per guest.',
      'On APA yachts, drinks come out of your APA and appear on the captain’s ledger. Whichever way you go, the cost is agreed before you board.'] },
    tr: { slug: 'icecek-siparisi-nasil-verilir-turkiye', q: 'Türkiye’de kiralamada içecekler nasıl ayarlanır?', a: [
      'İki yaygın yöntem vardır. Ya bize bir alışveriş listesi gönderirsiniz ve tekneyi siz gelmeden şarap, içki ve meşrubatlarla doldururuz, ya da kişi başı fiyatlı bir içecek paketi seçersiniz.',
      'APA’lı yatlarda içecekler APA’dan karşılanır ve kaptanın defterine işlenir. Hangisini seçerseniz seçin, tutar binişten önce netleşir.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'how-long-is-customs-formalities-in-turkey-to-enter-greek-waters', q: 'How long do customs formalities take when crossing from Turkey to Greece?', a: [
      'Anywhere from about 30 minutes to two hours or more, depending on the port and the time of year. August is the busiest month.',
      'Your captain prepares the paperwork in advance and will tell you when to have passports ready. Many guests simply enjoy a coffee ashore while it is done.'] },
    tr: { slug: 'turkiyeden-yunan-sularina-giriste-gumruk-islemleri-ne-kadar-surer', q: 'Türkiye’den Yunan sularına geçişte gümrük işlemleri ne kadar sürer?', a: [
      'Limana ve mevsime göre yaklaşık 30 dakikadan iki saate, bazen daha fazlasına kadar sürebilir. En yoğun ay Ağustos’tur.',
      'Kaptanınız evrakları önceden hazırlar ve pasaportları ne zaman hazır tutmanız gerektiğini söyler. Pek çok misafir bu sırada karada bir kahve içer.'] },
  },
  {
    cat: 'crew',
    en: { slug: 'how-many-crew-members-are-aboard-the-yacht', q: 'How many crew members are on board?', a: [
      'It depends on the yacht. A smaller gulet typically has a crew of three or four: captain, chef, deckhand and often a hostess. Larger gulets and motor yachts carry six to ten.',
      'Each yacht page shows her crew size, and the captain is always included in that number.'] },
    tr: { slug: 'yatta-kac-murettebat-var', q: 'Teknede kaç mürettebat olur?', a: [
      'Yata göre değişir. Küçük bir gulette genellikle üç ya da dört kişilik mürettebat bulunur: kaptan, aşçı, tayfa ve çoğu zaman bir hostes. Büyük gulet ve motor yatlarda bu sayı altı ile on arasındadır.',
      'Her yat sayfasında mürettebat sayısı yazar; kaptan bu sayıya dahildir.'] },
  },
  {
    cat: 'equipment',
    en: { slug: 'how-much-air-conditioning-are-we-allowed', q: 'How much air conditioning can we use?', a: [
      'It varies by yacht, because air conditioning runs on the generator. Some yachts run it through the night, others for a set number of hours a day, often while at anchor in the evening and overnight.',
      'Each yacht’s terms say how many hours are included, and your broker will point it out if it matters to you.'] },
    tr: { slug: 'ne-kadar-klima-kullanmamiza-izin-veriliyor', q: 'Klimayı ne kadar kullanabiliriz?', a: [
      'Yata göre değişir, çünkü klima jeneratörle çalışır. Bazı yatlar bütün gece çalıştırır, bazıları ise günde belirli saatler, genellikle akşam ve gece demirdeyken.',
      'Her yatın koşullarında kaç saatin dahil olduğu yazar; sizin için önemliyse danışmanınız ayrıca belirtir.'] },
  },
  {
    cat: 'food-beverages',
    en: { slug: 'if-we-want-to-have-our-own-grocery-list-when-does-this-have-to-be-paid', q: 'If we send our own grocery list, when do we pay for it?', a: [
      'Send us your list a few weeks before the charter and we will price it. The amount is paid with your balance, before you board.',
      'Our team then does the shopping and the yacht is stocked before you arrive. Anything that cannot be found locally is replaced with the closest equivalent, and we will tell you which.'] },
    tr: { slug: 'kendi-alisveris-listemizi-olusturmak-istiyorsak-bunu-ne-zaman-odemek-zorundayiz', q: 'Kendi alışveriş listemizi gönderirsek ödemesini ne zaman yaparız?', a: [
      'Listenizi kiralamadan birkaç hafta önce gönderin, fiyatlandıralım. Tutar, binişten önce kalan ödemeyle birlikte yapılır.',
      'Ardından ekibimiz alışverişi yapar ve tekne siz gelmeden hazırlanır. Yerelde bulunamayan ürünlerin yerine en yakın muadili alınır ve size bildirilir.'] },
  },
  {
    cat: 'weather',
    en: { slug: 'is-a-c-needed-in-september-or-october', q: 'Do we need air conditioning in September or October?', a: [
      'Usually much less than in high summer. Days in September are still warm, but humidity drops, there is a pleasant breeze and nights are comfortable with the hatches open.',
      'By October, and in May and early June, many guests barely use it, and a light sweater on deck after sunset is welcome.'] },
    tr: { slug: 'eylul-veya-ekim-aylarinda-klima-gerekli-mi', q: 'Eylül veya Ekim’de klimaya ihtiyaç olur mu?', a: [
      'Genellikle yaz ortasına göre çok daha az. Eylül’de günler hâlâ sıcaktır ama nem düşer, hoş bir esinti olur ve kaporta açıkken geceler rahattır.',
      'Ekim’de, ayrıca Mayıs ve Haziran başında misafirlerin çoğu klimayı neredeyse hiç kullanmaz; gün batımından sonra güvertede ince bir hırka iyi gelir.'] },
  },
  {
    cat: 'food-beverages',
    en: { slug: 'is-it-mandatory-to-choose-a-blue-cruise-menu-or-can-i-have-my-own-grocery-list', q: 'Do we have to choose a set menu, or can we send our own grocery list?', a: [
      'Either works. You can choose a full-board menu prepared by the chef, or send us a grocery list of everything you would like on board, from your favorite coffee to the kids’ cereal.',
      'Most international brands are available in Turkey. Include soft drinks, wine, spirits and mixers on your list, and mention any allergies.'] },
    tr: { slug: 'mavi-yolculuk-menusu-secmek-zorunlu-mu-yoksa-kendi-alisveris-listemi-olusturabilir-miyim', q: 'Menü seçmek zorunlu mu, yoksa kendi alışveriş listemizi gönderebilir miyiz?', a: [
      'İkisi de olur. Şefin hazırladığı tam pansiyon menüyü seçebilir ya da en sevdiğiniz kahveden çocukların gevreğine kadar teknede olmasını istediğiniz her şeyin listesini gönderebilirsiniz.',
      'Uluslararası markaların çoğu Türkiye’de bulunur. Listenize meşrubat, şarap, içki ve mikserleri de ekleyin, alerjileri belirtin.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'is-it-possible-to-embark-and-disembark-from-different-locations', q: 'Can we start and finish in different ports?', a: [
      'Usually, yes. It depends on where the yacht is needed next, and a repositioning fee may apply based on the distance between the two ports.',
      'Tell us your ideal start and end points and we will include any fee in your offer.'] },
    tr: { slug: 'farkli-lokasyonlardan-binis-ve-inis-yapmak-mumkun-mu', q: 'Farklı limanlardan binip inebilir miyiz?', a: [
      'Genellikle evet. Yatın sonraki rezervasyonuna bağlıdır; iki liman arasındaki mesafeye göre bir transfer ücreti çıkabilir.',
      'İdeal başlangıç ve bitiş noktalarınızı söyleyin, varsa ücreti teklifinize ekleyelim.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'is-it-possible-to-plan-our-own-itinerary', q: 'Can we plan our own itinerary?', a: [
      'Yes, that is the beauty of a private charter. We will suggest a route based on your interests, and you can change it day by day with your captain: linger in a bay you love, or skip one that is too busy.',
      'The captain has the final word on safety and weather, so a plan may change if the wind does.'] },
    tr: { slug: 'kendi-seyahat-rotamizi-planlamamiz-mumkun-mu', q: 'Rotamızı kendimiz planlayabilir miyiz?', a: [
      'Evet, özel kiralamanın güzelliği de bu. İlgi alanlarınıza göre bir rota öneririz; kaptanınızla gün gün değiştirebilirsiniz: sevdiğiniz koyda daha uzun kalın, kalabalık olanı atlayın.',
      'Güvenlik ve hava konusunda son söz kaptanındır; rüzgar değişirse plan da değişebilir.'] },
  },
  {
    cat: 'rules-on-board',
    en: { slug: 'is-smoking-permitted-on-board', q: 'Is smoking allowed on board?', a: [
      'Not inside the yacht, for safety and for the guests who follow you. Smoking is fine on the open deck, and the crew will point out the best spot and provide ashtrays.'] },
    tr: { slug: 'gemide-sigara-icilmesine-izin-veriliyor-mu', q: 'Teknede sigara içilebilir mi?', a: [
      'Güvenlik ve sizden sonra gelecek misafirler için yatın içinde içilmez. Açık güvertede içebilirsiniz; mürettebat uygun yeri gösterir ve kül tablası sağlar.'] },
  },
  {
    cat: 'equipment',
    en: { slug: 'is-there-internet-on-board-gulets', q: 'Is there Wi-Fi on board?', a: [
      'Most of the yachts we offer have Wi-Fi via a mobile router. Coverage is good along most of the Turkish coast, though it can drop in the remotest bays.',
      'If you need to stay connected for work, tell us and we will choose a yacht with a stronger setup, or arrange extra data.'] },
    tr: { slug: 'guletlerde-internet-var-mi', q: 'Teknede internet var mı?', a: [
      'Sunduğumuz yatların çoğunda mobil modem üzerinden Wi-Fi vardır. Türkiye kıyılarının büyük bölümünde çekim iyidir, en ıssız koylarda zayıflayabilir.',
      'İş için bağlantıda kalmanız gerekiyorsa söyleyin; daha güçlü donanımlı bir yat seçer ya da ek veri ayarlarız.'] },
  },
  {
    cat: 'rules-on-board',
    en: { slug: 'what-are-the-rules-on-board-a-charter-yacht-or-gulet', q: 'What are the house rules on a charter yacht?', a: [
      'Only a few, and all for your comfort: shoes off on deck, fresh water used thoughtfully, nothing thrown overboard, and only natural waste down the marine toilets.',
      'No swimming until the engines are off, or after one drink too many. Use beach towels, not cabin towels, ashore. Keep noise down late at night in quiet bays. Above all, relax: the crew will take care of the rest.'] },
    tr: { slug: 'kiralik-yat-veya-guletlerde-kurallar-nelerdir', q: 'Kiralık yat ve guletlerde kurallar nelerdir?', a: [
      'Çok az, hepsi de rahatınız için: güvertede ayakkabı giyilmez, tatlı su özenle kullanılır, denize hiçbir şey atılmaz ve tuvaletlere yalnızca doğal atık gider.',
      'Motorlar durmadan ya da fazla içkiden sonra denize girilmez. Karada kabin havlusu değil plaj havlusu kullanılır. Sakin koylarda gece geç saatte ses kısılır. Gerisini mürettebata bırakın, keyfinize bakın.'] },
  },
  {
    cat: 'chartering-services',
    en: { slug: 'what-is-included-in-the-yacht-rental-price', q: 'What is included in the charter price?', a: [
      'Always the whole yacht, her professional crew, bed linen and towels, and yacht insurance. On classic Turkish gulets, fuel for normal cruising and harbor fees in Turkish waters are included too.',
      'On APA yachts, an advance provisioning allowance on top of the fee covers food, drinks, fuel and port fees. In Croatia every running cost is billed separately. Each yacht page lists her terms, and see our page on <a href="/excinc/">what is included and extra</a>.'] },
    tr: { slug: 'yat-kiralama-fiyatina-neler-dahildir', q: 'Kiralama fiyatına neler dahildir?', a: [
      'Her zaman yatın tamamı, profesyonel mürettebatı, nevresim ve havlular ile yat sigortası. Klasik Türk guletlerinde normal seyir yakıtı ve Türk sularındaki liman ücretleri de dahildir.',
      'APA’lı yatlarda ücretin üzerine eklenen avans; yiyecek, içecek, yakıt ve liman ücretlerini karşılar. Hırvatistan’da tüm işletme masrafları ayrı faturalanır. Her yat sayfasında koşullar yazar; ayrıca <a href="/tr/excinc/">dahil olanlar ve ekstralar</a> sayfamıza bakın.'] },
  },
  {
    cat: 'passengers',
    en: { slug: 'what-is-it-like-on-a-gulet-cruise', q: 'What is a gulet cruise actually like?', a: [
      'Unhurried. A typical day starts with a swim before breakfast, then a two- or three-hour cruise to the next bay, lunch at anchor, an afternoon of swimming, paddleboarding or exploring ashore, and dinner under the stars.',
      'Gulets are motor sailers: they hoist their sails when the wind is right, but most passages are made under engine so you have more time in the water and less time getting there.'] },
    tr: { slug: 'gulet-yolculugu-nasil-bir-sey', q: 'Gulet yolculuğu nasıl bir şey?', a: [
      'Telaşsız. Tipik bir gün kahvaltıdan önce bir yüzüşle başlar; ardından bir sonraki koya iki üç saatlik seyir, demirde öğle yemeği, yüzme, kürek sörfü ya da kara gezisiyle geçen bir öğleden sonra ve yıldızların altında akşam yemeği.',
      'Guletler motorlu yelkenlidir: rüzgar uygun olduğunda yelken açarlar ama seyirlerin çoğu motorla yapılır; böylece yolda değil suda daha çok vakit geçirirsiniz.'] },
  },
  {
    cat: 'passengers',
    en: { slug: 'what-is-the-difference-between-the-gulet-classifications', q: 'What is the difference between gulet classes?', a: [
      'Gulets are loosely graded by size, finish and service. Standard gulets are simple and often have no air conditioning; we do not offer them. Luxury gulets add air conditioning and more comfortable cabins.',
      'Deluxe and VIP gulets have larger, beautifully finished cabins, bigger crews, generous deck space and extras such as a jacuzzi or a full set of water toys. Our <a href="/boat-category/gulets/">gulet collection</a> shows each yacht’s details.'] },
    tr: { slug: 'gulet-siniflandirmalari-arasindaki-farklar-nelerdir', q: 'Gulet sınıfları arasındaki farklar nelerdir?', a: [
      'Guletler kabaca büyüklük, işçilik ve hizmete göre sınıflanır. Standart guletler sadedir ve çoğunda klima yoktur; bunları sunmuyoruz. Lüks guletlerde klima ve daha konforlu kabinler bulunur.',
      'Deluxe ve VIP guletlerde daha geniş, özenle döşenmiş kabinler, daha kalabalık mürettebat, geniş güverteler ve jakuzi ya da tam set su oyuncakları gibi ekstralar vardır. <a href="/tr/boat-category/guletler/">Gulet koleksiyonumuzda</a> her yatın ayrıntıları yer alır.'] },
  },
  {
    cat: 'technical',
    en: { slug: 'what-is-the-voltage-available-on-board', q: 'What voltage is available on board?', a: [
      'Yachts in Turkey and Greece run on 220 volts with European two-pin sockets, so guests from the Americas should bring plug adapters. Most phone and laptop chargers handle both voltages; check the label on anything else.',
      'Many yachts also have USB sockets in the cabins.'] },
    tr: { slug: 'gemide-mevcut-voltaj-nedir', q: 'Teknede elektrik voltajı nedir?', a: [
      'Türkiye ve Yunanistan’daki yatlar 220 volt ve Avrupa tipi iki pimli prizle çalışır; Amerika’dan gelen misafirler adaptör getirmelidir. Telefon ve bilgisayar şarj cihazlarının çoğu iki voltajı da destekler; diğer cihazların etiketini kontrol edin.',
      'Birçok yatın kabinlerinde USB girişleri de bulunur.'] },
  },
  {
    cat: 'weather',
    en: { slug: 'what-is-the-weather-like', q: 'What is the weather like?', a: [
      'May and October are warm and gentle, with daytime highs in the low to mid 70s °F (20 to 26 °C) and cooler evenings. June and September are reliably sunny and hotter.',
      'July and August are high summer, with temperatures often in the 90s °F (above 32 °C) and bath-warm water. Mid-July is usually the hottest stretch.'] },
    tr: { slug: 'hava-nasil', q: 'Hava nasıl?', a: [
      'Mayıs ve Ekim ılık ve yumuşaktır; gündüzleri 20–26 °C, akşamları daha serin. Haziran ve Eylül güneşli ve daha sıcaktır.',
      'Temmuz ve Ağustos yaz ortasıdır; sıcaklık sık sık 32 °C’nin üzerine çıkar, deniz ılıktır. En sıcak dönem genellikle Temmuz ortasıdır.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'what-is-this-12-person-limitation-for-greece-from-turkey', q: 'What is the 12-guest limit for Greece?', a: [
      'A Turkish-flagged commercial yacht sailing from Turkey may visit the Greek islands only after passing both Turkish and Greek survey inspections; without those approvals she cannot go. To visit the Greek islands with more than 12 guests, the yacht must also meet Lloyd\u2019s Register class standards and carry valid Lloyd\u2019s class documents, and these yachts go through survey inspections every year. Many of our larger gulets hold this certification and run Greek island cruises with more than 12 guests every summer, among them Queen of Salmakis, Elara 1, Boreas, Love Boat, Kaptan Mehmet Bugra, Nevra Queen, Lycian Queen and Parss.',
      'If your group is larger and you want to include the Greek islands, tell us early: we will suggest a yacht that is cleared for your numbers, or two yachts sailing together.'] },
    tr: { slug: 'turkiyeden-yunanistana-gelen-12-kisilik-sinirlama-nedir', q: 'Yunanistan için 12 kişi sınırı nedir?', a: [
      'Türkiye’den hareket eden Türk bayraklı ticari bir tekne, Yunan adalarına gidebilmek için Türk ve Yunan survey kontrollerinden onay almak zorundadır; bu onaylar olmadan adalara çıkamaz. 12’den fazla yolcu ile Yunan adalarına gidebilmek için teknenin Lloyd’s class standartlarına uygun olması ve Lloyd’s evrakının bulunması gerekir. Bu tekneler her yıl düzenli olarak survey kontrolünden geçer. Queen of Salmakis, Elara 1, Boreas, Love Boat, Kaptan Mehmet Bugra, Nevra Queen, Lycian Queen ve Parss gibi pek çok guletimiz bu belgelere sahiptir, survey kontrollerinden her yıl başarıyla geçer ve 12’den fazla misafirle ada turları yapar.',
      'Grubunuz daha kalabalıksa ve Yunan adalarını görmek istiyorsanız erken haber verin; sayınıza uygun izinli bir yat ya da birlikte seyreden iki yat önerelim.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'what-limitations-are-there-in-itineraries', q: 'Are there limits on how far we can go in a week?', a: [
      'A week is plenty for one stretch of coast, but not for all of it. The best weeks keep daily passages to two or three hours, leaving long, lazy afternoons at anchor.',
      'Your broker will suggest a realistic route, and if you want to cover more ground, a motor yacht can do in an hour what a gulet does in three.'] },
    tr: { slug: 'seyahat-planlarinda-hangi-kisitlamalar-var', q: 'Bir haftada ne kadar yol gidebiliriz?', a: [
      'Bir hafta kıyının bir bölümü için yeterlidir ama tamamı için değil. En iyi haftalarda günlük seyirler iki üç saati geçmez, demirde uzun ve keyifli öğleden sonralara yer kalır.',
      'Danışmanınız gerçekçi bir rota önerir; daha fazla yer görmek isterseniz motor yat, guletin üç saatte aldığı yolu bir saatte alır.'] },
  },
  {
    cat: 'equipment',
    en: { slug: 'what-should-i-bring-with-me-for-the-cruise', q: 'What should we pack?', a: [
      'Pack light, in soft bags rather than hard suitcases, which are hard to stow. Bring swimwear, reef-safe high-factor sunscreen, a hat, sunglasses, a light sweater for the evenings and something smart-casual for dinners ashore.',
      'Shoes stay off on deck, so sandals or sneakers are only needed ashore. Towels, including beach towels, are provided on board.'] },
    tr: { slug: 'seyahate-gelirken-yanimda-neler-getirmeliyim', q: 'Yanımıza neler almalıyız?', a: [
      'Hafif ve sert valiz yerine yumuşak çantalarla gelin; sert valizleri teknede yerleştirmek zordur. Mayo, yüksek faktörlü güneş kremi, şapka, güneş gözlüğü, akşamlar için ince bir hırka ve karada akşam yemekleri için şık-rahat bir kıyafet alın.',
      'Güvertede ayakkabı giyilmez; sandalet ya da spor ayakkabı yalnızca karada gerekir. Plaj havlusu dahil havlular teknede bulunur.'] },
  },
  {
    cat: 'passengers',
    en: { slug: 'what-sort-of-things-can-you-do-on-a-yacht-charter-vacation', q: 'What is there to do on a yacht charter vacation?', a: [
      'As much or as little as you like. Swim off the stern, snorkel, paddleboard or kayak, waterski or ride the toys where the yacht carries them, fish with the crew, or simply read in the shade.',
      'Ashore there are ancient cities, village markets, waterside restaurants and beach clubs. Your captain knows which bay suits which mood.'] },
    tr: { slug: 'yat-kiralama-tatilinde-ne-tur-seyler-yapabilirsiniz', q: 'Yat kiralama tatilinde neler yapılır?', a: [
      'İstediğiniz kadar çok ya da az. Kıçtan denize atlayın, şnorkelle yüzün, kürek sörfü ya da kano yapın, teknede varsa su kayağı ve oyuncakları kullanın, mürettebatla balık tutun ya da gölgede kitap okuyun.',
      'Karada antik kentler, köy pazarları, deniz kenarı restoranlar ve beach club’lar sizi bekler. Kaptanınız hangi koyun hangi ruh haline uyduğunu bilir.'] },
  },
  {
    cat: 'chartering-services',
    en: { slug: 'whats-not-included-in-the-yacht-rental-price', q: 'What is not included in the charter price?', a: [
      'It depends on the yacht’s terms. On classic gulets, food and drinks, VAT, Greek port fees and cruising tax, private marina fees, transfers and crew gratuity are extra. On APA yachts, the APA covers food, drinks, fuel and port fees on top of the charter fee.',
      'In Croatia, fuel, food, drinks, marina fees and tourist tax are all billed separately. Your written offer itemizes everything before you sign. See <a href="/excinc/">included and extra</a>.'] },
    tr: { slug: 'yat-kiralama-fiyatina-neler-dahil-degildir', q: 'Kiralama fiyatına neler dahil değildir?', a: [
      'Yatın koşullarına bağlıdır. Klasik guletlerde yiyecek ve içecek, KDV, Yunan liman ücretleri ve seyir vergisi, özel marina ücretleri, transferler ve mürettebat bahşişi ekstradır. APA’lı yatlarda APA, kiralama bedelinin üzerine yiyecek, içecek, yakıt ve liman ücretlerini karşılar.',
      'Hırvatistan’da yakıt, yiyecek, içecek, marina ücretleri ve turist vergisi ayrı faturalanır. Yazılı teklifiniz her kalemi imzadan önce gösterir. Bkz. <a href="/tr/excinc/">dahil olanlar ve ekstralar</a>.'] },
  },
  {
    cat: 'chartering-services',
    en: { slug: 'when-does-the-yacht-charter-tour-begin', q: 'What time does the charter start and end?', a: [
      'Most charters begin in the afternoon, usually between 3 and 5 pm, and end after breakfast on the last morning, around 9 to 10 am. The hours in between let the crew prepare the yacht for the next guests.',
      'Arriving early? Leave your luggage with the crew or at our office and have lunch in town; your broker will confirm exact times before you travel.'] },
    tr: { slug: 'yat-kiralama-turu-ne-zaman-basliyor', q: 'Kiralama saat kaçta başlar ve biter?', a: [
      'Kiralamaların çoğu öğleden sonra, genellikle 15:00 ile 17:00 arasında başlar ve son sabah kahvaltıdan sonra, 09:00–10:00 civarında biter. Aradaki saatler mürettebatın tekneyi sonraki misafirlere hazırlaması içindir.',
      'Erken mi geliyorsunuz? Bavullarınızı mürettebata ya da ofisimize bırakıp kasabada öğle yemeği yiyin; danışmanınız kesin saatleri yolculuktan önce teyit eder.'] },
  },
  {
    cat: 'transfers',
    en: { slug: 'which-airports-serve-which-harbors-transfers-in-turkey-and-greece', q: 'Which airport should we fly into for each harbor?', a: [
      'Bodrum: Milas-Bodrum airport (BJV), about 40 minutes. Göcek: Dalaman (DLM), about 20 minutes. Fethiye: Dalaman, about 45 minutes. Marmaris: Dalaman, about 1.5 hours, or Bodrum. Antalya: Antalya airport (AYT), about 30 minutes.',
      'For a start in Greece, Rhodes and Kos both have international airports about 20 minutes from the harbor. Most guests from the Americas connect through Istanbul. See also <a href="/closest-airport-to-bodrum-turkey/">the closest airport to Bodrum</a>.'] },
    tr: { slug: 'hangi-havaalanlari-hangi-limanlara-hizmet-veriyor-turkiye-ve-yunanistanda-transferler', q: 'Hangi liman için hangi havalimanına uçmalıyız?', a: [
      'Bodrum: Milas-Bodrum (BJV), yaklaşık 40 dakika. Göcek: Dalaman (DLM), yaklaşık 20 dakika. Fethiye: Dalaman, yaklaşık 45 dakika. Marmaris: Dalaman, yaklaşık 1,5 saat, ya da Bodrum. Antalya: Antalya Havalimanı (AYT), yaklaşık 30 dakika.',
      'Yunanistan’dan başlayacaksanız Rodos ve İstanköy’ün limana yaklaşık 20 dakika mesafede uluslararası havalimanları vardır.'] },
  },
  {
    cat: 'itinerary-destinations-ports',
    en: { slug: 'why-do-we-arrive-in-the-harbor-the-night-before-disembarkation', q: 'Why do we return to the harbor the night before we leave?', a: [
      'In high season, town harbors fill up quickly, and arriving the evening before secures the yacht a berth so your departure the next morning goes smoothly. It also gives you a final evening ashore.',
      'If you would rather spend the last night at anchor, ask your captain: where it is feasible, the crew can bring you ashore by tender in the morning.'] },
    tr: { slug: 'neden-gemiden-inisten-bir-gece-once-limana-variyoruz', q: 'Ayrılmadan önceki gece neden limana dönüyoruz?', a: [
      'Yüksek sezonda kasaba limanları hızla dolar; bir akşam önce gelmek yata yer garantiler ve ertesi sabah ayrılışınız sorunsuz olur. Size karada son bir akşam da kazandırır.',
      'Son geceyi demirde geçirmek isterseniz kaptanınıza sorun: uygunsa mürettebat sabah sizi botla karaya çıkarabilir.'] },
  },
  {
    cat: 'health-safety',
    en: { slug: 'will-i-experience-seasickness', q: 'Will I get seasick?', a: [
      'Most guests never do. Passages are short, the Turkish coast is sheltered, and nights are spent at anchor in calm bays.',
      'If you are prone to motion sickness, ask your doctor or pharmacist for a remedy before you travel, and tell your captain, who will choose the calmest routes and times.'] },
    tr: { slug: 'deniz-tutmasi-yasar-miyim', q: 'Deniz tutar mı?', a: [
      'Misafirlerin çoğunu hiç tutmaz. Seyirler kısadır, Türkiye kıyıları korunaklıdır ve geceler sakin koylarda demirde geçer.',
      'Hareket hastalığına yatkınsanız yolculuktan önce doktorunuza ya da eczacınıza danışın ve kaptana söyleyin: en sakin rotaları ve saatleri seçer.'] },
  },
];

export const faqCatOf = (slug: string) => faqCats.find((c) => c.en === slug)!;
