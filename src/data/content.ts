export const destinations = [
  {
    slug: 'turkey', name: 'Turkey', title: 'Where to Sail in Turkey: Bodrum, Göcek, Fethiye & Marmaris',
    lede: 'The Turquoise Coast is where the gulet was born, and it is still the finest place to sail one. Pine-clad mountains tumble into bays so clear you can count the pebbles from the deck.',
    when: 'Late May to mid-October. June and September are the sweet spot: warm water, fewer boats.',
    ports: ['Bodrum', 'Göcek', 'Fethiye', 'Marmaris'],
    highlights: [
      ['Göcek & the Twelve Islands', 'A maze of sheltered coves, ideal for families and first-time charterers. Calm water, short hops, long lunches.'],
      ['Fethiye & the Lycian Coast', 'Butterfly Valley, the sunken city of Kekova and rock-cut tombs above the harbor. History hiding in plain sight.'],
      ['Bodrum Peninsula', 'Chic beach clubs, superb restaurants and easy access to the Greek islands of Kos and Kalymnos.'],
      ['Marmaris & the Bozburun Peninsula', 'Quiet fishing villages, the Hisarönü Gulf and some of the coast’s most secluded anchorages.'],
    ],
  },
  {
    slug: 'greece', name: 'Greek Islands', title: 'Luxury Yacht Charter in the Greek Islands',
    lede: 'From the Dodecanese, a stone’s throw from Bodrum, to the Cyclades and their whitewashed postcard villages, Greece rewards those who arrive by sea.',
    when: 'June to September. The meltemi wind picks up in July and August in the Cyclades, so the Dodecanese is often the smarter choice.',
    ports: ['Kos', 'Rhodes', 'Athens', 'Mykonos'],
    highlights: [
      ['The Dodecanese', 'Kos, Symi, Patmos and Leros: Venetian harbors, quiet coves and an easy one-way route from Turkey.'],
      ['The Cyclades', 'Mykonos, Paros and Santorini, for travelers who want the glamour and the sunsets.'],
      ['Saronic Gulf', 'Hydra and Spetses, a short hop from Athens, car-free and charming.'],
    ],
  },
  {
    slug: 'croatia', name: 'Croatia', title: 'Yacht Charter Croatia: Luxury Crewed Yachts from Split', h1: 'Yacht charter in Croatia',
    desc: 'Luxury yacht charter in Croatia: fully crewed motor sailers and motor yachts from Split to Hvar, Vis, Korčula and Dubrovnik. Shortlist within 24 hours.',
    lede: 'More than a thousand islands, medieval walled towns and some of the clearest water in Europe. Croatia’s Dalmatian coast has become a favorite of the yachting set, and with good reason: short hops, long lunches and a new harbor town every evening.',
    when: 'Late May to early October. July and August are in full swing; June and September offer warm water with room to breathe.',
    ports: ['Split', 'Dubrovnik'],
    highlights: [
      ['Split to Dubrovnik', 'The classic one-way week: Hvar’s harbor buzz, Korčula’s old town, Mljet’s national park and a grand finale beneath Dubrovnik’s walls.'],
      ['Hvar, Vis & the Pakleni Islands', 'Beach clubs by day, hidden coves and Blue Cave excursions for those who prefer the quieter side of the Adriatic.'],
      ['The Kornati Islands', 'A stark, beautiful national park of more than eighty islands, for travelers who like the road less traveled.'],
      ['Why charter here', 'Calm, sheltered waters between the islands, short daily passages, superb seafood and Plavac Mali wines, and a fleet of modern motor sailers built for the Adriatic.'],
    ],
  },
  {
    slug: 'italy', name: 'Italy', title: 'Luxury Yacht Charter in Italy',
    lede: 'The Amalfi Coast, Capri and the emerald waters of Sardinia. Italy is la dolce vita at its most glamorous, and best seen from the deck of a private yacht.',
    when: 'June to September. July and August are the height of the season on the Amalfi Coast and in Sardinia.',
    ports: ['Naples', 'Amalfi Coast', 'Sardinia'],
    highlights: [
      ['The Amalfi Coast & Capri', 'Positano, Amalfi and the Faraglioni rocks off Capri, with lunch at a cliffside trattoria.'],
      ['Sardinia', 'The Costa Smeralda and the La Maddalena archipelago, with some of the clearest water in Europe.'],
    ],
    onRequest: true,
  },
];

