// Internal linking for journal posts and guides (user, 2026-12-18): besides money keywords, link with
// natural search queries and long-tail sentences, in US, UK and Australian phrasing.
// Rules: homepage-keyword anchors ("yacht charter / hire / boat holiday in Turkey") only ever point to "/".
// Clean URLs only (no query strings). Never link a page to itself or twice to the same target.
import type { Article } from './articles';

type L = [anchor: string, url: string];

// Long-tail anchors that point to the homepage. One per article, picked by slug so the wording varies.
const HOME: string[] = [
  'where to hire a private crewed yacht in Turkey',
  'how to plan a private yacht holiday in Turkey',
  'what a luxury yacht charter in Turkey includes',
  'renting a yacht with a captain and crew in Turkey',
  'booking a private boat holiday in Turkey',
  'how a crewed yacht charter in Turkey works, start to finish',
  'planning a week or a fortnight on a private yacht in Turkey',
  'choosing a luxury yacht for your Turkey holiday',
];

// Topical long-tail links, chosen when the article's slug or title matches.
const TOPICS: [RegExp, L[]][] = [
  [/is-early-booking|how-long-does-it-take-to-book|10-tips-to-make|best-time-to-charter-a-yacht/i, [['planning a gulet week for summer 2027, month by month', '/planning-a-gulet-week-for-summer-2027-month-by-month/']]],
  [/bozburun-shipyards|basics-about-gulet|blue-voyage-turkey|blue-cruise-turkey/i, [['what a Turkish yacht is called, and what gulet means', '/what-does-gulet-mean-turkish-boat-names-explained/']]],
  [/10-percent-rule|bozburun-shipyards|turkish-gulets-different/i, [['what it takes to buy a gulet of your own in Turkey', '/how-to-buy-a-gulet-in-turkey/'], ['Turkish gulets for sale, with prices', '/yachts-for-sale/gulets/'], ['how to sell a yacht or gulet in Turkey', '/how-to-sell-a-yacht-in-turkey/']]],
  [/cost|price|budget|apa|expens/i, [['how much it costs to charter a yacht in Turkey for a week', '/how-much-does-it-cost-to-charter-a-yacht-in-turkey/'], ['what the 10% rule for yachts means, and whether to own or charter', '/the-10-percent-rule-for-yachts-owning-vs-chartering/']]],
  [/greek|greece|island|dodecanese|cyclades|kos|rhodes|symi|mykonos/i, [['which Greek islands you can sail to from Turkey', '/the-closest-greek-islands-to-turkey-your-gateway-to-paradise/'], ['chartering a crewed yacht in the Greek islands', '/greece/']]],
  [/bodrum|didyma|knidos|datca|datça/i, [['what a week on a yacht from Bodrum looks like', '/blue-cruise-bodrum/']]],
  [/gocek|göcek|fethiye|lycia|lagoon|butterfly|kekova|dalyan|oludeniz/i, [['the calmest bays for a first yacht holiday, around Göcek and Fethiye', '/blue-cruise-gocek/']]],
  [/marmaris|hisaronu|hisarönü|bozburun|selimiye|orhaniye|symi/i, [['sailing from Marmaris to the quiet Bozburun peninsula', '/blue-cruise-marmaris/']]],
  [/croatia|split|dubrovnik|hvar/i, [['hiring a crewed yacht in Croatia', '/croatia/']]],
  [/gulet|blue-cruise|blue-voyage|caique/i, [['how to choose a luxury gulet with a full crew', '/boat-category/gulets/']]],
  [/motor|superyacht|speed/i, [['renting a luxury motor yacht on the Turkish coast', '/boat-category/motor-yachts/']]],
  [/route|itinerar|nights|week|days/i, [['a day-by-day seven-night yacht itinerary', '/routes/']]],
  [/season|weather|wind|meltemi|month|september|october|when/i, [['the best month to hire a yacht in Turkey', '/best-time-to-charter-a-yacht-in-turkey/']]],
  [/short|few-days|weekend|gap-charter/i, [['booking a short three- to five-night gulet charter', '/short-gulet-charters-3-4-5-nights-gap-charters-one-way/']]],
  [/couple|honeymoon|romantic|cabin/i, [['choosing a gulet for four or eight couples', '/gulet-charter-for-couples-4-couples-8-couples-cabin-guide/']]],
  [/corporate|company|incentive|summit|offsite|retreat/i, [['planning a seven-night corporate group cruise from Bodrum', '/corporate-group-cruise-7-nights-turkish-aegean-from-bodrum/']]],
  [/group|corporate|reunion|birthday|milestone|12-guest|couples|wedding/i, [['private gulets for large groups of 14 to 36 guests', '/blue-cruise-for-large-groups/']]],
  [/birthday|celebrat|milestone|anniversar|large-groups/i, [['celebrating a 30th, 40th or 50th birthday on a private yacht', '/birthday-yacht-celebrations/'], ['hiring a gulet for a 30th or 40th birthday with friends', '/birthday-gulet-hire-turkey-celebration-charter-with-friends/']]],
  [/family|kids|children|group|wedding|proposal|celebrat|honeymoon/i, [['which yachts suit families and larger groups', '/boat-category/luxury-yachts/']]],
  [/book|plan|tips|first|guide|expect/i, [['how booking a private blue cruise works', '/how-to-book-a-private-blue-cruise-holiday/']]],
];

