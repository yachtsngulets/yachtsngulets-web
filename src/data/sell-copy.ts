// Copy for the pages where owners offer their yacht for sale: /sell-your-yacht/ and /tr/tekne-bilgi-formu/.
// Rules: no commission or VAT rate in the text, no yacht names, no promise of a price or a sale date.
import type { Lang } from '../i18n';
export interface SellCopy {
  title: string; desc: string; h1: string; lede: string; note: [string, string]; formH: string; formP: string; jump: string;
  stepsH: string; steps: [string, string][]; whyH: string; why: [string, string][]; papersH: string; papersP: string; papers: string[];
  liveH: string; liveP: string; faqH: string; faq: [string, string][];
}
export const sellCopy: Record<Lang, SellCopy> = {
  en: {
    title: 'Sell Your Yacht or Gulet in Turkey: List With a Local Broker',
    desc: 'Want to sell your yacht or gulet in Turkey? Fill in one form and a broker on the coast prepares your listing. Her name and your contact details stay private.',
    h1: 'Sell your yacht or gulet in Turkey',
    lede: 'Tell us about her in one form. We go through the details, talk to you, and prepare the listing in English and Turkish. You do not need to write a sales text.',
    note: ['Her name and your contact details are never published.', 'The listing runs under a reference number such as MS-101.'],
    formH: 'Yacht owner’s form', formP: 'Only the starred fields are required. Leave blank anything you do not know. Sending the form does not publish anything by itself.', jump: 'Go to the form',
    stepsH: 'How selling with us works',
    steps: [
      ['Send the form', 'Size, cabins, engines, papers, price and what makes her special. Your answers are kept in the open tab until you send them.'],
      ['We talk it through', 'We check the details with you, ask what is missing and agree how the price should appear. You send the photos on WhatsApp.'],
      ['She goes live', 'We write the listing in English and Turkish and publish it under a reference number, with up to ten photos that do not show her name.'],
      ['Buyers write to us', 'Questions, extra photos and viewing requests come to us first, so your phone does not ring with every passing curiosity.'],
    ],
    whyH: 'What helps a yacht sell',
    why: [
      ['A price that matches the market', 'Buyers compare length, age, cabins and the last refit side by side. Look at the asking prices on our [yachts for sale](/yachts-for-sale/) page and at [what a gulet costs to buy and run](/what-does-a-gulet-cost-to-buy-and-run/) before you name a figure.'],
      ['Refit work, with dates', '“Recently refitted” says little. “Hull stripped and re-caulked in 2026” says a lot. Work below the waterline is worth more to a buyer than new cushions.'],
      ['Known engine hours', 'If you have the service file, mention it. If the hours are not known, say so. A buyer’s surveyor will find out anyway.'],
      ['Charter bookings that can be transferred', 'If weeks are already under contract and can go to the buyer, tell us how many. For someone buying a working gulet, that is a real advantage.'],
    ],
    papersH: 'Papers worth having ready', papersP: 'You do not need them to fill in the form. Finding them now saves weeks later.',
    papers: ['Registration certificate and a current extract from the register', 'Commercial or operating license, if she charters', 'The last survey report, and class or CE certificates if she has them', 'Refit invoices and engine and generator service records', 'VAT and customs papers', 'An inventory of what is included in the sale'],
    liveH: 'What your listing will look like', liveP: 'This is a yacht on our books right now: price, specification and photos, with a reference instead of a name.',
    faqH: 'Questions owners ask',
    faq: [
      ['How do I sell my yacht in Turkey?', 'Decide on a price, gather the papers, and get her in front of buyers with honest details and good photos. When a buyer is found, the usual order is a written agreement with a deposit, a survey and sea trial, then the transfer and handover. For a yacht on the Turkish ship register, the transfer agreement needs notarized signatures or is made at the registry.'],
      ['Will my yacht’s name appear in the listing?', 'No. Every yacht is listed by reference number, and we choose photos that do not show her name. Your own name, phone number and email are not published either.'],
      ['Does sending the form put her on the site straight away?', 'No. We read it first and contact you. Nothing goes live just because you pressed send.'],
      ['Which yachts can I offer?', 'Gulets, motor yachts and sailing yachts. If yours is something else, choose “Other” in the form and describe her.'],
      ['Can I sell her while she is still chartering?', 'Yes. Tell us about the bookings already signed and when the buyer can take her: right away, at the end of the season or by agreement. Contracts that can be transferred are mentioned in the listing.'],
      ['Do I have to show the price?', 'No. You can ask for “price on request” in the form. A visible price usually saves both sides time, because it filters out people with a different budget.'],
      ['How long does it take to sell a gulet?', 'Nobody can promise a date. It depends on price, condition, papers and season. Many buyers want to be on the water by early summer, so autumn and winter are a sensible time to list.'],
      ['How many photos do you need?', 'Up to ten: one exterior, then the saloon, cabins, a bathroom, the galley, the deck and the engine room. Clean, bright and tidy beats artistic.'],
    ],
  },
  tr: {
    title: 'Tekne Satmak İsteyenler: Gulet, Yat ve Yelkenli Satış İlanı',
    desc: 'Teknenizi satmak mı istiyorsunuz? Tek formla gulet, motor yat veya yelkenliniz için satış ilanı hazırlayalım. Tekne adı ve iletişim bilgileriniz gizli kalır.',
    h1: 'Teknenizi satmak mı istiyorsunuz?',
    lede: 'Tekne bilgi formunu doldurun. Bilgileri inceleyip sizi arayalım, satış ilanını Türkçe ve İngilizce hazırlayalım. İlan metni yazmanız gerekmez.',
    note: ['Teknenizin adı ve iletişim bilgileriniz ilanda yayınlanmaz.', 'İlan MS-101 gibi bir referans numarasıyla çıkar.'],
    formH: 'Satılık tekne bilgi formu', formP: 'Yalnızca yıldızlı alanlar zorunlu, bilmediklerinizi boş bırakabilirsiniz. Form ilanı kendiliğinden yayınlamaz.', jump: 'Forma geçin',
    stepsH: 'Teknenizi nasıl satışa çıkarıyoruz?',
    steps: [
      ['Formu gönderin', 'Boy, kabin, motor, belgeler, fiyat ve teknenizi farklı kılan özellikler. Yazdıklarınız, siz gönderene kadar açık sekmede durur.'],
      ['Birlikte üzerinden geçelim', 'Bilgileri sizinle kontrol eder, eksikleri sorar, fiyatın ilanda nasıl görüneceğini netleştiririz. Fotoğrafları WhatsApp’tan gönderirsiniz.'],
      ['İlan yayına girsin', 'Metni Türkçe ve İngilizce biz yazarız. İlan, teknenin adı görünmeyen en fazla on fotoğrafla ve referans numarasıyla yayınlanır.'],
      ['Alıcılar bize yazsın', 'Sorular, ek fotoğraf ve yerinde görme talepleri önce bize gelir. Telefonunuz her meraklı için çalmaz.'],
    ],
    whyH: 'Bir teknenin satılmasını ne kolaylaştırır?',
    why: [
      ['Piyasaya uyan bir fiyat', 'Alıcılar boyu, yaşı, kabin sayısını ve son yenilemeyi yan yana karşılaştırır. Rakam vermeden önce [satılık tekneler](/tr/satilik-tekneler/) sayfamızdaki fiyatlara ve [gulet fiyatları](/tr/gulet-fiyatlari-ve-yillik-giderler/) yazımıza bakın.'],
      ['Tarihi belli yenilemeler', '“Yeni bakımlı” az şey anlatır, “2026’da su altı açılıp yeniden kalafatlandı” çok şey anlatır. Su altında yapılan iş, alıcı için yeni minderden daha değerlidir.'],
      ['Bilinen motor saati', 'Bakım dosyanız varsa mutlaka yazın. Saat bilinmiyorsa onu da açıkça belirtin, alıcının uzmanı nasıl olsa soracaktır.'],
      ['Devredilebilen kiralama sözleşmeleri', 'İmzalanmış haftalar alıcıya geçebiliyorsa kaç hafta olduğunu yazın. Çalışan bir gulet arayan alıcı için bu gerçek bir avantajdır.'],
    ],
    papersH: 'Tekne satışı için hangi belgeler gerekir?', papersP: 'Formu doldurmak için bunlara ihtiyacınız yok. Şimdiden hazırlarsanız satış sırasında haftalar kazanırsınız.',
    papers: ['Tekne belgesi ve güncel sicil veya bağlama kütüğü kaydı', 'Kiralama yapıyorsa ticari belge veya yat işletme belgesi', 'Son sörvey raporu, varsa Lloyd ve CE belgeleri', 'Yenileme faturaları, motor ve jeneratör bakım kayıtları', 'KDV ve gümrük evrakı', 'Satışa dahil demirbaş listesi'],
    liveH: 'İlanınız böyle görünecek', liveP: 'Şu an satışta olan bir tekne: fiyat, teknik bilgiler ve fotoğraflar var, isim yerine referans numarası yazıyor.',
    faqH: 'Tekne sahiplerinin sorduğu sorular',
    faq: [
      ['Teknemi nasıl satarım?', 'Fiyatı belirleyin, evrakı toplayın, doğru bilgi ve iyi fotoğraflarla alıcıya ulaşın. Alıcı bulununca genellikle yazılı sözleşme ve kapora, ardından ekspertiz ve deniz testi, son olarak devir ve teslim gelir. Formu doldurursanız ilan ve alıcı görüşmeleri kısmını biz üstleniriz.'],
      ['Tekne satışı noterden mi yapılır?', 'Kayda göre değişir. Gemi siciline kayıtlı yatlarda devir anlaşmasının imzaları noterde onaylanır ya da anlaşma sicil müdürlüğünde yapılır. Bağlama kütüğüne kayıtlı teknelerde devir liman başkanlığında veya noterde düzenlenir. Kendi durumunuzu bir deniz hukuku avukatına danışın.'],
      ['Teknemin adı ilanda görünür mü?', 'Hayır. Her tekne referans numarasıyla yayınlanır, adının göründüğü fotoğrafları kullanmayız. Adınız, telefonunuz ve e-postanız da ilanda yer almaz.'],
      ['Formu gönderince ilan hemen yayınlanır mı?', 'Hayır. Önce bilgileri okur, sizi ararız. Siz formu gönderdiniz diye hiçbir şey kendiliğinden yayına girmez.'],
      ['Hangi tekneleri satışa çıkarabilirim?', 'Gulet, motor yat ve yelkenli yat. Tekneniz başka bir tipteyse formda “Diğer” seçeneğini işaretleyip kısaca anlatın.'],
      ['Teknem kiralamada çalışırken satabilir miyim?', 'Evet. İmzalanmış rezervasyonları ve teslim zamanını formda belirtin: hemen, sezon sonunda ya da anlaşmaya göre. Devredilebilen sözleşmeleri ilanda yazarız.'],
      ['Fiyatı ilanda göstermek zorunda mıyım?', 'Hayır, formda “fiyat için sorunuz” seçeneği var. Yine de görünen fiyat çoğu zaman iki tarafa da vakit kazandırır, çünkü bütçesi uymayanlar baştan elenir.'],
      ['Bir gulet ne kadar sürede satılır?', 'Kimse kesin tarih veremez. Fiyat, teknenin durumu, evrak ve mevsim belirler. Alıcıların çoğu yaza kendi teknesiyle girmek istediği için sonbahar ve kış ilana çıkmak için iyi bir zamandır.'],
    ],
  },
};
