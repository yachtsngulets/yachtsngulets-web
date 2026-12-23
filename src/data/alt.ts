// Descriptive, keyword-rich alt text for yacht photos (image search). Scene words come from the
// photo's file name when it says what it shows; otherwise we stay honest and describe the yacht only.
import type { Yacht } from './yachts';
import { portTr, regionTr } from './tr';
import { boatExtra } from './boat-extra';

const kindEn: Record<string, string> = { 'Sailing Yacht': 'luxury sailing yacht', 'Motor Yacht': 'motor yacht', 'Motor Sailer': 'motor sailer', 'Luxury Gulet': 'luxury gulet', Gulet: 'gulet', Trawler: 'trawler yacht' };
const kindTr: Record<string, string> = { 'Sailing Yacht': 'lüks yelkenli yat', 'Motor Yacht': 'motoryat', 'Motor Sailer': 'motorsailer', 'Luxury Gulet': 'lüks gulet', Gulet: 'gulet', Trawler: 'trawler yat' };
const regEn: Record<string, string> = { turkey: 'Turkey', greece: 'Greece', croatia: 'Croatia' };

// [file-name pattern, English scene, Turkish scene] — first match wins, so specific before generic.
const scenes: [RegExp, string, string][] = [
  [/jacuzzi/, 'deck jacuzzi', 'güvertedeki jakuzi'],
  [/jet-?ski|seabob|water-?toys|kayak|paddle|(^|-)sups?(-|$)|tender/, 'water toys', 'deniz oyuncakları'],
  [/en-?suite|(^|-)(bath|bathroom|shower|wc|toilet)s?(-|$)/, 'en-suite bathroom', 'kabin banyosu'],
  [/master/, 'master cabin', 'master kabin'],
  [/vip/, 'VIP cabin', 'VIP kabin'],
  [/twin/, 'twin cabin', 'twin kabin'],
  [/double|cabin|(^|-)beds?(-|$)/, 'guest cabin', 'misafir kabini'],
  [/saloon|salon|lounge-and|indoor/, 'saloon', 'salon'],
  [/galley|kitchen/, 'galley', 'mutfak'],
  [/dining|dinner|dinning|(^|-)table(-|$)/, 'alfresco dining on deck', 'güvertede açık hava yemek alanı'],
  [/mat+ress/, 'sun mattresses', 'güneşlenme minderleri'],
  [/sun-?deck|flybridge/, 'sun deck', 'güneşlenme güvertesi'],
  [/sunbed|sunbath|fore-?deck|front-deck|(^|-)(bow|front)(-|$)/, 'foredeck sun loungers', 'baş güverte minderleri'],
  [/aft-?deck|stern/, 'aft deck', 'kıç güverte'],
  [/night|sunset|lights/, 'lit up at dusk', 'akşam ışıklarıyla'],
  [/drone|aerial|dji/, 'aerial view at anchor', 'demirde, havadan görünüm'],
  [/under-sail|sailing/, 'under sail', 'yelken açmışken'],
  [/corridor|hallway|interior/, 'interior', 'iç mekan'],
  [/exterior|profile|(^|-)side(-|$)/, 'exterior', 'dış görünüm'],
];

export function sceneOf(src = '') {
  const f = decodeURIComponent(src.split('/').pop() ?? '').toLowerCase().replace(/[_ .]+/g, '-');
  return scenes.find(([re]) => re.test(f));
}

/** Short, natural alt text (no keyword stuffing). Hero/card: no k. Gallery: k = photo index. */
export function yachtAlt(y: Yacht, lang: 'en' | 'tr', src?: string, k?: number) {
  const own = src && k != null && Object.entries(boatExtra[y.slug]?.alts ?? {}).find(([f]) => src.split('/').pop()!.startsWith(f));
  if (own) return own[1][lang === 'tr' ? 1 : 0];
  const s = sceneOf(src);
  if (lang === 'tr') {
    const where = y.port ? portTr[y.port] ?? y.port : regionTr[y.region];
    const kind = kindTr[y.type] ?? 'yat';
    if (k == null) return `${y.name}, ${y.length} m ${kind}, ${where}`;
    return s ? `${y.name} ${kind}: ${s[2]}` : `${y.name} ${kind}, ${where} (fotoğraf ${k + 1})`;
  }
  const where = y.port ? `${y.port}, ${regEn[y.region]}` : regEn[y.region];
  const kind = kindEn[y.type] ?? 'yacht';
  if (k == null) return `${y.name}, a ${y.length} m ${kind} in ${where}`;
  const sc = s?.[1];
  return sc ? `${y.name} ${kind}: ${sc}` : `${y.name} ${kind} in ${y.port ?? regEn[y.region]}, photo ${k + 1}`;
}
