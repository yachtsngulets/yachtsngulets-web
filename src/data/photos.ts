import { extraPhotos } from './fleet-extra';
import { pruvaPhotos } from './fleet-pruva';
import { ebPhotos } from './fleet-eblue';
import { hrPhotos } from './fleet-hr';
import { sandaPhotos } from './fleet-sanda';
import { barbarosPhotos } from './fleet-barbaros';
import { mioPhotos } from './fleet-miovento';
import { remziPhotos } from './fleet-remzi';
import { ubiPhotos } from './fleet-ubibene';
import { albatrosPhotos } from './fleet-albatros';
import { ruzannaPhotos } from './fleet-ruzanna';
import { libertaPhotos } from './fleet-laliberta';
import { caferoglu8Photos } from './fleet-caferoglu8';
import { ametistPhotos } from './fleet-ametist';
import { onlyReachable } from './reach';
import { KEPT as K } from './kept';
// Photo sources (owner's own sites, plus the partner-hosted images the owner's ebluecruise.com already uses). Images are downloaded and optimized at build time on Vercel.
// Yachts missing here use the illustrated placeholder until photos are supplied.
const M = 'https://miryaguletcharter.com/wp-content/uploads/';
const O = 'https://otiumyachts.com/wp-content/uploads/';
// Homepage hero (owner's pick, 2026-12-17): Boa Kingdom at dusk, deck and masts lit.
export const HERO = { src: M + '2026/11/boa-kingdom-motorsailer-2-scaled.jpg', alt: 'Sailing yacht Boa Kingdom at dusk, her deck and masts lit, in a calm bay below dark hills', trAlt: 'Alacakaranlıkta, güvertesi ve direkleri ışıklı Boa Kingdom; koyu tepelerin önündeki sakin bir koyda' };
export const photos: Record<string, string[]> = {
  ...extraPhotos,
  ...pruvaPhotos,
  ...ebPhotos,
  ...hrPhotos,
  ...sandaPhotos,
  ...barbarosPhotos,
  ...mioPhotos,
  ...remziPhotos,
  ...ubiPhotos,
  ...albatrosPhotos,
  ...ruzannaPhotos,
  ...libertaPhotos,
  ...caferoglu8Photos,
  ...ametistPhotos,
  // Best first: aerial at anchor, stern, aft-deck table, mooring, then cabins and bathrooms.
  'belleza-del-mar': [11, 2, 4, 1, 5, 6, 7, 8, 9, 10, 3].map((i) => `${M}2026/11/belleza-del-mar-gulet-${i}.jpg`),
  // Best first: numbers = our own photos, names = photos on the Golden Yachting page the owner sent (2026-12-26), for the sails, dressed cabins and bunk cabin.
  'maske-5': [6, 'ee66cceae81a64b3cada432b5b9b0a15-jpg-D7U.jpg', 2, 8, 'c56720752f2badcc0b10a4053543e67b-jpg-do8.jpg', 'dac3b0f98947b96bee2c55f30039e0cc-jpg-O05.jpg', 13, 'daa897182d592db4161f4059949e0de0-jpg-xGw.jpg', '61784179d96b80d469bbf7155f27bea5-jpg-3fg.jpg', '2ac824a54b9d2e234a8036b7ad7b0cb9-jpeg-txg.jpeg', 14, 7]
    .map((i) => (typeof i === 'number' ? `${M}2023/02/maske-5-gulet-photo-${i}.jpeg` : `https://foto.goldenyachting.com/templates/goldenyachting/uploads/2023/04/04/goldenyachting_${i}`)),
  // New shoot with her navy hull (the old photos showed a green one), from the Golden Yachting page the owner sent (2026-12-29).
  // Best first: bow, stern, aft-deck table, foredeck, flybridge, saloon, three cabins, bathroom, from above.
  'golden-story': ['03', '06', '09', '14', '19', '20', '22', '28', '32', '33', '35', '01'].map((n) => `https://www.goldenyachting.com/img/golden/story-${n}.jpg`),
  maia: ['2025/12/MAIA_01_special-drone_.jpg', '2025/12/MAIA_02_exterior_.jpg', '2025/12/MAIA_41_lifestyle_.jpg'].map((p) => M + p),
  omnia: ['2025/12/OMNIA_34.jpg', '2025/12/OMNIA_01.jpg', '2025/12/OMNIA_32.jpg'].map((p) => M + p),
  acapella: ['2025/12/01_Acapella_air.jpg', '2025/12/02_Acapella_air.jpg', '2025/12/38_Acapella_ext.jpg'].map((p) => M + p),
  'son-de-mar': ['2025/12/SON-DE-MAR-08.jpg', '2025/12/SON-DE-MAR-01.jpg', '2025/12/SON-DE-MAR-06.jpg'].map((p) => M + p),
  'all-about-u-2': [1, 2, 3].map((i) => `${M}2026/11/all-about-u-2-gulet-${i}.jpg`),
  babylon: [1, 2, 3].map((i) => `${M}2026/11/babylon-gulet-${i}.jpg`),
  'bella-mare': ['170', '178', '172'].map((i) => `${M}2024/05/Bellamare-2023-${i}.jpg`),
  'boa-kingdom': [1, 2, 3].map((i) => `${M}2026/11/boa-kingdom-motorsailer-${i}-scaled.jpg`),
  canaria: [1, 2, 3].map((i) => `${M}2026/11/canaria-gulet-${i}.jpg`),
  'carpe-diem-v': [1, 2, 3].map((i) => `${M}2026/11/carpe-diem-v-gulet-${i}.jpg`),
  'de-love': [1, 2, 3].map((i) => `${M}2026/11/de-love-gulet-${i}.jpg`),
  'deep-water': [1, 2, 3].map((i) => `${M}2026/11/motor-yacht-deep-water-${i}.jpg`),
  'dolce-mare': ['2022/11/Dolce-Mare-gulet_05-1.jpg', '2022/11/Dolce-Mare-gulet_10.jpg'].map((p) => M + p),
  'esma-sultan': ['2025/12/photo-50-esma-.jpg', '2025/12/photo-51-esma.jpg'].map((p) => M + p),
  'good-life': [1, 2, 3].map((i) => `${M}2026/11/good-life-gulet-${i}.jpg`),
  'kaptan-mehmet-bugra': ['2025/12/aft-photo-of-the-kmb.jpg', '2025/12/new-style-aft-deck-on-mehmet-bugra.jpeg', '2025/12/sunbeds-on-deck-.jpeg'].map((p) => M + p),
  'kaptan-kadir': [`${M}2026/11/kaptan-kadir-gulet-1.jpg`],
  'cruise-to-turkey-king-of-the-sea': ['2025/10/Yacht-king-of-the-sea-photo-1.jpg', '2025/10/king-of-the-sea-photo-3.webp', '2025/10/king-of-the-sea-yacht.webp'].map((p) => M + p),
  'la-bella-vita': ['156', '157', '151'].map((i) => `${M}2024/05/La-Bella-Vita-2023-${i}.jpg`),
  'lycian-queen-gulet': ['34', '11', '19'].map((i) => `${M}2025/10/LQ-photo-${i}.jpg`),
  'mare-nostrum': [1, 2, 3].map((i) => `${M}2026/11/mare-nostrum-gulet-${i}.jpg`),
  meira: [1, 2, 3].map((i) => `${M}2026/11/meira-gulet-${i}.jpg`),
  'oguz-khan': [1, 2, 3].map((i) => `${M}2026/11/oguz-khan-gulet-${i}.jpg`),
  'queen-of-makri': ['2026/11/qom-photo-5.jpg', '2026/11/qom-photo-2.jpeg', '2026/11/qom-photo-1.jpg'].map((p) => M + p),
  'queen-of-salmakis': [1, 2, 3].map((i) => `${M}2022/10/queen-of-salmakis-gulet-photo${i}.jpg`),
  ariela: ['ariela-aerial-image-2-1-1.webp', 'ariela-aerial-image-5-1-1.webp', 'ariela-aerial-image-4-1.webp'].map((p) => `${K}${p}`),
  go: ['DJI_0086-1024x575-1.webp', 'DJI_0324-1024x575-1.webp', 'DJI_0123-1024x575-1.webp'].map((p) => `${K}${p}`),
  'sanref-falcon-115': ['Sanref-Drone02-1024x575-1.webp', 'Sanref-Drone04-1024x575-1.webp', 'Sanref-Falcon-115-3-768x512-1.webp'].map((p) => `${K}${p}`),
  rem: [1, 2, 3].map((i) => `${K}REM-Motor-Yacht-35m-Turkey-Motor-Yacht-Charter-${i}.webp`),
  archsea: [1, 2, 3].map((i) => `https://ebluecruise.com/yachts/archsea/archsea-motor-yacht-bodrum-0${i}.webp`),
  tanway: ['PSU4077', 'DJI_0404', 'DJI_0253'].map((n) => `https://tanwayyachting.com/wp-content/uploads/2025/02/${n}.webp`),
  'luce-del-mare-gulet': ['1-jpg-7Na', '2-jpg-l4G', '3-jpg-25B'].map((n) => `https://foto.goldenyachting.com/templates/goldenyachting/uploads/2025/05/26/goldenyachting_${n}.jpg`),
  oriy: ['044_ORIY_EXT_09', '043_ORIY_EXT_08', '042_ORIY_EXT_07'].map((n) => `${O}${n}-optimized.jpg`),
  'love-story': ['8qLwCrn3-Tjy', '04krBbRoqvcF', 'hec3jqk8ZJeL'].map((n) => `${O}${n}.webp`),
  'rara-avis': ['DnA0dD7F7dwy', 'OybYMeuNecBE', 'pbRDRHSbrVfL'].map((n) => `${O}${n}-scaled.webp`),
  navilux: ['03', '05', '01'].map((n) => `${O}navilux_yacht_${n}.webp`),
  cataleya: ['mJmpcX-sSvYU', '5E_GOOlmmd8I', '24niSBAdJMXG'].map((n) => `${O}${n}.webp`),
  'morning-star': ['snASPd3bJye6', 'mPG3iK7OM2-w', 'fau-J2of6Y6S'].map((n) => `${O}${n}.webp`),
};
// Photos are fetched only where the build has internet access to these hosts (Vercel), or when forced.
export const REMOTE = !!process.env.VERCEL || process.env.REMOTE_IMAGES === 'true';

