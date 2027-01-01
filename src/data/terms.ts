// Pricing terms per yacht (owner's list, 2026-12-16).
// apa: charter fee + APA for food, drinks, fuel, port fees. croatia: every running cost billed separately.
// gulet: Turkish gulet terms (fuel for normal cruising and Turkish harbor fees included; food and drinks extra).
// Bareboat and catamaran charters (none listed yet): all running costs and fuel extra.
import type { Yacht } from './yachts';
export const apaSlugs = new Set([
  'carpe-diem-v', 'dragon-fly', 'good-life', 'virtuoso', 'aegean-schatz', 'mar-mar', 'coral', 'oguz-khan', 'meira',
  'all-about-u-2', 'queen-of-makri', 'boa-kingdom', 'canaria', 'calm-down', 'archsea', 'deep-water', 'tanway', 'ariela',
  'sanref-falcon-115', 'go', 'rem', 'tersane-8', 'puravida', 'ubi-bene',
  'de-love', // 30% APA, owner confirmed 2026-12-27
  'remzi-yilmaz', 'mio-vento', // 30% APA, owner's 2027 fleet sheet (2026-12-23)
]);
export type Terms = 'apa' | 'croatia' | 'gulet';
export const termsOf = (y: Pick<Yacht, 'slug' | 'region'>): Terms => (y.region === 'croatia' ? 'croatia' : apaSlugs.has(y.slug) ? 'apa' : 'gulet');

// Yacht-specific terms from the owner's price lists, where they differ from the regional default.
type T = { inc: string[]; exc: string[]; cost: string; note: string; greek?: string }; // greek: surcharge note for Greek islands trips, shown under the rate table and in the FAQ
// Owner's 2027 fleet sheet (2026-12-23). House rules: "VAT" without a rate, no meal prices.
// Kaptan Mehmet Bugra, Prenses Esila and Prenses Bugce share one list; Remzi Yılmaz and Mio Vento share the 30% APA list.
const sheetGulet = (cost: { en: string; tr: string }): { en: T; tr: T } => ({
  en: {
    inc: ['The whole yacht and her equipment, with captain and crew', 'Fuel for cruising', 'Turkish harbor fees, except the port of Göcek', 'Turkish transit log', 'Air conditioning', 'Bed linen, bath and beach towels, laundered for you, and yacht cleaning', 'Wi-Fi in Turkey'],
    exc: ['All meals and food provisions', 'Drinks, or bring your own: there is no corkage fee', 'VAT', 'Private marina expenses in Turkey, and the port of Göcek', 'Fuel for water sports', 'Jet ski use: €250 a day plus fuel', 'Shore excursions, scuba diving and special tours', 'Greek islands: Turkish exit and entry costs, landing fees and taxes at each island, port electricity and water', 'Airport transfers', 'Cancellation and personal travel insurance', 'Crew gratuity'],
    cost: cost.en, note: 'Your written offer lists every item before you book.',
  },
  tr: {
    inc: ['Yatın tamamı ve ekipmanı, kaptan ve mürettebatıyla', 'Seyir yakıtı', 'Türkiye’deki liman ücretleri (Göcek limanı hariç)', 'Türk transit logu', 'Klima', 'Nevresim, banyo ve plaj havluları, bunların yıkanması ve tekne temizliği', 'Türkiye’de Wi-Fi'],
    exc: ['Tüm yemekler ve kumanya', 'İçecekler; kendi içeceğinizi getirebilirsiniz, ek ücret alınmaz', 'KDV', 'Türkiye’deki özel marina ücretleri ve Göcek limanı', 'Su sporları yakıtı', 'Jet ski kullanımı: günlük €250 ve yakıt', 'Kara turları, tüplü dalış ve özel turlar', 'Yunan adaları: Türkiye çıkış ve giriş masrafları, her adadaki ayakbastı ücretleri ve vergiler, limanlarda elektrik ve su', 'Havalimanı transferleri', 'İptal ve kişisel seyahat sigortası', 'Mürettebat bahşişi'],
    cost: cost.tr, note: 'Yazılı teklifiniz, rezervasyondan önce tüm kalemleri tek tek gösterir.',
  },
});
const prenses = sheetGulet({
  en: 'A week costs €17,500 in May and October, €21,000 in June and September, €28,000 in July and €30,100 in August, for the whole yacht. Cruising fuel and Turkish harbor fees (except Göcek) are included; food, drinks and VAT are extra.',
  tr: 'Yatın tamamı için haftalık fiyat Mayıs ve Ekim’de €17.500, Haziran ve Eylül’de €21.000, Temmuz’da €28.000, Ağustos’ta €30.100’dür. Seyir yakıtı ve Türkiye’deki liman ücretleri (Göcek hariç) dahildir; yiyecek, içecek ve KDV ayrıdır.',
});
const sheetApa = (o: { en: [crew: string, ac: string, cost: string, note: string]; tr: [crew: string, ac: string, cost: string, note: string] }): { en: T; tr: T } => ({
  en: {
    inc: [`The whole yacht and her equipment, with a crew of ${o.en[0]}`, 'Fuel for cruising on the planned route', o.en[1], 'Bed linen, bath and beach towels, laundered for you, and yacht cleaning', 'Wi-Fi in Turkey'],
    exc: ['APA of 30 percent of the charter fee, for food and drinks, special requests, port, mooring and private marina fees, extra fuel if you leave the planned route, and other running costs', 'VAT', 'Fuel for water sports', 'Shore excursions, scuba diving and special tours', 'Greek islands: Turkish exit and entry costs, landing fees and taxes at each island, port electricity and water', 'Airport transfers', 'Cancellation and personal travel insurance', 'Crew gratuity'],
    cost: o.en[2], note: o.en[3],
  },
  tr: {
    inc: [`Teknenin tamamı ve ekipmanı, ${o.tr[0]} kişilik mürettebatıyla`, 'Planlanan rotada seyir yakıtı', o.tr[1], 'Nevresim, banyo ve plaj havluları, bunların yıkanması ve tekne temizliği', 'Türkiye’de Wi-Fi'],
    exc: ['Kiralama bedelinin %30’u kadar APA: yiyecek ve içecekler, özel talepler, liman, bağlama ve özel marina ücretleri, planlanan rotanın dışına çıkılırsa yakıt farkı ve diğer işletme giderleri', 'KDV', 'Su sporları yakıtı', 'Kara turları, tüplü dalış ve özel turlar', 'Yunan adaları: Türkiye çıkış ve giriş masrafları, her adadaki ayakbastı ücretleri ve vergiler, limanlarda elektrik ve su', 'Havalimanı transferleri', 'İptal ve kişisel seyahat sigortası', 'Mürettebat bahşişi'],
    cost: o.tr[2], note: o.tr[3],
  },
});
const MIO = ['The whole boat costs €2,000 a day in May and October, €2,500 in June and September and €3,000 in July and August, or €14,000 to €21,000 a week. A 30% APA for food, drinks, port fees and other running costs is added on top, plus VAT.',
  'Teknenin tamamı Mayıs ve Ekim’de günlük €2.000, Haziran ve Eylül’de €2.500, Temmuz ve Ağustos’ta €3.000’dir; haftalık €14.000 ile €21.000 arasıdır. Üzerine yiyecek, içecek, liman ücretleri ve diğer giderler için %30 APA ile KDV eklenir.'];