export const itineraries = [
  {
    slug: 'gocek-twelve-islands', name: 'Göcek & the Twelve Islands', from: 'Göcek', to: 'Göcek', nights: 7, dest: 'turkey',
    lede: 'Seven nights of calm water, pine-scented coves and long, lazy lunches at anchor. The ideal first charter, and a favorite for families.',
    days: [
      ['Göcek', 'Board in the afternoon, settle in, and drop anchor in a quiet bay for your first dinner under the stars.'],
      ['Yassıca Islands', 'A morning swim in shallow turquoise water, then on to Tersane Island and its old shipyard ruins.'],
      ['Kızılkuyruk & Wall Bay', 'Hike to the ruins above Wall Bay at golden hour, then dinner at a waterfront restaurant reached only by sea.'],
      ['Ölüdeniz & Butterfly Valley', 'Paddleboard into the famous lagoon, or take the tender to Butterfly Valley’s hidden waterfall.'],
      ['Gemiler Island', 'Byzantine churches crown the island. Climb up for the view, swim back down for lunch.'],
      ['Fethiye', 'Optional market morning or a visit to the Lycian rock tombs, then sail back into the islands.'],
      ['Boynuz Bükü', 'A final night in a sheltered cove, with the crew’s farewell dinner on deck.'],
      ['Göcek', 'Breakfast on board and disembark mid-morning.'],
    ],
  },
  {
    slug: 'bodrum-greek-islands', name: 'Bodrum to the Dodecanese', from: 'Bodrum', to: 'Bodrum', nights: 7, dest: 'greece',
    lede: 'Two countries in one week: Bodrum’s polish, then the Greek islands of Kos, Pserimos and Kalymnos. Passport control is handled on board.',
    days: [
      ['Bodrum', 'Embark beneath the Castle of St. Peter and sail to a nearby cove for dinner.'],
      ['Kos', 'Clear Greek customs and stroll the old town’s Hippocrates plane tree and harbor cafés.'],
      ['Pserimos', 'A tiny island with a single village and a long sandy beach. Pure peace and quiet.'],
      ['Kalymnos', 'The sponge-diving island, with dramatic cliffs and excellent seafood tavernas.'],
      ['Leros', 'Italian-era architecture and quiet bays few charterers ever reach.'],
      ['Kos', 'Last Greek lunch, then clear back out.'],
      ['Gümüşlük', 'Sunset dinner in one of Bodrum’s most charming fishing villages.'],
      ['Bodrum', 'Breakfast on board and disembark mid-morning.'],
    ],
  },
  {
    slug: 'fethiye-kekova', name: 'Fethiye to Kekova: The Lycian Coast', from: 'Fethiye', to: 'Kaş / Kekova', nights: 7, dest: 'turkey',
    lede: 'A one-way voyage along the ancient Lycian shore, past sunken cities, castle-topped villages and some of the clearest water in the Mediterranean.',
    days: [
      ['Fethiye', 'Board and sail to Gemiler Island for an evening swim.'],
      ['Ölüdeniz', 'Morning in the lagoon, afternoon at Butterfly Valley.'],
      ['Kalkan', 'A stylish hillside town with rooftop restaurants. Dinner ashore is a must.'],
      ['Kaş', 'Lively, bohemian and the diving capital of the coast.'],
      ['Kekova', 'Glide over the sunken Lycian city and anchor below the castle of Simena.'],
      ['Üçağız', 'A slow day: swim, read, repeat. Optional sea-kayak tour over the ruins.'],
      ['Kaş', 'Final dinner on board as the lights come on across the bay.'],
      ['Kaş', 'Breakfast and disembark. Transfers to Dalaman or Antalya airport can be arranged.'],
    ],
  },
];