// Fallbacks so every article gets at least two non-homepage links.
const DEFAULTS: L[] = [
  ['the hand-picked luxury yachts we charter', '/boat-category/luxury-yachts/'],
  ['a gulet or a motor yacht: which suits you', '/gulet-or-motor-yacht/'],
  ['a day-by-day seven-night yacht itinerary', '/routes/'],
];

// First-mention links inside the text (max 2 per article).
const INLINE: [RegExp, string][] = [
  [/\bGöcek\b/, '/blue-cruise-gocek/'],
  [/\bBodrum\b/, '/blue-cruise-bodrum/'],
  [/\bMarmaris\b/, '/blue-cruise-marmaris/'],
  [/\b[Mm]otor yachts?\b/, '/boat-category/motor-yachts/'],
  [/\b[Ll]uxury gulets?\b/, '/boat-category/gulets/'],
  [/\bGreek [Ii]slands\b/, '/greece/'],
  [/\bCroatia\b/, '/croatia/'],
];


// Contextual homepage links in the highest-traffic posts (2026-12-20 page-1 push for the tracked homepage
// keywords). One sentence appended to the first section, each with a different keyword variant as anchor.
// These anchors may only ever point to "/".
const HOME_INLINE: Record<string, string> = {
  'the-closest-greek-islands-to-turkey-your-gateway-to-paradise': 'Many of our guests see both coasts in one trip: a [private yacht charter in Turkey](/) can cross to Kos, Rhodes or Symi once the paperwork for Greek waters is in place.',
  'how-much-does-it-cost-to-charter-a-yacht-in-greece-2025-guide': 'If you are comparing destinations, a [yacht charter in Turkey](/) often works out lower for a comparable crewed boat, partly because fuel and harbor fees are included on most Turkish gulets.',
  'top-6-international-airports-in-turkey-gates-to-vacation': 'For [yacht holidays in Turkey](/), the airports that matter most are Milas-Bodrum and Dalaman, both within an hour of the main charter marinas.',
  'top-4-most-popular-ports-in-turkey': 'Bodrum, Göcek and Marmaris are also where most [Turkey charter boats](/) are based, so they double as the natural starting points for a week on the water.',
  'what-is-the-mean-budget-friendly-gulet-sailing': 'If you would rather step up from a budget cabin to a whole boat of your own, start with [yacht rental in Turkey](/) with a captain and crew included.',
  'dead-sea-turkey': 'Ölüdeniz is easiest to enjoy from the water, and it is a favorite stop on [boat holidays in Turkey](/) that start from Göcek or Fethiye.',
  'how-long-is-a-yacht-charter-season': 'On the Turkish coast, the season for a [luxury yacht charter](/) runs from late April to late October, with the calmest, warmest water from June to September.',
  'the-most-preferred-fish-species-in-turkey': 'On a [yacht holiday in Turkey](/), you can often buy the day\'s catch straight from a local fishing boat and have it grilled on board.',
  'blue-voyage-turkey': 'Today the same coves are sailed on [luxury yacht charters in Turkey](/), from classic wooden gulets to modern motor yachts.',
  'meltemi-winds': 'For a [boat charter in Turkey](/), the meltemi matters most north of Bodrum; the bays around Göcek and Fethiye stay calmer through the summer.',
  'best-things-to-do-on-a-yacht-in-turkey': 'Everything on this list can be arranged on a [private yacht in Turkey](/), where the crew plans each day around your group.',
  'closest-airport-to-bodrum-turkey': 'Most guests on a [yacht rental in Turkey](/) from Bodrum land at Milas-Bodrum and are on board within the hour.',
  'turkey-in-asia-or-europe': 'Whichever continent you count it in, the Aegean and Mediterranean coasts are where [Turkey yacht charters](/) happen, from Bodrum in the west to Kas in the south.',
  'basics-about-gulet-charters': 'A gulet is only one of the choices for a [private yacht charter](/); motor sailers and motor yachts suit guests who want more speed or more space.',
  'blue-voyage-destinations': 'Each of these destinations is within a week\'s cruising of the main bases for a [luxury yacht in Turkey](/): Bodrum, Göcek and Marmaris.',
  'how-far-is-fethiye-to-the-blue-lagoon': 'The quietest way to see the lagoon is early in the morning from your own boat, which is why it features on so many [yacht charter Turkey](/) itineraries from Fethiye.',
  'the-most-visited-greek-island-in-the-2024-summer-season': 'Several of these islands are an easy day from the Turkish coast, so a [yacht holiday in Turkey](/) can include a Greek island or two.',
  'fethiye-to-butterfly-valley-an-informational-guide': 'Butterfly Valley can only be reached by sea or a steep path, so it is one of the classic stops on a [Turkey yacht](/) week from Fethiye or Göcek.',
};

