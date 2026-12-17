// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// DRAFT=true keeps the whole site out of search engines (noindex + robots Disallow).
// Flip to false only on launch day, after final approval.
export default defineConfig({
  site: 'https://yachtsngulets.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !/\/(thank-you|404|privacy|terms)\//.test(p) })],
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
  image: { domains: ['miryaguletcharter.com', 'yachtsngulets.com', 'ebluecruise.com', 'otiumyachts.com', 'foto.goldenyachting.com', 'www.goldenyachting.com', 'tanwayyachting.com', 'imagedelivery.net', 'akasiayachting.com', 'www.dropbox.com', 'sandayachting.com', 'firebasestorage.googleapis.com', 'www.denizticaretodasi.org.tr', 'mto.org.tr', 'lh3.googleusercontent.com'], remotePatterns: [{ protocol: 'https', hostname: '**.dropboxusercontent.com' }] },
});
