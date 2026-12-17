// Gulet info + sales pages at legacy URLs (user request 2026-12-17: "info and sales pages", like the
// owner's own miryaguletcharter.com/turkish-gulets/, but with original copy and our own design).
// Keyword split (seo.md): /gulet-charter/ = "gulet charter", /gulet-cruises-turkey/ = "gulet cruise Turkey",
// /turkish-gulets/ = "Turkish gulet", /gulet-greek-islands/ = "gulet Greek islands". Text supports
// [link](/url/), **bold**, blank-line paragraphs and "- " bullet lines.
export type Sec = { id: string; eb: string; h: string; t: string };
export type SalesPage = {
  slug: string; title: string; desc: string; eb: string; h1: string; lede: string;
  pool: 'turkey' | 'greek';
  heroSlug?: string; leadDaily?: number; leadCabins?: number; leadSlugs?: string[]; picksH: string; picksSub: string;
  secs: Sec[]; faq: [string, string][]; ports: [string, string, string][];
};

const portsTurkey: [string, string, string][] = [
  ['Bodrum', '/blue-cruise-bodrum/', 'Gökova Gulf, the Datça peninsula and a short hop to Kos and the Dodecanese.'],
  ['Marmaris', '/blue-cruise-marmaris/', 'Pine-backed bays of Hisarönü and Bozburun, with Symi and Rhodes on the horizon.'],
  ['Göcek', '/blue-cruise-gocek/', 'The Twelve Islands: sheltered water, short passages and the calmest anchorages in Turkey.'],
  ['Fethiye', '/7-night-gulet-cruise-itinerary-gocek-fethiye-dalyan-gocek/', 'Butterfly Valley, Ölüdeniz and the ancient Lycian coast toward Kekova.'],
];

