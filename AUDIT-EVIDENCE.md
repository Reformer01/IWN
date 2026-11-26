# AUDIT EVIDENCE — iWorld website rebuild

Direct findings gathered 2026-11-17. This is raw evidence, not the final report.
Sources: repository `C:\Users\NGFEP\IWN`, git HEAD `4f6391a` (2026-11-04), the 10
`.cloud-attachments/*.webp` screenshots, and the text files `new.txt`,
`_reference/GOOGLE-DESIGN-SYSTEM.md`, `_moved.json`, `_visual.py`.

---

## 1. The meeting notes (authoritative requirements)

The meeting notes are embedded at the END of `new.txt`, **lines 2053–2150**
("Nov 14, 2026 — Website Redevelopment Meeting"). Verbatim key lines:

| Line | Text |
|---|---|
| 2063 | "Website copywriting was revised to appeal broadly to major organizations instead of narrow sectors. Trademark terms were moved to dedicated subdomains while descriptive terms remained on the main landing page." |
| 2074 | "Google-style website structure with subdomains The team aligned to redesign the website using a main overview page linking to dedicated subdomains for each sector offering." |
| 2075 | "Sector-based main navigation terminology The team agreed to use clear sector-based labels on the main navigation instead of internal product trademarks." |
| 2076 | "Adoption and trademark registration of product brands ... adopt edge wireless for the ISP model and proceed with registering all product trademarks, including NGFP." |
| 2077 | "Establishment of contract timeline and capital recovery ... minimum renewable contract timeline of 36 months alongside a 15-month capital recovery target." |
| 2099 | "Reformer Ejembi proposed structuring the website similarly to Google, featuring an all-encompassing main landing page with dedicated subdomains for various offerings such as internet services, hardware, renewable energy, and customizable software ... single point of contact for digital infrastructure needs." |
| 2101 | "sector-specific subdomains will allow users to dive deeper into specialized areas, mirroring how Google organizes its main page and product pages (such as Workspace, Android, and Gemini)." |
| 2103 | "keeping marketing and pricing on subdomains to avoid overwhelming visitors on the main landing page." |
| 2105 | "Kolade Adegelu presented a drafted blueprint website built on Google Sites to test the proposed structure." |
| 2108 | "current AI-generated website copy sounded too foreign for the Nigerian market ... psychology-driven focus on business owners' pain points ... softening calls-to-action like booking free audits ... emphasizing key consumer concerns such as trust and uptime." |
| 2110 | "trademarked names should appear on the dedicated subdomains, whereas the main landing page should use descriptive terminology optimized for search engine keywords." |
| 2113 | "referencing only banks and telecom operators ... was too narrow ... broadly to major business organizations and institutions—incorporating manufacturing sectors like Nestle and breweries." |
| 2115 | "sector categories including financial institutions, healthcare and hospitals, hotels and resorts, retail and supermarkets, industries, government, and events ... Edge Fiber for business buildings and plazas, estates, and enterprise businesses—and noted a 30-day timeline requirement." |
| 2120 | "protecting company brands like Edge Fiber, Smart K2, iWorld 1, and NGFP." |
| 2123 | "Edge Wireless" adopted as the optimal trademark for fixed wireless internet services. |
| 2127 | AI video: "unreliable power grids, diesel costs, generator switching gaps ... managed infrastructure service model—encompassing Edge Fiber, iWorld 1, and the NGFP K12 framework ... monthly retainer backed by a Service Level Agreement, clean solar power, and dedicated fiber." |
| 2130 | "develop localized educational videos featuring Nigerian voices and relatable graphics ... end-to-end digital infrastructure unaffected by grid failures." |

**Derived requirements:** (1) main overview page using descriptive/SEO language,
high-level, non-trademark, light on pricing; (2) a real subsite per offering where
trademark names, deep content, marketing and pricing live; (3) sector-based nav
labels; (4) Nigerian business tone, psychology of business owners, trust + uptime,
softened CTAs; (5) sector list = finance, healthcare, hotels, retail,
manufacturing/industries, government, events (+ estates/plazas/enterprise for
fiber); (6) 36-month renewable contract, 15-month capital recovery, SLA, solar
power, dedicated fiber; (7) product/trademark set = iWorld ONE, Edge Fiber,
Edge Wireless, NGFP K-12, Smart K2 / SmartLife, Google Workspace.

