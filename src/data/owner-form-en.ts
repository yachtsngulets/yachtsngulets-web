// English labels for the yacht owner's form (api/_ownerform.js). The answers are still sent with their Turkish
// values, so the email to the brokers reads the same whichever language the owner used.
import { sections } from '../../api/_ownerform.js';

const heads: Record<string, [string, string?]> = {
  'Tekne ve iletişim': ['Yacht and contact', 'Nothing in this section is published.'],
  'Temel bilgiler': ['The basics'],
  'Yaşam alanı': ['Accommodation'],
  'Motor ve depolar': ['Engines and tanks'],
  'Bayrak ve belgeler': ['Flag and papers'],
  'Fiyat, KDV ve teslim': ['Price, VAT and handover', 'Commission, net price and VAT details stay with us.'],
  'Donanım': ['Equipment', 'Tick everything she has on board.'],
  'Teknenizi anlatın': ['Tell us about her', 'Short notes are enough. We write the listing.'],
  'Fotoğraflar': ['Photos', 'Once the form is sent, you can share up to 10 photos on WhatsApp: one exterior, the rest saloon, cabins, bathroom, galley, deck and engine room. If possible, choose shots where her name does not show.'],
};
const labels: Record<string, [string, string?]> = {
  tekne: ['Name of the yacht'], sahip: ['Owner or authorized person'], telefon: ['Phone / WhatsApp', 'With country code'], eposta: ['Email'], tersane: ['Shipyard / builder'], marina: ['Home marina or port'],
  kayit: ['Who is she registered to?'], ipotek: ['Any mortgage, lien or arrest on her?'], gorme: ['Good days for a viewing'],
  tip: ['Type of yacht'], bolge: ['Where she is lying', 'e.g. Bodrum'], boy: ['Length'], en: ['Beam'], cekim: ['Draft'], govde: ['Hull material'], yapim: ['Year built'], yenileme: ['Year of last refit'], yenilemeIs: ['What was done in the refit?'],
  kabin: ['Guest cabins'], duzen: ['Cabin layout', 'e.g. 2 masters, 4 doubles'], misafir: ['Guests sleeping on board'], banyo: ['Bathrooms'], murettebat: ['Crew'], murettebatYatak: ['Crew berths'],
  murettebatYer: ['Where does the crew sleep? (choose all that apply)'], murettebatKabin: ['Number of private crew cabins', 'If any'],
  motor: ['Engines', 'Number, make, horsepower'], saat: ['Engine hours', 'For each engine, e.g. 1,250 / 1,300'], jenerator: ['Generators', 'Number, make, kVA'], seyir: ['Cruising speed'], azami: ['Top speed'], yakit: ['Fuel tank'], su: ['Fresh water tank'],
  bayrak: ['Flag'], kullanim: ['Use'], lloyd: ['Does she have a Lloyd’s (class) certificate?'], ce: ['Does she have a CE certificate?'], belge: ['Other valid certificates', 'e.g. commercial license'], ekspertiz: ['Date of the last survey'],
  fiyatTipi: ['How would you like to give the price?'], fiyat: ['Asking price'], komisyon: ['Commission rate'], komisyonDahil: ['Is commission included in the asking price?'], net: ['Net price you want to receive'],
  kdv: ['Does your price include VAT?'], kdvOran: ['VAT rate or amount to be charged', 'As a percentage or in euros'], kdvOdendi: ['Has VAT been paid on her before?'], kdvSart: ['When would VAT be charged?', 'e.g. if the buyer is a Turkish company, a foreign company or an individual; if an invoice is issued'],
  fiyatGoster: ['Show the price in the listing?'], teslim: ['When can the buyer take her?'], teslimNot: ['Handover date or condition', 'e.g. end of October, once the current bookings are over'],
  dSeyir: ['Navigation'], dKonfor: ['Comfort'], dGuverte: ['Deck and water'], dDiger: ['Anything else on board'],
  guclu: ['The three best things a buyer should know'], gecmis: ['How has she been used so far?'], masraf: ['Maintenance or costs coming up'], dahil: ['Included in the sale'], haric: ['Not included in the sale'], foto: ['Your photo preference'],
};
const opts: Record<string, string> = {
  'Şahıs': 'An individual', 'Şirket': 'A company', 'Yok': 'No', 'Var': 'Yes', 'Gulet': 'Gulet', 'Motor yat': 'Motor yacht', 'Yelkenli yat': 'Sailing yacht', 'Diğer': 'Other',
  'Ahşap': 'Wood', 'Lamine ahşap': 'Laminated wood', 'Fiberglas': 'Fiberglass', 'Çelik': 'Steel', 'Alüminyum': 'Aluminum', 'Baş altı': 'Forepeak', 'Özel mürettebat kabini': 'Private crew cabin',
  'Özel': 'Private', 'Ticari kiralama': 'Commercial charter', 'Satış fiyatı ve komisyon': 'Asking price and commission', 'Net fiyat (komisyonsuz)': 'Net price (no commission)', 'Dahil': 'Included', 'Hariç': 'Not included',
  'KDV alınmayacak': 'No VAT will be charged', 'Bilmiyorum': 'I don’t know', 'Evet': 'Yes', 'Hayır': 'No', 'Hayır, “fiyat için sorunuz” yazsın': 'No, show “price on request”', 'Hemen': 'Right away', 'Sezon sonunda': 'At the end of the season', 'Anlaşmaya göre': 'By agreement',
  'Radar': 'Radar', 'Chart plotter': 'Chart plotter', 'Otopilot': 'Autopilot', 'VHF': 'VHF', 'AIS': 'AIS', 'Uydu / internet': 'Satellite / internet', 'Baş pervanesi': 'Bow thruster', 'Stabilizer': 'Stabilizers',
  'Klima': 'Air conditioning', 'Su yapıcı': 'Watermaker', 'Buz makinesi': 'Ice maker', 'Çamaşır makinesi': 'Washing machine', 'Bulaşık makinesi': 'Dishwasher', 'TV': 'TV', 'Müzik sistemi': 'Music system', 'Jakuzi': 'Jacuzzi',
  'Servis botu': 'Tender', 'Jet ski': 'Jet ski', 'Kano': 'Canoe', 'Paddle board': 'Paddleboard', 'Şnorkel takımı': 'Snorkeling gear', 'Tente': 'Awnings', 'Şezlong': 'Sun loungers', 'Yüzme platformu': 'Swim platform',
  'İlanda yayınlansın': 'Publish them in the listing', 'Yalnızca talep edene gönderilsin': 'Send them only to people who ask',
};
const units: Record<string, string> = { metre: 'meters', kişi: 'people', knot: 'knots', litre: 'liters', euro: 'euros', '%': '%' };
const need = <T,>(v: T | undefined, what: string): T => { if (v === undefined) throw new Error(`[owner form] no English text for "${what}"`); return v; };

export interface Field { id: string; label: string; type?: 'num' | 'area' | 'one' | 'many'; opts?: string[]; optLabels?: string[]; req?: boolean; unit?: string; ph?: string; wide?: boolean; input?: string; auto?: string; hidden?: boolean; when?: string }
export interface Section { h: string; p?: string; fields: Field[] }
export const ownerSections = {
  tr: sections as Section[],
  // A new question without an English label stops the build.
  en: (sections as Section[]).map((s) => {
    const [h, p] = need(heads[s.h], s.h);
    return { h, p, fields: s.fields.map((x) => {
      const [label, ph] = need(labels[x.id], x.id);
      return { ...x, label, ph, unit: x.unit && need(units[x.unit], x.unit), optLabels: x.opts?.map((o) => need(opts[o], o)) };
    }) };
  }),
};