export const salesPages: SalesPage[] = [
  {
    slug: 'turkish-gulets', heroSlug: 'bella-mare', leadDaily: 2500, // owner 2026-12-17: the six gulets from €2,500/day go first
    title: 'Turkish Gulets for Charter: Private Wooden Gulets with Crew',
    desc: 'Charter a Turkish gulet with captain, chef and crew from Bodrum, Marmaris, Göcek or Fethiye. Compare gulets by cabin count, see weekly prices and get a shortlist within 24 hours.',
    eb: 'Turkish gulet charter · 2027 season',
    h1: 'Turkish gulets',
    lede: 'Handbuilt wooden yachts with a captain, a chef and a crew who know every cove by name. Tell us your dates and your group, and we will come back within 24 hours with the gulets that genuinely suit you.',
    pool: 'turkey',
    picksH: 'Six favorite gulets from €2,500 a day',
    picksSub: 'Roomy, well-crewed gulets out of Bodrum and Marmaris, each one inspected in person by our team. Rates are for the whole yacht.',
    secs: [
      { id: 'what', eb: 'The boat', h: 'What makes a Turkish gulet special', t: 'A gulet is broad in the beam, high at the bow and generous at the stern. That shape was never meant for racing; it was meant for living on. The aft deck becomes a shaded dining room for the whole group, the foredeck a sun terrace laid with cushions, and the hull sits so steadily at anchor that most guests sleep better than they do at home.\n\nBelow deck you will find private cabins, nearly always with their own shower and toilet. On the larger yachts there are full-beam master suites with windows at water level.' },
      { id: 'built', eb: 'Heritage', h: 'Built by hand in Bodrum and Bozburun', t: 'Gulets descend from the sponge-diving and trading boats of the southern Aegean. The two great boatbuilding towns, **Bodrum** and **Bozburun**, still lay hulls of iroko, mahogany and teak over heavy frames, often working from experience rather than drawings. If your route passes Bozburun you may well see a new hull on the slipway.\n\nIt was aboard boats like these that the writer known as the Fisherman of Halicarnassus started the custom of drifting from bay to bay for days at a time, the tradition Turks call the **Mavi Yolculuk**, or [blue voyage](/blue-voyage-turkey/).' },
      { id: 'classes', eb: 'Choosing a class', h: 'Classic, deluxe and luxury gulets', t: '- **Classic gulets** (roughly 20 to 26 meters, 3 to 5 cabins): traditional lines, cozy cabins and a crew of three or four. The best value for a family or a small group of friends.\n- **Deluxe gulets** (26 to 35 meters, 4 to 8 cabins): roomier cabins, air conditioning through the night, a wider choice of water toys and a slightly larger crew.\n- **Luxury gulets and motor sailers** (35 to 55 meters): master suites, stabilizers, jacuzzis or flybridges, chef-led menus and crews of six to ten. These are the yachts we are best known for.\n\nLength is only part of the story: the age of the last refit and the quality of the crew matter just as much, which is why we inspect every yacht ourselves.' },
      { id: 'crew', eb: 'Who looks after you', h: 'Your crew', t: 'Every gulet is chartered with her own crew, who live in separate quarters. A **captain** plans each day around the wind and your wishes; a **chef** cooks three meals a day, often with produce bought fresh along the way; **deckhands** look after the anchor, the tender, the cabins and the table. Larger luxury gulets add a stewardess or a dedicated host.\n\nTipping is customary at the end of the week and entirely at your discretion; 10 to 15 percent of the charter fee is usual for excellent service.' },
      { id: 'day', eb: 'Life on board', h: 'A day on a gulet', t: '- **Morning:** breakfast on deck at anchor, then a swim before the bay wakes up.\n- **Late morning:** a short passage of an hour or two to the next cove.\n- **Lunch:** a long, unhurried lunch at anchor, then paddleboards, snorkeling or a nap in the shade.\n- **Afternoon:** a walk to Lycian tombs or a hilltop village, or simply more swimming.\n- **Evening:** dinner under the stars in a quiet bay, or in a village harbor if you fancy a stroll ashore.' },
      { id: 'choose', eb: 'Getting it right', h: 'How we match a gulet to your group', t: 'Start with cabins: two guests per cabin, plus one spare if you are traveling with teenagers or grandparents. Then pick a cruising ground: Bodrum and Marmaris if you want to add the Greek islands, Göcek and Fethiye for the calmest bays. Finally, decide on the level of service. When you [request a quote](/request-a-quote/), your broker sends two or three yachts that fit, with honest notes on each.' },
    ],
    faq: [
      ['How much does it cost to hire a Turkish gulet for a week?', 'Classic gulets start from around €7,000 for the whole boat for a week in May or October. Deluxe gulets typically run €15,000 to €30,000 a week, and the finest luxury gulets and motor sailers from about €60,000 to over €170,000. Food, drinks and VAT are priced separately; fuel and Turkish harbor fees are usually included.'],
      ['Can I rent a gulet just for my family?', 'Yes. Every gulet we offer is chartered privately: the whole boat and crew are yours, with no strangers on board. Smaller three and four-cabin gulets are ideal for a single family.'],
      ['Do we need any sailing experience or a boat licence?', 'No. Your captain and crew run the yacht; you simply enjoy it. No licence or experience is needed.'],
      ['Are gulets air-conditioned?', 'Most deluxe and luxury gulets have air conditioning in every cabin. On smaller classic gulets it may run for set hours on the generator; we always tell you exactly how it works before you book.'],
      ['Is a gulet good for a fortnight’s holiday?', 'Very much so. Two weeks lets you combine two cruising areas, for example Göcek and Kekova, or Bodrum and the Greek islands, and longer charters often come with a better weekly rate.'],
    ],
    ports: portsTurkey,
  },
  {
    slug: 'gulet-charter',
    title: 'Gulet Charter in Turkey: Prices, Yachts and How to Book',
    desc: 'Plan a private gulet charter in Turkey with a licensed broker: weekly prices by cabin count, what is included, how booking and payment work, and a shortlist within 24 hours.',
    eb: 'Private gulet charter · Turkey',
    h1: 'Gulet charter',
    lede: 'A private gulet with a full crew, a route shaped around you and a broker who has stood on the deck of every yacht we offer. Here is what a gulet charter costs, what it includes and how to book one without surprises.',
    pool: 'turkey',
    picksH: 'Popular gulets for charter this season',
    picksSub: 'Inspected by our team and booked again and again by returning guests.',
    secs: [
      { id: 'how', eb: 'The basics', h: 'How a gulet charter works', t: 'You charter the whole yacht with her crew for a set number of nights, usually a week from Saturday or Sunday. The captain proposes a route, you change it as often as you like, and the chef plans menus around your tastes before you arrive. There are no shared cabins and no fixed program: the yacht is entirely yours.' },
      { id: 'cost', eb: 'Budget', h: 'What a gulet charter costs', t: 'Prices are for the whole boat, not per person, and vary by size, season and service. As a guide for a week:\n\n- **Classic gulet, 3 to 5 cabins:** from about €7,000 in May and October, rising toward €15,000 in August.\n- **Deluxe gulet, 5 to 8 cabins:** usually €15,000 to €35,000.\n- **Luxury gulet or motor sailer:** from around €60,000, with the flagships well over €150,000.\n\nThe price table above shows live figures from our own fleet. For a full breakdown, read [what a yacht charter in Turkey costs](/how-much-does-it-cost-to-charter-a-yacht-in-turkey/).' },
      { id: 'extras', eb: 'On top of the fee', h: 'Food, drinks and the APA', t: 'On most gulets, food and drinks are charged separately. You can choose a full-board package priced per guest, or settle what you consume at the end of the week. On the larger luxury yachts an **APA** (advance provisioning allowance), usually 25 to 35 percent of the charter fee, is paid in advance and every receipt is accounted for. [How the APA works](/frequently-asked-questions/).' },
      { id: 'book', eb: 'Booking', h: 'From first message to embarkation', t: '- **Shortlist:** tell us dates, guests and the feel you are after; we reply within 24 hours with two or three yachts.\n- **Hold:** we place an option on the yacht you like while you decide.\n- **Contract:** a standard charter agreement; a deposit of about half secures the yacht.\n- **Balance:** due a few weeks before you board, when we also finalize menus and the route.\n- **Embarkation:** usually mid-afternoon; your captain meets you at the marina.\n\nThe full step-by-step is in [how to book a private blue cruise](/how-to-book-a-private-blue-cruise-holiday/).' },
      { id: 'when', eb: 'Timing', h: 'When to charter', t: 'The season runs from May to October. June and September are the sweet spot: warm water, long evenings and quieter bays. July and August are the hottest and most in demand, so book them early. Our [month-by-month guide](/best-time-to-charter-a-yacht-in-turkey/) has the details.' },
    ],
    faq: [
      ['How far in advance should we book a gulet charter?', 'For July and August, six to nine months ahead is wise, especially for larger yachts. For May, June, September and October, two to four months is usually enough, and last-minute weeks do come up.'],
      ['Is a gulet charter all-inclusive?', 'Not as standard. The fee covers the yacht, crew, fuel for normal cruising and Turkish harbor fees. Food and drinks are either a per-guest package or paid as you go, and VAT is added. Your quote lists every item.'],
      ['Can we hire a gulet for fewer than seven nights?', 'Often, yes, particularly outside July and August. Three to six-night charters are possible on many yachts; ask your broker to check your dates.'],
      ['How much should we tip the crew?', 'Tipping is customary and voluntary. Most guests leave 10 to 15 percent of the charter fee for excellent service, handed to the captain on the last evening.'],
      ['Can I rent a gulet for a family vacation with young children?', 'Absolutely. Gulets are stable and spacious, and crews are wonderful with children. We can arrange life jackets in children’s sizes and safety netting on request.'],
    ],
    ports: portsTurkey,
  },
  {
    slug: 'gulet-cruises-turkey', leadCabins: 8, // owner 2026-12-17: 8-cabin gulets, six on top
    title: 'Gulet Cruises in Turkey: Private Routes, Prices and Yachts',
    desc: 'Private gulet cruises along the Turkish coast from Bodrum, Marmaris, Göcek and Fethiye: classic 7-night routes, weekly prices, what to expect on board and a shortlist within 24 hours.',
    eb: 'Private gulet cruise · Turkish coast',
    h1: 'Gulet cruises in Turkey',
    lede: 'Seven nights, a different bay every day and nobody on board but your own group. These are the routes we love on the Turkish coast and the gulets that sail them best.',
    pool: 'turkey',
    picksH: 'Eight-cabin gulets for larger groups',
    picksSub: 'Room for big families, friends and celebrations, with a cabin for everyone. Based in Bodrum, Marmaris and Fethiye; all inspected in person by our team.',
    secs: [
      { id: 'routes', eb: 'Where to go', h: 'Four classic gulet cruises', t: '- **Göcek and the Twelve Islands:** the gentlest cruising in Turkey, with short hops between pine-clad islands and Roman ruins at the water’s edge. Ideal for families. [See the route](/7-night-gulet-cruise-itinerary-gocek-fethiye-dalyan-gocek/).\n- **Fethiye to Kekova:** Butterfly Valley, Kaş and the sunken city of Simena. A little more distance, a lot more history. [See the route](/one-week-blue-cruise-from-gocek-to-kekova-and-sunken-city-of-simena/).\n- **Bodrum and the Gulf of Gökova:** deep green bays, Cleopatra’s Island and long lazy lunches at anchor. [See the route](/7-nights-8-days-bodrum-gulf-of-hisaronu-itinerary/).\n- **Marmaris and the Hisarönü Gulf:** Bozburun’s boatyards, Selimiye’s waterfront and the remote coves of the Datça peninsula. [See the route](/7-nights-8-days-marmaris-gulf-of-hisaronu-itinerary/).\n\nAll 37 itineraries are on our [routes page](/routes/).' },
      { id: 'pace', eb: 'The rhythm', h: 'How a gulet cruise unfolds', t: 'Passages are short, usually one to three hours, and most of each day is spent at anchor. You swim before breakfast, move on mid-morning, lunch in a new bay and decide over dinner whether tomorrow should be busier or lazier. The captain adapts the route to the wind and to you, so no two weeks are quite the same.' },
      { id: 'private', eb: 'Private, not shared', h: 'Why a private cruise beats a cabin cruise', t: 'Shared cabin cruises put you on a fixed route with strangers. A private gulet cruise gives you the whole yacht, your own crew and a route that changes whenever you like. For a group of eight or more, the cost per person is often surprisingly close, and the experience is in a different league.' },
      { id: 'season', eb: 'When', h: 'The best weeks for a gulet cruise', t: 'Late May to mid-October. June and September bring warm water and quieter anchorages; July and August are hot, lively and in highest demand. The [meltemi](/meltemi-winds/) blows mostly in the Aegean in high summer, which is why Göcek and Fethiye are so popular then.' },
    ],
    faq: [
      ['How long is a typical gulet cruise in Turkey?', 'Seven nights is the classic length and the best value. Shorter cruises of three to six nights are possible on many yachts outside peak weeks, and ten to fourteen nights lets you combine two cruising areas.'],
      ['Which gulet cruise route is best for families?', 'Göcek and the Twelve Islands: short passages, sheltered water and plenty of beaches. Fethiye to Kekova is a lovely second choice for families who enjoy a bit of history.'],
      ['Can we do a one-way gulet cruise?', 'Yes. One-way routes such as Göcek to Kekova or Bodrum to Marmaris are popular; a delivery fee may apply for returning the yacht to her home port.'],
      ['How much is a private gulet cruise per person?', 'It depends on the group size. As a rough guide, a classic gulet for 8 guests in June works out at about €1,500 to €2,500 per person for the week before food and drinks, while luxury gulets are considerably more.'],
      ['Is a gulet cruise a good holiday for non-swimmers?', 'Yes. Many guests spend the week reading, eating and exploring ashore. The crew can set up a swim ladder and floating mats, and life jackets are always aboard.'],
    ],
    ports: portsTurkey,
  },
  {
    slug: 'gulet-greek-islands', leadSlugs: ['prenses-bugce', 'kaptan-mehmet-bugra', 'luce-del-mare-gulet', 'bella-mare', 'wicked-felina', 'dea-del-mare'], // owner 2026-12-17
    title: 'Gulet Charter in the Greek Islands: Sail from Bodrum or Marmaris',
    desc: 'Combine Turkey and the Greek islands on a private gulet from Bodrum or Marmaris: Kos, Symi, Rhodes and the Dodecanese, transit formalities, Greek fees and gulets that make the crossing.',
    eb: 'Gulets for the Greek islands',
    h1: 'Gulet charter in the Greek islands',
    lede: 'From Bodrum or Marmaris, the Dodecanese are only a few hours away. Sail a Turkish gulet across to Kos, Symi or Rhodes, and come home with two countries in a single week.',
    pool: 'greek',
    picksH: 'Gulets that make the crossing',
    picksSub: 'Hand-chosen gulets based a short sail from the Dodecanese, each one inspected in person by our team.',
    secs: [
      { id: 'why', eb: 'Two countries, one week', h: 'Why sail the Greek islands by gulet', t: 'A gulet gives you the deck space and crew of a much larger yacht, and Turkish gulets are usually better value than comparable yachts based in Greece. Starting in Turkey also means you can mix quiet Turkish bays with the whitewashed harbors of the Dodecanese, all without changing boats.' },
      { id: 'routes', eb: 'Where to go', h: 'Three island combinations we love', t: '- **Bodrum, Kos, Pserimos and Kalymnos:** short crossings, sponge-diving harbors and excellent seafood. [See the route](/7-nights-8-days-bodrum-north-dodecanese-islands-itinerary/).\n- **Bodrum, Nisyros, Tilos and Symi:** a volcano crater, near-empty islands and the prettiest harbor in the Aegean. [See the route](/7-nights-8-days-bodrum-south-dodecanese-islands-itinerary/).\n- **Marmaris, Symi and Rhodes:** neoclassical Symi and the medieval old town of Rhodes, then back to the Turkish coast.' },
      { id: 'formal', eb: 'Paperwork', h: 'Crossing into Greece', t: 'Leaving Turkey and entering Greece involves passport control at official ports of entry, and the yacht needs a transit log. Your captain and our team handle all of it; you only need valid passports (and a Schengen visa if your nationality requires one).\n\nOnce in Greek waters, Greek port fees and the Greek cruising tax apply. We quote them up front so there are no surprises.' },
      { id: 'tips', eb: 'Good to know', h: 'Planning tips', t: '- Allow at least seven nights for a Turkey and Greece combination; ten is more relaxed.\n- The [meltemi](/meltemi-winds/) can blow hard in July and August; June and September are calmer for crossings.\n- Islands closest to the Turkish coast are covered in our guide to the [closest Greek islands to Turkey](/the-closest-greek-islands-to-turkey-your-gateway-to-paradise/).\n- Prefer to stay in Greece? See our [Greece page](/greece/).' },
    ],
    faq: [
      ['Can a Turkish gulet sail to the Greek islands?', 'Yes. Licensed Turkish gulets regularly cruise the Dodecanese. The crossing from Bodrum to Kos or from Marmaris to Symi takes only a few hours.'],
      ['What extra costs apply in Greek waters?', 'Greek port fees, the Greek cruising tax and the transit log. Fuel use is also higher for longer passages. Your quote lists each of these separately.'],
      ['Do we need a visa to sail from Turkey to Greece?', 'You need a passport valid for your whole trip, and a Schengen visa if your nationality requires one for Greece. We check this for every guest before you book.'],
      ['Can we hire a gulet in Bodrum and finish in Greece?', 'One-way charters ending in Kos or Rhodes are sometimes possible, with a delivery fee and the necessary port formalities. Ask your broker for options on your dates.'],
      ['When is the best time to sail the Greek islands by gulet?', 'Late May, June and September offer warm water and calmer winds. July and August are lively but the meltemi can make crossings bumpier.'],
    ],
    ports: [
      ['Bodrum', '/blue-cruise-bodrum/', 'The closest base for Kos, Pserimos, Kalymnos and Nisyros.'],
      ['Marmaris', '/blue-cruise-marmaris/', 'The natural starting point for Symi and Rhodes.'],
      ['Greece', '/greece/', 'Our guide to the Greek islands by yacht.'],
      ['Routes', '/routes/', 'All 37 itineraries, including the Dodecanese.'],
    ],
  },
];
export const salesBySlug = Object.fromEntries(salesPages.map((p) => [p.slug, p]));
