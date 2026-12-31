// Privacy policy and terms of use, EN + TR. To be reviewed by the company before launch.
type Doc = { title: string; h: string; desc: string; updated: string; sections: [string, string[]][] };
const updated = { en: 'December 31, 2026', tr: '31 Aralık 2026' };
const updatedTerms = { en: 'December 15, 2026', tr: '15 Aralık 2026' };

export const privacy: Record<'en' | 'tr', Doc> = {
  en: {
    title: 'Privacy Policy', h: 'Privacy Policy', updated: updated.en,
    desc: 'How Mirya Yachting collects, uses and protects the personal information you share when you request a yacht charter quote or join our newsletter.',
    sections: [
      ['Who we are', ['This website is operated by Mirya Yachting, a yacht charter brokerage based at Tepe Mah. Kordon Cad. No: 6/4, Marmaris, Muğla, Türkiye. We are the data controller for the personal information described here. For any privacy question, write to us through the <a href="/contact-us/">contact page</a>.']],
      ['What we collect', [
        '<strong>When you request a quote:</strong> your name, email address, phone number (optional), country, preferred way of being contacted, and the trip details you choose to share, such as dates, destination, group size, budget and any message.',
        '<strong>When you join our newsletter:</strong> your email address, and the date you confirmed your subscription.',
        '<strong>When you fill in our form for yacht owners:</strong> your name, phone number, email address (optional) and the details of your yacht. We use them to prepare the sale listing and to contact you. The yacht’s name and your contact details are not published.',
        '<strong>Automatically:</strong> your browser’s time zone, so that we can reply during your waking hours, and the page you sent the form from. Our hosting provider keeps standard server logs (IP address, browser type, time of request) for security.',
      ]],
      ['How we use it', [
        'To reply to your request, prepare a shortlist of yachts, and arrange and manage your charter, including passing the necessary details to the yacht’s owner or operator once you decide to book.',
        'To send you our newsletter, only if you asked for it and confirmed by email. Every newsletter has a one-click unsubscribe link.',
        'To keep the website secure and to meet our legal and accounting obligations.',
        'We do not sell your information, and we do not use it for advertising profiles.',
      ]],
      ['Legal basis', ['We process your information to take steps at your request before entering into a charter contract and to perform that contract, on the basis of your consent (newsletter and, where required, visitor statistics), and on the basis of our legitimate interest in running and improving a secure website. This applies under the EU and UK GDPR and the Turkish Personal Data Protection Law No. 6698 (KVKK).']],
      ['Who we share it with', [
        '<strong>Brevo</strong> (Sendinblue SAS, France), which stores our contact list and sends our emails.',
        '<strong>Vercel Inc.</strong> (United States), which hosts this website and processes the form submissions.',
        '<strong>Google</strong> (Google Ireland Limited and Google LLC), which provides Google Analytics, our visitor statistics.',
        '<strong>Yacht owners and operators</strong>, only the details needed for your charter, and only once you go ahead with a booking.',
        'Some of these providers are outside Türkiye or the European Economic Area. Where that is the case, they work under standard contractual clauses or an equivalent safeguard.',
      ]],
      ['Cookies', ['We use Google Analytics cookies (_ga and _ga_*, kept for up to two years) to see how many people visit the site, which pages they read, and whether they use the WhatsApp, phone, email or form buttons. We do not send your name, email address, phone number or message to Google Analytics, and we do not use advertising cookies.', 'Where the law requires consent first, such as in Europe and Türkiye, these cookies are set only after you choose “Accept”. Elsewhere you can choose “Decline” at any time. We do not measure browsers that send a Global Privacy Control signal. <a href="#cookie-settings">Change your cookie choice</a>.']],
      ['How long we keep it', ['Quote requests that do not lead to a booking are kept for up to three years, so that we can help you again with a future trip. Booking records are kept for as long as tax and commercial law requires. Newsletter data is kept until you unsubscribe.']],
      ['Your rights', ['You can ask to see, correct, export or delete your information, object to its use, or withdraw your consent at any time. Under KVKK Article 11 you have the same rights. Write to us through the <a href="/contact-us/">contact page</a> and we will reply within 30 days. You may also complain to your local data protection authority, or in Türkiye to the Personal Data Protection Authority (KVKK).']],
      ['Changes', ['If we change this policy, we will publish the new version here with a new date.']],
    ],
  },
  tr: {
    title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni', h: 'Gizlilik Politikası', updated: updated.tr,
    desc: 'Mirya Yachting’in teklif talebi veya bülten aboneliği sırasında paylaştığınız kişisel verileri nasıl topladığı, kullandığı ve koruduğu hakkında bilgi.',
    sections: [
      ['Veri sorumlusu', ['Bu internet sitesi, Tepe Mah. Kordon Cad. No: 6/4, Marmaris, Muğla adresinde faaliyet gösteren yat kiralama acentesi Mirya Yachting tarafından işletilir. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu Mirya Yachting’dir. Sorularınız için <a href="/tr/bize-ulasin/">iletişim sayfamızdan</a> bize yazabilirsiniz.']],
      ['Hangi verileri topluyoruz?', [
        '<strong>Teklif istediğinizde:</strong> adınız, e-posta adresiniz, telefon numaranız (isteğe bağlı), ülkeniz, tercih ettiğiniz iletişim yolu ve paylaşmayı seçtiğiniz tarih, destinasyon, kişi sayısı, bütçe ve mesaj gibi seyahat bilgileri.',
        '<strong>Bültene abone olduğunuzda:</strong> e-posta adresiniz ve aboneliğinizi onayladığınız tarih.',
        '<strong>Tekne sahibi formunu doldurduğunuzda:</strong> adınız, telefon numaranız, e-posta adresiniz (isteğe bağlı) ve teknenizin bilgileri. Bunları satış ilanını hazırlamak ve size ulaşmak için kullanırız. Teknenizin adı ve iletişim bilgileriniz yayınlanmaz.',
        '<strong>Otomatik olarak:</strong> size uygun saatte dönebilmek için tarayıcınızın saat dilimi ve formu gönderdiğiniz sayfa. Barındırma sağlayıcımız güvenlik amacıyla standart sunucu kayıtları (IP adresi, tarayıcı türü, istek zamanı) tutar.',
      ]],
      ['Verileri ne için kullanıyoruz?', [
        'Talebinize yanıt vermek, size uygun yatları önermek, kiralamanızı ayarlamak ve yürütmek için. Rezervasyon yapmaya karar verdiğinizde gerekli bilgiler yat sahibi veya işletmecisiyle paylaşılır.',
        'Yalnızca talep edip e-postayla onayladıysanız bülten göndermek için. Her bültende tek tıkla abonelikten çıkma bağlantısı bulunur.',
        'Sitenin güvenliğini sağlamak ve yasal ve mali yükümlülüklerimizi yerine getirmek için.',
        'Verilerinizi satmıyoruz ve reklam profili oluşturmak için kullanmıyoruz.',
      ]],
      ['Hukuki sebep', ['Verileriniz KVKK madde 5 uyarınca bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması, açık rızanız (bülten ve ziyaretçi istatistikleri) ve sitenin güvenli işletilmesine yönelik meşru menfaatimiz hukuki sebeplerine dayanılarak işlenir.']],
      ['Verileri kimlerle paylaşıyoruz?', [
        '<strong>Brevo</strong> (Sendinblue SAS, Fransa): iletişim listemizi saklar ve e-postalarımızı gönderir.',
        '<strong>Vercel Inc.</strong> (ABD): bu siteyi barındırır ve form gönderimlerini işler.',
        '<strong>Google</strong> (Google Ireland Limited ve Google LLC): ziyaretçi istatistiklerimizi tuttuğumuz Google Analytics hizmetini sağlar.',
        '<strong>Yat sahipleri ve işletmecileri</strong>: yalnızca rezervasyon yapmaya karar verdiğinizde ve yalnızca kiralama için gereken bilgiler.',
        'Bu sağlayıcıların bir kısmı yurt dışında bulunduğundan, verileriniz KVKK madde 9’a uygun olarak standart sözleşmeler veya eşdeğer güvencelerle yurt dışına aktarılır.',
      ]],
      ['Çerezler', ['Siteyi kaç kişinin ziyaret ettiğini, hangi sayfaların okunduğunu ve WhatsApp, telefon, e-posta ya da form düğmelerinin kullanılıp kullanılmadığını görmek için Google Analytics çerezleri (_ga ve _ga_*, en fazla iki yıl saklanır) kullanıyoruz. Adınızı, e-posta adresinizi, telefon numaranızı ve mesajınızı Google Analytics’e göndermeyiz. Reklam çerezi kullanmayız.', 'Türkiye ve Avrupa gibi önceden onay gereken yerlerde bu çerezler ancak “Kabul et” seçeneğinden sonra yerleştirilir. Diğer yerlerde dilediğiniz zaman “Reddet” seçeneğini kullanabilirsiniz. Global Privacy Control sinyali gönderen tarayıcılar ölçülmez. <a href="#cookie-settings">Çerez tercihinizi değiştirin</a>.']],
      ['Saklama süresi', ['Rezervasyona dönüşmeyen teklif talepleri, gelecekteki bir seyahatinizde yardımcı olabilmek için en fazla üç yıl saklanır. Rezervasyon kayıtları vergi ve ticaret mevzuatının öngördüğü süre boyunca, bülten verileri ise abonelikten çıkana kadar saklanır.']],
      ['Haklarınız', ['KVKK madde 11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, işlemeye itiraz etme ve rızanızı geri alma haklarına sahipsiniz. Başvurularınızı <a href="/tr/bize-ulasin/">iletişim sayfamızdan</a> iletebilirsiniz; en geç 30 gün içinde yanıt veririz. Ayrıca Kişisel Verileri Koruma Kurumu’na şikâyette bulunabilirsiniz.']],
      ['Değişiklikler', ['Bu metni değiştirirsek yeni sürümü güncel tarihle bu sayfada yayımlarız.']],
    ],
  },
};

