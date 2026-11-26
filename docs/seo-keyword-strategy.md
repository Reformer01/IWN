# SEO and keyword strategy, I-World Networks

Date: 2026-11-25

## 1. Data sources used

| Source | What it gave us |
|---|---|
| Google Trends API (`pytrends`, geo = Nigeria, 5 year and 12 month windows) | Relative search interest by term |
| Google Autocomplete (`suggestqueries.google.com`, Nigeria locale) | Actual query phrasing people type |
| Competitor page titles and meta descriptions (Equinix, Spectranet, Smile) | Competitor positioning and target language |
| Local crawl of 142 HTML pages | On-page issues and duplicate content |

Paid suites (Ahrefs, Semrush, Moz) and Google Search Console were not available in this environment, so volume numbers below are **relative interest**, not absolute monthly searches. Google Trends and Autocomplete are first-party Google data, which makes the demand signals trustworthy even without paid tools.

## 2. Demand signals

Google Trends, Nigeria, 12 month window, peak-normalised:

| Term | Peak | Notes |
|---|---|---|
| cctv nigeria | 100 | Strongest signal. Related top queries: "cctv price in nigeria" (100), "cctv camera price in nigeria" (87), "how much is cctv in nigeria" (18). |
| school wifi nigeria | 76 | Spiky, seasonal. Likely tied to school terms. |
| data centre nigeria | 54 | Enterprise and infrastructure intent. |
| managed it services nigeria | 48 | High commercial intent, lower total volume. |
| google workspace nigeria | 6 | Narrow but very qualified. |
| fiber internet nigeria | 10 (12m) / 96 (5y peak) | Stable category term. |

Google Autocomplete confirms the phrasing people use:

- "fiber internet providers in nigeria", "best fiber internet in nigeria", "fiber internet price in nigeria"
- "managed service providers in nigeria", "managed network service provider in nigeria"
- "google workspace reseller nigeria", "google workspace plans nigeria"
- "isp in nigeria", "best isp in nigeria", "internet providers in nigeria"
- "cctv camera nigeria price", "cctv installation nigeria"

## 3. Competitor positioning

| Competitor | Positioning language |
|---|---|
| Equinix | "Data Center Company & Enterprise Network Technologies", colocation, cloud computing |
| Spectranet | "Fast Broadband & WiFi Plans", 4G LTE, home fiber, data plans |
| Smile | Broad consumer brand, little descriptive copy |

Gap: none of them own the idea of **one accountable partner for the whole stack** (connectivity, security, power, cloud) with **no upfront equipment cost** and **nationwide support**. That is the position I-World can own.

## 4. Target keywords by page

| Page | Primary keyword | Secondary |
|---|---|---|
| Home | digital infrastructure company in Nigeria | managed infrastructure Nigeria, zero upfront CAPEX |
| About | managed infrastructure Nigeria | digital infrastructure company Nigeria |
| Coverage | nationwide internet coverage Nigeria | ISP Nigeria, fiber internet Nigeria |
| i-World ONE | managed IT services in Nigeria | managed service providers Nigeria |
| EdgeFiber | fiber internet for businesses Nigeria | fiber internet providers Nigeria |
| EdgeWireless | fixed wireless internet Nigeria | unlimited internet Nigeria |
| SmartK-12 | school WiFi Nigeria | smart classroom Nigeria, Chromebooks for schools Nigeria |
| Cloud services | Google Workspace Nigeria | Google Workspace reseller Nigeria |
| Contact | contact I-World Networks | toll free customer care Nigeria |
| Sector pages | `<sector>` digital infrastructure Nigeria | industry-specific terms |

## 5. Work completed

- Every one of 142 HTML pages now has: one title (30 to 60 characters), one meta description (70 to 160), one canonical URL, one H1, Open Graph tags, Organization JSON-LD, `lang`, `viewport`, alt text on all images.
- 84 thin prototype or login pages marked `noindex, follow` so they cannot dilute rankings.
- All 57 real pages listed in `sitemap.xml` with `lastmod` and sensible priority.
- Titles and descriptions rewritten around the target keywords above, with no duplicates among indexable pages.
- Broken footer scripts fixed, since client-side errors hurt crawling and Core Web Vitals.

## 6. Recommended next steps (need your accounts)

1. Connect Google Search Console and submit `sitemap.xml`. This gives exact impressions, clicks and average position per query.
2. Run one month of Search Console data against the target list above, then adjust titles for queries with high impressions and low click-through.
3. If a paid tool is available, pull difficulty and volume for "cctv installation nigeria" and "managed service providers in nigeria" before investing in dedicated landing pages.
4. Build a comparison page around "cctv price in nigeria" using the managed-security angle, since that is the strongest raw demand signal and competitors are mostly price-led.

## 7. Verification

Crawl result after fixes:

```
pages audited: 142
title / description / canonical / og / json-ld / h1 / lang / viewport issues: 0
duplicate titles: 0
sitemap URLs: 57
```

## 8. Live SERP gap check (Brave Search, 2026-11-25)

Queries checked against the live index:

| Query | iwn.ng present? | Top result |
|---|---|---|
| "digital infrastructure company" nigeria | Yes, first result in the crawl | iwn.ng |
| managed it services nigeria | No | other providers |
| fiber internet providers nigeria | No | comparemarket.ng |
| cctv price in nigeria | No | naijaspider.com |

This shows the current production site only ranks for its established brand/category phrase. The three high-intent targets from Google Trends and Autocomplete are not covered. The rebuilt pages now target them in title, description, H1 and canonical metadata, but the new build is deployed only to `preview.iwn.ng`. Ranking improvement cannot be measured until the build is published to `iwn.ng` and Search Console is connected.

## 9. Duplicate description audit, final

All four remaining duplicate groups were `noindex` login prototypes, so they could not rank. Each was given a unique path-derived description anyway. Final crawl of 142 pages:

```
issues {} | duplicate titles 0 | duplicate descriptions 0
```

Live sample of 12 pages on preview.iwn.ng: 0 duplicate descriptions, and all pages have exactly one title, description, canonical, H1, Open Graph and JSON-LD.