// Destination scenery (owner's own sites).
export const destPhotos: Record<string, { src: string; alt: string; tr: string }> = {
  turkey: { src: M + '2025/12/turkey-destination.jpg', alt: 'The turquoise lagoon of Ölüdeniz on Turkey’s Lycian coast', tr: 'Türkiye’nin Likya kıyısında Ölüdeniz lagünü' },
  greece: { src: K + 'greek-islands-yacht-charter-6758.webp', alt: 'A sailing yacht at anchor below white cliffs in the Greek islands', tr: 'Yunan adalarında beyaz kayalıkların önünde demirli bir yelkenli' },
  croatia: { src: M + '2025/12/dubrovnik-croatia-copy-1.webp', alt: 'The walled old town of Dubrovnik on the Adriatic', tr: 'Adriyatik kıyısında surlarla çevrili Dubrovnik eski şehri' },
  italy: { src: K + 'elianora-gulet-2.webp', alt: 'A gulet under way on clear Mediterranean water, seen from above', tr: 'Berrak Akdeniz sularında seyreden bir gulet, yukarıdan' },
};
export const routePhotos: Record<string, { src: string; alt: string; tr: string }> = {
  'gocek-round': { src: M + '2023/01/gocek1.jpg', alt: 'Pine-covered islands and sheltered coves in the Gulf of Göcek', tr: 'Göcek Körfezi’nde çamlarla kaplı adalar ve korunaklı koylar' },
  'bodrum-north-dodecanese': { src: M + '2022/12/Rhodes-Island.jpg', alt: 'A limestone bay on the island of Rhodes in the Dodecanese', tr: 'Onikiadalar’da Rodos adasında kireçtaşı bir koy' },
  'gocek-to-kekova': { src: M + '2025/12/turkey-destination.jpg', alt: 'The lagoon of Ölüdeniz near Fethiye, start of the Lycian coast', tr: 'Likya kıyısının başlangıcı, Fethiye yakınlarında Ölüdeniz lagünü' },
};

// King of the Sea: full-size photos from turkyacht.com (link sent by the owner, 2026-12-28), fetched at build.
// If that host stops answering, the smaller set above stays in place.
const king = 'cruise-to-turkey-king-of-the-sea';
export const kingLarge = REMOTE ? await onlyReachable([
  'DJI_20250515211823_0002_D', 'DJI_20250516013356_0126_D', 'DSC07789', 'DSC07762', 'DSC07632-HDR', 'DSC07652-HDR',
  'DSC07461-HDR', 'DSC07456-HDR', 'DSC07278', 'DSC07221', 'DSC07294', 'DJI_20250516011951_0098_D',
].map((n) => `https://www.turkyacht.com/wp-content/uploads/2024/02/${n}.jpg`)) : [];
if (kingLarge.length >= 6) photos[king] = kingLarge;