## 2. The "model website" draft (`new.txt`, lines 1–2050)

`new.txt` lines 1–2050 is a **separate, single-file Tailwind landing page** — a
different design attempt from the live CSS-based pages. It is likely the
"blueprint website built on Google Sites" / model draft from meeting line 2105.

- Title (line 6): "i-World Networks | Nigeria's Most Trusted Digital Infrastructure Asset Management Partner".
- Tailwind config (lines 16–40): brand colors `orange #E86C1F`, `orangeDark #C85610`, `orangeLight #FFF4EC`, `green #84B826`, `greenDark #6A961B`, `greenLight #F3F9E8`, `charcoal #2B2B2B`, `dark #191919`, `deeper #111111`. Fonts: Inter (body) + Plus Jakarta Sans (display). Icons: Font Awesome 6.5.1.
- Structure: dark "executive" hero with a **4-door role self-selector** (lines 215–435):
  Door 1 i-World ONE™ (corporate/sector managed IT, "7 Sector Ecosystems"),
  Door 2 EdgeFiber™ (pre-lit plazas/estates, 3 tiers),
  Door 3 EdgeWireless™ (home/SME/enterprise, 99.9% SLA),
  Door 4 NGFEP K-12™ (smart campus, 1-term free pilot).
- Further sections: brand suite (437), trust pillar (500), capex-vs-utility (626),
  industry ecosystems (664), EdgeFiber portal (730), EdgeWireless portal (899),
  smart schools (956), risk diagnostic (1058), before/after (1198), footer (1348).
- Copy is rich and on-brief (trust, zero CAPEX, 24/7 IT power backup, soft CTAs:
  "Book Free Infrastructure & Continuity Audit", "Call Toll-Free: 0800 003 3000").
  **This copy is a primary source for text** — but the meeting requires the 4 doors
  to become separate subsites, not anchor sections of one page.

## 3. Current live redesign — the 8 pages

Modified/untracked in git (the committed site is at HEAD `4f6391a`, 2026-11-04 —
the redesign is **uncommitted working-tree work**):

| File | Git state | Role in `_moved.json` comment |
|---|---|---|
| `index.html` | TRACKED / modified | `.page-home` — centred hero + product console + media cards |
| `i-world-one.html` | UNTRACKED (new) | `.page-one` — split hero on blue tint + layer stack + tabs |
| `edge-fiber.html` | UNTRACKED (new) | `.page-fiber` — full-bleed photographic hero + timeline |
| `edge-wireless.html` | UNTRACKED (new) | `.page-wireless` — dark hero + comparison table |
| `ngfep-k12.html` | UNTRACKED (new) | `.page-k12` — collage hero + pilot timeline |
| `about.html` | TRACKED / modified | `.page-about` — editorial hero + stat strip + photo band |
| `careers.html` | TRACKED / modified | `.page-careers` — editorial split hero + role summary table |
| `contact.html` | TRACKED / modified | `.page-contact` |
| `blog.html` | DELETED | — |

CSS stack: `Assets/css/iwn.css` (49KB), `Assets/css/pages.css` (74KB, new),
`Assets/css/hero.css` (22KB, modified). `_moved.json` documents that CSS rules were
mechanically moved out of `pages.css` into per-selector entries; `_visual.py` is a
Python patch script the previous agent used to nudge alignment. These are
**symptoms of a build that was patched rather than designed**.

### 3a. The nav/footer are duplicated verbatim on every page
`grep` shows the same mega-menu and sub-nav on all pages, e.g. `about.html:32–37`,
`edge-wireless.html:36–41`, `edge-fiber.html:36–41`:

