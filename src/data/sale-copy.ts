// Copy for the yachts-for-sale pages, EN + TR. Rules: never mention commission, never give a VAT rate, no return promises.
import type { Lang } from '../i18n';
import type { SaleType } from './sale';

interface HubCopy {
  title: string; desc: string; h1: string; lede: string; listH: string; emptyH: string; emptyP: string;
  typesH: string; types: Record<SaleType, string>;
  refH: string; ref: string[]; stepsH: string; stepsP: string; steps: [string, string][];
  flagH: string; flag: [string, string][]; tryH: string; try: string; faq: [string, string][];
}
interface TypeCopy { title: string; desc: string; h1: string; lede: string; whoH: string; who: string[]; checkH: string; checks: [string, string][]; priceH: string; price?: string; tryA: string; tryHref: string; faq: [string, string][] }

export const hubCopy: Record<Lang, HubCopy> = {
  en: {
    title: 'Yachts for Sale in Turkey: Gulets, Motor and Sailing Yachts',
    desc: 'Gulets, motor yachts and sailing yachts for sale on the Turkish coast. Listed by reference number, with full details, viewings and buying advice on request.',
    h1: 'Yachts for sale in Turkey',
    lede: 'Gulets, motor yachts and sailing yachts lying between Bodrum and Fethiye, offered by a team that works with these boats and their crews every season.',
    listH: 'Turkish yachts for sale now', emptyH: 'Our first listings are on their way', emptyP: 'We are preparing the first yachts now. Tell us what you are looking for, and we will write to you when the right one comes up.',
    typesH: 'Which kind of yacht suits you?',
    types: {
      gulet: 'Wide decks, en-suite cabins and a wooden hull with a story. The natural choice for big families, long summers and charter use.',
      motor: 'More speed and more shelter from the weather. Right for owners who want to cover ground or keep their trips short.',
      sailing: 'For owners who like to be involved. Lower fuel use, a lively feel at sea and a smaller crew to look after.',
    },
    refH: 'Why you see a reference, not a name',
    ref: ['Most owners would rather not have their yacht’s name attached to a public sale. Many are still welcoming guests while the boat is on the market, and their crews deserve to hear the news from them first.', 'So every yacht here carries a reference such as MS-101. Send us that number and tell us a little about your plans. Her name, full specification, more photos and her exact berth are then shared with you directly.'],
    stepsH: 'How buying a yacht works, step by step', stepsP: 'Whether you call it a boat, a yacht or a gulet, the path from first message to handover is much the same.',
    steps: [
      ['Your brief', 'Size, budget, number of cabins, and how you will use her: private, charter or a bit of both.'],
      ['Shortlist and details', 'You receive the full specification, more photos and straight answers on the yachts that fit.'],
      ['Viewing', 'Step aboard, open every locker and meet the captain. A video walk-through comes first if you live overseas.'],
      ['Offer and deposit', 'A written agreement sets out the price, the deposit, what is included and what happens if the survey turns up a problem.'],
      ['Survey and sea trial', 'An independent surveyor, chosen by you, inspects her ashore and under way. The findings shape the final terms.'],
      ['Closing and handover', 'Title, debts and paperwork are checked, the transfer is signed, and she is handed over with her inventory and keys.'],
    ],
    flagH: 'Flag, paperwork and running costs',
    flag: [
      ['Flag and ownership', 'Foreign buyers can own a yacht lying in Turkey. The Turkish flag, however, is generally reserved for Turkish citizens and for companies under Turkish majority control. Overseas buyers usually register under another flag or take advice on a local company.'],
      ['Charter use', 'If you hope to offset costs with charter weeks, settle the flag and licence question before you sign. Commercial charter in Turkish waters is generally limited to Turkish-flagged yachts that hold the right licence.'],
      ['Title and debts', 'Ask for proof of ownership and a check of the registry for mortgages, liens and arrests. This belongs in every purchase, however well you get on with the seller.'],
      ['VAT and customs', 'Whether VAT has been paid, and where, affects both the price and where you can cruise. Get the status in writing before you make an offer.'],
      ['Yearly budget', 'Plan for crew, berth, insurance, haul-out, paint or varnish, engine service and a reserve for surprises. A wooden hull needs its yearly care without fail.'],
    ],
    tryH: 'Spend a week aboard before you buy',
    try: 'The cheapest way to learn what you want is to live on something similar for a week. [Charter a crewed gulet](/boat-category/gulets/) or [try a motor yacht](/boat-category/motor-yachts/), and see which layout, size and pace feel like yours. If you are still weighing it up, read [what the 10% rule says about owning versus chartering](/the-10-percent-rule-for-yachts-owning-vs-chartering/).',
    faq: [
      ['Can a foreigner buy a yacht in Turkey?', 'Yes. Foreign individuals and companies can own a yacht that is lying in Turkey. The question to settle early is the flag, because the Turkish flag is generally reserved for Turkish citizens and companies under Turkish majority control. A maritime lawyer can confirm the best route for your nationality and plans.'],
      ['Why is the name of the yacht not shown?', 'Owners often prefer a discreet sale, especially while the yacht is still welcoming guests. Send us the reference number and we will share her name, full details and more photos with you directly.'],
      ['Can I buy a gulet and rent her out for charter?', 'Many gulets work as charter boats, so yes, but the flag, the ownership structure and the licence all have to fit. Check these points before you sign, and treat any charter income as a contribution to running costs, not a promise.'],
      ['Do I need a survey if the yacht looks well kept?', 'Always. A fresh coat of varnish can hide a lot. An independent survey ashore plus a sea trial is the best money you will spend on the whole purchase.'],
      ['Can I view a yacht before I travel to Turkey?', 'We can start with more photos and a video walk-through, so you only book flights for a yacht that is worth the trip.'],
      ['I cannot see what I am looking for. Can you still help?', 'Yes. Tell us the type, size and budget in the form on this page. Not every owner advertises, and we will write to you when something suitable comes up.'],
    ],
  },
  tr: {
    title: 'Satılık Tekneler: Gulet, Motor Yat ve Yelkenli İlanları',
    desc: 'Bodrum, Marmaris, Göcek ve Fethiye’de satılık gulet, motor yat ve yelkenliler. Referans numarasıyla ilanlar, talep üzerine tüm detaylar ve yerinde inceleme.',
    h1: 'Satılık tekneler',
    lede: 'Bodrum’dan Fethiye’ye uzanan kıyıda satılık guletler, motor yatlar ve yelkenliler. Bu tekneleri ve mürettebatlarını her sezon yakından tanıyan bir ekiple.',
    listH: 'Şu an satışta', emptyH: 'İlk ilanlarımız hazırlanıyor', emptyP: 'İlk tekneleri yayına hazırlıyoruz. Aradığınız tekneyi bize anlatın, uygun bir tekne çıktığında size yazalım.',
    typesH: 'Size hangi tekne uygun?',
    types: {
      gulet: 'Geniş güverte, banyolu kabinler ve karakteri olan ahşap bir gövde. Kalabalık aileler, uzun yazlar ve kiralama için doğal tercih.',
      motor: 'Daha fazla hız, havaya karşı daha fazla koruma. Kısa sürede çok yer görmek isteyenler için.',
      sailing: 'Denizin içinde olmayı sevenler için. Daha az yakıt, canlı bir seyir ve daha küçük bir ekip.',
    },
    refH: 'Neden isim değil, referans numarası görüyorsunuz?',
    ref: ['Çoğu tekne sahibi, teknesinin adının açık bir satış ilanında geçmesini istemez. Birçoğu satış sürerken misafir ağırlamaya devam eder; mürettebatın da haberi önce kendisinden duymasını ister.', 'Bu yüzden her teknenin MS-101 gibi bir referans numarası var. Numarayı bize gönderin, planınızı kısaca anlatın. Teknenin adını, tüm teknik bilgilerini, daha fazla fotoğrafını ve bulunduğu yeri sizinle doğrudan paylaşalım.'],
    stepsH: 'Adım adım tekne satın alma', stepsP: 'İster gulet ister motor yat olsun, ilk mesajdan teslime kadar izlenen yol büyük ölçüde aynıdır.',
    steps: [
      ['Beklentiniz', 'Boy, bütçe, kabin sayısı ve kullanım amacı: özel kullanım, kiralama ya da ikisi birden.'],
      ['Kısa liste ve detaylar', 'Size uyan teknelerin teknik bilgilerini, ek fotoğraflarını ve sorularınızın açık yanıtlarını alırsınız.'],
      ['Yerinde inceleme', 'Tekneye çıkın, her dolabı açın, kaptanla tanışın. Uzaktaysanız önce görüntülü tur yaparız.'],
      ['Teklif ve kapora', 'Yazılı sözleşme fiyatı, kaporayı, satışa dahil olanları ve ekspertizde sorun çıkarsa ne olacağını belirler.'],
      ['Ekspertiz ve deniz testi', 'Sizin seçtiğiniz bağımsız bir uzman tekneyi karada ve seyirde inceler. Son şartlar bu rapora göre netleşir.'],
      ['Devir ve teslim', 'Mülkiyet, borç ve evraklar kontrol edilir, devir imzalanır, tekne demirbaş listesiyle birlikte teslim edilir.'],
    ],
    flagH: 'Bayrak, evrak ve yıllık giderler',
    flag: [
      ['Bayrak ve mülkiyet', 'Yabancılar Türkiye’de bulunan bir tekneyi satın alabilir. Türk bayrağı ise genel olarak Türk vatandaşlarına ve çoğunluğu Türk ortakların kontrolündeki şirketlere tanınır.'],
      ['Ticari kiralama', 'Tekneyi kiraya vermeyi düşünüyorsanız bayrak ve belge konusunu imzadan önce netleştirin. Türk karasularında ticari yat kiralama genel olarak Türk bayraklı ve gerekli belgelere sahip teknelerle yapılır.'],
      ['Mülkiyet ve borç sorgusu', 'Sahiplik belgesini isteyin; sicilde ipotek, haciz ve rehin sorgusu yaptırın. Satıcıyı ne kadar iyi tanırsanız tanıyın bu adımı atlamayın.'],
      ['KDV ve gümrük', 'KDV’nin ödenip ödenmediği hem fiyatı hem de teknenin nerede kullanılabileceğini etkiler. Teklif vermeden önce durumu yazılı olarak alın.'],
      ['Yıllık bütçe', 'Mürettebat, bağlama, sigorta, çekek, boya ve vernik, motor bakımı ve beklenmedik işler için pay ayırın. Ahşap gövdenin yıllık bakımı aksatılmaz.'],
    ],
    tryH: 'Almadan önce bir hafta deneyin',
    try: 'Ne istediğinizi anlamanın en ucuz yolu, benzer bir teknede bir hafta yaşamaktır. [Mürettebatlı bir gulet kiralayın](/tr/boat-category/guletler/) ya da [bir motor yat deneyin](/tr/boat-category/motor-yatlar/); hangi yerleşimin, boyun ve temponun size uyduğunu görün.',
    faq: [
      ['Yabancılar Türkiye’de tekne satın alabilir mi?', 'Evet. Yabancı kişi ve şirketler Türkiye’de bulunan bir tekneye sahip olabilir. Baştan netleştirilmesi gereken konu bayraktır, çünkü Türk bayrağı genel olarak Türk vatandaşlarına ve Türk ortakların çoğunlukta olduğu şirketlere tanınır. Size uygun yolu bir deniz hukuku avukatıyla netleştirmenizi öneririz.'],
      ['Teknenin adı neden yazmıyor?', 'Tekne sahipleri çoğu zaman satışın sessiz yürümesini ister. Referans numarasını bize gönderin; adını, tüm bilgilerini ve ek fotoğraflarını sizinle doğrudan paylaşalım.'],
      ['Satın aldığım guleti kiraya verebilir miyim?', 'Birçok gulet kiralamada çalışır, yani mümkün. Ancak bayrak, mülkiyet yapısı ve belgeler buna uygun olmalı. Bunları imzadan önce kontrol edin ve kira gelirini garanti değil, giderlere katkı olarak düşünün.'],
      ['Tekne bakımlı görünüyorsa ekspertiz gerekir mi?', 'Her zaman. Yeni atılmış bir vernik çok şeyi gizleyebilir. Karada bağımsız ekspertiz ve ardından deniz testi, bu alımda harcayacağınız en yerinde paradır.'],
      ['Tekneyi yola çıkmadan görebilir miyim?', 'Önce ek fotoğraflar ve görüntülü bir turla başlayabiliriz. Böylece yalnızca görmeye değer bir tekne için yola çıkarsınız.'],
      ['Aradığım tekne listede yok. Yine de yardımcı olur musunuz?', 'Evet. Bu sayfadaki forma tipi, boyu ve bütçenizi yazın. Her tekne sahibi ilan vermez; uygun bir tekne çıktığında size yazarız.'],
    ],
  },
};

