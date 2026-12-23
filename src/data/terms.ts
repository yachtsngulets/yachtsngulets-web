// Pricing terms per yacht (owner's list, 2026-12-16).
// apa: charter fee + APA for food, drinks, fuel, port fees. croatia: every running cost billed separately.
// gulet: Turkish gulet terms (fuel for normal cruising and Turkish harbor fees included; food and drinks extra).
// Bareboat and catamaran charters (none listed yet): all running costs and fuel extra.
import type { Yacht } from './yachts';
export const apaSlugs = new Set([
  'carpe-diem-v', 'dragon-fly', 'good-life', 'virtuoso', 'aegean-schatz', 'mar-mar', 'coral', 'oguz-khan', 'meira',
  'all-about-u-2', 'queen-of-makri', 'boa-kingdom', 'canaria', 'calm-down', 'archsea', 'deep-water', 'tanway', 'ariela',
  'sanref-falcon-115', 'go', 'rem', 'tersane-8', 'puravida', 'ubi-bene',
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
  'mio-vento': {
    en: {
      inc: ['The whole yacht and her crew of five', 'Fuel for up to 4 hours of cruising a day', 'Generator use, water and ice', 'Port fees and marina charges', 'Clean linens and towels', 'Water sports equipment on board'],
      exc: ['Food: full board at €105 per guest a day, or bring your own provisions', 'Drinks from the bar, paid as you go', 'VAT', 'Fuel beyond the daily allowance', 'Special marina requests', 'Crew gratuity, at your discretion'],
      cost: 'Daily rates for the whole yacht run from €2,000 in May and October to €2,500 in June and September and €3,000 in July and August. Food, drinks and VAT are extra.',
      note: 'The minimum charter is three days.',
    },
    tr: {
      inc: ['Teknenin tamamı ve 5 kişilik mürettebat', 'Günde 4 saate kadar seyir yakıtı', 'Jeneratör kullanımı, su ve buz', 'Liman ve marina ücretleri', 'Temiz nevresim ve havlular', 'Teknedeki su sporları ekipmanı'],
      exc: ['Yemek: tam pansiyon kişi başı günlük €105 veya kendi alışverişiniz', 'Bardan içecekler, tükettikçe ödenir', 'KDV', 'Günlük limiti aşan yakıt', 'Özel marina talepleri', 'Mürettebat bahşişi (isteğe bağlı)'],
      cost: 'Teknenin tamamı için günlük fiyat Mayıs ve Ekim’de €2.000, Haziran ve Eylül’de €2.500, Temmuz ve Ağustos’ta €3.000’dir. Yiyecek, içecek ve KDV ayrıdır.',
      note: 'En kısa kiralama süresi üç gündür.',
    },
  },
  'ubi-bene': {
    en: {
      inc: ['The whole yacht and her crew of seven', 'Fuel for about 3 to 4 hours of cruising a day in Turkish waters', 'Generator and air conditioning around the clock in Turkish waters', 'Transit log for Turkish waters', 'Bed linen, bath and beach towels, daily cleaning', 'Wi-Fi in Turkish waters', 'Yacht insurance'],
      exc: ['APA of 15 percent of the charter fee, for port and marina fees, alcoholic drinks, transfers and fuel for motorized water sports; whatever is not spent is refunded', 'Food, paid on top of the APA: full board at €130 per guest a day, or €150 with soft drinks', 'VAT', 'Cruising fuel beyond the daily allowance', 'Fuel, port taxes and customs costs outside Turkish waters', 'Crew gratuity, customarily 10 to 15 percent'],
      cost: 'Daily rates for the whole yacht run from €6,000 in May and October to €6,500 in June and September and €7,000 in July and August. A 15% APA, food and VAT are added on top.',
      note: 'The APA is accounted for at the end of your trip, and any balance is refunded. April charters start from €5,000 a day.',
    },
    tr: {
      inc: ['Yatın tamamı ve 7 kişilik mürettebat', 'Türk karasularında günde yaklaşık 3-4 saatlik seyir yakıtı', 'Türk karasularında 24 saat jeneratör ve klima', 'Türk karasuları için transit log', 'Nevresim, banyo ve plaj havluları, günlük temizlik', 'Türk karasularında Wi-Fi', 'Yat sigortası'],
      exc: ['Kiralama bedelinin %15’i kadar APA: liman ve marina ücretleri, alkollü içecekler, transferler ve motorlu su sporları yakıtı; harcanmayan kısım iade edilir', 'Yemek (APA’ya ek olarak): tam pansiyon kişi başı günlük €130, alkolsüz içeceklerle €150', 'KDV', 'Günlük limiti aşan seyir yakıtı', 'Türk karasuları dışında yakıt, liman vergisi ve gümrük masrafları', 'Mürettebat bahşişi (genellikle %10–15)'],
      cost: 'Yatın tamamı için günlük fiyat Mayıs ve Ekim’de €6.000, Haziran ve Eylül’de €6.500, Temmuz ve Ağustos’ta €7.000’dir. Üzerine %15 APA, yemek ve KDV eklenir.',
      note: 'APA harcamaları tur sonunda hesaplanır, kalan tutar iade edilir. Nisan ayında fiyat günlük €5.000’den başlar.',
    },
  },
  'ece-arina': {
    en: {
      inc: ['The whole yacht and her crew of four (captain, cook, hostess and deckhand)', 'Water and electricity on board'],
      exc: ['Meals: full board at €95 per adult a day, €65 for children 6 to 12, under-6s free', 'Drinks, including alcohol, at cost', 'Fuel for the main engine and the tender', 'Port and marina fees, transit log and transfers', 'Laundry and cooking gas', 'VAT', 'Crew gratuity (about 10%)', 'Turkish waters on request, with an entry fee'],
      cost: 'Daily rates for the whole yacht run from €1,850 in April and November to €2,150 in May and October, €2,450 in June and September and €2,750 in July and August. Meals, fuel, port fees and VAT are added on top.',
      note: 'Charters start and end in Rhodes or Kos, with flexible lengths. Boarding is at 5 pm and farewells at 9 am; the yacht does not cruise at night. A Turkish coast week is possible but must begin and end in Greece.',
    },
    tr: {
      inc: ['Yatın tamamı ve 4 kişilik mürettebat (kaptan, aşçı, hostes, gemici)', 'Teknede su ve elektrik'],
      exc: ['Yemekler: tam pansiyon yetişkin başı günlük €95, 6-12 yaş €65, 6 yaş altı ücretsiz', 'İçecekler (alkol dahil) maliyet fiyatından', 'Ana motor ve bot yakıtı', 'Liman ve marina ücretleri, transit log ve transferler', 'Çamaşır ve mutfak tüpü', 'KDV', 'Mürettebat bahşişi (yaklaşık %10)', 'Türk karasuları istek üzerine, giriş ücretiyle'],
      cost: 'Yatın tamamı için günlük fiyat Nisan ve Kasım’da €1.850, Mayıs ve Ekim’de €2.150, Haziran ve Eylül’de €2.450, Temmuz ve Ağustos’ta €2.750’dir. Yemek, yakıt, liman ücretleri ve KDV ayrıca eklenir.',
      note: 'Kiralamalar Rodos veya İstanköy’de (Kos) başlar ve biter; süre esnektir. Biniş 17:00, iniş 09:00; gece seyri yapılmaz. Türkiye kıyıları da mümkündür ancak tur Yunanistan’da başlayıp bitmelidir.',
    },
  },
};
