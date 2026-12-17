// Pricing terms per yacht (owner's list, 2026-12-16).
// apa: charter fee + APA for food, drinks, fuel, port fees. croatia: every running cost billed separately.
// gulet: Turkish gulet terms (fuel for normal cruising and Turkish harbor fees included; food and drinks extra).
// Bareboat and catamaran charters (none listed yet): all running costs and fuel extra.
import type { Yacht } from './yachts';
export const apaSlugs = new Set([
  'carpe-diem-v', 'dragon-fly', 'good-life', 'virtuoso', 'aegean-schatz', 'mar-mar', 'coral', 'oguz-khan', 'meira',
  'all-about-u-2', 'queen-of-makri', 'boa-kingdom', 'canaria', 'calm-down', 'archsea', 'deep-water', 'tanway', 'ariela',
  'sanref-falcon-115', 'go', 'rem', 'tersane-8', 'puravida',
]);
export type Terms = 'apa' | 'croatia' | 'gulet';
export const termsOf = (y: Pick<Yacht, 'slug' | 'region'>): Terms => (y.region === 'croatia' ? 'croatia' : apaSlugs.has(y.slug) ? 'apa' : 'gulet');

// Yacht-specific terms from the owner's price lists, where they differ from the regional default.
type T = { inc: string[]; exc: string[]; cost: string; note: string };
export const customTerms: Record<string, { en: T; tr: T }> = {
  tango: {
    en: {
      inc: ['The whole yacht and her crew of three', 'Fuel for up to 4 hours of cruising a day', 'Air conditioning 8 hours a day', 'Check-in port fees', 'Bed linen and towels', 'Wi-Fi and snacks', 'Yacht insurance and VAT'],
      exc: ['Half board (breakfast and lunch) is required: €520 per guest per week; dinner on board €50 per guest', 'Drinks from the bar list, or a weekly package: €230 per guest (soft drinks) or €350 per guest (with alcohol)', 'Public port, marina and tourist fees', 'National park entrance fees', 'Water sports at €120 an hour', 'Relocation fee €1,250; Dubrovnik on a Split round trip €1,500', 'Crew gratuity'],
      cost: 'Weekly rates run from €16,700 in May and October to €18,500 in June and September and €20,400 in July and August, for the whole yacht. Half board is required at €520 per guest per week, and drinks, marina and tourist fees are billed separately.',
      note: 'Children under 10 pay half for meals and under-2s travel free. Charters run Saturday to Saturday from Split; an extra twin cabin is available for €1,500 a week.',
    },
    tr: {
      inc: ['Yatın tamamı ve 3 kişilik mürettebat', 'Günde 4 saate kadar seyir yakıtı', 'Günde 8 saat klima', 'Giriş liman ücretleri', 'Nevresim ve havlular', 'Wi-Fi ve atıştırmalıklar', 'Yat sigortası ve KDV'],
      exc: ['Yarım pansiyon (kahvaltı ve öğle yemeği) zorunludur: kişi başı haftalık €520; akşam yemeği kişi başı €50', 'İçecekler bar listesinden veya haftalık paketle: kişi başı €230 (alkolsüz) ya da €350 (alkollü)', 'Liman, marina ücretleri ve turist vergisi', 'Milli park giriş ücretleri', 'Su sporları saati €120', 'Tekne transfer ücreti €1.250; Split-Split rotasında Dubrovnik ziyareti €1.500', 'Mürettebat bahşişi'],
      cost: 'Haftalık fiyat, yatın tamamı için Mayıs ve Ekim’de €16.700, Haziran ve Eylül’de €18.500, Temmuz ve Ağustos’ta €20.400’dür. Yarım pansiyon kişi başı haftalık €520 ile zorunludur; içecek, marina ve turist vergisi ayrıca faturalanır.',
      note: '10 yaş altı çocuklar yemekte yarı fiyat öder, 0-2 yaş ücretsizdir. Kiralamalar Split’ten cumartesi-cumartesi yapılır; ek twin kabin haftalık €1.500’dür.',
    },
  },
  'ece-arina': {
    en: {
      inc: ['The whole yacht and her crew of four (captain, cook, hostess and deckhand)', 'Water and electricity on board'],
      exc: ['Meals: full board at €95 per adult a day, €65 for children 6 to 12, under-6s free', 'Drinks, including alcohol, at cost', 'Fuel for the main engine and the tender', 'Port and marina fees, transit log and transfers', 'Laundry and cooking gas', 'Greek VAT (13%)', 'Crew gratuity (about 10%)', 'Turkish waters on request, with an entry fee'],
      cost: 'Daily rates for the whole yacht run from €1,850 in April and November to €2,150 in May and October, €2,450 in June and September and €2,750 in July and August. Meals, fuel, port fees and 13% Greek VAT are added on top.',
      note: 'Charters start and end in Rhodes or Kos, with flexible lengths. Boarding is at 5 pm and farewells at 9 am; the yacht does not cruise at night. A Turkish coast week is possible but must begin and end in Greece.',
    },
    tr: {
      inc: ['Yatın tamamı ve 4 kişilik mürettebat (kaptan, aşçı, hostes, gemici)', 'Teknede su ve elektrik'],
      exc: ['Yemekler: tam pansiyon yetişkin başı günlük €95, 6-12 yaş €65, 6 yaş altı ücretsiz', 'İçecekler (alkol dahil) maliyet fiyatından', 'Ana motor ve bot yakıtı', 'Liman ve marina ücretleri, transit log ve transferler', 'Çamaşır ve mutfak tüpü', 'Yunanistan KDV’si (%13)', 'Mürettebat bahşişi (yaklaşık %10)', 'Türk karasuları istek üzerine, giriş ücretiyle'],
      cost: 'Yatın tamamı için günlük fiyat Nisan ve Kasım’da €1.850, Mayıs ve Ekim’de €2.150, Haziran ve Eylül’de €2.450, Temmuz ve Ağustos’ta €2.750’dir. Yemek, yakıt, liman ücretleri ve %13 Yunanistan KDV’si ayrıca eklenir.',
      note: 'Kiralamalar Rodos veya İstanköy’de (Kos) başlar ve biter; süre esnektir. Biniş 17:00, iniş 09:00; gece seyri yapılmaz. Türkiye kıyıları da mümkündür ancak tur Yunanistan’da başlayıp bitmelidir.',
    },
  },
};
