import { routeById, routePath } from './routes';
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

// Featured itineraries (home page, destination pages, yacht pages). All 37 routes live in ./routes.
const featured = ['gocek-round', 'bodrum-north-dodecanese', 'gocek-to-kekova', 'bodrum-gokova', 'marmaris-south-dodecanese', 'split-to-dubrovnik'];
export const itineraries = featured.map((id) => {
  const r = routeById(id)!;
  return { slug: r.id, url: routePath(r), trUrl: routePath(r, 'tr'), name: r.name[0], from: r.from[0], to: r.to[0], nights: 7, dest: r.region, lede: r.lede[0], days: r.days.map((d) => [d[1], d[3]] as [string, string]) };
}).filter((r, i) => i < 3 || r.dest !== 'turkey');

export const faqs = [
  ['What does a crewed yacht charter include?', 'Always the whole yacht, a professional crew, linens and towels, and the water toys listed for her. The rest depends on the yacht. On our larger motor yachts and motor sailers an APA covers food, drinks, fuel and port fees. On classic Turkish gulets, fuel for normal cruising and Turkish harbor fees are included, and food and drinks are priced separately or as a package. In Croatia every running cost, fuel included, is billed separately at its own rate. Each yacht page shows her terms, and your written offer spells them out before you sign.'],
  ['What is APA?', 'APA stands for Advance Provisioning Allowance: typically 25 to 35 percent of the charter fee, paid in advance and used for food, drinks, fuel and harbor fees. Your captain keeps a transparent ledger, and any unspent balance is refunded at the end of the trip.'],
  ['How far in advance should we book?', 'For July and August on the most sought-after yachts, nine to twelve months ahead is common. For June and September, three to six months is usually enough. The early bird really does catch the worm here.'],
  ['Can the crew accommodate dietary needs?', 'Absolutely. You fill in a preference sheet before boarding, and the chef plans menus around it, from kosher-style and vegan to gluten-free and children’s favorites.'],
  ['Which airport do we fly into?', 'Dalaman (DLM) for Göcek and Fethiye, Bodrum (BJV) for Bodrum, and Dalaman or Bodrum for Marmaris. Most guests from the Americas connect through Istanbul. Private transfers can be arranged.'],
  ['Is it safe and easy to combine Turkey and Greece?', 'Yes. Your captain handles the paperwork, and many of our guests enjoy two countries in a single week. Check visa requirements for your passport; your broker can point you in the right direction.'],
  ['How do payments work?', 'A deposit (usually 50 percent) secures the yacht once the contract is signed, with the balance and APA due before the charter. Charters are contracted in euros.'],
];

