// Fields of the yacht owner's form (/tr/tekne-bilgi-formu/ and /sell-your-yacht/), shared by the pages and the email.
// A new field also needs its English label in src/data/owner-form-en.ts.
// Same questions as the Word form. Types: text (default), num, area, one (radio), many (tick boxes).
// Section 1 is for our records only: its answers never go into a public listing (the yacht's name is never published).
// Single fields with hidden: true follow the same rule (commission, net price, VAT details).
const f = (id, label, o = {}) => ({ id, label, ...o });
export const sections = [
  { h: 'Tekne ve iletişim', p: 'Bu bölüm ilanda yayınlanmaz.', hidden: true, fields: [
    f('tekne', 'Teknenin adı', { req: true }), f('sahip', 'Tekne sahibi veya yetkili', { req: true, auto: 'name' }),
    f('telefon', 'Telefon / WhatsApp', { req: true, input: 'tel', auto: 'tel' }), f('eposta', 'E-posta', { input: 'email', auto: 'email' }),
    f('tersane', 'Tersane / üretici'), f('marina', 'Bağlı olduğu marina veya liman'),
    f('kayit', 'Tekne kimin adına kayıtlı?', { type: 'one', opts: ['Şahıs', 'Şirket'] }), f('ipotek', 'İpotek, haciz veya rehin var mı?', { type: 'one', opts: ['Yok', 'Var'] }),
    f('gorme', 'Yerinde görmek için uygun günler', { wide: true }) ] },
  { h: 'Temel bilgiler', fields: [
    f('tip', 'Tekne tipi', { type: 'one', opts: ['Gulet', 'Motor yat', 'Yelkenli yat', 'Diğer'], wide: true, req: true }),
    f('bolge', 'Bulunduğu bölge', { ph: 'Ör. Bodrum' }), f('boy', 'Boy', { type: 'num', unit: 'metre', req: true }), f('en', 'En', { type: 'num', unit: 'metre' }), f('cekim', 'Su çekimi', { type: 'num', unit: 'metre' }),
    f('govde', 'Gövde malzemesi', { type: 'one', opts: ['Ahşap', 'Lamine ahşap', 'Fiberglas', 'Çelik', 'Alüminyum'], wide: true }),
    f('yapim', 'Yapım yılı', { type: 'num' }), f('yenileme', 'Son yenileme yılı', { type: 'num' }), f('yenilemeIs', 'Yenilemede neler yapıldı?', { type: 'area' }) ] },
  { h: 'Yaşam alanı', fields: [
    f('kabin', 'Misafir kabini sayısı', { type: 'num' }), f('duzen', 'Kabin düzeni', { ph: 'Ör. 2 master, 4 çift kişilik' }),
    f('misafir', 'Gece konaklayan misafir sayısı', { type: 'num' }), f('banyo', 'Banyo sayısı', { type: 'num' }), f('murettebat', 'Mürettebat sayısı', { type: 'num' }),
    f('murettebatYatak', 'Mürettebat yatak kapasitesi', { type: 'num', unit: 'kişi' }),
    f('murettebatYer', 'Mürettebat nerede yatıyor? (birden fazla seçilebilir)', { type: 'many', opts: ['Baş altı', 'Özel mürettebat kabini'] }),
    f('murettebatKabin', 'Özel mürettebat kabini sayısı', { type: 'num', ph: 'Varsa' }) ] },
  { h: 'Motor ve depolar', fields: [
    f('motor', 'Motor', { ph: 'Adet, marka, beygir' }), f('saat', 'Motor çalışma saati', { req: true, ph: 'Her motor için, ör. 1.250 / 1.300' }), f('jenerator', 'Jeneratör', { ph: 'Adet, marka, kVA' }),
    f('seyir', 'Seyir hızı', { type: 'num', unit: 'knot' }), f('azami', 'Azami hız', { type: 'num', unit: 'knot' }), f('yakit', 'Yakıt deposu', { type: 'num', unit: 'litre' }), f('su', 'Tatlı su deposu', { type: 'num', unit: 'litre' }) ] },
  { h: 'Bayrak ve belgeler', fields: [
    f('bayrak', 'Bayrak'), f('kullanim', 'Kullanım', { type: 'one', opts: ['Özel', 'Ticari kiralama'] }), f('lloyd', 'Lloyd (class) belgesi var mı?', { type: 'one', opts: ['Var', 'Yok'] }), f('ce', 'CE belgesi var mı?', { type: 'one', opts: ['Var', 'Yok'] }),
    f('belge', 'Diğer geçerli belgeler', { ph: 'Ör. ticari belge' }), f('ekspertiz', 'Son ekspertiz veya sörvey tarihi') ] },
  { h: 'Fiyat, KDV ve teslim', p: 'Komisyon, net fiyat ve KDV ayrıntıları yalnızca bizde kalır.', fields: [
    // Owners give either a sale price with a commission, or a net price. `when` shows a field for one of the two only.
    f('fiyatTipi', 'Fiyatı nasıl vermek istersiniz?', { type: 'one', opts: ['Satış fiyatı ve komisyon', 'Net fiyat (komisyonsuz)'], wide: true, hidden: true }),
    f('fiyat', 'Satış fiyatı', { type: 'num', unit: 'euro', when: 'Satış fiyatı ve komisyon' }), f('komisyon', 'Komisyon oranı', { type: 'num', unit: '%', hidden: true, when: 'Satış fiyatı ve komisyon' }),
    f('komisyonDahil', 'Komisyon satış fiyatına dahil mi?', { type: 'one', opts: ['Dahil', 'Hariç'], wide: true, hidden: true, when: 'Satış fiyatı ve komisyon' }),
    f('net', 'Size kalacak net fiyat', { type: 'num', unit: 'euro', hidden: true, when: 'Net fiyat (komisyonsuz)' }),
    f('kdv', 'KDV verdiğiniz fiyata dahil mi?', { type: 'one', opts: ['Dahil', 'Hariç', 'KDV alınmayacak', 'Bilmiyorum'], wide: true, hidden: true }),
    f('kdvOran', 'Alınacak KDV oranı veya tutarı', { ph: 'Yüzde ya da euro olarak', hidden: true }), f('kdvOdendi', 'Teknenin KDV’si daha önce ödendi mi?', { type: 'one', opts: ['Evet', 'Hayır', 'Bilmiyorum'], hidden: true }),
    f('kdvSart', 'KDV hangi şartlarda alınacak?', { type: 'area', ph: 'Ör. alıcı Türk şirketi, yabancı şirket veya şahıs olursa; fatura kesilirse', hidden: true }),
    f('fiyatGoster', 'Fiyat ilanda görünsün mü?', { type: 'one', opts: ['Evet', 'Hayır, “fiyat için sorunuz” yazsın'], wide: true }),
    f('teslim', 'Satış halinde tekne ne zaman teslim edilir?', { type: 'one', opts: ['Hemen', 'Sezon sonunda', 'Anlaşmaya göre'], wide: true }),
    f('teslimNot', 'Teslim tarihi veya şartı', { ph: 'Ör. Ekim sonu, mevcut rezervasyonlar bittikten sonra', wide: true }) ] },
  { h: 'Donanım', p: 'Teknede bulunanları işaretleyin.', fields: [
    f('dSeyir', 'Seyir', { type: 'many', opts: ['Radar', 'Chart plotter', 'Otopilot', 'VHF', 'AIS', 'Uydu / internet', 'Baş pervanesi', 'Stabilizer'] }),
    f('dKonfor', 'Konfor', { type: 'many', opts: ['Klima', 'Su yapıcı', 'Buz makinesi', 'Çamaşır makinesi', 'Bulaşık makinesi', 'TV', 'Müzik sistemi', 'Jakuzi'] }),
    f('dGuverte', 'Güverte ve su', { type: 'many', opts: ['Servis botu', 'Jet ski', 'Kano', 'Paddle board', 'Şnorkel takımı', 'Tente', 'Şezlong', 'Yüzme platformu'] }), f('dDiger', 'Diğer donanım', { type: 'area' }) ] },
  { h: 'Teknenizi anlatın', p: 'Kısa notlar yeterli, ilan metnini biz yazarız.', fields: [
    f('guclu', 'Alıcının bilmesi gereken en güçlü 3 özelliği', { type: 'area' }), f('gecmis', 'Bugüne kadar nasıl kullanıldı?', { type: 'area' }), f('masraf', 'Yakında gereken bakım veya masraf', { type: 'area' }),
    f('dahil', 'Satışa dahil olanlar', { type: 'area' }), f('haric', 'Satışa dahil olmayanlar', { type: 'area' }) ] },
  { h: 'Fotoğraflar', p: 'Formu gönderdikten sonra en fazla 10 fotoğrafı WhatsApp’tan iletebilirsiniz: 1 dış görünüş, kalanı salon, kabinler, banyo, mutfak, güverte ve makine dairesi. Teknenin adı mümkünse hiçbir karede görünmesin.', fields: [
    f('foto', 'Fotoğraf tercihi', { type: 'one', opts: ['İlanda yayınlansın', 'Yalnızca talep edene gönderilsin'], wide: true }) ] },
];
