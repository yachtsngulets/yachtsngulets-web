// Legacy URLs from the old yachtsngulets.com, kept at their exact paths with newly written copy.
// Body text supports [link text](/url/) and **bold**. Paragraphs inside one section are split by a blank line.
export type Article = {
  slug: string; title: string; h1?: string; excerpt: string; date: string;
  guide?: boolean; // evergreen guide page (no "Published" line, not in Journal crumb)
  body: [string, string][];
};

export const guides: Article[] = [
  {
    slug: 'blue-cruise-turkey', guide: true, date: '2026-12-15',
    title: 'Blue Cruise Turkey: A Private Gulet Voyage Along the Turquoise Coast',
    h1: 'The blue cruise in Turkey',
    excerpt: 'What a private blue cruise in Turkey really feels like, where it goes and how to plan one that runs like clockwork.',
    body: [
      ['A tradition, reimagined', 'The blue cruise began in the 1950s, when a circle of Turkish writers and artists hired sponge-fishing boats out of Bodrum and drifted from cove to cove for days on end. The idea stuck. Today the same coastline is sailed aboard handcrafted [luxury gulets](/boat-category/gulets/) with air-conditioned suites, a chef in the galley and a crew whose only brief is your comfort.'],
      ['How a day unfolds', 'Breakfast is served on deck while the anchor is still down. You swim before the bay wakes up, then the captain moves on for an hour or two while you read in the shade. Lunch is at anchor somewhere new; the afternoon is for paddleboards, a village walk or simply a nap. Dinner is long and unhurried, often under the stars.'],
      ['Where to go', 'Three cruising grounds account for almost every itinerary: the sheltered pine-clad bays of [Göcek and Fethiye](/blue-cruise-gocek/), the ancient ruins and sunken cities around [Kekova](/routes/fethiye-kas-kekova/), and the livelier [Bodrum peninsula](/blue-cruise-bodrum/), with the Greek Dodecanese a short hop away. [Marmaris](/blue-cruise-marmaris/) sits in the middle and opens onto the Bozburun and Datça peninsulas.'],
      ['Private, not shared', 'Every yacht we offer is chartered on an exclusive basis: your group, your crew, your pace. There are no cabin charters and no strangers at the dinner table. If you are coming as a couple, a smaller gulet or [motor yacht](/boat-category/motor-yachts/) gives you the same privacy at a sensible scale.'],
      ['When to go', 'Late May to mid-October. June and September are the sweet spots: warm water, quieter bays and softer prices. Our [month-by-month guide](/best-time-to-charter-a-yacht-in-turkey/) goes into detail.'],
      ['Ready to plan?', 'Browse [our fleet](/boat-category/luxury-yachts/), look through [signature itineraries](/routes/) or simply [tell us your dates](/request-a-quote/). A broker who knows every boat personally will come back to you within 24 hours.'],
    ],
  },
  {
    slug: 'blue-voyage-turkey', guide: true, date: '2026-12-15',
    title: 'Blue Voyage Turkey: Routes, Seasons and What to Expect on Board',
    h1: 'Blue voyage in Turkey',
    excerpt: 'The Mavi Yolculuk explained: its origins, the classic routes and the practical details that make a private blue voyage effortless.',
    body: [
      ['Mavi Yolculuk', 'Blue voyage is the English rendering of the Turkish Mavi Yolculuk, coined by the writer Cevat Şakir Kabaağaçlı, better known as the Fisherman of Halicarnassus. He wrote about sailing the Gulf of Gökova by wooden boat with no plan beyond the next swim. Seventy years on, that spirit is intact; the boats have simply become far more comfortable.'],
      ['The classic routes', '**Göcek to Fethiye and back** is the gentle favorite, with the Twelve Islands, Butterfly Valley and the Lycian ruins at Gemiler. **Fethiye to Kekova** adds the sunken city, Simena castle and the harbor town of Kaş. **Bodrum to the Gulf of Gökova** delivers emerald coves and Cleopatra’s Island. See our [itineraries](/routes/) for day-by-day versions.'],
      ['What is included', 'Charter fees cover the yacht and its crew. Food, drinks, fuel and port fees are usually settled through an advance provisioning allowance, so your menu and mooring plan are built entirely around you. We explain every line before you sign, with no surprises at the eleventh hour.'],
      ['Choosing the right boat', 'Group size, pace and taste decide it. Large families and groups of friends gravitate to a [gulet](/boat-category/gulets/); couples who want to cover more water often prefer a [motor yacht](/boat-category/motor-yachts/). Our short [comparison guide](/gulet-or-motor-yacht/) helps you weigh it up.'],
      ['Getting there', 'Dalaman airport serves Göcek, Fethiye and Marmaris; Milas-Bodrum serves Bodrum. Both have connections via Istanbul, and we arrange private transfers to the quay. More in our [airport guide](/top-6-international-airports-in-turkey-gates-to-vacation/).'],
    ],
  },
  {
    slug: 'gulet-cruises-turkey', guide: true, date: '2026-12-15',
    title: 'Gulet Cruises in Turkey: The Complete Planning Guide',
    h1: 'Gulet cruises in Turkey',
    excerpt: 'Everything to weigh before booking a private gulet cruise in Turkey: routes, budgets, cabins, crew and the best weeks to go.',
    body: [
      ['Why a gulet', 'A gulet is the native yacht of the Turkish coast: broad in the beam, built of wood and designed for long lazy days at anchor. On a luxury gulet the aft deck becomes your dining room, the foredeck a vast sun terrace and the cabins genuine en-suite bedrooms.'],
      ['How long to book', 'A week is the classic charter and the best value. It lets the captain show you a cruising ground properly without hurrying. Shorter charters are possible outside peak weeks; ten days or more opens up combinations such as Turkey and the Greek islands.'],
      ['Budget', 'Luxury gulets in our fleet range from roughly €20,000 to well over €100,000 a week in high season, depending on size, finish and crew. Add a provisioning allowance for food, drinks and fuel. Our guide to [what a yacht charter in Turkey costs](/how-much-does-it-cost-to-charter-a-yacht-in-turkey/) breaks it down.'],
      ['Crew and cuisine', 'Expect a captain, chef, deckhands and, on larger yachts, dedicated hospitality staff. Menus are written around your preferences before you board, from mezze-heavy Turkish feasts to plant-based or kosher-style catering.'],
      ['Where to start', 'Bodrum, Göcek, Fethiye and Marmaris are the main charter bases. Read our overview of the [four most popular ports](/top-4-most-popular-ports-in-turkey/), then explore the [gulet fleet](/boat-category/gulets/).'],
    ],
  },
  {
    slug: 'turkish-gulets', guide: true, date: '2026-12-15',
    title: 'Turkish Gulets: How These Wooden Yachts Are Built and Why They Charm',
    h1: 'Turkish gulets',
    excerpt: 'From the shipyards of Bodrum and Bozburun to the modern luxury gulet: a short history of the Turkish gulet and what sets one apart.',
    body: [
      ['A boat born on this coast', 'The gulet evolved from the trading and sponge-fishing boats of the southwest Aegean. Shipwrights in Bodrum and Bozburun still build them largely by eye, with wooden hulls laid over sturdy frames. Two hull shapes dominate: the rounded-stern **tirhandil** and the broad, transom-sterned **aynakıç**, which gives today’s gulets their generous aft decks.'],
      ['Wood, craft and character', 'Iroko, mahogany and teak are the woods of choice. No two gulets are quite alike, because each yard and each owner leaves a mark: the curve of the bow, the joinery in the saloon, the layout of the cabins. That individuality is a large part of the charm.'],
      ['Motor sailers at heart', 'Most gulets carry two or three masts and sails, yet they spend much of their time under engine. Think of them as floating villas that happen to sail. Their wide beam makes them steady at anchor, which matters far more on a relaxed charter than speed.'],
      ['The modern luxury gulet', 'The newest gulets run past 40 meters, with full-beam master suites, stabilizers, generous water toys and crews of eight or more. Browse the [gulets in our fleet](/boat-category/gulets/) or read the [basics of a gulet charter](/basics-about-gulet-charters/).'],
    ],
  },
  {
    slug: 'basics-about-gulet-charters', guide: true, date: '2026-12-15',
    title: 'Gulet Charter Basics: How It Works, What It Costs, What Is Included',
    h1: 'The basics of a gulet charter',
    excerpt: 'A plain-English primer for first-time charterers: contracts, payments, provisioning, tipping and what to pack.',
    body: [
      ['The contract', 'Charters are booked on a standard charter agreement. A deposit (typically half) secures the yacht; the balance is due a few weeks before embarkation. Your broker walks you through every clause.'],
      ['Charter fee and extras', 'The charter fee covers the yacht, crew and insurance. Food, drinks, fuel, marina fees and similar costs are usually paid through an advance provisioning allowance held by the captain, with every receipt accounted for and any balance refunded.'],
      ['Tipping', 'A gratuity for the crew is customary and entirely at your discretion; 10 to 15 percent of the charter fee is the norm for excellent service.'],
      ['What to pack', 'Soft luggage that folds flat, light layers, swimwear, sunscreen that is kind to the reef, and deck shoes or bare feet. Towels, beach towels and toiletries are aboard.'],
      ['Next steps', 'Compare [gulets](/boat-category/gulets/), check [our tips for easier planning](/10-tips-to-make-your-gulet-charter-planning-easier/) or read [how booking works](/how-to-book-a-private-blue-cruise-holiday/).'],
    ],
  },
  {
    slug: 'gulet-charter', guide: true, date: '2026-12-15',
    title: 'Gulet Charter: Choosing the Right Yacht, Crew and Week',
    h1: 'Gulet charter',
    excerpt: 'How to choose a gulet that fits your group like a glove, and the questions a good broker should ask you first.',
    body: [
      ['Start with the group', 'How many guests, how many cabins, and who shares with whom? Families often want twin cabins for the children; groups of couples want suites of a similar standard so nobody draws the short straw.'],
      ['Then the pace', 'If you want to wake in a new bay every day without spending hours under way, choose a compact cruising ground such as [Göcek](/blue-cruise-gocek/). If you want variety, consider a route that crosses into the [Greek islands](/gulet-greek-islands/).'],
      ['Crew matters most', 'The finest yacht is only as good as the people aboard. We know our captains and chefs personally and match them to you, whether you want a discreet service or a lively one.'],
      ['See the fleet', 'All [gulets](/boat-category/gulets/) we represent are inspected by our team. When you are ready, [request a quote](/request-a-quote/) and we will shortlist three yachts that suit you.'],
    ],
  },
  {
    slug: 'blue-cruise-gocek', guide: true, date: '2026-12-15',
    title: 'Blue Cruise from Göcek: The Twelve Islands and Beyond',
    h1: 'Blue cruise from Göcek',
    excerpt: 'Göcek is the most sheltered cruising ground in Turkey. Here is how a week from Göcek unfolds and why it suits families so well.',
    body: [
      ['Why Göcek', 'Göcek sits at the head of Fethiye Bay, 25 minutes from Dalaman airport. The bay is studded with islands and pine-wrapped coves, so the water stays calm even when the wind picks up elsewhere. Short distances mean more swimming and less sailing.'],
      ['Highlights', 'Tersane Island’s ruined shipyard, the sunken baths at Cleopatra’s Bay, Gemiler Island’s Byzantine churches, Butterfly Valley’s waterfall and the lagoon at Ölüdeniz, better known as the [Blue Lagoon](/how-far-is-fethiye-to-the-blue-lagoon/).'],
      ['Sample week', 'Our [Göcek and Twelve Islands itinerary](/7-night-gulet-cruise-itinerary-gocek-fethiye-dalyan-gocek/) is a good template, though your captain will tailor it to the weather and your tastes.'],
      ['Yachts based here', 'Many of our [gulets](/boat-category/gulets/) and [motor yachts](/boat-category/motor-yachts/) base in Göcek during the season. [Ask us](/request-a-quote/) which are free for your dates.'],
    ],
  },
  {
    slug: 'blue-cruise-bodrum', guide: true, date: '2026-12-15',
    title: 'Blue Cruise from Bodrum: Gökova, Kos and the Dodecanese',
    h1: 'Blue cruise from Bodrum',
    excerpt: 'Bodrum pairs a lively harbor town with some of the clearest water in the Aegean. Routes, seasons and tips for a Bodrum charter.',
    body: [
      ['The setting', 'Bodrum, ancient Halicarnassus, wraps around a castle-crowned harbor. Ashore there are beach clubs, fine restaurants and boutiques; afloat, the Gulf of Gökova offers secluded coves and remarkably clear water.'],
      ['Gökova or the Greek islands', 'Head east into Gökova for English Harbor, Seven Islands and Cleopatra’s Island, or cross to Kos, Kalymnos and Pserimos for a taste of the Dodecanese. Our [Bodrum to the Greek islands route](/7-nights-8-days-bodrum-north-dodecanese-islands-itinerary/) shows how the two combine.'],
      ['A word on wind', 'Bodrum sees the summer [meltemi](/meltemi-winds/) more than the southern coast. A good captain plans around it so that the afternoons are spent in sheltered bays.'],
      ['Yachts in Bodrum', 'Some of the largest yachts in [our fleet](/boat-category/luxury-yachts/) are based in Bodrum, including several motor sailers over 50 meters.'],
    ],
  },
  {
    slug: 'gulet-cruises-bodrum', guide: true, date: '2026-12-15',
    title: 'Gulet Cruises from Bodrum: Choosing Your Yacht and Route',
    h1: 'Gulet cruises from Bodrum',
    excerpt: 'Bodrum is the cradle of the gulet. Here is how to pick a yacht and a route from the town where most of them were built.',
    body: [
      ['Home of the gulet', 'Many of the finest gulets afloat were launched from yards on the Bodrum peninsula. Chartering from here means a deep pool of experienced crews and yachts that know these waters inside out.'],
      ['Route ideas', 'One week in the Gulf of Gökova, one week in the Dodecanese, or a one-way voyage south to Marmaris. Read our [Bodrum blue cruise guide](/blue-cruise-bodrum/) for the trade-offs.'],
      ['Embarkation', 'Yachts typically board in Bodrum or the nearby Turgutreis and Yalıkavak marinas. Milas-Bodrum airport is about 40 minutes away by road.'],
      ['Find your gulet', 'Browse the [gulets](/boat-category/gulets/) in our fleet, or [send us your dates](/request-a-quote/) for a shortlist.'],
    ],
  },
  {
    slug: 'blue-cruise-marmaris', guide: true, date: '2026-12-15',
    title: 'Blue Cruise from Marmaris: Bozburun, Datça and Rhodes',
    h1: 'Blue cruise from Marmaris',
    excerpt: 'Our home port. Why Marmaris is an underrated charter base, and the routes we love most from here.',
    body: [
      ['Our home waters', 'Our office sits on the Marmaris waterfront, and these are the waters we know best. Marmaris lies in a deep natural harbor ringed by pine-covered mountains, about 90 minutes from Dalaman airport.'],
      ['Bozburun and Datça', 'South and west of Marmaris, the Bozburun and Datça peninsulas are wild and largely undeveloped. Expect fishing villages, ancient Knidos at the tip of Datça and coves you may have entirely to yourself.'],
      ['A day trip to Rhodes', 'Rhodes is close enough to visit on a charter once the formalities for entering Greece are arranged. See our guide to the [closest Greek islands to Turkey](/the-closest-greek-islands-to-turkey-your-gateway-to-paradise/).'],
      ['Plan it', 'Ask us about [yachts available from Marmaris](/request-a-quote/), or browse [our fleet](/boat-category/luxury-yachts/).'],
    ],
  },
  {
    slug: 'blue-voyage-destinations', guide: true, date: '2026-12-15',
    title: 'Blue Voyage Destinations: Turkey, Greece and Croatia Compared',
    h1: 'Blue voyage destinations',
    excerpt: 'Where to take your blue voyage: a side-by-side look at the Turkish coast, the Greek islands and Croatia.',
    body: [
      ['Turkey', 'The home of the gulet. Sheltered bays, ancient ruins and superb value for the space you get. Start with our [Turkey destination page](/turkey/).'],
      ['Greece', 'Islands with whitewashed villages and a strong taverna culture. The Dodecanese sit right beside the Turkish coast, and the Cyclades are a classic for motor yachts. See [Greece](/greece/).'],
      ['Croatia', 'More than a thousand islands along the Dalmatian coast, medieval towns and remarkably clear water. See [yacht charter in Croatia](/croatia/).'],
      ['Combining countries', 'Turkey and the Dodecanese combine easily on a single charter. Ask us how the [blue cruise in Greece](/blue-cruise-greece/) can start in Turkey.'],
    ],
  },
  {
    slug: 'blue-cruise-greece', guide: true, date: '2026-12-15',
    title: 'Blue Cruise in Greece: Gulet Charters in the Dodecanese and Beyond',
    h1: 'Blue cruise in Greece',
    excerpt: 'How a gulet-style blue cruise works in the Greek islands, which islands to choose and how to start from Turkey.',
    body: [
      ['The Greek take on a blue cruise', 'The blue cruise is a Turkish tradition, but the Greek islands lend themselves perfectly to it: short passages, harbors with tavernas on the quay and anchorages that turn gold at sunset.'],
      ['The Dodecanese', 'Rhodes, Symi, Kos, Kalymnos and Patmos lie a few miles off the Turkish coast. They are the natural playground for a [gulet in the Greek islands](/gulet-greek-islands/).'],
      ['The formalities', 'Crossing between Turkey and Greece requires passport checks at official ports of entry. Your captain and our team handle the paperwork; you simply need valid passports for everyone aboard.'],
      ['Find a yacht', 'See our [Greece page](/greece/) and [fleet](/boat-category/luxury-yachts/), or read [what a yacht charter in Greece costs](/how-much-does-it-cost-to-charter-a-yacht-in-greece-2025-guide/).'],
    ],
  },
  {
    slug: 'gulet-greek-islands', guide: true, date: '2026-12-15',
    title: 'Gulet Charter in the Greek Islands: Routes from Bodrum and Marmaris',
    h1: 'Gulet charter in the Greek islands',
    excerpt: 'How to sail the Greek islands aboard a Turkish gulet, the best island combinations and what to plan for.',
    body: [
      ['Why sail Greece by gulet', 'A gulet gives you the deck space and the crew of a much larger yacht, which makes island-hopping feel like a house party at sea.'],
      ['Three good combinations', '**Bodrum, Kos, Pserimos, Kalymnos**: compact and varied. **Marmaris, Symi, Rhodes**: postcard harbors and medieval Rhodes. **Kos, Nisyros, Tilos**: quieter islands with volcanic scenery.'],
      ['Practicalities', 'Greek port fees and cruising taxes apply once you enter Greek waters; we quote them up front. Our [Bodrum to the Greek islands itinerary](/7-nights-8-days-bodrum-north-dodecanese-islands-itinerary/) shows a typical week.'],
      ['Book', 'Start with [our gulets](/boat-category/gulets/) or [ask us directly](/request-a-quote/).'],
    ],
  },
  {
    slug: 'meltemi-winds', guide: true, date: '2026-12-15',
    title: 'The Meltemi Winds: What Charterers Need to Know',
    h1: 'The meltemi winds',
    excerpt: 'The Aegean’s summer wind explained: when it blows, how strong it gets and how a good captain makes it a non-issue.',
    body: [
      ['What it is', 'The meltemi, also known as the Etesian wind, is a dry north to northwesterly wind that blows across the Aegean in summer. It forms when high pressure over the Balkans meets the low that sits over Turkey and the eastern Mediterranean in the heat.'],
      ['When and how strong', 'It typically sets in from late May, peaks in July and August and fades by late September. It often freshens around midday and eases in the evening. Force 4 to 6 is common; on stronger days it can reach Force 7 or more, especially in the Cyclades.'],
      ['Where it matters', 'The central Aegean and the Cyclades feel it most. Bodrum and the Dodecanese see it regularly. The southern Turkish coast, from [Göcek](/blue-cruise-gocek/) to Kekova, is far more sheltered, which is one reason it suits families so well.'],
      ['How we plan around it', 'Captains move early in the day and spend windy afternoons in sheltered coves. A well-planned charter treats the meltemi as a welcome breeze on a hot day rather than a reason to stay in port.'],
    ],
  },
  {
    slug: '10-tips-to-make-your-gulet-charter-planning-easier', guide: true, date: '2026-12-15',
    title: '10 Tips to Make Your Gulet Charter Planning Easier',
    excerpt: 'Ten practical tips from brokers who plan charters every week, from when to book to what to tell your chef.',
    body: [
      ['1. Book early for July and August', 'The best yachts are reserved nine to twelve months ahead for peak weeks.'],
      ['2. Consider June or September', 'Warm water, quieter bays and better availability. See [the best time to charter](/best-time-to-charter-a-yacht-in-turkey/).'],
      ['3. Match cabins to your group', 'Count beds, not just guests. Ask for the cabin plan.'],
      ['4. Choose the cruising ground first', 'The route shapes the experience more than the boat does.'],
      ['5. Tell the chef everything', 'Allergies, dislikes, favorite wines. A preference sheet arrives before you board.'],
      ['6. Pack soft luggage', 'Hard suitcases are hard to stow.'],
      ['7. Plan flights around embarkation', 'Boarding is usually mid-afternoon; disembarkation mid-morning. Here are [the airports to use](/top-6-international-airports-in-turkey-gates-to-vacation/).'],
      ['8. Ask about water toys', 'Paddleboards, kayaks, jet skis and seabobs vary by yacht.'],
      ['9. Understand the provisioning allowance', 'Read our [gulet charter basics](/basics-about-gulet-charters/).'],
      ['10. Use a broker who knows the boats', 'We inspect every yacht we offer. [Tell us your plans](/request-a-quote/).'],
    ],
  },
  {
    slug: 'travel-and-yacht-agency-cooperation-with-mirya-yachting', guide: true, date: '2026-12-15',
    title: 'Partner with Mirya Yachting: Cooperation for Travel and Yacht Agencies',
    h1: 'Agency cooperation',
    excerpt: 'Travel advisors and yacht agencies: how to work with Mirya Yachting on crewed charters in Turkey, Greece and Croatia.',
    body: [
      ['Who we work with', 'Luxury travel advisors, destination management companies and yacht charter brokers who want a reliable partner on the ground in Turkey and the Aegean.'],
      ['What we offer', 'Personally inspected yachts, honest availability, fast quotes and a team in Marmaris that resolves issues on the spot. Your client relationship stays yours.'],
      ['How to start', 'Write to us through the [contact page](/contact-us/) with a short note about your agency. We will send our partner terms and fleet details.'],
    ],
  },
];