const REMZI = ['The whole boat costs €14,000 a week in May and October, €17,500 in June and September and €21,000 in July and August. A 30% APA for food, drinks, port fees and other running costs is added on top, plus VAT.',
  'Teknenin tamamı haftalık Mayıs ve Ekim’de €14.000, Haziran ve Eylül’de €17.500, Temmuz ve Ağustos’ta €21.000’dir. Üzerine yiyecek, içecek, liman ücretleri ve diğer giderler için %30 APA ile KDV eklenir.'];
// Motor yachts where the APA share is known: everything that runs the week is paid from the APA.
const apaTerms = (o: { crew: [en: string, tr: string]; apa: number; en: string; tr: string }): { en: T; tr: T } => ({
  en: {
    inc: [`The whole yacht and her crew of ${o.crew[0]}`, 'Bed linen, towels and daily housekeeping', 'The water toys listed for the yacht', 'Yacht insurance'],
    exc: [`APA of ${o.apa} percent of the charter fee, for cruising fuel, food and drinks, port and marina fees`, 'VAT', 'Airport transfers', 'Greek port fees and cruising tax in Greek waters', 'Crew gratuity, customarily 10 to 15 percent'],
    cost: `${o.en} A ${o.apa}% APA for fuel, food, drinks and port fees is added on top, plus VAT.`,
    note: 'The captain manages the APA and gives you an itemized account at the end. Any balance is refunded.',
  },
  tr: {
    inc: [`Yatın tamamı ve ${o.crew[1]} kişilik mürettebat`, 'Nevresim, havlu ve günlük kabin temizliği', 'Yatta listelenen su oyuncakları', 'Yat sigortası'],
    exc: [`Kiralama bedelinin %${o.apa}’${o.apa === 30 ? 'u' : 'ı'} kadar APA: seyir yakıtı, yiyecek ve içecekler, liman ve marina ücretleri`, 'KDV', 'Havalimanı transferleri', 'Yunan sularında liman ücretleri ve seyir vergisi', 'Mürettebat bahşişi (genellikle %10–15)'],
    cost: `${o.tr} Üzerine yakıt, yiyecek, içecek ve liman ücretleri için %${o.apa} APA ile KDV eklenir.`,
    note: 'APA’yı kaptan yönetir ve tur sonunda ayrıntılı döküm verir. Kalan tutar iade edilir.',
  },
});
export const customTerms: Record<string, { en: T; tr: T }> = {
  tango: {
    en: {
      inc: ['The whole yacht and her crew of three', 'Fuel for up to 4 hours of cruising a day', 'Air conditioning 8 hours a day', 'Check-in port fees', 'Bed linen and towels', 'Wi-Fi and snacks', 'Yacht insurance and VAT'],
      exc: ['Half board (breakfast and lunch) is required and billed separately; dinner on board on request', 'Drinks from the bar list, or a weekly package: €230 per guest (soft drinks) or €350 per guest (with alcohol)', 'Public port, marina and tourist fees', 'National park entrance fees', 'Water sports at €120 an hour', 'Relocation fee €1,250; Dubrovnik on a Split round trip €1,500', 'Crew gratuity'],
      cost: 'Weekly rates run from €16,700 in May and October to €18,500 in June and September and €20,400 in July and August, for the whole yacht. Half board is required; it is billed separately, along with drinks, marina and tourist fees.',
      note: 'Children under 10 pay half for meals and under-2s travel free. Charters run Saturday to Saturday from Split; an extra twin cabin is available for €1,500 a week.',
    },
    tr: {
      inc: ['Yatın tamamı ve 3 kişilik mürettebat', 'Günde 4 saate kadar seyir yakıtı', 'Günde 8 saat klima', 'Giriş liman ücretleri', 'Nevresim ve havlular', 'Wi-Fi ve atıştırmalıklar', 'Yat sigortası ve KDV'],
      exc: ['Yarım pansiyon (kahvaltı ve öğle yemeği) zorunludur ve ayrıca faturalanır; akşam yemeği isteğe bağlıdır', 'İçecekler bar listesinden veya haftalık paketle: kişi başı €230 (alkolsüz) ya da €350 (alkollü)', 'Liman, marina ücretleri ve turist vergisi', 'Milli park giriş ücretleri', 'Su sporları saati €120', 'Tekne transfer ücreti €1.250; Split-Split rotasında Dubrovnik ziyareti €1.500', 'Mürettebat bahşişi'],
      cost: 'Haftalık fiyat, yatın tamamı için Mayıs ve Ekim’de €16.700, Haziran ve Eylül’de €18.500, Temmuz ve Ağustos’ta €20.400’dür. Yarım pansiyon zorunludur; yarım pansiyon, içecek, marina ve turist vergisi ayrıca faturalanır.',
      note: '10 yaş altı çocuklar yemekte yarı fiyat öder, 0-2 yaş ücretsizdir. Kiralamalar Split’ten cumartesi-cumartesi yapılır; ek twin kabin haftalık €1.500’dür.',
    },
  },
  'mio-vento': sheetApa({
    en: ['five', 'Air conditioning', MIO[0], 'The minimum charter is three days.'],
    tr: ['5', 'Klima', MIO[1], 'En kısa kiralama süresi üç gündür.'],
  }),
  'remzi-yilmaz': sheetApa({
    en: ['four', 'Air conditioning, 20 to 24 hours a day', REMZI[0], 'Your written offer lists every item before you book.'],
    tr: ['4', 'Günde 20-24 saat klima', REMZI[1], 'Yazılı teklifiniz, rezervasyondan önce tüm kalemleri tek tek gösterir.'],
  }),
  // Operator's 2027 terms sheet (Gulet Point), linked from the price chart the owner sent (2026-12-26). The meal plan is required; no meal prices.
  'belleza-del-mar': {
    en: {
      inc: ['The whole yacht and her crew of four', 'Fuel for a regular week of about 100 to 110 nautical miles in Turkish waters', 'Transit log for Turkish waters', 'Harbor fees at the start and end ports and one more port on the Turkish coast, private marinas excepted', 'Air conditioning up to 8 hours a day', 'Bed linen, bath and sunbathing towels, changed mid-week', 'Still water, tea and coffee', 'Wi-Fi', 'Canoe, paddleboard, snorkeling and fishing gear', 'Yacht insurance'],
      exc: ['Meals: a meal plan is required and billed separately', 'Soft drinks (included in some meal plans) and alcohol; you may bring your own at no charge', 'VAT', 'Water skis, wakeboard and ringo, with their fuel', 'Private marina, buoy and mooring fees, national park charges', 'Greek islands: port fees, taxes, extra fuel, transit log and agency services', 'Transfers and excursions', 'Travel and cancellation insurance', 'Crew gratuity, customarily 10 to 15 percent'],
      cost: 'A week costs €14,000 in May and October, €17,500 in June and September and €21,000 in July and August, for the whole yacht. Fuel for a regular week in Turkish waters is included. A meal plan is required and billed separately, and VAT is added.',
      note: 'Charters usually run Saturday to Saturday. Boarding is from 5 pm, and you leave by 10 am after breakfast on the last day.',
    },
    tr: {
      inc: ['Teknenin tamamı ve 4 kişilik mürettebatı', 'Türk karasularında yaklaşık 100-110 deniz millik normal bir haftanın yakıtı', 'Türk karasuları için transit log', 'Başlangıç ve bitiş limanları ile Türkiye kıyısında bir limanın daha ücreti (özel marinalar hariç)', 'Günde 8 saate kadar klima', 'Nevresim, banyo ve güneşlenme havluları; hafta ortasında değişir', 'Su, çay ve kahve', 'Wi-Fi', 'Kano, SUP, şnorkel ve balık tutma ekipmanı', 'Yat sigortası'],
      exc: ['Yemekler: yemek paketi zorunludur ve ayrıca faturalanır', 'Meşrubat (bazı yemek paketlerine dahildir) ve alkollü içecekler; kendi içeceğinizi ücretsiz getirebilirsiniz', 'KDV', 'Su kayağı, wakeboard ve ringo ile bunların yakıtı', 'Özel marina, şamandıra ve bağlama ücretleri, milli park ücretleri', 'Yunan adaları: liman ücretleri, vergiler, ek yakıt, transit log ve acente hizmetleri', 'Transferler ve turlar', 'Seyahat ve iptal sigortası', 'Mürettebat bahşişi (genellikle %10–15)'],
      cost: 'Teknenin tamamı haftalık Mayıs ve Ekim’de €14.000, Haziran ve Eylül’de €17.500, Temmuz ve Ağustos’ta €21.000’dir. Türk karasularında normal bir haftanın yakıtı dahildir. Yemek paketi zorunludur ve ayrıca faturalanır; KDV eklenir.',
      note: 'Kiralamalar genellikle cumartesiden cumartesiye yapılır. Biniş 17:00’den itibaren, iniş son gün kahvaltıdan sonra en geç 10:00’dadır.',
    },
  },
  // Rates and inclusions from guletbookers.com, the price page the owner sent (2026-12-28). "VAT" without a rate, no daily fuel-hour limit (owner's rules).
  'caferoglu-8': {
    en: {
      inc: ['The whole yacht and her crew of four', 'Fuel for cruising', 'Harbor fees in Turkish waters', 'Bed linen, towels and beach towels', 'Cooking and service of your meals', 'Cleaning, fresh water and cooking gas'],
      exc: ['Food and drinks', 'VAT', 'Transit log', 'Water sports equipment and its fuel', 'Harbor fees and formalities in Greek waters', 'Airport transfers', 'Land tours', 'Crew gratuity'],
      cost: 'The whole yacht costs €1,750 a day in May and October, €2,000 in June and September and €2,600 in July and August, or €12,250 to €18,200 a week. Cruising fuel is included; food, drinks and VAT are extra.',
      note: 'Your written offer lists every item before you book.',
    },
    tr: {
      inc: ['Teknenin tamamı ve 4 kişilik mürettebatı', 'Seyir yakıtı', 'Türk sularında liman ücretleri', 'Nevresim, havlu ve plaj havlusu', 'Yemeklerin hazırlanması ve servisi', 'Temizlik, kullanım suyu ve mutfak gazı'],
      exc: ['Yiyecek ve içecekler', 'KDV', 'Transit log', 'Su sporları ekipmanı ve yakıtı', 'Yunan sularında liman ücretleri ve işlemler', 'Havalimanı transferleri', 'Kara turları', 'Mürettebat bahşişi'],
      cost: 'Teknenin tamamı günlük Mayıs ve Ekim’de €1.750, Haziran ve Eylül’de €2.000, Temmuz ve Ağustos’ta €2.600’dür; haftalık €12.250 ile €18.200 arasıdır. Seyir yakıtı dahildir; yiyecek, içecek ve KDV ayrıdır.',
      note: 'Yazılı teklifiniz, rezervasyondan önce tüm kalemleri tek tek gösterir.',
    },
  },
  // Inclusions from albatrosyachting.com, the page the owner sent (2026-12-27). "VAT" without a rate.
  'albatros-explorer': {
    en: {
      inc: ['The whole yacht and her crew of four', 'Fuel for cruising', 'Transit log for Turkish waters', 'Wi-Fi', 'Yacht insurance'],
      exc: ['Food and drinks', 'VAT', 'Private marina fees', 'Fuel for the tender and water sports', 'Airport and land transfers', 'Land tours', 'Crew gratuity'],
      cost: 'The whole yacht costs €2,700 a day in April, €3,200 in May and October, €3,750 in June and September and €4,500 in July and August, or €18,900 to €31,500 a week. Cruising fuel is included; food, drinks and VAT are extra.',
      note: 'Your written offer lists every item before you book.',
    },
    tr: {
      inc: ['Teknenin tamamı ve 4 kişilik mürettebatı', 'Seyir yakıtı', 'Türk karasuları için transit log', 'Wi-Fi', 'Yat sigortası'],
      exc: ['Yiyecek ve içecekler', 'KDV', 'Özel marina ücretleri', 'Bot ve su sporları yakıtı', 'Havalimanı ve kara transferleri', 'Kara turları', 'Mürettebat bahşişi'],
      cost: 'Teknenin tamamı günlük Nisan’da €2.700, Mayıs ve Ekim’de €3.200, Haziran ve Eylül’de €3.750, Temmuz ve Ağustos’ta €4.500’dür; haftalık €18.900 ile €31.500 arasıdır. Seyir yakıtı dahildir; yiyecek, içecek ve KDV ayrıdır.',
      note: 'Yazılı teklifiniz, rezervasyondan önce tüm kalemleri tek tek gösterir.',
    },
  },
  // Inclusions from goldenyachting.com, the price page the owner sent (2027-01-01). No meal prices, "VAT" without a rate.
  'la-liberta': {
    en: {
      inc: ['The whole yacht and her crew of five', 'Fuel for cruising', 'Port costs and clearance at the starting harbor', 'Transit log and ship agency costs', 'Mooring fees', 'Air conditioning 12 hours a day', 'Fresh water', 'Bed linen and bath towels', 'Use of the equipment on board', 'Yacht insurance'],
      exc: ['Food and drinks', 'VAT', 'Tender fuel for water sports', 'Airport transfers', 'Greek islands: customs exit and entry costs, transit log, port taxes and mooring fees', 'Entrance fees and land tours', 'Travel insurance', 'Crew gratuity'],
      cost: 'The whole yacht costs €2,000 a day in May and October, €2,500 in June and September and €3,000 in July and August, or €14,000 to €21,000 a week. Cruising fuel is included; food, drinks and VAT are extra.',
      note: 'In high season charters usually run Saturday to Saturday. Your written offer lists every item before you book.',
    },
    tr: {
      inc: ['Teknenin tamamı ve 5 kişilik mürettebatı', 'Seyir yakıtı', 'Başlangıç limanı masrafları ve çıkış işlemleri', 'Transit log ve gemi acentesi masrafları', 'Palamar ücretleri', 'Günde 12 saat klima', 'Kullanma suyu', 'Nevresim ve banyo havluları', 'Teknedeki ekipmanın kullanımı', 'Yat sigortası'],
      exc: ['Yiyecek ve içecekler', 'KDV', 'Su sporları için bot yakıtı', 'Havalimanı transferleri', 'Yunan adaları: gümrük çıkış ve giriş masrafları, transit log, liman vergileri ve palamar ücretleri', 'Ören yeri giriş ücretleri ve kara turları', 'Kişisel seyahat sigortası', 'Mürettebat bahşişi'],
      cost: 'Teknenin tamamı günlük Mayıs ve Ekim’de €2.000, Haziran ve Eylül’de €2.500, Temmuz ve Ağustos’ta €3.000’dir; haftalık €14.000 ile €21.000 arasıdır. Seyir yakıtı dahildir; yiyecek, içecek ve KDV ayrıdır.',
      note: 'Yüksek sezonda kiralamalar genellikle cumartesiden cumartesiye yapılır. Yazılı teklifiniz, rezervasyondan önce tüm kalemleri tek tek gösterir.',
    },
  },
  // Inclusions from the owner's miryaguletcharter.com page (2026-12-30). Turkish waters only, so no Greek islands costs.
  'ruzanna-1': {
    en: {
      inc: ['The whole yacht and her crew of three', 'Fuel for the agreed route', 'Transit log for Turkish waters', 'Port fees at the start and end of the cruise', 'Air conditioning 4 to 6 hours a day', 'Fresh water', 'Yacht insurance'],
      exc: ['Food and drinks', 'VAT', 'Overnight air conditioning', 'Private marina fees and mooring fees in the bays', 'Fuel for water sports', 'Airport transfers', 'Land tours', 'Crew gratuity'],
      cost: 'The whole yacht costs €1,250 a day in April, May and October, €1,500 in June and September and €1,750 in July and August, or €8,750 to €12,250 a week. Fuel for the agreed route is included; food, drinks and VAT are extra.',
      note: 'Your written offer lists every item before you book.',
    },
    tr: {
      inc: ['Teknenin tamamı ve 3 kişilik mürettebatı', 'Kararlaştırılan rotanın yakıtı', 'Türk karasuları için transit log', 'Turun başlangıç ve bitişinde liman ücretleri', 'Günde 4-6 saat klima', 'Kullanma suyu', 'Yat sigortası'],
      exc: ['Yiyecek ve içecekler', 'KDV', 'Gece boyunca klima', 'Özel marina ücretleri ve koylardaki bağlama ücretleri', 'Su sporları yakıtı', 'Havalimanı transferleri', 'Kara turları', 'Mürettebat bahşişi'],
      cost: 'Teknenin tamamı günlük Nisan, Mayıs ve Ekim’de €1.250, Haziran ve Eylül’de €1.500, Temmuz ve Ağustos’ta €1.750’dir; haftalık €8.750 ile €12.250 arasıdır. Kararlaştırılan rotanın yakıtı dahildir; yiyecek, içecek ve KDV ayrıdır.',
      note: 'Yazılı teklifiniz, rezervasyondan önce tüm kalemleri tek tek gösterir.',
    },
  },
  // Inclusions from goldenyachting.com, the page the owner sent (2026-12-28). No meal prices, "VAT" without a rate.
  'ametist-a': {
    en: {
      inc: ['The whole yacht and her crew', 'Fuel for cruising', 'Harbor fees and check-out formalities at the port of departure', 'Transit log and ship’s agency costs for Turkish waters', 'Mooring fees in Turkey', 'Air conditioning 8 hours a day', 'Bed linen and bath towels', 'Use of the equipment on board', 'Fresh water', 'Yacht insurance'],
      exc: ['Food and drinks', 'VAT', 'Tender fuel for water sports', 'Greek islands: exit and entry costs, transit log, and all port taxes and mooring fees abroad', 'Airport transfers', 'Entrance fees and optional shore excursions', 'Personal travel insurance', 'Crew gratuity'],
      cost: 'The whole yacht costs €1,750 a day in May and October, €2,250 in June and September and €2,750 in July and August, or €12,250 to €19,250 a week. Cruising fuel is included; food, drinks and VAT are extra.',
      note: 'In high season charters run Saturday to Saturday. In May and October you can choose your own length.',
    },
    tr: {
      inc: ['Teknenin tamamı ve mürettebatı', 'Seyir yakıtı', 'Başlangıç limanı masrafları ve çıkış işlemleri', 'Türk karasuları için transit log ve acente masrafları', 'Türkiye’de palamar ücretleri', 'Günde 8 saat klima', 'Nevresim ve banyo havluları', 'Teknedeki ekipmanın kullanımı', 'Kullanma suyu', 'Yat sigortası'],
      exc: ['Yiyecek ve içecekler', 'KDV', 'Su sporları için bot yakıtı', 'Yunan adaları: çıkış ve giriş masrafları, transit log, yurt dışındaki tüm liman vergileri ve palamar ücretleri', 'Havalimanı transferleri', 'Ören yeri girişleri ve isteğe bağlı kara turları', 'Kişisel seyahat sigortası', 'Mürettebat bahşişi'],
      cost: 'Teknenin tamamı günlük Mayıs ve Ekim’de €1.750, Haziran ve Eylül’de €2.250, Temmuz ve Ağustos’ta €2.750’dir; haftalık €12.250 ile €19.250 arasıdır. Seyir yakıtı dahildir; yiyecek, içecek ve KDV ayrıdır.',
      note: 'Yüksek sezonda kiralamalar cumartesiden cumartesiye yapılır. Mayıs ve Ekim’de süreyi siz belirlersiniz.',
    },
  },
  // Rates and inclusions from goldenyachting.com, the page the owner sent (2026-12-29). No meal prices, "VAT" without a rate.
  'golden-story': {
    en: {
      inc: ['The whole yacht and her crew', 'Fuel for cruising', 'Harbor and mooring fees in the home port', 'Transit log for Turkish waters', 'Bed linen and towels, laundered for you', 'Use of the equipment on board', 'Fresh water', 'Yacht insurance'],
      exc: ['Food and drinks', 'VAT', 'Tender fuel for water sports', 'Greek islands: customs, transit log, port taxes and mooring fees', 'Airport transfers', 'Entrance fees and optional land tours', 'Personal travel insurance', 'Crew gratuity'],
      cost: 'The whole yacht costs €1,400 a day in May and October, €1,750 in June and September and €2,250 in July and August, or €9,800 to €15,750 a week. Cruising fuel is included; food, drinks and VAT are extra.',
      note: 'In high season charters run Saturday to Saturday. In May and October you can choose your own length.',
    },
    tr: {
      inc: ['Teknenin tamamı ve mürettebatı', 'Seyir yakıtı', 'Başlangıç limanında liman ve palamar ücretleri', 'Türk karasuları için transit log', 'Nevresim ve havlular ile bunların yıkanması', 'Teknedeki ekipmanın kullanımı', 'Kullanma suyu', 'Yat sigortası'],
      exc: ['Yiyecek ve içecekler', 'KDV', 'Su sporları için bot yakıtı', 'Yunan adaları: gümrük masrafları, transit log, liman vergileri ve palamar ücretleri', 'Havalimanı transferleri', 'Ören yeri girişleri ve isteğe bağlı kara turları', 'Kişisel seyahat sigortası', 'Mürettebat bahşişi'],
      cost: 'Teknenin tamamı günlük Mayıs ve Ekim’de €1.400, Haziran ve Eylül’de €1.750, Temmuz ve Ağustos’ta €2.250’dir; haftalık €9.800 ile €15.750 arasıdır. Seyir yakıtı dahildir; yiyecek, içecek ve KDV ayrıdır.',
      note: 'Yüksek sezonda kiralamalar cumartesiden cumartesiye yapılır. Mayıs ve Ekim’de süreyi siz belirlersiniz.',
    },
  },
  // Inclusions from Golden Yachting's page, 2027 rates from ebluecruise.com (owner, 2026-12-26). No meal prices.
  'maske-5': {
    en: {
      inc: ['The whole yacht and her crew of four', 'Fuel for cruising', 'Harbor fees and check-out formalities at the port of departure', 'Transit log and ship’s agency costs for Turkish waters', 'Mooring fees in Turkey', 'Air conditioning with no daily limit', 'Bed linen and bath towels', 'Use of the equipment on board', 'Fresh water', 'Yacht insurance'],
      exc: ['Food and drinks', 'VAT', 'Tender fuel for water sports', 'Greek islands: exit and entry costs, transit log, and all port taxes and mooring fees abroad', 'Airport transfers', 'Entrance fees and optional shore excursions', 'Personal travel insurance', 'Crew gratuity'],
      cost: 'In 2027 the whole yacht costs €2,000 a day in May and October, €2,750 in June and September and €3,500 in July and August, or €14,000 to €24,500 a week. Cruising fuel is included; food, drinks and VAT are extra.',
      note: 'In high season charters run Saturday to Saturday. In May and October you can choose your own length.',
    },
    tr: {
      inc: ['Teknenin tamamı ve 4 kişilik mürettebatı', 'Seyir yakıtı', 'Başlangıç limanı masrafları ve çıkış işlemleri', 'Türk karasuları için transit log ve acente masrafları', 'Türkiye’de palamar ücretleri', 'Saat sınırı olmadan klima', 'Nevresim ve banyo havluları', 'Teknedeki ekipmanın kullanımı', 'Kullanma suyu', 'Yat sigortası'],
      exc: ['Yiyecek ve içecekler', 'KDV', 'Su sporları için bot yakıtı', 'Yunan adaları: çıkış ve giriş masrafları, transit log, yurt dışındaki tüm liman vergileri ve palamar ücretleri', 'Havalimanı transferleri', 'Ören yeri girişleri ve isteğe bağlı kara turları', 'Kişisel seyahat sigortası', 'Mürettebat bahşişi'],
      cost: '2027’de teknenin tamamı günlük Mayıs ve Ekim’de €2.000, Haziran ve Eylül’de €2.750, Temmuz ve Ağustos’ta €3.500’dür; haftalık €14.000 ile €24.500 arasıdır. Seyir yakıtı dahildir; yiyecek, içecek ve KDV ayrıdır.',
      note: 'Yüksek sezonda kiralamalar cumartesiden cumartesiye yapılır. Mayıs ve Ekim’de süreyi siz belirlersiniz.',
    },
  },
  // Turkish waters only (owner, 2026-12-28), so no Greek islands costs in her list.
  'prenses-esila': {
    en: { ...prenses.en, exc: prenses.en.exc.filter((x) => !x.startsWith('Greek islands')) },
    tr: { ...prenses.tr, exc: prenses.tr.exc.filter((x) => !x.startsWith('Yunan adaları')) },
  },
  // Greek islands supplement: owner, 2026-12-25 (Prenses Bugce only).
  'prenses-bugce': {
    en: { ...prenses.en, greek: 'For Greek islands cruises in May, June, September and October, a mandatory supplement of €3,000 per week is added to the charter rate. It applies only to Greek islands cruises.' },
    tr: { ...prenses.tr, greek: 'Mayıs, Haziran, Eylül ve Ekim aylarındaki Yunan adaları turlarında kira fiyatının üzerine hafta başına €3.000 fark ücreti ödenmesi zorunludur. Bu ücret yalnızca Yunan adaları turlarında geçerlidir.' },
  },
  'kaptan-mehmet-bugra': sheetGulet({
    en: 'A week costs €25,200 in May and October, €35,000 in June and September and €49,000 in July and August, for the whole yacht. Cruising fuel and Turkish harbor fees (except Göcek) are included; food, drinks and VAT are extra.',
    tr: 'Yatın tamamı için haftalık fiyat Mayıs ve Ekim’de €25.200, Haziran ve Eylül’de €35.000, Temmuz ve Ağustos’ta €49.000’dir. Seyir yakıtı ve Türkiye’deki liman ücretleri (Göcek hariç) dahildir; yiyecek, içecek ve KDV ayrıdır.',
  }),
  // APA shares and 2027 rates: owner's ebluecruise.com pages (2026-12-27).
  'deep-water': apaTerms({ crew: ['seven', '7'], apa: 30,
    en: 'The whole yacht costs €77,000 a week in April, May and October and €91,000 a week from June to September.',
    tr: 'Yatın tamamı Nisan, Mayıs ve Ekim’de haftalık €77.000, Haziran’dan Eylül sonuna kadar haftalık €91.000’dir.' }),
  archsea: apaTerms({ crew: ['six', '6'], apa: 40,
    en: 'In 2027 the whole yacht costs €35,000 a week in May and October, €46,200 in June and September and €53,900 in July and August.',
    tr: '2027’de yatın tamamı haftalık Mayıs ve Ekim’de €35.000, Haziran ve Eylül’de €46.200, Temmuz ve Ağustos’ta €53.900’dür.' }),
  'de-love': apaTerms({ crew: ['seven', '7'], apa: 30,
    en: 'In 2027 the whole yacht costs €70,000 a week in April, May and October, €87,500 in June and September and €98,000 in July and August.',
    tr: '2027’de yatın tamamı haftalık Nisan, Mayıs ve Ekim’de €70.000, Haziran ve Eylül’de €87.500, Temmuz ve Ağustos’ta €98.000’dir.' }),
  'ubi-bene': {
    en: {
      inc: ['The whole yacht and her crew of seven', 'Fuel for round trips from Marmaris to the Gulf of Hisarönü or the Göcek islands', 'Transit log for Turkish waters', 'Bed linen, bath and beach towels, daily cleaning', 'Wi-Fi in Turkish waters', 'Yacht insurance'],
      exc: ['APA of 15 percent of the charter fee, for food and drinks, special provisions, port and mooring fees outside Marmaris, extra fuel and other running costs', 'Greek islands route: €2,000 fuel supplement', 'Extra fuel if you leave the route agreed at booking', 'VAT', 'Airport transfers', 'Crew gratuity, customarily 10 to 15 percent'],
      cost: 'Daily rates for the whole yacht run from €6,000 in May and October to €6,500 in June and September and €7,000 in July and August. A 15% APA for food, drinks, port fees outside Marmaris and extra fuel is added on top, plus VAT.',
      note: 'The captain manages the APA and gives you an itemized account at the end. Any balance is refunded; spending beyond the APA is charged separately. April charters start from €5,000 a day.',
    },
    tr: {
      inc: ['Yatın tamamı ve 7 kişilik mürettebat', 'Marmaris çıkış ve dönüşlü Hisarönü veya Göcek adaları rotasında yakıt', 'Türk karasuları için transit log', 'Nevresim, banyo ve plaj havluları, günlük temizlik', 'Türk karasularında Wi-Fi', 'Yat sigortası'],
      exc: ['Kiralama bedelinin %15’i kadar APA: yiyecek ve içecekler, özel kumanya talepleri, Marmaris dışındaki liman ve bağlama ücretleri, ekstra yakıt ve diğer giderler', 'Yunan adaları rotasında €2.000 yakıt ücreti', 'Rezervasyonda belirlenen rotanın dışına çıkılırsa yakıt farkı', 'KDV', 'Havalimanı transferleri', 'Mürettebat bahşişi (genellikle %10–15)'],
      cost: 'Yatın tamamı için günlük fiyat Mayıs ve Ekim’de €6.000, Haziran ve Eylül’de €6.500, Temmuz ve Ağustos’ta €7.000’dir. Üzerine yiyecek, içecek, Marmaris dışındaki liman ücretleri ve ekstra yakıt için %15 APA ile KDV eklenir.',
      note: 'APA’yı kaptan yönetir ve tur sonunda ayrıntılı harcama dökümü verir. Kalan tutar iade edilir, APA’yı aşan harcamalar ayrıca tahsil edilir. Nisan ayında fiyat günlük €5.000’den başlar.',
    },
  },
  'ece-arina': {
    en: {
      inc: ['The whole yacht and her crew of four (captain, cook, hostess and deckhand)', 'Water and electricity on board'],
      exc: ['Meals: full board on request', 'Drinks, including alcohol, at cost', 'Fuel for the main engine and the tender', 'Port and marina fees, transit log and transfers', 'Laundry and cooking gas', 'VAT', 'Crew gratuity (about 10%)', 'Turkish waters on request, with an entry fee'],
      cost: 'Daily rates for the whole yacht run from €1,850 in April and November to €2,150 in May and October, €2,450 in June and September and €2,750 in July and August. Meals, fuel, port fees and VAT are added on top.',
      note: 'Charters start and end in Rhodes or Kos, with flexible lengths. Boarding is at 5 pm and farewells at 9 am; the yacht does not cruise at night. A Turkish coast week is possible but must begin and end in Greece.',
    },
    tr: {
      inc: ['Yatın tamamı ve 4 kişilik mürettebat (kaptan, aşçı, hostes, gemici)', 'Teknede su ve elektrik'],
      exc: ['Yemekler: isteğe bağlı tam pansiyon', 'İçecekler (alkol dahil) maliyet fiyatından', 'Ana motor ve bot yakıtı', 'Liman ve marina ücretleri, transit log ve transferler', 'Çamaşır ve mutfak tüpü', 'KDV', 'Mürettebat bahşişi (yaklaşık %10)', 'Türk karasuları istek üzerine, giriş ücretiyle'],
      cost: 'Yatın tamamı için günlük fiyat Nisan ve Kasım’da €1.850, Mayıs ve Ekim’de €2.150, Haziran ve Eylül’de €2.450, Temmuz ve Ağustos’ta €2.750’dir. Yemek, yakıt, liman ücretleri ve KDV ayrıca eklenir.',
      note: 'Kiralamalar Rodos veya İstanköy’de (Kos) başlar ve biter; süre esnektir. Biniş 17:00, iniş 09:00; gece seyri yapılmaz. Türkiye kıyıları da mümkündür ancak tur Yunanistan’da başlayıp bitmelidir.',
    },
  },
};
