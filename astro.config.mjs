// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import noGBreve from './integrations/no-g-breve.mjs';
import nofollowExternal from './integrations/nofollow-external.mjs';

// Sale pages that are noindex for now (types without a yacht, the sample listing) stay out of the sitemap.
const hiddenSale = (url) => {
  if (!/\/(yachts-for-sale|satilik-tekneler)\//.test(url)) return false;
  const file = `dist${new URL(url).pathname}index.html`;
  return existsSync(file) && readFileSync(file, 'utf8').includes('name="robots" content="noindex');
};

// Site is live: indexable by default. PUBLIC_DRAFT=true brings back noindex + draft badge.
export default defineConfig({
  site: 'https://yachtsngulets.com',
  trailingSlash: 'always',
  integrations: [noGBreve(), nofollowExternal(), sitemap({ filter: (p) => !/\/(thank-you|404|privacy|terms|talep-raporu|tekne-bilgi-formu)\//.test(p) && !hiddenSale(p) })],
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
  image: { domains: ['miryaguletcharter.com', 'yachtsngulets.com', 'ebluecruise.com', 'otiumyachts.com', 'foto.goldenyachting.com', 'www.goldenyachting.com', 'tanwayyachting.com', 'imagedelivery.net', 'akasiayachting.com', 'www.dropbox.com', 'sandayachting.com', 'firebasestorage.googleapis.com', 'www.denizticaretodasi.org.tr', 'mto.org.tr', 'lh3.googleusercontent.com', 'www.turkyacht.com', 'maviyolculuk.org'], remotePatterns: [{ protocol: 'https', hostname: '**.dropboxusercontent.com' }] },
});