export const legacyPosts: Article[] = [
  {
    slug: 'the-closest-greek-islands-to-turkey-your-gateway-to-paradise', date: '2026-12-10',
    title: 'The Closest Greek Islands to Turkey',
    excerpt: 'Some Greek islands lie only a few miles off the Turkish coast. Here are the closest, and how to visit them by yacht.',
    body: [
      ['Kastellorizo (Meis)', 'Just over a mile off Kaş, Kastellorizo is the easternmost Greek island and the easiest to reach: around 20 minutes by boat. Its pastel harbor makes for a memorable lunch stop on a [Kekova itinerary](/routes/fethiye-kas-kekova/).'],
      ['Kos', 'Opposite Bodrum, Kos is within easy reach by sea. Expect long sandy beaches, a lively harbor and the Asklepion ruins. It features on our [Bodrum to the Greek islands route](/7-nights-8-days-bodrum-north-dodecanese-islands-itinerary/).'],
      ['Rhodes and Symi', 'Rhodes lies off Marmaris, with the walled medieval old town as its centerpiece. Symi, off the Datça peninsula, has one of the prettiest harbors in Greece. See our [Marmaris blue cruise guide](/blue-cruise-marmaris/).'],
      ['Samos and Chios', 'Further north, Samos sits off Kuşadası and Chios off Çeşme. Both are reachable by ferry, and suit longer itineraries.'],
      ['Crossing by yacht', 'Entering Greece means clearing passport control at an official port of entry. We handle the formalities. Read more about a [blue cruise in Greece](/blue-cruise-greece/).'],
    ],
  },
  {
    slug: 'the-most-preferred-fish-species-in-turkey', date: '2026-12-08',
    title: 'The Most Popular Fish in Turkey, and How to Enjoy Them on Board',
    excerpt: 'Sea bass, sea bream, red mullet and more: a guide to the fish you will meet on a Turkish table, and when each is at its best.',
    body: [
      ['Sea bass (levrek) and sea bream (çipura)', 'The two mainstays of a Turkish fish restaurant, simply grilled with olive oil and lemon. Your chef will often buy them fresh from fishermen in the bays.'],
      ['Red mullet (barbunya)', 'Small, sweet and best pan-fried whole. A summer favorite along the Aegean.'],
      ['Grouper (lagos) and dentex (sinagrit)', 'Prized white fish, often served as a centerpiece for the whole table.'],
      ['Bluefish, mackerel and anchovy', 'Autumn and winter fish, mostly from the Sea of Marmara and the Black Sea. Anchovy (hamsi) is practically a national passion.'],
      ['Fish on board', 'On a [crewed gulet](/boat-category/gulets/) the chef plans menus around the day’s catch. Mention your favorites when you [request a quote](/request-a-quote/).'],
    ],
  },
  {
    slug: 'top-6-international-airports-in-turkey-gates-to-vacation', date: '2026-12-06',
    title: 'Top 6 International Airports in Turkey for a Yacht Charter',
    excerpt: 'Which airport to fly into for your charter, and how far each one is from the marinas.',
    body: [
      ['Istanbul (IST) and Sabiha Gökçen (SAW)', 'Most long-haul flights from the Americas and Australia arrive in Istanbul. From there, domestic flights reach the coast in about an hour and a quarter.'],
      ['Dalaman (DLM)', 'The gateway to Göcek (about 25 minutes), Fethiye (about 45 minutes) and Marmaris (about 90 minutes).'],
      ['Milas-Bodrum (BJV)', 'Serves Bodrum and its marinas, about 40 minutes by road.'],
      ['Antalya (AYT)', 'For Kaş, Kekova and the Lycian coast to the east.'],
      ['İzmir (ADB)', 'For Çeşme and the northern Aegean.'],
      ['Transfers', 'We arrange private transfers from the airport to the quay. See the [four most popular ports](/top-4-most-popular-ports-in-turkey/).'],
    ],
  },
  {
    slug: 'top-4-most-popular-ports-in-turkey', date: '2026-12-04',
    title: 'The 4 Most Popular Charter Ports in Turkey',
    excerpt: 'Bodrum, Göcek, Fethiye and Marmaris compared: which charter base suits your trip?',
    body: [
      ['Bodrum', 'Lively, stylish and close to the Greek islands. [Blue cruise from Bodrum](/blue-cruise-bodrum/).'],
      ['Göcek', 'Sheltered, calm and ideal for families. [Blue cruise from Göcek](/blue-cruise-gocek/).'],
      ['Fethiye', 'Gateway to the Blue Lagoon and Lycian coast. [Fethiye to Kekova](/routes/fethiye-kas-kekova/).'],
      ['Marmaris', 'Our home port, opening onto Bozburun, Datça and Rhodes. [Blue cruise from Marmaris](/blue-cruise-marmaris/).'],
    ],
  },
  {
    slug: 'how-far-is-fethiye-to-the-blue-lagoon', date: '2026-12-02',
    title: 'How Far Is Fethiye from the Blue Lagoon?',
    excerpt: 'Distances, travel times and the best way to see Ölüdeniz’s Blue Lagoon: from the water.',
    body: [
      ['By road', 'Ölüdeniz is roughly 14 km from Fethiye town, about 25 minutes by car.'],
      ['By sea', 'From Fethiye harbor, the lagoon is a short cruise along the coast. On a charter you can anchor nearby early in the morning, before the day-trip boats arrive.'],
      ['Nearby', 'Butterfly Valley and Gemiler Island are close by and feature on our [Göcek itinerary](/7-night-gulet-cruise-itinerary-gocek-fethiye-dalyan-gocek/).'],
      ['Why Dead Sea?', 'Ölüdeniz means Dead Sea in Turkish, a nod to how still the lagoon’s water is. More in our article on the [Dead Sea of Turkey](/dead-sea-turkey/).'],
    ],
  },
  {
    slug: 'dead-sea-turkey', date: '2026-11-30',
    title: 'Ölüdeniz: Turkey’s “Dead Sea”',
    excerpt: 'Why Turkey’s most photographed lagoon is called the Dead Sea, and how to enjoy it at its best.',
    body: [
      ['The name', 'Ölüdeniz translates as Dead Sea. It has nothing to do with the salt lake in the Middle East; the name refers to the lagoon’s remarkable calm, even when the open sea is rough.'],
      ['What to see', 'A sand spit, turquoise shallows and the Babadağ mountain behind, where paragliders launch high above the bay.'],
      ['Best by yacht', 'Arrive by water early or late in the day. It is an easy stop on a [Göcek blue cruise](/blue-cruise-gocek/).'],
    ],
  },
  {
    slug: 'how-long-is-a-yacht-charter-season', date: '2026-11-28',
    title: 'How Long Is the Yacht Charter Season in the Mediterranean?',
    excerpt: 'When the season opens and closes in Turkey, Greece and Croatia, and which weeks offer the best value.',
    body: [
      ['Turkey', 'Roughly May to October, with the warmest water in August and September.'],
      ['Greece', 'Similar, with the meltemi strongest in July and August. See [the meltemi winds](/meltemi-winds/).'],
      ['Croatia', 'Late May to late September; June and September are ideal. See [yacht charter in Croatia](/croatia/).'],
      ['Best value', 'Shoulder weeks in May, June, late September and October. Read [the best time to charter in Turkey](/best-time-to-charter-a-yacht-in-turkey/).'],
    ],
  },
  {
    slug: 'the-most-visited-greek-island-in-the-2024-summer-season', date: '2026-11-26',
    title: 'The Most Visited Greek Islands, and Quieter Alternatives by Yacht',
    excerpt: 'Crete, Rhodes and Santorini draw the crowds. Here is how a yacht lets you enjoy them and find quieter alternatives.',
    body: [
      ['The big names', 'Crete and Rhodes welcome the largest numbers of visitors each summer, while Santorini and Mykonos draw outsized crowds for their size, especially on cruise-ship days.'],
      ['The yacht advantage', 'A private yacht lets you arrive early or late, anchor away from the busiest beaches and dine where the day-trippers never reach.'],
      ['Quieter alternatives', 'Symi, Tilos and Nisyros in the Dodecanese are close to Turkey and far calmer. See our [gulet charter in the Greek islands](/gulet-greek-islands/).'],
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-charter-a-yacht-in-greece-2025-guide', date: '2026-12-12',
    title: 'How Much Does It Cost to Charter a Yacht in Greece? (2027 Guide)',
    excerpt: 'Charter fees, provisioning, VAT and crew gratuity: a clear breakdown of what a crewed yacht charter in Greece costs in 2027.',
    body: [
      ['Charter fee', 'Crewed gulets and motor sailers typically start around €20,000 a week in high season, while larger motor yachts run well into six figures. Shoulder weeks are often noticeably cheaper.'],
      ['Advance provisioning allowance', 'Usually 25 to 35 percent of the charter fee, covering food, drinks, fuel and port fees. Unused funds are refunded.'],
      ['VAT and local taxes', 'Charters in Greek waters carry VAT and cruising taxes, which depend on the yacht and itinerary. We show them on every quote.'],
      ['Gratuity', 'Customarily 10 to 15 percent, at your discretion.'],
      ['Get a quote', 'See [Greece](/greece/) and [our fleet](/boat-category/luxury-yachts/), or [request a quote](/request-a-quote/).'],
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-charter-a-yacht-in-turkey', date: '2026-12-12',
    title: 'How Much Does It Cost to Charter a Yacht in Turkey? (2027 Guide)',
    excerpt: 'A clear 2027 breakdown of crewed yacht charter costs in Turkey: charter fee, provisioning, extras and gratuity.',
    body: [
      ['Charter fee', 'Across our fleet, weekly rates run from roughly €20,000 for a well-appointed gulet to €240,000 for the largest motor yachts in peak season.'],
      ['What drives the price', 'Size, age and finish of the yacht, number of crew, water toys and, above all, the week. July and August cost the most.'],
      ['Provisioning and extras', 'Food, drinks, fuel and marina fees are usually covered by an advance provisioning allowance. Ask whether the quote includes VAT; ours always state it clearly.'],
      ['Gratuity', '10 to 15 percent of the charter fee is customary for excellent service.'],
      ['Compare yachts', 'Browse [gulets](/boat-category/gulets/) and [motor yachts](/boat-category/motor-yachts/), or [request a quote](/request-a-quote/).'],
    ],
  },
];
