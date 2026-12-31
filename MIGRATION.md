# URL migration (rule: keep every existing URL; 301 only when unavoidable)

Kept 1:1 in the new site:
/, /boat-category/luxury-yachts/, /boat-category/gulets/, /boat-category/motor-yachts/,
/boats/<slug>/ (slugs kept for yachts that stay in the fleet), /routes/, /turkey/, /greece/, /croatia/, /italy/,
/request-a-quote/, /frequently-asked-questions/, /contact-us/, /about-us/, /testimonials/, /blog/,
/how-to-book-a-private-blue-cruise-holiday/

Still to migrate with rewritten copy (same URL, do NOT redirect):
/blue-cruise-turkey/, /gulet-charter/, /blue-voyage-turkey/, /gulet-greek-islands/, /turkish-gulets/,
/gulet-cruises-turkey/, /meltemi-winds/, /travel-and-yacht-agency-cooperation-with-mirya-yachting/,
/10-tips-to-make-your-gulet-charter-planning-easier/, /basics-about-gulet-charters/, all /blog/ posts, /tr/ pages

301 (unavoidable: yacht no longer in the VIP fleet) -> /boat-category/luxury-yachts/  (see vercel.json)
elara-1, tersane-8, boreas, queen-of-rtt, s-nur-taylan, nevra-queen, motto-gulet, son-of-wind, north-wind,
long-island, gulmaria, yazz, silver-moon, simay-s, maske-3, floki, calm-down, cinar-yildizi

Added 2026-12-31 (addresses that returned 404): Turkish boat URLs without -gulet/-yat, the old /gulet/<name>/, /motor-yachts/<name>/ etc.
folders, old .html pages and /feed/ URLs. When a boat is added or renamed, add its slug to the two /tr/boats/:slug(...)/ rules in vercel.json too.

Launch day (done in the go-live PR): PUBLIC_DRAFT defaults to false, remove X-Robots-Tag header in vercel.json, replace public/robots.txt,
crawl old sitemap against new build (every old URL must return 200 or 301), submit sitemap in Search Console.