// Real guest words (old yachtsngulets site, ebluecruise.com/testimonials, miryaguletcharter.com/gulet-tour-reviews/; user OK'd using all, 2026-12-17).
// Quotes are verbatim. `slug` links the yacht page when the yacht is in our fleet.
export type Review = { quote: string; who: string; from?: string; trip: 'Turkey' | 'Croatia' | 'Greece'; yacht?: string; slug?: string; home?: boolean };
export const reviews: Review[] = [
  { quote: 'Our Bella Mare gulet experience was truly memorable. The boat was charming, spotless, and very comfortable. The crew went out of their way to be friendly and helpful.', who: 'Mrs. Galina', from: 'Russia', trip: 'Turkey', yacht: 'Bella Mare', slug: 'bella-mare', home: true },
  { quote: 'We absolutely loved our trip! The boat was fantastic, the crew were so lovely and we loved Croatia. It couldn’t have been a nicer holiday. We are hoping to book again next year.', who: 'K.W.', from: 'Australia', trip: 'Croatia', yacht: 'Blue Eyes', home: true },
  { quote: 'The 4* gulet was overall excellent, food was wonderful. The change of sheets during the week was very pleasing. The crew was excellent and responsible in large measure for the enjoyment we experienced.', who: 'A.H.', from: 'Australia', trip: 'Turkey', yacht: 'Kaptan Mehmet Bugra', slug: 'kaptan-mehmet-bugra', home: true },
  { quote: 'We had an amazing gulet vacation with Mirya Yachting this year! Thank you so much, Broker Baris, for your professional service and kind support. We’ll definitely book another yacht again in 2026!', who: 'Özgür Ö.', trip: 'Turkey', home: true },
  { quote: 'We have had the most wonderful week on The Queen of Karia. The crew have been brilliant and the food excellent. All in all a very successful holiday and we are sad to leave the boat.', who: 'Victoria', from: 'UK', trip: 'Turkey', yacht: 'Queen of Karia', home: true },
  { quote: 'The boat is stunning and exceeded our expectations, the crew are lovely and the itinerary is perfect! What more could we ask?! Thank you for setting everything up.', who: 'Ian', from: 'UK', trip: 'Croatia', yacht: 'Carpe Diem 7', home: true },
  { quote: 'The boat was very comfortable, but even more important the crew were pleasant and professional. Thank you for the jet ski — water toys make a big difference when you travel with children!', who: 'V.B.', from: 'Italy', trip: 'Turkey', yacht: 'Kaptan Mehmet Bugra', slug: 'kaptan-mehmet-bugra' },
  { quote: 'We had a great experience overall. The gulet was amazing, the crew incredibly nice and willing, and the food great. Cruising Turkey is unique. We loved our first visit and the trip with Prenses Bugce.', who: 'Guest', trip: 'Turkey', yacht: 'Prenses Bugce', slug: 'prenses-bugce' },
  { quote: 'The head chef was fantastic and very accommodating, adapting the menu to preferences and dietary needs. The itinerary revealed stunning coastal scenery and calm bays. A few minor organizational details could be smoother, but the week stayed enjoyable overall.', who: 'Guest', trip: 'Turkey', yacht: 'Bella Mare', slug: 'bella-mare' },
  { quote: 'Everything is perfect, also the captain and the crew are very nice and professional… the boat is very beautiful and in perfect condition.', who: 'C.B.', from: 'Germany', trip: 'Croatia', yacht: 'Angelica' },
  { quote: 'Morning Star had been nothing short of exceptional.', who: 'S.S.', from: 'South Africa', trip: 'Croatia', yacht: 'Morning Star', slug: 'morning-star' },
  { quote: 'We are having a fantastic trip.', who: 'K.B.', from: 'United Kingdom', trip: 'Turkey' },
  { quote: 'Thank you for great organization of our vacation.', who: 'Vladimir', from: 'Serbia', trip: 'Turkey' },
];