const LEADS = [
  (a: string[]) => `Still planning? Read up on ${a[0]}, ${a[1]} and ${a[2]}.`,
  (a: string[]) => `If you are weighing up your options, see ${a[0]}, then ${a[1]}, or have a look at ${a[2]}.`,
  (a: string[]) => `Useful next reads: ${a[0]}; ${a[1]}; and ${a[2]}.`,
];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const LINK = /\[[^\]]+\]\([^)]+\)/g;

function linkFirst(text: string, re: RegExp, url: string): string | null {
  // Only touch text outside existing [..](..) links.
  const parts = text.split(LINK);
  const links = text.match(LINK) || [];
  for (let i = 0; i < parts.length; i++) {
    const m = parts[i].match(re);
    if (m && m.index !== undefined) {
      parts[i] = parts[i].slice(0, m.index) + `[${m[0]}](${url})` + parts[i].slice(m.index + m[0].length);
      return parts.map((p, j) => p + (links[j] ?? '')).join('');
    }
  }
  return null;
}

export function interlink(a: Article): Article {
  if (a.sale) return a; // buyer guides carry their own links
  const self = `/${a.slug}/`;
  const all = a.body.map(([, x]) => x).join('\n');
  const linked = new Set([...all.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]));
  const body = a.body.map(([h, x]) => [h, x] as [string, string]);
  const homeLine = HOME_INLINE[a.slug];
  if (homeLine && !linked.has('/') && body.length) { body[0][1] = `${body[0][1]}\n\n${homeLine}`; linked.add('/'); }

  // 1) First-mention inline links.
  let added = 0;
  for (const [re, url] of INLINE) {
    if (added >= 2 || url === self || linked.has(url)) continue;
    for (const sec of body) {
      const out = linkFirst(sec[1], re, url);
      if (out) { sec[1] = out; linked.add(url); added++; break; }
    }
  }

  // 2) Closing "keep planning" line: one homepage long-tail anchor + two topical ones.
  const key = `${a.slug} ${a.title}`;
  const h = hash(a.slug);
  const picks: L[] = [];
  if (!linked.has('/') ) picks.push([HOME[h % HOME.length], '/']);
  const pool = TOPICS.filter(([re]) => re.test(key)).flatMap(([, ls]) => ls).concat(DEFAULTS);
  for (const l of pool) {
    if (picks.length >= 3) break;
    if (l[1] === self || linked.has(l[1]) || picks.some((p) => p[1] === l[1])) continue;
    picks.push(l);
  }
  if (picks.length === 2) picks.push(...DEFAULTS.filter((l) => l[1] !== self && !linked.has(l[1]) && !picks.some((p) => p[1] === l[1])).slice(0, 1));
  if (picks.length === 3) {
    const lead = LEADS[h % LEADS.length](picks.map(([t, u]) => `[${t}](${u})`));
    body.push(['Keep planning your charter', lead]);
  }
  return { ...a, body };
}