export const terms: Record<'en' | 'tr', Doc> = {
  en: {
    title: 'Terms of Use', h: 'Terms of Use', updated: updatedTerms.en,
    desc: 'The terms that apply when you use the Mirya Yachting website, including how yacht details, prices and charter bookings work.',
    sections: [
      ['About these terms', ['These terms apply to your use of yachtsngulets.com, operated by Mirya Yachting, Marmaris, Türkiye. By using the website you accept them. They do not cover the charter itself: every charter is governed by its own written charter agreement, which you receive and sign before you pay anything.']],
      ['Our role', ['Mirya Yachting acts as a charter broker. The yachts shown on this website are owned and operated by third parties, and the charter agreement is made between you and the yacht’s owner or operator, with our assistance throughout.']],
      ['Yacht details and prices', [
        'We take great care to keep descriptions, photos, specifications and prices accurate, but they are provided for guidance and may change. Availability is never guaranteed until confirmed in writing.',
        'Prices are shown in euros, which is the currency of the contract. Amounts shown in other currencies are approximate conversions for convenience only. Unless stated otherwise, prices do not include APA, fuel, port fees, VAT where applicable, or crew gratuity. Your quote will set out exactly what is included.',
      ]],
      ['Quotes and bookings', ['Submitting a request on this website does not create a booking or any obligation on either side. A booking is made only when both sides sign the charter agreement and the deposit is received. Payment terms and cancellation terms are those written in that agreement.']],
      ['Use of the website', ['You agree not to misuse the website, interfere with its operation, or submit false information. Texts, photos and design on this website belong to Mirya Yachting or are used with the owners’ permission, and may not be copied for commercial use without our written consent.']],
      ['Links', ['We sometimes link to other websites for your convenience. We are not responsible for their content or their privacy practices.']],
      ['Liability', ['To the extent permitted by law, we are not liable for any loss arising from use of this website or reliance on its content. Nothing in these terms limits any rights you have as a consumer that cannot be limited by law.']],
      ['Governing law', ['These terms are governed by the laws of the Republic of Türkiye, and the courts of Marmaris have jurisdiction, without prejudice to any mandatory consumer protection rules of your country of residence.']],
      ['Contact', ['Questions about these terms are welcome through our <a href="/contact-us/">contact page</a>. See also our <a href="/privacy/">privacy policy</a>.']],
    ],
  },
  tr: {
    title: 'Kullanım Koşulları', h: 'Kullanım Koşulları', updated: updatedTerms.tr,
    desc: 'Mirya Yachting internet sitesinin kullanımına ilişkin koşullar: yat bilgileri, fiyatlar ve yat kiralama rezervasyonlarının nasıl işlediği.',
    sections: [
      ['Bu koşullar hakkında', ['Bu koşullar, Marmaris’te faaliyet gösteren Mirya Yachting tarafından işletilen yachtsngulets.com sitesinin kullanımı için geçerlidir. Siteyi kullanarak bu koşulları kabul etmiş olursunuz. Kiralamanın kendisi bu koşullara değil, ödeme yapmadan önce size gönderilen ve imzaladığınız yazılı kiralama sözleşmesine tabidir.']],
      ['Rolümüz', ['Mirya Yachting bir yat kiralama acentesidir. Sitede yer alan yatların sahibi ve işletmecisi üçüncü kişilerdir. Kiralama sözleşmesi siz ile yatın sahibi veya işletmecisi arasında, bizim aracılığımız ve desteğimizle kurulur.']],
      ['Yat bilgileri ve fiyatlar', [
        'Açıklamaları, fotoğrafları, teknik özellikleri ve fiyatları doğru tutmaya özen gösteririz; ancak bu bilgiler yol göstericidir ve değişebilir. Müsaitlik yazılı olarak teyit edilene kadar kesin değildir.',
        'Fiyatlar sözleşme para birimi olan euro ile gösterilir. Diğer para birimlerindeki tutarlar yalnızca kolaylık için verilen yaklaşık çevirilerdir. Aksi belirtilmedikçe fiyatlara APA, yakıt, liman ücretleri, geçerli olduğu durumlarda KDV ve mürettebat bahşişi dahil değildir. Teklifinizde nelerin dahil olduğu açıkça yazılır.',
      ]],
      ['Teklif ve rezervasyon', ['Sitedeki formu göndermek rezervasyon oluşturmaz ve taraflara bir yükümlülük getirmez. Rezervasyon, kiralama sözleşmesinin iki tarafça imzalanması ve kaparonun alınmasıyla kesinleşir. Ödeme ve iptal koşulları bu sözleşmede yazanlardır.']],
      ['Sitenin kullanımı', ['Siteyi kötüye kullanmamayı, çalışmasını engellememeyi ve yanlış bilgi göndermemeyi kabul edersiniz. Sitedeki metinler, fotoğraflar ve tasarım Mirya Yachting’e aittir veya sahiplerinin izniyle kullanılmaktadır; yazılı iznimiz olmadan ticari amaçla kopyalanamaz.']],
      ['Bağlantılar', ['Kolaylık olsun diye zaman zaman başka sitelere bağlantı veririz. Bu sitelerin içeriğinden ve gizlilik uygulamalarından sorumlu değiliz.']],
      ['Sorumluluk', ['Yasaların izin verdiği ölçüde, sitenin kullanımından veya içeriğine güvenilmesinden doğan zararlardan sorumlu değiliz. Bu koşullar, tüketici olarak yasayla sınırlanamayan haklarınızı kısıtlamaz.']],
      ['Uygulanacak hukuk', ['Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır ve Marmaris mahkemeleri ile icra daireleri yetkilidir. Tüketici mevzuatından doğan zorunlu haklarınız saklıdır.']],
      ['İletişim', ['Bu koşullarla ilgili sorularınızı <a href="/tr/bize-ulasin/">iletişim sayfamızdan</a> iletebilirsiniz. <a href="/tr/gizlilik-politikasi/">Gizlilik politikamıza</a> da göz atabilirsiniz.']],
    ],
  },
};