```html
<a href="i-world-one.html"><span class="mega__name">i-World ONE™</span><span class="mega__desc">Zero-capital managed IT</span></a>
<a href="edge-fiber.html"><span class="mega__name">EdgeFiber™</span><span class="mega__desc">Pre-lit fiber in buildings</span></a>
<a href="edge-wireless.html"><span class="mega__name">EdgeWireless™</span><span class="mega__desc">Fixed wireless internet</span></a>
<a href="ngfep-k12.html"><span class="mega__name">NGFEP K-12™</span><span class="mega__desc">Smart campus programme</span></a>
```

Same four links repeated again in a sub-nav and again in the footer of every page
(`about.html:55–63`, `:211–215`, `:221–225`, `:231–233`; `edge-wireless.html:59–67`,
`:240–254`, `:260–262`). Only the header CTA label changes per page ("Talk to
sales" / "Check coverage" / "Check my building"). **This is the "same structure"
complaint, confirmed.**

Quantified shell duplication (count of `class="mega__name"`, `class="nav__link"`,
hero-related class references, and `.btn` per file):

```
index.html             mega=6 navlink=5 heroRefs=7 btn=9
i-world-one.html       mega=6 navlink=5 heroRefs=9 btn=11
edge-fiber.html        mega=6 navlink=5 heroRefs=6 btn=10
edge-wireless.html     mega=6 navlink=5 heroRefs=9 btn=10
ngfep-k12.html         mega=6 navlink=5 heroRefs=9 btn=7
about.html             mega=6 navlink=5 heroRefs=9 btn=7
careers.html           mega=6 navlink=5 heroRefs=9 btn=7
contact.html           mega=6 navlink=5 heroRefs=9 btn=4
```

Identical navigation shell on all 8 pages — zero per-subsite navigation identity.

### 3d. "Bad fonts" confirmed — brand fonts were replaced
Every one of the 8 pages loads the **same** font + CSS bundle:

```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="Assets/css/iwn.css?v=75">
<link rel="stylesheet" href="Assets/css/pages.css?v=75">
<link rel="stylesheet" href="Assets/css/hero.css?v=6">
```

But the **brand's real fonts** (from git HEAD, the original site — see
`_audit/brand-identity.md`) are **`Lexend`** (display) + **`Plus Jakarta Sans`**
(body), with **`Material Symbols Outlined`** icons. The redesign swapped them
for `Bricolage Grotesque` + `Inter` + Font Awesome. This is the "bad fonts"
complaint, confirmed with evidence.

### 3e. Brand palette also abandoned
Original brand (HEAD): `primary #F58C29`, `secondary #34A853`, `navy #0F172A`,
`surface-dark #1E293B`, `orange-dark #E07B1A`, `green-dark #2D9249` (legacy
`#ff6600` / `#59AF17`). The redesign uses Google-Material tokens instead
(`#e8f0fe` announce bar, `#1a73e8` link blue, `#3186ff` blue pill buttons,
`#daf9d4`/`#dcf1ff` tinted cards). The brief wants Google's **layout** with
**iWorld's colors** — so these Google hues must be swapped back to IWN tokens.

### 3b. "Subsites" are flat files, not subsites
`sitemap.xml` lists the four trademark offerings as flat pages:
`https://iwn.ng/i-world-one.html`, `/edge-fiber.html`, `/edge-wireless.html`,
`/ngfep-k12.html` (priority 0.9). The repository `.htaccess` already supports
directory-based clean URLs (rule 2: serve `index.html` for an existing directory;
rule 3: rewrite `/path` → `/path.html`), so real subsite directories are feasible
without a server change. Meeting line 2074 explicitly asks for subdomains/subsites.

