# chi.kingspa.com: site move inventory and redirect map

TTR-3732 (Rory, Dec 7, 2026). Built from: the WordPress sitemaps, the WordPress REST API (every page and post), a link crawl of the live site, Search Console clicks and impressions from TTR OS (`/api/v1/seo/pages`, all days TTR OS holds up to Dec 5, 2026, plus the last 28 days), and the old WordPress redirect rules. The same rows are in `redirect-map.csv` next to this file.

Plan words: **kept** = the new site serves the same address (with the trailing slash); **301** = permanent redirect to the new address; **301 (broken today)** = the live site already answers 404 here, so the new site fixes it with a 301; **410** = WordPress-only address, answer Gone; **301 (image)** = old upload address redirects to the new image file.

## Count

| Plan | Addresses |
|---|---|
| kept | 17 |
| 410 | 11 |
| 301 (broken today) | 6 |
| 301 | 5 |
| 301 (image) | 4 |
| **Total** | **43** |

## Tracking found on the live site (carry all of it over)

| What | Id | Where it loads | Notes |
|---|---|---|---|
| Google Tag Manager | `GTM-MR3XHJK3` | every page | **The published container is empty (version 1, zero tags).** So chi.kingspa.com sends nothing to GA4, Google Ads or Meta today. |
| GA4 | none found | | No `G-` id in the page or the container. Search Console still works (it doesn't need tags). |
| Phone, lead events | none | | No `phone_call_click` or `generate_lead` today. |
| Klaviyo | form `V9vTgB` | page code | Same Klaviyo form id as Virginia's site: check it puts Chicago sign-ups in the Chicago list. |
| Fluent Forms | e-coupon email sign-up | /e-coupon/ and others | The live form. The earlier static rebuild in this repo posted it to a GoHighLevel webhook; on the new site forms go to TTR OS. |
| Elfsight Google Reviews, Google Maps embeds | | page code | |

The new site keeps `GTM-MR3XHJK3` and pushes `phone_call_click`, `generate_lead`, `ecoupon_click`, `app_store_click` and `play_store_click` to the dataLayer. Someone with access to the container (or a new GA4 property) has to add the GA4 tag: see TTR-3735.

## Booking, phone and third-party links

Chicago has no online booking and no online day pass: admission is paid at the front desk, treatments are booked on site the same day (brain rules).

| Link | Where | Notes |
|---|---|---|
| `tel:8479722540` | every page | Main line. One page also has a broken `http://+18479722540` link. |
| `https://store.kingspa.com/chicago/chicago-gift-card.html` | every page ("Gift Cards") | The Chicago repo's last commit (Nov 10) removed this link because gift cards are sold on site only; the live WordPress site still shows it. |
| `https://apps.apple.com/us/app/kingspa-rewards/id6756033799` | /e-coupon/ | Kingspa Rewards app (e-coupon). |
| `https://play.google.com/store/apps/details?id=com.kingspa.mobileapp` | /e-coupon/ | |
| `https://virginia.kingspa.com/day-pass/` ("Book Your Spa Experience") | /body-scrub/ and the blog post | **Sends Chicago visitors to the Virginia store.** Against the brain's rule (keep the two apart). |
| Facebook `KingSpaSaunaNiles`, Instagram `kingspachicago`, YouTube `@kingspa3317` | every page | |

Structured data today: **none** (no JSON-LD on any page). The new site adds DaySpa, Service, BlogPosting and BreadcrumbList.

## Problems found on the live site today

1. Every page's footer links to `/about-us/`, `/explore/` and `/treatments/` (three times: Address, Hours, Treatments): all three are 404s. `/facials/` and `/v-steam/` link to `/day-pass` (404), `/massagetherapy/` and `/sauna-healing-rooms/` link to `/e-coupon-page/` (404), `/v-steam/` links to `/massage` (404). The map 301s all of them.
2. `/e-coupon-staging/` is live and in the sitemap; the author and category archives are in the sitemap too.
3. The body scrub page uses three images hosted on virginia.kingspa.com (Virginia photos), against the brain's rule. The design round leaves them out: Chicago needs its own body scrub photos.
4. The only blog post shows raw markdown (`##`, `**`) on the live page.
5. Page copy disagrees with itself: "9 unique saunas" (pricing) vs "11 specialty saunas" (home, e-coupon); women's Classic scrub 30 min (body scrub page) vs 40 min (pricing); the Marine Algae scrub ($250, brain) is on the body scrub page but not on pricing.

## Old kingspa.com/chicago addresses

`kingspa.com/chicago/...` pages already redirect to chi.kingspa.com (Redirect KINGSPA sheet, Apr 2026). Those rules live on kingspa.com, which is not part of this move and must stay as they are.

## Domain and DNS (who controls it)

- `chi.kingspa.com` is a subdomain of `kingspa.com`. Nameservers: `amalia.ns.cloudflare.com` and `jason.ns.cloudflare.com` (Cloudflare), proxied to SiteGround.
- Registrar: eNom, LLC (expires 2027-07-21). Mail: Google Workspace, not touched.
- Cloudflare login: Scott Seong at Brand Media, Inc. (brain), not TTR. The brain also notes a stale extra DNS record for chi that made the site slow at the edge in July: worth removing at the same time.


## Every address

| Old address | Live status | Plan | New address | Clicks (all stored) | Clicks (28 days) | Found in |
|---|---|---|---|---:|---:|---|
| `/` | 200 | kept | / | 77549 | 16587 | crawl, search console, sitemap, wp |
| `/e-coupon/` | 200 | kept | /e-coupon/ | 5720 | 1345 | crawl, search console, sitemap, wp |
| `/pricing/` | 200 | kept | /pricing/ | 5263 | 1064 | crawl, search console, sitemap, wp |
| `/first-time-guide/` | 200 | kept | /first-time-guide/ | 2317 | 506 | crawl, search console, sitemap, wp |
| `/body-scrub/` | 200 | kept | /body-scrub/ | 1033 | 176 | crawl, search console, sitemap, wp |
| `/sauna-healing-rooms/` | 200 | kept | /sauna-healing-rooms/ | 295 | 73 | crawl, search console, sitemap, wp |
| `/reward/` | 200 | kept | /reward/ | 289 | 79 | crawl, search console, sitemap, wp |
| `/about/` | 200 | kept | /about/ | 237 | 45 | crawl, search console, sitemap, wp |
| `/massagetherapy/` | 200 | kept | /massagetherapy/ | 204 | 64 | crawl, search console, sitemap, wp |
| `/v-steam/` | 200 | kept | /v-steam/ | 185 | 29 | crawl, search console, sitemap, wp |
| `/fall-sale/` | 200 | kept | /fall-sale/ | 116 | 59 | crawl, search console, sitemap, wp |
| `/facials/` | 200 | kept | /facials/ | 70 | 19 | crawl, search console, sitemap, wp |
| `/contact/` | 200 | kept | /contact/ | 37 | 8 | crawl, search console, sitemap, wp |
| `/uncategorized/the-authentic-korean-spa-experience/` | 200 | kept | /uncategorized/the-authentic-korean-spa-experience/ | 12 | 2 | crawl, search console, sitemap, wp |
| `/blog/` | 200 | kept | /blog/ | 5 | 1 | crawl, search console, sitemap, wp |
| `/wp-admin/admin.php` | 202 | 410 | WordPress admin: answer 410 Gone | 1 | 0 | search console |
| `/?post_type=popup&p=1511` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1502` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1503` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1504` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1505` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1506` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1507` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1508` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/?post_type=popup_theme&p=1509` | 404 | 410 | WordPress popup record, never a page | 0 | 0 | crawl, wp |
| `/about-us/` | 404 | 301 (broken today) | /about/ | 0 | 0 | crawl |
| `/author/ahsan/` | 200 | 301 | /about/ | 0 | 0 | crawl, sitemap |
| `/author/subhan/` | 200 | 301 | /about/ | 0 | 0 | crawl, search console, sitemap |
| `/author/ttr/` | 200 | 301 | /about/ | 0 | 0 | crawl, sitemap |
| `/body-scrub/mens-body-scrubs/` | 200 | kept | /body-scrub/mens-body-scrubs/ | 0 | 0 | crawl, sitemap, wp |
| `/body-scrub/womens-body-scrubs/` | 200 | kept | /body-scrub/womens-body-scrubs/ | 0 | 0 | crawl, search console, sitemap, wp |
| `/category/uncategorized/` | 200 | 301 | /blog/ | 0 | 0 | crawl, search console, sitemap |
| `/day-pass` | 404 | 301 (broken today) | /e-coupon/ | 0 | 0 | crawl |
| `/e-coupon-page/` | 404 | 301 (broken today) | /e-coupon/ | 0 | 0 | crawl |
| `/e-coupon-staging/` | 200 | 301 | /e-coupon/ | 0 | 0 | crawl, sitemap, wp |
| `/explore/` | 404 | 301 (broken today) | /sauna-healing-rooms/ | 0 | 0 | crawl |
| `/massage` | 404 | 301 (broken today) | /massagetherapy/ | 0 | 0 | crawl |
| `/treatments/` | 404 | 301 (broken today) | /pricing/ | 0 | 0 | crawl |
| `/wp-admin/*` | 202 | 410 | WordPress admin: answer 410 Gone | 0 | 0 | search console |
| `/wp-content/uploads/2025/12/King-Spa-Sauna-1.png` | 200 | 301 (image) | new image file (rule: every /wp-content/uploads/ file used on a page 301s to its new address) | 0 | 0 | search console |
| `/wp-content/uploads/2025/12/King-Spa-Sauna-Background-3-928x1024.png` | 200 | 301 (image) | new image file (rule: every /wp-content/uploads/ file used on a page 301s to its new address) | 0 | 0 | search console |
| `/wp-content/uploads/2026/02/Pyramid-Room-4_King-Spa-Chicago.jpg` | 200 | 301 (image) | new image file (rule: every /wp-content/uploads/ file used on a page 301s to its new address) | 0 | 0 | search console |
| `/wp-content/uploads/2026/02/Salt-Room-3_King-Spa-Chicago.jpg` | 200 | 301 (image) | new image file (rule: every /wp-content/uploads/ file used on a page 301s to its new address) | 0 | 0 | search console |