export const typeCopy: Record<SaleType, Record<Lang, TypeCopy>> = {
  gulet: {
    en: {
      title: 'Gulets for Sale in Turkey: Prices, Cabins and Photos', desc: 'Turkish gulets for sale with asking prices, photos, cabins and refit history. Compare wooden gulets on the Turkish coast, and see what to check before you buy one.',
      h1: 'Turkish gulets for sale', lede: 'Wooden gulets built on this coast and at home on it. Here is what is on the market now, and what to look at before you fall for the varnish.',
      whoH: 'Is a gulet the right yacht for you?',
      who: ['A gulet gives you more living space than almost any yacht of the same length: a long aft deck for meals, sun beds forward and full-size cabins with their own bathrooms. If your summers involve children, grandparents and friends of friends, she is hard to beat.', 'She is not built for speed, and wood asks for steady care. Owners who are happy with a gulet tend to enjoy that side of it, or have a captain who does.'],
      checkH: 'What to check before you buy a gulet',
      checks: [['Hull construction', 'Traditional plank on frame, laminated wood or steel each age and cost differently. Ask which one she is, and see the hull out of the water.'], ['Planking and fastenings', 'Soft spots, tired caulking and corroded fastenings are the expensive surprises. A surveyor who knows wooden boats is essential.'], ['Engines and generators', 'Ask for running hours and service records, then listen to them on the sea trial. Generators work hard on a charter gulet.'], ['Cabins and systems', 'Run every air conditioner, pump and shower at the same time, as a full boat would.'], ['Licence and guest capacity', 'If you plan to charter, confirm how many guests her papers allow and whether she may visit the Greek islands.']],
      priceH: 'What does a gulet cost?', price: 'The number of cabins says less than you might think. Length, age, the hull and the last refit do most of the work, so compare the refit year as well as the price. For the yearly side of the budget, read [what a gulet costs to buy and run](/what-does-a-gulet-cost-to-buy-and-run/).',
      tryA: 'Hire a crewed gulet for a week first', tryHref: '/boat-category/gulets/',
      faq: [['What drives the price of a used gulet?', 'Length, year, hull construction, refit history, cabin count and whether she has a working charter licence. Two gulets of the same length can be worlds apart in price, and the survey usually explains why.'], ['Is a wooden gulet expensive to maintain?', 'She needs yearly haul-out, paint and varnish, and that budget should never be skipped. Kept up every winter, the work is predictable. Left for a few seasons, it is not.'], ['Can I buy a gulet and keep her crew?', 'Often, yes, if the captain and crew wish to stay. A captain who already knows the boat is worth a great deal in the first season, so raise it early.'],
        ['Can I buy a second-hand gulet from overseas?', 'Yes. We start with photos, the full specification and a live video walk-through, so you travel only for a boat worth seeing. The main point to settle is the flag, because the Turkish flag is reserved for Turkish citizens and for companies under Turkish majority control.'],
        ['How big a gulet do I need?', 'Count two guests per cabin and leave one cabin spare if you can. Four or five cabins suit most families. Six cabins sleep twelve, a popular size for private charter.'],
        ['When is the best time to buy a gulet in Turkey?', 'Winter is a good time to look. Many gulets are ashore for their yearly work, so you can see the hull, and owners have time to answer questions. Start then if you want to be sailing by early summer.']],
    },
    tr: {
      title: 'Satılık Gulet İlanları: Bodrum, Marmaris, Göcek, Fethiye', desc: 'Bodrum, Marmaris, Göcek ve Fethiye’de satılık guletler. Referans numarasıyla kabin, boy ve fiyat bilgileri; ahşap gulet almadan önce bakılması gerekenler.',
      h1: 'Satılık guletler', lede: 'Bu kıyıda doğdu, en çok bu kıyıya yakışır. Şu an satışta olanlar ve verniğine kapılmadan önce bakmanız gerekenler.',
      whoH: 'Gulet size uygun mu?',
      who: ['Gulet, aynı boydaki yatların çoğundan daha geniş yaşam alanı sunar: uzun bir kıç güverte, başta güneşlenme alanı ve banyolu, ferah kabinler. Yazlarınız çocuklar, büyükler ve dostlarla geçiyorsa yerini doldurmak zordur.', 'Hız için yapılmamıştır ve ahşap düzenli bakım ister. Guletinden memnun olanlar bu yanını da sever ya da işini seven bir kaptanla çalışır.'],
      checkH: 'Gulet almadan önce nelere bakmalı?',
      checks: [['Gövde yapısı', 'Klasik kaplama, lamine ahşap ya da çelik gövde farklı yaşlanır, farklı masraf çıkarır. Hangisi olduğunu sorun ve gövdeyi karada görün.'], ['Kaplama ve bağlantılar', 'Yumuşamış ahşap, yorgun kalafat ve paslı cıvatalar en pahalı sürprizlerdir. Ahşap tekneden anlayan bir uzman şart.'], ['Motor ve jeneratörler', 'Çalışma saatlerini ve bakım kayıtlarını isteyin, deniz testinde dinleyin. Kiralama guletinde jeneratör çok çalışır.'], ['Kabinler ve sistemler', 'Bütün klimaları, pompaları ve duşları tekne doluymuş gibi aynı anda çalıştırın.'], ['Belge ve yolcu kapasitesi', 'Kiralama düşünüyorsanız belgelerin kaç misafire izin verdiğini ve Yunan adalarına gidip gidemeyeceğini öğrenin.']],
      priceH: 'Satılık gulet fiyatları', price: 'Kabin sayısı fiyat hakkında sanıldığından az şey söyler. Boy, yaş, gövdenin durumu ve son yenileme daha belirleyicidir; fiyatla birlikte yenileme yılına da bakın. Yıllık bütçe için [gulet fiyatları ve yıllık giderler](/tr/gulet-fiyatlari-ve-yillik-giderler/) yazımızı okuyun.',
      tryA: 'Önce bir hafta gulet kiralayın', tryHref: '/tr/boat-category/guletler/',
      faq: [['İkinci el gulet fiyatını ne belirler?', 'Boy, yapım yılı, gövde yapısı, yenileme geçmişi, kabin sayısı ve geçerli ticari belgeler. Aynı boydaki iki guletin fiyatı çok farklı olabilir; nedenini çoğu zaman ekspertiz raporu açıklar.'], ['Ahşap guletin bakımı pahalı mı?', 'Her yıl çekek, boya ve vernik ister; bu bütçe atlanmamalıdır. Her kış yapılan bakımın masrafı öngörülebilir, birkaç sezon ihmal edileninki öngörülemez.'], ['Guleti mürettebatıyla devralabilir miyim?', 'Kaptan ve mürettebat isterse çoğu zaman mümkündür. Tekneyi tanıyan bir kaptan ilk sezonda çok değerlidir, konuyu erken açın.'],
        ['Kaç kabinli gulet almalıyım?', 'Kabin başına iki misafir hesaplayın, mümkünse bir kabini de yedek bırakın. Dört ya da beş kabin çoğu aileye yeter. Altı kabin on iki kişiyi ağırlar ve özel kiralamada çok tercih edilir.'],
        ['Satın alma sırasında noter gerekir mi?', 'Gemi siciline kayıtlı yatlarda devir anlaşması yazılı yapılır, imzalar noterde ya da sicil müdürlüğünde onaylanır. Bağlama kütüğüne kayıtlı teknelerde yol farklıdır. Teknenin hangi kayıtta olduğunu baştan sorun.'],
        ['Gulet almak için en uygun zaman ne zaman?', 'Kış aylarında bakmak avantajlıdır. Birçok tekne yıllık bakım için karadadır; gövdeyi görebilirsiniz ve tekne sahiplerinin zamanı vardır. Yaza yetişmek istiyorsanız aramaya o dönemde başlayın.']],
    },
  },
  motor: {
    en: {
      title: 'Motor Yachts for Sale in Turkey: Bodrum, Göcek, Marmaris', desc: 'Motor yachts for sale on the Turkish coast. Compare size, engines, cabins and price by reference number, and see what to check before you buy a used motor yacht.',
      h1: 'Motor yachts for sale', lede: 'For owners who want breakfast in one bay and lunch in the next. Compare what is on the market, and know what to ask about the engine room.',
      whoH: 'Is a motor yacht the right choice?',
      who: ['A motor yacht makes sense when time is short. You cover more coast in a long weekend, the saloon stays cool in August and a change in the weather matters less.', 'The trade-off is fuel, engine hours and a technical side that rewards a good engineer. A smaller yacht that you use often will make you happier than a larger one that stays in port.'],
      checkH: 'What to check before you buy a motor yacht',
      checks: [['Engine hours and records', 'Hours alone say little. Ask for the service history, oil analysis and the date of the last major overhaul.'], ['Hull and moisture', 'On a GRP hull, ask the surveyor to look for osmosis and earlier repairs. On steel and aluminium, ask for thickness readings.'], ['Shafts, stabilizers and thrusters', 'These are costly to put right, and easy to test on a proper sea trial.'], ['Electronics and generators', 'Check their age and whether spare parts are still available, not only whether they switch on.'], ['Real running costs', 'Ask for fuel use at the speed you will actually cruise, and for the last two years of maintenance bills.']],
      priceH: 'What does a motor yacht cost?',
      tryA: 'Rent a crewed motor yacht for a week first', tryHref: '/boat-category/motor-yachts/',
      faq: [['How many engine hours are too many on a used motor yacht?', 'There is no single number. Engines that run regularly and are serviced on time can outlast low-hour engines that sat idle. The records and an engine survey matter more than the meter.'], ['Is it better to buy a newer small yacht or an older large one?', 'Running costs follow size, not purchase price. If the yearly budget is tight, the newer and smaller yacht is usually the calmer choice.'], ['Can I keep a motor yacht in Turkey if I live abroad?', 'Yes, many owners do. You will need a berth, insurance and someone on site to look after her, and the rules on flag and length of stay should be checked for your case.']],
    },
    tr: {
      title: 'Satılık Motor Yat İlanları: Bodrum, Göcek, Marmaris', desc: 'Türkiye kıyılarında satılık motor yatlar. Referans numarasıyla boy, motor, kabin ve fiyat bilgileri; ikinci el motor yat alırken bakılması gerekenler.',
      h1: 'Satılık motor yatlar', lede: 'Kahvaltıyı bir koyda, öğle yemeğini diğerinde sevenler için. Satıştaki yatları karşılaştırın, makine dairesi için ne soracağınızı bilin.',
      whoH: 'Motor yat doğru tercih mi?',
      who: ['Zamanınız kısıtlıysa motor yat mantıklıdır. Uzun bir hafta sonunda daha çok kıyı görürsünüz, salon ağustosta serin kalır ve hava değişimi sizi daha az etkiler.', 'Karşılığında yakıt, motor saati ve iyi bir teknik bakım ister. Sık kullanacağınız daha küçük bir yat, limanda bekleyen büyük bir yattan daha çok mutlu eder.'],
      checkH: 'Motor yat almadan önce nelere bakmalı?',
      checks: [['Motor saati ve kayıtlar', 'Saat tek başına az şey söyler. Bakım geçmişini, yağ analizini ve son büyük revizyon tarihini isteyin.'], ['Gövde ve nem', 'Fiberglas gövdede ozmoz ve eski onarım izleri aranır. Çelik ve alüminyumda sac kalınlığı ölçümü isteyin.'], ['Şaft, stabilizer ve pervaneler', 'Onarımı pahalıdır ama iyi bir deniz testinde kolayca anlaşılır.'], ['Elektronik ve jeneratör', 'Yalnızca çalışıp çalışmadığına değil, yaşına ve yedek parça durumuna bakın.'], ['Gerçek giderler', 'Kullanacağınız hızdaki yakıt tüketimini ve son iki yılın bakım faturalarını isteyin.']],
      priceH: 'Satılık motor yat fiyatları',
      tryA: 'Önce bir hafta motor yat kiralayın', tryHref: '/tr/boat-category/motor-yatlar/',
      faq: [['İkinci el motor yatta kaç motor saati fazla sayılır?', 'Tek bir sayı yok. Düzenli çalışan ve zamanında bakılan bir motor, yıllarca beklemiş düşük saatli bir motordan uzun ömürlü olabilir. Kayıtlar ve motor ekspertizi sayaçtan önemlidir.'], ['Yeni ve küçük mü, eski ve büyük mü?', 'Giderleri satın alma fiyatı değil, boy belirler. Yıllık bütçe sınırlıysa yeni ve küçük yat çoğu zaman daha rahat bir tercihtir.'], ['Yurt dışında yaşıyorum, yatımı Türkiye’de tutabilir miyim?', 'Evet, birçok yat sahibi böyle yapıyor. Bağlama yeri, sigorta ve tekneyle ilgilenecek biri gerekir; bayrak ve kalış süresi kurallarını kendi durumunuz için kontrol edin.']],
    },
  },
  sailing: {
    en: {
      title: 'Sailing Yachts for Sale in Turkey: Used and Classic Yachts', desc: 'Sailing yachts for sale in Turkey, from family cruisers to classics. Compare size, cabins and price by reference number, and see what to check before you buy.',
      h1: 'Sailing yachts for sale', lede: 'For owners who want to hear the water, not the engine. See what is available, and what to look at from keel to masthead.',
      whoH: 'Is a sailing yacht right for you?',
      who: ['A sailing yacht suits people who enjoy the journey as much as the bay at the end of it. Fuel use is lower, a couple can handle a well-equipped boat, and the summer wind on this coast is reliable enough to make real use of her sails.', 'You give up some volume and some speed. If your guests expect hotel-size cabins, look at a gulet instead.'],
      checkH: 'What to check before you buy a sailing yacht',
      checks: [['Standing rigging', 'Ask how old it is. Many insurers want proof of age or a rigger’s report before they will cover her.'], ['Keel and rudder', 'Look for cracks where the keel meets the hull, and for play in the rudder bearings.'], ['Sails', 'A full new set is a serious expense. Have each sail hoisted, not only listed.'], ['Hull and deck', 'Moisture around deck fittings is common and easy to miss. The survey should cover it.'], ['Engine and batteries', 'Small systems, but they decide whether a week goes smoothly.']],
      priceH: 'What does a sailing yacht cost?',
      tryA: 'Spend a week afloat with a crew first', tryHref: '/all-boats/',
      faq: [['Is Turkey a good place to buy a used sailing yacht?', 'The coast has large marinas, skilled boatyards and a long season, so there is choice, and there are people to do the work. As anywhere, the survey and the papers decide whether a boat is a good buy.'], ['What size of sailing yacht can a couple handle?', 'It depends on experience and on how she is equipped. Electric winches, furling sails and a bow thruster make a real difference, so try her in a breeze before you decide.'], ['Do I need a licence to sail my own yacht in Turkey?', 'Expect to be asked for a certificate of competence, and what is accepted depends on her flag and size. Check with your flag authority before the handover.']],
    },
    tr: {
      title: 'Satılık Yelkenli Yat İlanları: İkinci El ve Klasik Yatlar', desc: 'Türkiye’de satılık yelkenli yatlar: aile yelkenlilerinden klasiklere. Referans numarasıyla boy, kabin ve fiyat bilgileri; almadan önce bakılması gerekenler.',
      h1: 'Satılık yelkenli yatlar', lede: 'Motorun değil, suyun sesini duymak isteyenler için. Satıştaki yelkenliler ve salmadan direk tepesine bakmanız gerekenler.',
      whoH: 'Yelkenli size uygun mu?',
      who: ['Yelkenli, varacağı koy kadar yolun kendisini de sevenler içindir. Yakıt gideri düşüktür, iyi donanımlı bir tekneyi iki kişi idare edebilir ve bu kıyının yaz rüzgârı yelkenlerin hakkını verir.', 'Karşılığında hacimden ve hızdan biraz ödün verirsiniz. Misafirleriniz otel odası büyüklüğünde kabin bekliyorsa gulete bakın.'],
      checkH: 'Yelkenli almadan önce nelere bakmalı?',
      checks: [['Sabit donanım', 'Yaşını sorun. Birçok sigorta şirketi yaş belgesi ya da arma uzmanı raporu ister.'], ['Salma ve dümen', 'Salmanın gövdeyle birleştiği yerde çatlak, dümen yataklarında boşluk arayın.'], ['Yelkenler', 'Tam takım yeni yelken ciddi bir masraftır. Yelkenleri listede değil, basılmış hâlde görün.'], ['Gövde ve güverte', 'Güverte bağlantılarının çevresindeki nem sık görülür ve kolay gözden kaçar. Ekspertize dahil edin.'], ['Motor ve aküler', 'Küçük sistemlerdir ama bir haftanın rahat geçip geçmeyeceğini belirler.']],
      priceH: 'Satılık yelkenli yat fiyatları',
      tryA: 'Önce mürettebatlı bir haftayla deneyin', tryHref: '/tr/butun-tekneler/',
      faq: [['Türkiye ikinci el yelkenli almak için iyi bir yer mi?', 'Büyük marinalar, usta tersaneler ve uzun bir sezon var; yani hem seçenek hem işi yapacak insan bulunur. Her yerde olduğu gibi kararı ekspertiz ve evraklar belirler.'], ['İki kişi kaç metrelik yelkenliyi idare edebilir?', 'Deneyime ve donanıma bağlıdır. Elektrikli vinç, sarma yelken ve baş pervanesi büyük fark yaratır; karar vermeden önce rüzgârlı bir günde deneyin.'], ['Kendi yelkenlimi kullanmak için belge gerekir mi?', 'Yeterlilik belgesi istenmesini bekleyin. Hangi belgenin geçerli olduğu teknenin bayrağına ve boyuna göre değişir; teslimden önce kontrol edin.']],
    },
  },
};