### 3c. Screenshots (`.cloud-attachments/*.webp`) show the defects
Wide-viewport shots show a competent but **template-uniform** treatment: identical
sticky nav, identical blue pill button, identical tinted-card pair ("Estimate your
monthly figure" / "Need help?"), same "Start with a site assessment" dark panel on
multiple pages. The narrow-viewport FAQ screenshot (`af7b5b60…webp`) shows the
right accordion column collapsed so the headline reads **one word per line**
("What / do we / own, / and / what / do / you / own?") and body text stacked
character-by-character — a concrete responsive breakage. Other shots show a
comparison table with a green highlighted column (intended, but the highlight is
applied as a raw `<td>` fill) and sector cards that are visually fine.

## 4. Google design reference already measured

`_reference/GOOGLE-DESIGN-SYSTEM.md` (145 lines) is a measurement of 228
cloud.google.com + 286 about.google pages, all inline styles. Verbatim key facts:
- Type ladder: 16/24, 14/20, 20/28, 28/36, 12/16, 24/32, **45/52 page headline**,
  36/44 section, 57/64 + 60/68 + 76/84 campaign heroes. Letter-spacing **0**
  everywhere except 12px (0.1px). Weights: **500 headings (49,918 uses)**, 400 body,
  700 only in legacy utility CSS.
- Colors: `#fff`, `#dcf1ff` pale blue, `#f8f9fc` off-white, `#eff2f7` grey-blue,
  `#212226` ink, `#3186ff` primary blue, `#daf9d4` pale green, `#dadce0` hairline,
  `#2051da` link/focus, `#121317` near-black panel, `#feffe1` pale yellow,
  `#6200ee` purple. Secondary text `#5f6368`. **~1 block in 3 is tinted** — this
  is where Google's visual character lives and what the IWN rebuild lacked.
- Geometry: 12-column grid `repeat(12,minmax(5px,1fr))`, max 1440/1296/853px,
  gaps 16/8/24/12/32/48px, padding 24/36px (**36px card padding**), radii
  4/8/24/20/16/28/100px (media + cards 8px, large panels 24px, buttons pills).
- Elevation: Material 3 `0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)`;
  focus `0 0 0 2px #2051da`.
- Fonts: `Google Sans, Roboto, Arial, sans-serif` / `Google Sans Text, Roboto, …`
  — proprietary, **do not copy the woff2 files** (redistribution-restricted);
  fall back to Roboto.
- Composition patterns §114–137 enumerate 8 reusable blocks (muted eyebrow +
  black headline, announcement strip, page-contents pill, two-button pair, dark
  feature panel, tinted action pair, icon-led 3-up, product-highlight card).
- Doc §138–145 corrects the earlier IWN build: it wrongly used weight 400 headings,
  negative tracking and an 80px display size.

Local component source files available for verbatim copying:
`_google/block.css` (8.3KB), `_google/block.html` (4.9KB), `_google/card.html`
(5.4KB), `_google/copy.html` (5.2KB); full pages in `cloud.google.com/`
(e.g. `products/compute.html`, `ai.html`, `pricing.html`, `contact/form.html`),
`about.google/index.htm`, and `workspace.google.com/` (e.g. `products/docs/index.htm`
has `TemplateMulticolumnCarousel_cardTitle` / `gws-card-wrapper`).

## 5. Bottom line from direct evidence

The brief is clear (meeting notes + model draft); the destination is measurable
(the design-system doc + downloaded pages); the current build is uncommitted,
template-uniform, and contains at least one concrete responsive breakage. The
job is a **rebuild**, not a polish: brand tokens from the original site, Google
components copied verbatim, and a genuinely different composition per subsite.

## 6. Additional verified facts
- **No promo/educational video exists** on any of the 8 redesigned pages (0 matches
  for `<video`, `<iframe`, `youtube`, `.mp4`, `poster=`), despite meeting lines
  2082/2127/2130 requiring a homepage promo video and Nigerian-voice educational videos.
- Downloaded reference pool is large: `cloud.google.com` = 240 HTML, `about.google`
  = 286 HTM, `workspace.google.com` = 1262 HTML — ~1,788 pages of Google design
  to mine for verbatim components.
- Design-system source path discrepancy: the doc cites `C:\Downloaded Web Sites\...`
  but the copies in the repo (`cloud.google.com/`, `about.google/`) are available locally.
