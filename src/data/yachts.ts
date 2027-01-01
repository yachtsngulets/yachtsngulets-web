import { pruvaYachts } from './fleet-pruva';
import { ebYachts } from './fleet-eblue';
import { hrYachts } from './fleet-hr';
import { sandaYachts } from './fleet-sanda';
import { barbarosYachts } from './fleet-barbaros';
import { mioYachts } from './fleet-miovento';
import { remziYachts } from './fleet-remzi';
import { ubiYachts } from './fleet-ubibene';
import { albatrosYachts } from './fleet-albatros';
import { ruzannaYachts } from './fleet-ruzanna';
import { libertaYachts } from './fleet-laliberta';
import { caferoglu8Yachts } from './fleet-caferoglu8';
import { ametistYachts } from './fleet-ametist';
import { extraYachts } from './fleet-extra';
// Fleet chosen by the owner (Dec 2026). Specs gathered from the operators' listings.
// null = not stated at source: confirm with the owner/fleet sheet before launch.
// Copy (taglines) is original to this site: do not paste text from other sites (duplicate content).
export type Yacht = {
  slug: string; name: string; type: 'Luxury Gulet' | 'Gulet' | 'Sailing Yacht' | 'Motor Sailer' | 'Motor Yacht' | 'Trawler';
  length: number; built: string | null; guests: number | null; cabins: number | string; crew: number | null;
  price: { eur: number; per: 'week' | 'day' } | null;
  port: string | null; region: 'turkey' | 'greece' | 'croatia';
  cabinPlan?: string; toys?: string[]; amenities?: string[];
  seasons?: [number, number, number]; // owner-confirmed rates: low (May, Oct), mid (Jun, Sep), high (Jul, Aug), same unit as price.per
  weekRates?: [number, number, number, number]; // weekly rates when July and August differ: May/Oct, Jun/Sep, Jul, Aug (shown instead of seasons)
  dateRates?: [seasonEn: string, seasonTr: string, datesEn: string, datesTr: string, eur: number][]; // seasons that change mid-month, same unit as price.per (shown instead of seasons)
  september?: number; // September rate when it differs from June, same unit as price.per: seasons[1] is then June only
  april?: number; // April rate when the owner lists one, same unit as price.per: extra first row in the rate table
  routeFee?: Record<'en' | 'tr', { title: string; text: string }>; // mandatory surcharge for one route: shown by the headline price, inside the rate table and in the FAQ
  turkeyOnly?: boolean; // owner: does not sail to the Greek islands. Shown on her page, and she is left out of Greek islands lists
  tagline: string; featured?: boolean; tone: number;
};
const Y: Yacht[] = [
  { slug: 'meira', name: 'Meira', type: 'Motor Sailer', length: 55, built: null, guests: 12, cabins: 6, crew: null, price: { eur: 112000, per: 'week' }, port: 'Bodrum', region: 'turkey', featured: true,
    tagline: 'Fifty-five meters reserved for just twelve guests. The definition of having room to roam.', tone: 0 },
  { slug: 'oguz-khan', name: 'Oguz Khan', type: 'Motor Sailer', length: 51, built: '2025', guests: 12, cabins: 6, crew: 10, price: { eur: 140000, per: 'week' }, april: 140000, seasons: [140000, 140000, 161000], cabinPlan: '1 master suite, 4 double and 1 twin that converts to a double',
    toys: ['Floating sea pool', 'Water slide', 'Jet skis', 'Seabobs', 'Paddleboards', 'Canoes', 'Tender'],
    amenities: ['Hot tub and bar on the flybridge', 'Saloon with bar, dining table and grand piano', 'Air conditioning throughout', 'Step-free corridor from the swim platform to the cabins', 'Teak sun decks', 'Steel hull, two masts', 'Twin 750 HP engines', 'Cruises at 11 to 14 knots'], port: 'Bodrum', region: 'turkey', featured: true,
    tagline: 'A 51-meter statement yacht from Bodrum, launched in 2025: ten crew, twelve guests and a sea pool off the stern.', tone: 1 },
  { slug: 'all-about-u-2', name: 'All About You 2', type: 'Motor Sailer', length: 49.9, built: '2019', guests: 12, cabins: 6, crew: 10, price: { eur: 175000, per: 'week' }, port: 'Bodrum', region: 'turkey', featured: true,
    tagline: 'Ten crew for twelve guests on a fifty-meter showpiece. The name is no exaggeration.', tone: 2 },
  { slug: 'cruise-to-turkey-king-of-the-sea', name: 'King of The Sea', type: 'Motor Sailer', length: 50, built: '2024', guests: 22, cabins: 10, crew: 10, price: { eur: 70000, per: 'week' }, seasons: [70000, 87500, 94500], cabinPlan: '8 double and 2 triple cabins',
    toys: ['Jet skis', 'Water skis', 'Wakeboard', 'Paddleboards', 'Canoe', 'Tender', 'Snorkeling & fishing gear'],
    amenities: ['Foredeck jacuzzi', 'Flybridge', 'Air conditioning', 'Wi-Fi', 'Teak decks', 'Underwater lights', 'Twin 750 HP engines'], port: 'Marmaris', region: 'turkey',
    tagline: 'Launched in 2024 with ten cabins: a superyacht with room for the whole extended family.', tone: 3 },
  { slug: 'de-love', name: 'De Love', type: 'Motor Sailer', length: 50, built: '2024', guests: 14, cabins: 7, crew: 7, price: { eur: 70000, per: 'week' }, april: 70000, seasons: [70000, 87500, 98000], cabinPlan: '1 master and 6 VIP cabins, all master-size',
    toys: ['Jet skis', 'Seabob', 'Ringo', 'Canoe', 'Paddleboard', 'Snorkeling & fishing gear'],
    amenities: ['24-hour air conditioning', 'Teak decks', 'Outdoor sofa and tables for the whole group', 'Foredeck sun mattresses', 'Underwater lights', 'Twin 750 HP Volvo engines', 'Cruises at 9 to 10 knots'], port: 'Marmaris', region: 'turkey',
    tagline: 'Fifty meters, built in 2024, with seven master-size cabins: fourteen guests, and nobody draws the short straw.', tone: 4 },
  { slug: 'boa-kingdom', name: 'Boa Kingdom', type: 'Motor Sailer', length: 40, built: null, guests: 12, cabins: 5, crew: null, price: { eur: 135000, per: 'week' }, port: 'Bodrum', region: 'turkey',
    tagline: 'Five generous cabins on forty meters, finished to a standard few gulets ever reach.', tone: 5 },
  { slug: 'mare-nostrum', name: 'Mare Nostrum', type: 'Luxury Gulet', length: 43, built: '2008', guests: 12, cabins: 6, crew: 8, price: { eur: 82000, per: 'week' }, port: 'Marmaris', region: 'turkey', cabinPlan: '5 master cabins, 1 twin',
    toys: ['Tender', 'Jet ski', 'Wakeboard', 'Kneeboard', 'Water skis', 'Ringo', 'Banana', 'Canoe', 'Paddleboard', 'Snorkeling & fishing gear'], amenities: ['24-hour air conditioning', 'Twin 725 HP engines'],
    tagline: 'Five master cabins and eight crew: everyone sleeps like royalty, nobody draws the short straw.', tone: 0 },
  { slug: 'la-bella-vita', name: 'La Bella Vita', type: 'Luxury Gulet', length: 47, built: '2010', guests: 12, cabins: 6, crew: 7, price: { eur: 38500, per: 'week' }, port: 'Marmaris', region: 'turkey', cabinPlan: '2 master, 2 double, 1 triple, 1 twin',
    toys: ['Jet ski', 'Wakeboard', 'Water skis', 'Towable ring', 'Canoe', 'Paddleboard', '115 HP tender'], amenities: ['Air conditioning', 'Bar', 'TVs in saloon and cabins', 'Up to 14 knots'],
    tagline: 'Forty-seven meters of la dolce vita, with the pace to cover real distance when you want to.', tone: 1 },
  { slug: 'carpe-diem-v', name: 'Carpe Diem V', type: 'Luxury Gulet', length: 47, built: '2012', guests: 12, cabins: 6, crew: 7, price: { eur: 4500, per: 'day' }, port: 'Bodrum', region: 'turkey', cabinPlan: '2 master, 2 double, 2 twin',
    amenities: ['Air conditioning in every cabin', 'Long alfresco dining table', 'Up to 12 knots'],
    tagline: 'A 47-meter ketch out of Bodrum that lives up to its name: seize the day, then the next one.', tone: 2 },
  { slug: 'esma-sultan', name: 'Esma Sultan', type: 'Luxury Gulet', length: 44, built: '2008 / 2018', guests: 14, cabins: 7, crew: 7, price: { eur: 28000, per: 'week' }, port: 'Bodrum', region: 'turkey', featured: true, cabinPlan: '1 master, 4 VIP doubles, 2 triples',
    toys: ['Jet ski', 'Wakeboard', 'Water skis', 'Kneeboard', 'Windsurf', 'Banana', 'Canoe', 'Paddleboard', 'Tender'], amenities: ['Jacuzzi', 'Flybridge', 'Air conditioning'],
    tagline: 'Seven cabins, a flybridge and a jacuzzi: the go-to choice when two or three families sail together.', tone: 3 },
  { slug: 'babylon', name: 'Babylon', type: 'Luxury Gulet', length: 41, built: '2015 / 2022', guests: 10, cabins: 5, crew: 6, price: { eur: 28000, per: 'week' }, port: 'Bodrum', region: 'turkey', cabinPlan: '1 master, 1 VIP, 3 doubles',
    toys: ['Tender', 'Wakeboard', 'Water skis', 'Ringo', 'Canoe', 'Snorkeling & fishing gear'], amenities: ['Air conditioning', 'Games room', 'Office', 'Teak decks'],
    tagline: 'A 2022 refit, a games room and a quiet office, for guests who need to check in now and then.', tone: 4 },
  { slug: 'queen-of-makri', name: 'Queen of Makri', type: 'Luxury Gulet', length: 40, built: '2020', guests: 12, cabins: 6, crew: 6, price: { eur: 6000, per: 'day' }, port: 'Fethiye', region: 'turkey', featured: true, cabinPlan: '2 master, 3 double, 1 twin',
    toys: ['Sea-Doo', 'Towable ring', 'Banana', 'Canoe', 'Paddleboard', 'Water skis', 'Wakeboard', 'Tender'], amenities: ['Foredeck jacuzzi', 'Flybridge', 'Wi-Fi', 'Automatic gangway'],
    tagline: 'A modern classic from Fethiye with a foredeck jacuzzi made for sunset toasts.', tone: 5 },
  { slug: 'queen-of-salmakis', name: 'Queen of Salmakis', type: 'Luxury Gulet', length: 40, built: '2019', guests: 16, cabins: 8, crew: 6, price: { eur: 38500, per: 'week' }, port: 'Bodrum', region: 'turkey', cabinPlan: '2 master suites, 4 doubles, 2 triples',
    toys: ['Jet ski', 'Windsurf', 'Wakeboard', 'Water skis', 'Paddleboard', 'Canoe', 'Tender'], amenities: ['Jacuzzi', 'Bar', 'Round-the-clock air conditioning'],
    tagline: 'Eight equally spacious cabins mean no one gets the short end of the stick.', tone: 0 },
  { slug: 'good-life', name: 'Good Life', type: 'Luxury Gulet', length: 39, built: '2019 / 2021', guests: 10, cabins: 5, crew: null, price: { eur: 52500, per: 'week' }, port: 'Rhodes', region: 'greece', cabinPlan: '1 master, 2 VIP, 2 double',
    toys: ['Jet skis', 'Seabobs', 'Paddleboards', 'Water skis', 'Ringos', 'Banana'], amenities: ['Deck jacuzzi', 'Air conditioning'],
    tagline: 'Based in Rhodes for the Dodecanese: Symi, Patmos and Halki are right on your doorstep.', tone: 1 },
  { slug: 'bella-mare', name: 'Bella Mare', type: 'Luxury Gulet', length: 38, built: null, guests: 12, cabins: 6, crew: 6, price: { eur: 35000, per: 'week' }, port: 'Bodrum', region: 'turkey', cabinPlan: '2 master, 4 double',
    amenities: ['Air conditioning', 'Shaded aft deck', 'Large bow sun area'],
    tagline: 'Two master cabins and a sun-drenched bow, a natural fit for two couples and their families.', tone: 2 },
  { slug: 'canaria', name: 'Canaria', type: 'Luxury Gulet', length: 37, built: '2013', guests: 14, cabins: 6, crew: 6, price: { eur: 35000, per: 'week' }, port: 'Bodrum', region: 'turkey', cabinPlan: '1 master, 1 VIP, 2 double, 2 triple',
    amenities: ['24-hour air conditioning', 'Teak decks', 'Shaded aft dining'],
    tagline: 'A Bodrum ketch with flexible cabins, ideal for families traveling with teenagers.', tone: 3 },
  { slug: 'kaptan-kadir', name: 'Kaptan Kadir', type: 'Luxury Gulet', length: 37, built: '2004 / 2009', guests: 12, cabins: 6, crew: 5, price: { eur: 52000, per: 'week' }, port: 'Marmaris', region: 'turkey', cabinPlan: '5 master cabins, 1 twin',
    toys: ['Tender', 'Jet ski', 'Wakeboard', 'Kneeboard', 'Water skis', 'Ringo', 'Canoes', 'Paddleboard'], amenities: ['24-hour air conditioning'],
    tagline: 'Five master cabins out of Marmaris: an even playing field for every couple aboard.', tone: 4 },
  { slug: 'lycian-queen-gulet', name: 'Lycian Queen', type: 'Luxury Gulet', length: 37, built: '2015', guests: 16, cabins: 8, crew: 6, price: { eur: 29995, per: 'week' }, port: 'Fethiye', region: 'turkey', cabinPlan: '2 master suites, 4 doubles, 2 triples',
    toys: ['Water skis', 'Wakeboard', 'Windsurf', 'Paddleboards', 'Kayaks', '5.2 m tender'], amenities: ['Full air conditioning', 'Satellite TV', 'Watermaker', 'Ice maker'],
    tagline: 'Eight cabins on the Lycian Coast, the gulet our team turns to for larger celebrations.', tone: 5 },
  { slug: 'luce-del-mare-gulet', name: 'Luce Del Mare', type: 'Luxury Gulet', length: 37, built: '2013 / 2018', guests: 12, cabins: 5, crew: 5, price: { eur: 20300, per: 'week' }, port: 'Fethiye', region: 'turkey', cabinPlan: '1 master, 2 double, 2 twin',
    toys: ['Jet ski', 'Seabob', 'Wakeboard', 'Water skis', 'Monoski', 'Banana', 'Paddleboard', 'Canoe'], amenities: ['Flybridge', 'Air conditioning'],
    tagline: 'A Seabob, a jet ski and a flybridge: a playground for active families on the Lycian Coast.', tone: 0 },
  { slug: 'dolce-mare', name: 'Dolce Mare', type: 'Luxury Gulet', length: 36, built: '2011', guests: 12, cabins: 6, crew: 6, price: { eur: 4000, per: 'day' }, port: 'Bodrum', region: 'turkey', cabinPlan: '2 master, 2 double, 2 twin',
    toys: ['Jet ski', 'Wakeboard', 'Water skis', 'Paddleboard', 'Canoe', 'Tender'], amenities: ['Jacuzzi', 'Outdoor cinema setup', 'Wi-Fi'],
    tagline: 'Movie nights under the stars and a jacuzzi on deck. Sweet, as the name promises.', tone: 1 },
  { slug: 'kaptan-mehmet-bugra', name: 'Kaptan Mehmet Bugra', type: 'Luxury Gulet', length: 34, built: null, guests: 18, cabins: 8, crew: 7, price: { eur: 25200, per: 'week' }, port: 'Marmaris', region: 'turkey', cabinPlan: '2 master, 4 double, 2 triple',
    amenities: ['Air conditioning', 'Daily housekeeping'],
    tagline: 'Room for eighteen and a crew our past guests still write home about.', tone: 2 },
  { slug: 'omnia', name: 'Omnia', type: 'Motor Sailer', length: 46, built: '2017', guests: 12, cabins: 6, crew: 10, price: { eur: 15575, per: 'day' }, port: 'Split', region: 'croatia', featured: true,
    toys: ['Tender', '2 Sea-Doo Sparks', '2 Seabobs', 'Paddleboards', 'Kayak', 'Wakeboard', 'Water skis'], amenities: ['Finnish sauna', 'Jacuzzi', 'Massage table', 'Yoga & fitness gear', 'Outdoor bar'],
    tagline: 'A sauna, a massage table and a crew of ten. Think floating wellness retreat on the Dalmatian coast.', tone: 3 },
  { slug: 'son-de-mar', name: 'Son de Mar', type: 'Motor Sailer', length: 45, built: '2019', guests: 12, cabins: 6, crew: 8, price: { eur: 10714, per: 'day' }, port: 'Split', region: 'croatia',
    toys: ['8 m tender', 'Jet ski', '2 Seabobs', 'Paddleboards', 'Kayak', 'Wakeboard', 'Water skis'], amenities: ['Jacuzzi', 'Beach club', 'Outdoor bar', 'Wi-Fi'],
    tagline: 'A beach club at the stern and a jacuzzi on top: Croatia’s islands at your fingertips.', tone: 4 },
  { slug: 'love-story', name: 'Love Story', type: 'Motor Sailer', length: 44, built: '2021', guests: 12, cabins: 6, crew: 8, price: { eur: 80000, per: 'week' }, port: 'Split', region: 'croatia',
    tagline: 'Built in 2021 for twelve guests and eight crew, a natural for honeymoons and anniversaries alike.', tone: 5 },
  { slug: 'rara-avis', name: 'Rara Avis', type: 'Motor Sailer', length: 37, built: null, guests: 12, cabins: 6, crew: null, price: { eur: 80000, per: 'week' }, port: 'Split', region: 'croatia',
    tagline: 'A rare bird indeed, cruising the Dalmatian islands from Split.', tone: 0 },
  { slug: 'navilux', name: 'Navilux', type: 'Motor Sailer', length: 37, built: null, guests: 12, cabins: 6, crew: null, price: null, port: 'Split', region: 'croatia',
    tagline: 'Six cabins and a Split base, perfectly placed for Hvar, Vis and Korčula.', tone: 1 },
  { slug: 'cataleya', name: 'Cataleya', type: 'Motor Sailer', length: 34.5, built: null, guests: 21, cabins: 9, crew: null, price: { eur: 27500, per: 'week' }, port: 'Split', region: 'croatia',
    tagline: 'Nine cabins for up to twenty-one: Croatia’s answer for big birthdays and company retreats.', tone: 2 },
  { slug: 'morning-star', name: 'Morning Star', type: 'Motor Sailer', length: 27, built: null, guests: 12, cabins: 6, crew: null, price: { eur: 25000, per: 'week' }, port: 'Split', region: 'croatia',
    tagline: 'Small in size, big on heart. Past guests called their week aboard nothing short of exceptional.', tone: 3 },
  { slug: 'oriy', name: 'Oriy', type: 'Motor Yacht', length: 50, built: null, guests: 12, cabins: 6, crew: null, price: { eur: 240000, per: 'week' }, port: 'Split', region: 'croatia', featured: true,
    tagline: 'The crown jewel of our Adriatic collection. If you have to ask, it is probably not for you.', tone: 4 },
  { slug: 'maia', name: 'Maia', type: 'Motor Yacht', length: 53.1, built: '2025', guests: 12, cabins: 6, crew: 10, price: { eur: 130000, per: 'week' }, port: 'Split', region: 'croatia', featured: true, cabinPlan: '1 master suite, 2 VIP, 3 doubles (convertible to twins)',
    toys: ['6.5 m tender', '2 jet skis', '2 Seabob F9S', '2 e-foils', 'Inflatable waterslide', 'Paddleboards', 'Kayaks'], amenities: ['Steel hull, teak decks', 'Wide swim platform', 'Cruises at 11 knots'],
    tagline: 'Delivered in 2025, fifty-three meters, e-foils and a waterslide. Brand new and second to none.', tone: 5 },
  { slug: 'acapella', name: 'Acapella', type: 'Motor Yacht', length: 49, built: '2021', guests: 12, cabins: 5, crew: 9, price: { eur: 12572, per: 'day' }, port: 'Split', region: 'croatia', cabinPlan: '3 master, 2 triple',
    toys: ['11 m SuperRib tender', '2 Seabobs', 'Paddleboards', 'Wakeboard', 'Water skis'], amenities: ['Upper-deck jacuzzi', 'King-size beds', 'Cruises at 12 knots'],
    tagline: 'Three master cabins and an eleven-meter chase boat: the islands are yours to command.', tone: 0 },
  { slug: 'ariela', name: 'Ariela', type: 'Motor Yacht', length: 40, built: '2004', guests: 12, cabins: 6, crew: 7, price: { eur: 115000, per: 'week' }, port: 'Marmaris', region: 'turkey',
    tagline: 'Forty meters of motor yacht with seven crew, ready to island-hop at a moment’s notice.', tone: 1 },
  { slug: 'deep-water', name: 'Deep Water', type: 'Motor Yacht', length: 39.2, built: '2022', guests: 12, cabins: 6, crew: 7, price: { eur: 77000, per: 'week' }, april: 77000, seasons: [77000, 91000, 91000], port: 'Marmaris', region: 'turkey', cabinPlan: '2 master, 3 double, 1 twin',
    toys: ['Jet ski', 'Seabob', '2 sea scooters', 'Water slide', 'Wakeboard', 'Water skis', '2 Canoes', '2 Paddleboards'], amenities: ['24-hour air conditioning', 'Flybridge', 'Shaded aft deck with a dining table for the whole group', 'Underwater lights', 'Twin 650 HP MAN engines'],
    tagline: 'A 2022 motor yacht with a water slide off the side. Kids of every age will be over the moon.', tone: 2 },
  { slug: 'go', name: 'GO', type: 'Motor Yacht', length: 35, built: '2022', guests: 10, cabins: 5, crew: 5, price: { eur: 65100, per: 'week' }, port: 'Bodrum', region: 'turkey',
    tagline: 'True to its name: a 2022 motor yacht that makes Bodrum-to-Greece for lunch a breeze.', tone: 3 },
  { slug: 'sanref-falcon-115', name: 'Sanref Falcon 115', type: 'Motor Yacht', length: 35, built: '2008', guests: 12, cabins: 5, crew: 5, price: { eur: 42000, per: 'week' }, port: 'Bodrum', region: 'turkey',
    tagline: 'Speed to burn and room for twelve, out of Bodrum.', tone: 4 },
  { slug: 'rem', name: 'REM', type: 'Motor Yacht', length: 34, built: '2015', guests: 10, cabins: 5, crew: 6, price: null, port: 'Marmaris', region: 'turkey',
    tagline: 'A 34-meter motor yacht with five cabins and a crew of six, based in Marmaris.', tone: 5 },
  { slug: 'archsea', name: 'Archsea', type: 'Motor Yacht', length: 31, built: '2014 / 2020', guests: 9, cabins: 5, crew: 6, price: { eur: 35000, per: 'week' }, seasons: [35000, 46200, 53900], cabinPlan: '1 main-deck master suite, 1 VIP double, 2 twin and 1 single',
    toys: ['6 m tender (150 HP)', '4.6 m tender (80 HP)', 'Jet ski', 'Water skis', 'Wakeboard', 'Paddleboards', 'Ringo', 'Snorkeling gear'],
    amenities: ['Five-person jacuzzi on the flybridge', 'Grill bar', 'Electric awning', 'TV in every cabin', 'Bose sound system and home theater', 'Air conditioning throughout', 'Watermaker', 'Wi-Fi in Turkish waters', 'Cruises at 10 knots'], port: 'Bodrum', region: 'turkey',
    tagline: 'A main-deck master suite, a jacuzzi on the flybridge and six crew for nine guests, out of Bodrum.', tone: 0 },
  { slug: 'tanway', name: 'TanWay', type: 'Motor Yacht', length: 26, built: null, guests: 9, cabins: 4, crew: null, price: { eur: 21000, per: 'week' }, port: 'Marmaris', region: 'turkey',
    tagline: 'Nimble and private, the easiest way to treat a small family to a week of island-hopping.', tone: 1 },
];
// Owner-supplied corrections on top of the generated list (Pruva 2027 calendar, Dec 2026).
const fix: Record<string, Partial<Yacht>> = { gazella: { price: { eur: 2000, per: 'day' } },
  smyrna: { price: { eur: 2000, per: 'day' }, seasons: [2000, 2500, 3200] }, // owner, 2026-12-16
  // Golden Yachting 2027 booking chart (owner says its data is current)
  'golden-life': { length: 21, price: { eur: 1000, per: 'day' }, seasons: [1000, 1300, 1500] },
  // Ece Yachting 2027 list (owner, 2026-12-17): seasons May/Oct, Jun/Sep, Jul/Aug.
  'tersane-8': { seasons: [34000, 38000, 42000] }, 'grand-admiral': { seasons: [38000, 42000, 46000] }, elena: { seasons: [1350, 1500, 1650] },
  // Mirya fleet sheet 2027 (owner, 2026-12-23). Prenses Esila and Bugce keep their day price; the table shows the sheet's weekly rates.
  'kaptan-mehmet-bugra': { seasons: [25200, 35000, 49000] },
  // Prenses Esila: Turkish waters only this season (owner, 2026-12-28).
  'prenses-esila': { weekRates: [17500, 21000, 28000, 30100], turkeyOnly: true }, 'prenses-bugce': { weekRates: [17500, 21000, 28000, 30100] },
  // Belleza Del Mar: operator's technical sheet + 2027 price chart, guletpoint.com/chart (owner, 2026-12-26).
  'belleza-del-mar': { length: 24, built: '2026', price: { eur: 14000, per: 'week' }, seasons: [14000, 17500, 21000],
    toys: ['Canoe', 'Paddleboard', 'Inflatable water toys', 'Snorkeling & fishing gear', 'Board and card games', 'Water skis, wakeboard and ringo at extra cost'],
    amenities: ['Air conditioning up to 8 hours a day', 'Shaded aft deck with a dining table for the whole group', 'Bow seating area', 'Wi-Fi', 'Bluetooth music system', 'Satellite smart TV', 'Watermaker', 'Solar panels', 'Coffee machines and ice maker', 'Hair dryer', 'Laundry and iron', '450 HP engine'],
    tagline: 'A varnished wooden gulet from Marmaris with six cabins, two of them masters, and one long table on the aft deck where all twelve of you fit.' },
  // Maske 5: 2027 rates from ebluecruise.com/all-boats/maske-5, shown per day; June and September €2,750 a day (owner, 2026-12-26); specs and port from goldenyachting.com/tr/tekneler/gulet-maske-8.
  'maske-5': { price: { eur: 2000, per: 'day' }, seasons: [2000, 2750, 3500], port: 'Fethiye', cabinPlan: '1 master, 4 double and 1 bunk cabin, all en-suite',
    toys: ['Tender (75 HP)', 'Water skis', 'Ringo', 'Canoe', 'Paddleboard', 'Snorkeling & fishing gear', 'Board and card games'],
    amenities: ['Air conditioning with no daily limit', 'TV in every cabin', 'Flybridge with loungers and sofas', 'Teak decks', 'Shaded aft deck with a dining table for the whole group', 'Foredeck sun mattresses', 'Swim platform', 'Internet in Turkish waters', 'Wine cooler', 'Coffee machine and ice maker', 'Hair dryer', 'Twin 280 HP Iveco engines'],
    tagline: 'A crisp white 2021 gulet from Fethiye with a big flybridge, six en-suite cabins and air conditioning you can leave on all night.' },
  // Mehmet Ayaz: day rates from eceyachting.com/mehmetayaz.yat; the Kekova fuel supplement is from the owner (2026-12-26).
  'mehmet-ayaz': { crew: 4, price: { eur: 1500, per: 'day' }, april: 1500, seasons: [1900, 2000, 2500],
    routeFee: {
      en: { title: 'Kekova route: + €1,000', text: 'A mandatory extra fuel charge of €1,000 per trip is added to the charter rate for cruises to Kekova.' },
      tr: { title: 'Kekova rotası: + €1.000', text: 'Kekova rotasında kira fiyatına tur başına €1.000 ekstra yakıt ücreti eklenir. Bu ücret zorunludur.' },
    } },
  // Eagle Eyes: 2027 day rates from deyachting.net/tr/detail/eagle-eyes-gulet (owner, 2026-12-27).
  'eagle-eyes': { price: { eur: 1500, per: 'day' }, seasons: [1500, 1800, 2200], september: 1900 },
  // Large-group yachts: 2027 weekly rates from the owner's ebluecruise.com pages (2026-12-28).
  'elara-1': { april: 28500, seasons: [28500, 35000, 40000] }, 'love-boat': { april: 28500, seasons: [28500, 37500, 42000] },
  // Boreas: 2027 day rates from the operator's booking chart, chart.barbarosyachting.com/boreas (owner, 2026-12-28).
  boreas: { price: { eur: 5500, per: 'day' }, april: 5500, seasons: [5500, 6000, 7000] },
  // Caferoglu 7: day rates from goldenyachting.com/tr/tekneler/caferoglu-7-gulet (owner, 2026-12-28).
  'caferoglu-7': { price: { eur: 2000, per: 'day' }, seasons: [2000, 2400, 3150], september: 2500 },
  // Queen of RTT: 2027 rates from the owner (2026-12-29), fuel included, VAT extra.
  'queen-of-rtt': { price: { eur: 3500, per: 'day' }, seasons: [3500, 4750, 5500] },
  // Golden Story: rates, specs and equipment checked against goldenyachting.com/en/yachts/golden-story (owner's link, 2026-12-29); refit year from the owner.
  'golden-story': { built: '2014 / 2026', price: { eur: 1400, per: 'day' }, seasons: [1400, 1750, 2250], cabinPlan: '4 double cabins, all en-suite',
    toys: ['Tender', 'Paddleboard', 'Canoe', 'Snorkeling & fishing gear'],
    amenities: ['Air conditioning in every cabin', 'TV', 'Wi-Fi', 'Flybridge with a dining table and sun mattresses', 'Teak decks', 'Shaded aft deck with a dining table for the whole group', 'Foredeck sun mattresses', 'Swim platform', 'Deck shower', 'Wine cooler', 'Coffee machine and ice maker', 'Barbecue', 'Solar panels', '5.8 m beam', 'Twin 450 HP engines'],
    tagline: 'A navy-hulled trawler from Bodrum with four en-suite double cabins and a flybridge made for long dinners.' },
};
export const yachts = [...Y, ...[...pruvaYachts, ...ebYachts, ...hrYachts, ...sandaYachts, ...barbarosYachts, ...mioYachts, ...remziYachts, ...ubiYachts, ...albatrosYachts, ...ruzannaYachts, ...libertaYachts, ...ametistYachts, ...caferoglu8Yachts, ...extraYachts].sort((a, b) => b.length - a.length)].map((y) => (fix[y.slug] ? { ...y, ...fix[y.slug] } : y));
export const ft = (m: number) => Math.round(m * 3.28084);
export const weekly = (y: Yacht) => (y.price ? (y.price.per === 'week' ? y.price.eur : y.price.eur * 7) : null);
export const regionName = { turkey: 'Turkey', greece: 'Greek Islands', croatia: 'Croatia' } as const;
// /boat-category/luxury-yachts/ (owner's list, 2026-12-18; Ubi Bene added by the owner 2026-12-23): Oriy first, then longest first.
const luxuryFirst = 'oriy';
export const luxurySlugs = ['oriy', 'meira', 'oguz-khan', 'boa-kingdom', 'all-about-u-2', 'cruise-to-turkey-king-of-the-sea', 'de-love', 'esma-sultan', 'queen-of-makri', 'good-life', 'canaria', 'dolce-mare', 'omnia', 'son-de-mar', 'love-story', 'rara-avis', 'navilux', 'maia', 'acapella', 'north-wind', 'son-of-wind', 'long-island', 'ubi-bene'];
export const luxuryYachts = yachts.filter((y) => luxurySlugs.includes(y.slug))
  .sort((a, b) => (a.slug === luxuryFirst ? -1 : b.slug === luxuryFirst ? 1 : b.length - a.length));
// The gulet category leaves out the yachts listed as luxury yachts.
export const inGuletCategory = (y: Yacht) => ['Luxury Gulet', 'Gulet', 'Motor Sailer'].includes(y.type) && !luxurySlugs.includes(y.slug);
// Owner (2026-12-18): Maia and Acapella stay on the luxury page only, not on the motor yacht category.
export const notMotorPage = ['maia', 'acapella'];
