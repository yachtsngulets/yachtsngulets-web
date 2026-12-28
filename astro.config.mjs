// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import noGBreve from './integrations/no-g-breve.mjs';
import nofollowExternal from './integrations/nofollow-external.mjs';

// Site is live: indexable by default. PUBLIC_DRAFT=true brings back noindex + draft badge.
export default defineConfig({
  site: 'https://yachtsngulets.com',
  trailingSlash: 'always',
  integrations: [noGBreve(), nofollowExternal(), sitemap({ filter: (p) => !/\/(thank-you|404|privacy|terms|talep-raporu)\//.test(p) })],
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
  image: { domains: ['miryaguletcharter.com', 'yachtsngulets.com', 'ebluecruise.com', 'otiumyachts.com', 'foto.goldenyachting.com', 'www.goldenyachting.com', 'tanwayyachting.com', 'imagedelivery.net', 'akasiayachting.com', 'www.dropbox.com', 'sandayachting.com', 'firebasestorage.googleapis.com', 'www.denizticaretodasi.org.tr', 'mto.org.tr', 'lh3.googleusercontent.com', 'www.turkyacht.com', 'maviyolculuk.org'], remotePatterns: [{ protocol: 'https', hostname: '**.dropboxusercontent.com' }] },
});