import { guides as rawGuides, legacyPosts } from './articles';
import { interlink } from './interlink';
import { travelBatch } from './articles-travel';
import { batch2 } from './articles2';
import { batch3 } from './articles3';
import { batch4 } from './articles4';
import { batch5 } from './articles5';
import { batch6 } from './articles6';
import { groupBatch } from './articles-groups';
import { saleBatch } from './articles-sale';
import { sellBatch } from './articles-sell';
export const guides = rawGuides.map(interlink);
const newPosts = [
  ...travelBatch,
  ...groupBatch,
  ...saleBatch,
  ...sellBatch,
  {
    slug: 'best-time-to-charter-a-yacht-in-turkey', title: 'The Best Time to Charter a Yacht in Turkey', date: '2026-12-01',
    excerpt: 'June or September? Here is how the season really plays out, month by month, and how to pick the week that suits you to a T.',
    body: [
      ['The short answer', 'Late May through mid-October is prime time on the Turquoise Coast. If you want warm water without the crowds, June and September are hard to beat. July and August bring the hottest weather, the warmest sea and the liveliest harbors, while May and October reward those who prefer quiet bays and gentler prices. Here is how the season really plays out, month by month, so you can pick the week that suits you to a T.'],
      ['May', 'The season opens. The hills are still green, wildflowers line the paths, and the bays are blissfully quiet. Air temperatures are pleasant, in the mid to high 70s°F (around 24 to 26°C), and the water is refreshing rather than warm, around 68 to 70°F (20 to 21°C). Ideal for active travelers, walkers and anyone who prefers exploring ruins to lying in the sun. Rates are among the lowest of the year.'],
      ['June', 'Many seasoned charterers’ favorite month. Long days, warm sea (around 75°F, 24°C), settled weather and quieter anchorages than in high summer. Early June is still relatively calm; by late June, the summer season is in full swing. A superb choice for families whose school year ends early.'],
      ['July and August', 'Peak season. The water is bath-warm, around 80°F (26 to 28°C), the beach clubs are buzzing and the harbor towns are lively late into the night. Air temperatures often reach the 90s°F (32 to 35°C), so midday is for swimming and siestas. The best yachts are booked months ahead, so plan early or be prepared to be flexible. The summer meltemi wind blows in the Aegean, so captains favor sheltered bays in the afternoons.'],
      ['September', 'For many, the best month of all: the sea is at its warmest, often 77 to 79°F (25 to 26°C), the summer crowds have thinned and the light turns golden. September weeks tend to go fast, so do not leave it to the eleventh hour. Read [why choose September or October](/choose-september-october-gulet-cruising/).'],
      ['October', 'The season winds down. Days are warm and sunny, evenings cooler, and the sea still pleasant for swimming, especially early in the month. Some seasonal restaurants close later in the month, and there is a slightly higher chance of a rainy day. Most yachts sail until mid or late October, at some of the best rates of the year.'],
      ['A word on wind', 'The Göcek and Fethiye area is sheltered and calm all season. Bodrum and the Greek Dodecanese can be breezier in high summer, when the meltemi blows. Your captain plans around it, so you only ever see the good side. Read about [the meltemi winds](/meltemi-winds/).'],
      ['Which month is best for a family holiday?', 'June and early July, or late August and early September, combine warm water with school holidays in most countries. For young children, choose the sheltered bays of [Göcek and Fethiye](/blue-cruise-gocek/). See [the best places for a family yacht charter](/best-places-visit-private-yacht-charter-families-kids/).'],
      ['Which month is best value?', 'May, early June, late September and October. Availability on the finest yachts, such as [Esma Sultan](/boats/esma-sultan/), [Queen of Makri](/boats/queen-of-makri/) or [Oguz Khan](/boats/oguz-khan/), is also much better outside July and August. See [what a charter costs](/how-much-does-it-cost-to-charter-a-yacht-in-turkey/).'],
      ['Which month is best for the Greek islands?', 'June and September, when the meltemi is gentler and the islands quieter. See [the closest Greek islands to Turkey](/the-closest-greek-islands-to-turkey-your-gateway-to-paradise/).'],
      ['Our favorite weeks', 'If we had to choose, the second half of June and the first half of September: warm sea, long days and quieter bays.'],
      ['Book your week', 'Whether you are planning a summer holiday or an autumn vacation, [tell us your preferred dates](/request-a-quote/), and we will suggest the weeks and yachts that suit you best. Read [how long the charter season lasts](/how-long-is-a-yacht-charter-season/) in Greece and Croatia too.'],
    ],
  },
  {
    slug: 'gulet-or-motor-yacht', title: 'Gulet or Motor Yacht: Which Is Right for You?', date: '2026-11-20',
    excerpt: 'Both are luxurious. They just deliver it differently. A quick, honest guide to choosing between them.',
    body: [
      ['Two kinds of luxury', 'Both are luxurious. They just deliver it differently. A gulet is about space, slow living and the romance of a wooden yacht; a motor yacht is about speed, range and contemporary design. Which is right for you depends on your group, your pace and where you want to go. Here is a quick, honest guide.'],
      ['The gulet: space and slow living', 'A luxury gulet is a large wooden motor sailer, typically 30 to 50 meters, with vast sun decks, a shaded dining area aft and a sizeable crew. It favors a slow, savor-every-moment pace: short hops, long swims, three-course dinners at anchor. Gulets are built in the yards of Bodrum and Bozburun, and each has its own character. Read about [what makes Turkish gulets different](/why-turkish-gulets-different-than-all-others/).'],
      ['The motor yacht: speed and range', 'A motor yacht covers in an hour what a gulet covers in three. If you want to see more islands, pop over to Greece for lunch, or squeeze the most out of a shorter trip, it is the clear choice. Motor yachts tend to have a sleek, modern interior, a flybridge with sweeping views and fast tenders and toys. See our [motor yachts](/boat-category/motor-yachts/), such as [Deep Water](/boats/deep-water/) and [Ariela](/boats/ariela/) in Marmaris.'],
      ['The motor sailer: the best of both', 'At the top end, motor sailers such as [Oguz Khan](/boats/oguz-khan/), [Meira](/boats/meira/) and [All About You 2](/boats/all-about-u-2/) combine the deck space and classic lines of a gulet with superyacht finish, more power and larger crews. They are the flagships of the Turkish fleet.'],
      ['Groups and families', 'For large families or groups of friends, a gulet usually offers more cabins and deck space per dollar. A seven- or eight-cabin gulet such as [Esma Sultan](/boats/esma-sultan/) or [Lycian Queen](/boats/lycian-queen-gulet/) sleeps up to fourteen or sixteen. Motor yachts tend to suit couples and smaller groups who prioritize speed.'],
      ['How do costs compare?', 'Most Turkish gulets are chartered on gulet terms, with fuel and harbor fees included. Motor yachts burn more fuel and are usually chartered on APA terms, with running costs paid from an advance. See [what a charter costs](/how-much-does-it-cost-to-charter-a-yacht-in-turkey/).'],
      ['Which is better for seasickness?', 'In sheltered waters, both are comfortable. A large gulet sits steadily at anchor; a motor yacht spends less time under way. For guests prone to seasickness, a sheltered area such as Göcek matters more than the type of yacht.'],
      ['What about the Greek islands?', 'For short crossings to the Dodecanese, a gulet is perfect. For the Cyclades, with longer and windier passages, a motor yacht or a powerful motor sailer is more comfortable. See [which Greek island group suits you](/which-island-group-is-ideal-for-your-greece-yacht-holiday/).'],
      ['Crew and service', 'A large gulet or motor sailer often carries more crew than a motor yacht of similar price, with a dedicated chef and stewardesses. Motor yachts usually have smaller crews but more technical equipment. Both offer excellent service at the top end.'],
      ['Can we try both?', 'Some guests book a gulet one year and a motor yacht the next, or split two weeks between them. Others choose a motor sailer, such as [Oguz Khan](/boats/oguz-khan/), for the best of both worlds.'],
      ['Space versus speed in numbers', 'A 40-meter gulet might carry six cabins and twelve guests, with a huge aft deck and sun pads. A motor yacht of similar price may be shorter, with fewer cabins, but cruise two or three times faster. Think about how many hours a day you want to spend moving, and how many you want to spend lying in the sun. Browse our [gulets](/boat-category/gulets/) and [motor yachts](/boat-category/motor-yachts/) side by side.'],
      ['Our advice', 'Tell your broker how you like to spend a day on vacation. We will steer you toward the yacht that fits like a glove. [Get a shortlist](/request-a-quote/), or read [how to choose the right boat](/how-to-choose-the-right-blue-cruising-boat/).'],
    ],
  },
];
export const posts = ([...newPosts, ...legacyPosts, ...batch2, ...batch3, ...batch4, ...batch5, ...batch6] as any[]).map(interlink).sort((a: any, b: any) => (a.date < b.date ? 1 : -1));