export const faqs = [
  ['What does a crewed yacht charter include?', 'Always the whole yacht, a professional crew, linens and towels, and the water toys listed for her. The rest depends on the yacht. On our larger motor yachts and motor sailers an APA covers food, drinks, fuel and port fees. On classic Turkish gulets, fuel for normal cruising and Turkish harbor fees are included, and food and drinks are priced separately or as a package. In Croatia every running cost, fuel included, is billed separately at its own rate. Each yacht page shows her terms, and your written offer spells them out before you sign.'],
  ['What is APA?', 'APA stands for Advance Provisioning Allowance: typically 25 to 35 percent of the charter fee, paid in advance and used for food, drinks, fuel and harbor fees. Your captain keeps a transparent ledger, and any unspent balance is refunded at the end of the trip.'],
  ['How far in advance should we book?', 'For July and August on the most sought-after yachts, nine to twelve months ahead is common. For June and September, three to six months is usually enough. The early bird really does catch the worm here.'],
  ['Can the crew accommodate dietary needs?', 'Absolutely. You fill in a preference sheet before boarding, and the chef plans menus around it, from kosher-style and vegan to gluten-free and children’s favorites.'],
  ['Which airport do we fly into?', 'Dalaman (DLM) for Göcek and Fethiye, Bodrum (BJV) for Bodrum, and Dalaman or Bodrum for Marmaris. Most guests from the Americas connect through Istanbul. Private transfers can be arranged.'],
  ['Is it safe and easy to combine Turkey and Greece?', 'Yes. Your captain handles the paperwork, and many of our guests enjoy two countries in a single week. Check visa requirements for your passport; your broker can point you in the right direction.'],
  ['How do payments work?', 'A deposit (usually 50 percent) secures the yacht once the contract is signed, with the balance and APA due before the charter. Charters are contracted in euros.'],
];

export const reviews = [
  { quote: 'Morning Star had been nothing short of exceptional.', who: 'S.S.', from: 'South Africa', trip: 'Croatia' },
  { quote: 'We are having a fantastic trip.', who: 'K.B.', from: 'United Kingdom', trip: 'Turkey' },
  { quote: 'Thank you for great organization of our vacation.', who: 'Vladimir', from: 'Serbia', trip: 'Turkey' },
];

import { guides, legacyPosts } from './articles';
import { batch2 } from './articles2';
import { batch3 } from './articles3';
import { batch4 } from './articles4';
export { guides };
const newPosts = [
  {
    slug: 'best-time-to-charter-a-yacht-in-turkey', title: 'The Best Time to Charter a Yacht in Turkey', date: '2026-12-01',
    excerpt: 'June or September? Here is how the season really plays out, month by month, and how to pick the week that suits you to a T.',
    body: [
      ['The short answer', 'Late May through mid-October is prime time on the Turquoise Coast. If you want warm water without the crowds, June and September are hard to beat.'],
      ['May and early June', 'The hills are still green, the water is refreshing rather than warm (around 70°F / 21°C), and the bays are blissfully quiet. Ideal for active travelers and those who like hiking ashore.'],
      ['July and August', 'Peak season. The water is bath-warm (around 80°F / 27°C), the beach clubs are buzzing and the best yachts are booked months ahead. Plan early, or be prepared to be flexible.'],
      ['September and early October', 'Many seasoned charterers’ favorite: the sea is at its warmest, the summer crowds have thinned and the light turns golden. September weeks tend to go fast, so do not leave it to the eleventh hour.'],
      ['A word on wind', 'The Göcek and Fethiye area is sheltered and calm. Bodrum and the Greek Dodecanese can be breezier in high summer, when the meltemi blows. Your captain plans around it, so you only ever see the good side.'],
    ],
  },
  {
    slug: 'gulet-or-motor-yacht', title: 'Gulet or Motor Yacht: Which Is Right for You?', date: '2026-11-20',
    excerpt: 'Both are luxurious. They just deliver it differently. A quick, honest guide to choosing between them.',
    body: [
      ['The gulet: space and slow living', 'A luxury gulet is a large wooden motor sailer, typically 30 to 50 meters, with vast sun decks, a shaded dining area aft and a sizeable crew. It favors a slow, savor-every-moment pace: short hops, long swims, three-course dinners at anchor.'],
      ['The motor yacht: speed and range', 'A motor yacht covers in an hour what a gulet covers in three. If you want to see more islands, pop over to Greece for lunch, or squeeze the most out of a shorter trip, it is the clear choice.'],
      ['Groups and families', 'For large families or groups of friends, a gulet usually offers more cabins and deck space per dollar. Motor yachts tend to suit couples and smaller groups who prioritize speed.'],
      ['Our advice', 'Tell your broker how you like to spend a day on vacation. We will steer you toward the yacht that fits like a glove.'],
    ],
  },
];
export const posts = [...newPosts, ...legacyPosts, ...batch2, ...batch3, ...batch4].sort((a: any, b: any) => (a.date < b.date ? 1 : -1));
