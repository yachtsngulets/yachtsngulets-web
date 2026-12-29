// Turkish posts at the old /tr/ URLs, newly written.
import type { Article } from './articles';
import { saleBatchTr } from './articles-sale';
import { sellBatchTr } from './articles-sell';

export const trPosts: Article[] = [
  ...saleBatchTr,
  ...sellBatchTr,
  { slug: 'bodrum-baslangicli-mavi-yolculuk-turlari', date: '2026-12-15', title: 'Bodrum Başlangıçlı Mavi Yolculuk Turları',
    excerpt: 'Bodrum’dan hangi rotalar yapılır, hangi yat seçilir ve nelere dikkat edilmeli: kısa bir rehber.', body: [
    ['Neden Bodrum?', 'Gulet ustalığının merkezi, deneyimli mürettebat ve hem Gökova’ya hem Yunan adalarına kolay erişim.'],
    ['Rota seçenekleri', 'Gökova Körfezi, Onikiadalar ya da Datça ve Hisarönü yönü. Örnek: <a href="/tr/rotalar/bodrum-north-dodecanese/">Bodrum’dan Onikiadalar’a</a>.'],
    ['Yat seçimi', 'Kalabalık aileler için geniş guletler, hız isteyenler için motor yatlar. <a href="/tr/boat-category/guletler/">Guletlerimize</a> göz atın.'],
    ['Ulaşım', 'Milas-Bodrum Havalimanı yaklaşık 40 dakika uzaklıkta; özel transfer ayarlıyoruz.'],
    ['Teklif', '<a href="/tr/teklif-isteyin/">Tarihlerinizi iletin</a>, 24 saat içinde seçenekleri gönderelim.'],
  ] },
  { slug: 'marmaris-baslangicli-mavi-tur', date: '2026-12-15', title: 'Marmaris Başlangıçlı Mavi Tur',
    excerpt: 'Ofisimizin bulunduğu Marmaris’ten Hisarönü Körfezi, Bozburun, Datça ve Rodos’a uzanan rotalar.', body: [
    ['Ev sahibi limanımız', 'Ofisimiz Marmaris’te; bu suları en iyi bildiğimiz yer burası. Dalaman Havalimanı yaklaşık 90 dakika uzaklıkta.'],
    ['Hisarönü Körfezi', 'Selimiye, Bozburun, Orhaniye ve Söğüt gibi sakin köyler, berrak koylar.'],
    ['Datça ve Knidos', 'Badem bahçeleri, taş evler ve yarımadanın ucunda antik Knidos.'],
    ['Rodos ve Sömbeki', 'Yunanistan’a kısa bir geçişle iki ülkeli bir hafta.'],
    ['Plan', '<a href="/tr/boat-category/luks-yatlar/">Filomuza</a> göz atın ya da <a href="/tr/teklif-isteyin/">teklif isteyin</a>.'],
  ] },
  { slug: 'ege-kiyilarinda-gezilecek-en-populer-koylar', date: '2026-12-15', title: 'Ege Kıyılarında Gezilecek En Güzel Koylar',
    excerpt: 'Gökova’dan Göcek’e, mavi yolculukta mutlaka demir atmanız gereken koylar.', body: [
    ['Mavi yolculuğun en güzel koyları', 'Türkiye’nin Ege ve Akdeniz kıyıları yüzlerce koyla dolu; ama bazıları mavi yolculuğa çıkanların yıllardır tekrar tekrar döndüğü yerler. Çam ormanlarının denize indiği, suyun dibini gösterecek kadar berrak olduğu, akşamları yalnızca cırcır böceklerinin duyulduğu bu koyları her yaz yeniden geziyoruz. İşte Gökova’dan Göcek’e, mavi yolculukta mutlaka demir atmanız gereken koylar.'],
    ['Gökova Körfezi', '<strong>İngiliz Limanı</strong>: İkinci Dünya Savaşı’nda İngiliz botlarının saklandığı söylenen, dar ve korunaklı bir koy. Rüzgârlı günlerde bile sakin kalır.\n\n<strong>Yedi Adalar</strong>: Körfezin güneyinde, küçük adacıkların arasında turkuaz bir su. Gökova’nın en sakin gecelerinden biri burada geçer.\n\n<strong>Sedir Adası</strong>: Kleopatra’nın Mısır’dan getirttiği söylenen ince kumlu plajı ve antik Kedrai kalıntılarıyla ünlü. Plajı korumak için kumda yürüme sınırlıdır; sabah erken gitmek en iyisi.\n\nBu koyların hepsi <a href="/tr/7-gece-8-gun-bodrum-gokova-korfezi-bodrum-rotasi/">Bodrum çıkışlı Gökova Körfezi rotamızda</a> yer alıyor.'],
    ['Hisarönü Körfezi', '<strong>Bencik</strong>: Datça Yarımadası’nın en dar yerinde, fiyort gibi uzanan yemyeşil bir koy. Rüzgârdan iyi korunur, gece demirlemek için idealdir.\n\n<strong>Keçi Bükü</strong>: Orhaniye’nin hemen yanında, ortasındaki adacıkta küçük bir kale kalıntısı olan sakin bir koy.\n\n<strong>Kızkumu</strong>: Denizin ortasına uzanan kum seti sayesinde suyun üstünde yürüyormuş gibi hissettiren, çocukların bayıldığı bir yer.\n\n<strong>Dirsek Bükü</strong>: Adını dirsek gibi kıvrılan şeklinden alan, neredeyse her rüzgâra kapalı, huzurlu bir gece limanı.\n\nHepsini <a href="/tr/rotalar/marmaris-hisaronu/">Marmaris ve Hisarönü Körfezi rotamızda</a> bir haftaya sığdırıyoruz.'],
    ['Datça Yarımadası', '<strong>Palamutbükü</strong>: Uzun çakıllı plajı ve kıyı boyunca sıralanan balık restoranlarıyla öğle yemeği için ideal bir durak.\n\n<strong>Knidos limanı</strong>: Yarımadanın ucunda, antik kentin güney limanında demirlemek; tiyatroyu ve tapınak kalıntılarını gün batımında gezmek mavi yolculuğun en unutulmaz anlarından biri. Burun çevresinde rüzgâr sert olabildiği için kaptanınız geçişi günün en sakin saatine göre planlar.'],
    ['Göcek ve Fethiye', '<strong>Yassıca Adaları</strong>: Göcek’in hemen önünde, sığ ve turkuaz koylarıyla çocuklu aileler için biçilmiş kaftan.\n\n<strong>Tersane Adası</strong>: Eski tersane ve Bizans kalıntıları arasında, sakin ve korunaklı bir koy.\n\n<strong>Kleopatra Hamamı</strong>: Yarısı denize gömülü antik yapı kalıntılarının arasında yüzmek.\n\n<strong>Ölüdeniz</strong>: Ünlü lagün; sabah erken, günübirlik tekneler gelmeden önce gitmek en güzeli. Yakınındaki Kelebekler Vadisi ve Gemiler Adası da mutlaka görülmeli.\n\nBu bölgenin tüm detayları için <a href="/tr/gocek-fethiye-mavi-yolculuk/">Göcek ve Fethiye mavi yolculuk sayfamıza</a> göz atın.'],
    ['Hangi koy hangi yatla?', 'Gökova ve Hisarönü gibi rüzgârdan korunan bölgelerde her boyda gulet rahat eder. Kalabalık aileler ve arkadaş grupları için <a href="/tr/boats/esma-sultan-yat/">Esma Sultan</a> ya da <a href="/tr/boats/queen-of-salmakis-gulet/">Queen of Salmakis</a> gibi geniş lüks guletler; Marmaris’ten Hisarönü’ne açılmak isteyenler için <a href="/tr/boats/mare-nostrum-gulet/">Mare Nostrum</a> ve <a href="/tr/boats/la-bella-vita-gulet/">La Bella Vita</a> öne çıkıyor. Göcek ve Fethiye koyları için <a href="/tr/boats/queen-of-makri-yat/">Queen of Makri</a> ve <a href="/tr/boats/lycian-queen-gulet/">Lycian Queen</a> idealdir. Tüm seçenekler için <a href="/tr/boat-category/guletler/">guletlerimize</a> bakabilirsiniz.'],
    ['Koylarda nelere dikkat etmeli?', 'Temmuz ve Ağustos’ta popüler koylar kalabalıklaşır; sabah erken ya da akşamüstü gitmek farkı hissettirir. Bazı koylarda (Sedir Adası, Kekova gibi) koruma kuralları vardır, kaptanınız bunları bilir. Haziran ve Eylül, hem deniz sıcaklığı hem sakinlik açısından en güzel aylardır.'],
    ['Rotanızı birlikte planlayalım', 'Örnek haftalar için <a href="/tr/rotalar/">rotalarımıza</a> bakın ya da <a href="/tr/teklif-isteyin/">tarihlerinizi iletin</a>; size en uygun koyları ve yatı 24 saat içinde önerelim. Gulet ve motor yat fiyatlarına nelerin dahil olduğunu merak ediyorsanız <a href="/tr/excinc/include-exclude-for-gulets-tr/">dahil olan ve olmayanlar</a> sayfamızı inceleyebilirsiniz.'],
  ] },
];
