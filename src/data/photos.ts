// Photo sources (owner's own sites). Images are downloaded and optimized at build time on Vercel.
// Yachts missing here use the illustrated placeholder until photos are supplied.
const M = 'https://miryaguletcharter.com/wp-content/uploads/';
const Y = 'https://yachtsngulets.com/wp-content/uploads/';
export const HERO = { src: M + '2025/12/MAIA_01_special-drone_.jpg', alt: 'Luxury yacht Maia at anchor in a turquoise, pine-fringed cove' };
export const photos: Record<string, string[]> = {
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
  ariela: ['ariela-aerial-image-2-1-1.jpg', 'ariela-aerial-image-5-1-1.jpg', 'ariela-aerial-image-4-1.jpg'].map((p) => `${Y}2025/06/${p}`),
  go: ['DJI_0086-1024x575-1.jpg', 'DJI_0324-1024x575-1.jpg', 'DJI_0123-1024x575-1.jpg'].map((p) => `${Y}2025/06/${p}`),
  'sanref-falcon-115': ['Sanref-Drone02-1024x575-1.jpg', 'Sanref-Drone04-1024x575-1.jpg', 'Sanref-Falcon-115-3-768x512-1.jpg'].map((p) => `${Y}2025/06/${p}`),
  rem: [1, 2, 3].map((i) => `${Y}2025/06/REM-Motor-Yacht-35m-Turkey-Motor-Yacht-Charter-${i}.jpg`),
};
// Photos are fetched only where the build has internet access to these hosts (Vercel), or when forced.
export const REMOTE = !!process.env.VERCEL || process.env.REMOTE_IMAGES === 'true';
