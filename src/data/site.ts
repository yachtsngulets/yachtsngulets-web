// Live since launch: set PUBLIC_DRAFT=true only to put the site back into draft (noindex + draft badge).
export const DRAFT = (import.meta.env.PUBLIC_DRAFT ?? 'false') === 'true';

export const site = {
  name: 'Mirya Yachting',
  legalName: 'Mirya Yatçılık Bilişim Tur. İth. İhr. San. ve Tic. Ltd. Şti.',
  agency: 'Mavi Gök Turizm Seyahat Acentesi',
  tursab: '11615',
  url: 'https://yachtsngulets.com',
  since: 2011,
  // label = the person; line = the wording shown next to the number (owner, 2026-12-29).
  phones: [
    { label: 'Barış Erdemir', line: { en: 'Barış Erdemir', tr: 'Barış Erdemir' }, display: '+90 537 053 8416', tel: '+905370538416', photo: '/team/baris-erdemir.jpg' },
    { label: 'Burcu Avcı Erdemir', line: { en: 'Office mobile number', tr: 'Ofis cep telefonu' }, display: '+90 544 878 4852', tel: '+905448784852', photo: '/team/burcu-avci-erdemir.jpg' },
  ],
  whatsapp: '905370538416',
  email: 'miryayachting@gmail.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mirya+Yachting%2C+Kordon+Cd.+6%2F4%2C+48700+Marmaris',
  address: { street: 'Tepe Mah. Kordon Cad. No: 6/4', postal: '48700', city: 'Marmaris', region: 'Muğla', country: 'TR' },
  social: {
    instagram: 'https://www.instagram.com/miryayachtingturkey/',
    facebook: 'https://www.facebook.com/yachtsandgulets',
    youtube: 'https://www.youtube.com/@miryayachting',
    pinterest: 'https://www.pinterest.com/yachtsngulets1/',
  },
  // Office hours in Turkey time (UTC+3). Shown to visitors in their own time zone.
  hours: { open: 9, close: 21, tz: 'Europe/Istanbul' },
  // Hero video: drop files in /public/video/ and set paths here. Empty = poster only.
  heroVideo: { mp4: '', webm: '', mobileMp4: '' },
};

// Indicative FX for display only. Contracts are in EUR. Update before launch.
export const fx = { EUR: 1, USD: 1.17, AUD: 1.78, GBP: 0.87 } as const;

export const nav = [
  { href: '/all-boats/', label: 'The Fleet' },
  { href: '/turkey/', label: 'Turkey' },
  { href: '/greece/', label: 'Greece' },
  { href: '/croatia/', label: 'Croatia' },
  { href: '/routes/', label: 'Itineraries' },
  { href: '/how-to-book-a-private-blue-cruise-holiday/', label: 'How It Works' },
  { href: '/blog/', label: 'Journal' },
  { href: '/about-us/', label: 'About' },
];
