# iWorld website — full audit & rebuild plan

Prepared 2026-11-17. Working dir `C:\Users\NGFEP\IWN`. This is the consolidated
brief: what the meeting decided, what the current build actually is, why it is
wrong, and the complete list of work to do. Supporting evidence is in
`AUDIT-EVIDENCE.md`, `_audit/brand-identity.md`, `_audit/content-architecture.md`,
and `_audit/google-components.md` (when complete).

---

## PART 0 — THE BRIEF, RECONSTRUCTED

Three sources define the destination:
1. **The meeting notes** — `new.txt:2053–2150` (Nov 14 2026 Website Redevelopment Meeting).
2. **The "model website" draft** — `new.txt:1–2050`, a single-file Tailwind landing
   page with a 4-door selector (i-World ONE / EdgeFiber / EdgeWireless / NGFEP K-12).
3. **The measured Google design system** — `_reference/GOOGLE-DESIGN-SYSTEM.md` +
   ~1,788 downloaded Google pages (`cloud.google.com/`, `about.google/`,
   `workspace.google.com/`).

And one source defines the *identity* to keep:
4. **The original site at git HEAD `4f6391a`** — brand colors, fonts, icons, logo
   (extracted in `_audit/brand-identity.md`).

The user's instruction in one line: **Google's design language and component
patterns + iWorld's colors/fonts/icons + iWorld's own text content, with each
sector as a real subsite and every page visually unique.** The current agent-made
build is "ugly, misaligned, bad fonts, same heroes and structure" — the audit
below confirms every one of those complaints with file-level evidence.

---

## PART 1 — WHAT THE MEETING DECIDED (binding requirements)

Verbatim anchors (full quote table in `_audit/content-architecture.md` §1):

- **D1 / L2074** — "main overview page linking to dedicated subdomains for each
  sector offering."
- **D2 / L2075** — main nav uses "clear sector-based labels … instead of internal
  product trademarks."
- **D3 / L2076** — adopt **Edge Wireless** as the fixed-wireless trademark; register
  all product trademarks incl. NGFP.
- **D4 / L2077** — minimum **36-month renewable contract**, **15-month capital
  recovery** target.
- **C1 / L2063, C6 / L2110** — trademarks moved to subdomains; **descriptive/SEO
  terms on the main landing page**.
- **C3 / L2101** — main page = high-level insight for executives; subsites = deep
  business cases for researchers, "mirroring how Google organizes its main page
  and product pages."
- **C4 / L2103** — marketing and pricing live on subdomains.
- **C5 / L2099** — offerings include internet, hardware, renewable energy,
  customizable software; single point of contact, one invoice.
- **C8 / L2115** — seven sectors: financial institutions, healthcare, hotels,
  retail, industries/manufacturing, government, events; plus Edge Fiber
  categories (buildings/plazas, estates, enterprise).
- **T1–T5 / L2085,2088,2108** — Nigerian business tone, "trust" and "uptime"
  emphasised, CTAs softened (reduce perceived commitment), power/business
  continuity details added.

---

## PART 2 — CURRENT-STATE AUDIT (what the agent actually built)

### 2.1 It is a rebuild target, not a finished design
- The redesign is **uncommitted working-tree work**. HEAD `4f6391a` (2026-11-04)
  is the original site, so the original is fully recoverable with `git show`.
- 8 pages: `index.html`, `i-world-one.html`, `edge-fiber.html`,
  `edge-wireless.html`, `ngfep-k12.html`, `about.html`, `careers.html`,
  `contact.html`. Four are new/untracked; four are modified tracked files.
  `blog.html` was deleted.
- Three big CSS files: `iwn.css` (49KB) + `pages.css` (74KB, new) + `hero.css`
  (22KB). `_moved.json` and `_visual.py` are mechanical patch artifacts.

### 2.2 "Same heroes and structure" — CONFIRMED
- All 8 pages load the **identical** font + 3-CSS bundle (see §3d of evidence).
- All 8 pages have the **identical nav shell**: 6 `mega__name` items, 5
  `nav__link` items, the same sub-nav and the same footer links. Only the header
  CTA label changes ("Talk to sales" / "Check coverage" / "Check my building").
- Per-page composition classes exist (`.page-home`, `.page-one`, `.page-fiber`,
  `.page-wireless`, `.page-k12`, `.page-about`, `.page-careers`, `.page-contact`
  in `pages.css`) but they are variations on one template, not genuinely
  different page architectures.

### 2.3 "Bad fonts" — CONFIRMED
- Redesign fonts: `Bricolage Grotesque` + `Inter` + Font Awesome.
- **Brand fonts (original): `Lexend` (display) + `Plus Jakarta Sans` (body) +
  `Material Symbols Outlined` (outlined, 24px, ligature names).** These are what
  the rebuild must use.

### 2.4 Wrong colors — CONFIRMED
- Redesign uses Google-Material hues (`#e8f0fe`, `#1a73e8`, `#3186ff`,
  `#daf9d4`, `#dcf1ff`). The brief wants Google's *layout* with **iWorld's
  colors**: `#F58C29` orange (primary), `#34A853` green (secondary),
  `#0F172A` navy, `#1E293B` surface-dark, `#E07B1A` / `#2D9249` dark variants
  (legacy `#ff6600` / `#59AF17`).

### 2.5 Misalignment / responsive breakage — CONFIRMED
- Screenshot `af7b5b60…webp`: FAQ accordion right column collapses so the
  headline wraps one word per line and body text stacks — a real layout failure
  at narrow width. Wide shots show template-uniform tinted-card pairs and the
  same dark "site assessment" panel repeated across pages.
- (Detailed per-selector defect list from the dedicated audit agent is in
  `_audit/current-state.md`.)

### 2.6 Content/structure gaps vs. the meeting
- "Subsites" are flat `*.html` path pages, not subsites/subdomains — the seven
  sectors are anchors on `i-world-one.html` (`#finance`, `#health`, …), not
  destinations. `index.html` still leads with trademarks, against D1/C6.
- Absent entirely: 15-month payback messaging, CPQ/pricing tool, promo +
  educational videos (0 `<video>`/`<iframe>` matches on all 8 pages),
  solar/renewable-energy offering, Smart K2/SmartLife in the brand set,
  hardware/software/hardware subsites, Nigerian-voice localization.
- Inconsistent footer link to old-template `coverage.html`.
(Full gap list in `_audit/content-architecture.md` §4.)

---

## PART 3 — THE BRAND TO PRESERVE (from the original site)

```css
--iwn-orange: #F58C29;  --iwn-green: #34A853;  --iwn-navy: #0F172A;
--iwn-bg: #F8FAFC;      --iwn-surface-dark: #1E293B;
--iwn-orange-dark: #E07B1A; --iwn-green-dark: #2D9249;
/* legacy still-live equivalents: #ff6600, #59AF17, #2c2c2c */
font-family: 'Lexend', sans-serif;                 /* headings */
font-family: 'Plus Jakarta Sans', sans-serif;       /* body */
```
- **Icons:** Material Symbols Outlined (`<span class="material-symbols-outlined
  text-primary">home</span>`), monochrome, tinted with brand colors, sized with
  `text-sm`…`text-5xl`; plus the custom filled SVG set in `Assets/icons/` and
  the `logo_1.png` (703×180) mark at `h-12` in the nav.
- **Open decision (needs stakeholder):** the repo has two brand generations —
  canonical `#F58C29/#34A853` (HEAD pages) and legacy `#ff6600/#59AF17`
  (`style.css`, still live on ~14 pages). Pick one. Recommendation: canonical
  `#F58C29/#34A853`, map legacy pages to it during the rebuild so the whole
  estate is consistent.

---

## PART 4 — THE GOOGLE DESIGN SYSTEM TO COPY (exact, measured)

From `_reference/GOOGLE-DESIGN-SYSTEM.md` (full component catalog in
`_audit/google-components.md` when complete):

- **Type ladder** (4px-based): 12/16, 14/20, 16/24 body, 20/28, 24/32, 28/36
  card headline, 36/44 section, **45/52 page headline**, 57/64, 60/68, 76/84
  campaign hero. Weight **500** for headings, 400 body, **letter-spacing 0**.
  (The old IWN build wrongly used weight 400 + negative tracking + 80px display.)
- **Tinted surfaces** — ~1 block in 3: pale blue `#dcf1ff`, pale green
  `#daf9d4`, off-white `#f8f9fc`, grey-blue `#eff2f7`, near-black `#121317`,
  hairline `#dadce0`, ink `#212226`. **Swap these hues for IWN tokens** per §3
  while keeping the roles and the 36px card padding.
- **Geometry:** 12-col grid `repeat(12,minmax(5px,1fr))`, max 1440/1296/853px,
  gaps 16/24/32/48px, card padding 36px, radii 8px (cards/media), 24px (large
  panels), 100px (pills); elevation `0 1px 2px 0 rgba(60,64,67,.3),
  0 1px 3px 1px rgba(60,64,67,.15)`; focus `0 0 0 2px`.
- **8 reusable composition blocks** (doc §114–137): muted eyebrow + black
  headline; announcement strip; "page contents" pill; two-button pair; dark
  feature panel; tinted action pair; icon-led 3-up; product-highlight card.
- **Fonts:** Google Sans is proprietary — do **not** copy the woff2 files. Use
  IWN's Lexend + Plus Jakarta Sans in the same structural roles.

---

## PART 5 — EVERYTHING WE NEED TO DO (execution plan)

### Phase 0 — Decide & protect
1. **Confirm the two open decisions** with the stakeholder: (a) which brand
   generation is canonical (`#F58C29/#34A853` recommended); (b) subsite
   mechanism — real subdomains (`one.iwn.ng`, `fiber.iwn.ng`, …) vs. directory
   paths (`iwn.ng/one/`, `/edge-fiber/`, …). The brief says "subdomains"/"subsites";
   `.htaccess` already supports directory clean URLs, so directory paths are the
   low-risk first step and can be mapped to subdomains later.
2. **Branch or tag** the current working tree before rebuilding; original is
   recoverable at HEAD `4f6391a`. Keep `new.txt`, `_google/`, `_reference/`,
   the downloaded Google sites and the screenshots as the source of truth.

### Phase 1 — Foundation (build once, reuse everywhere)
3. Create a single `Assets/css/tokens.css` with the IWN palette, Lexend + Plus
   Jakarta Sans, Material Symbols Outlined, the Google-measured type ladder,
   spacing scale, radii, elevation, focus ring and 12-col grid. **Retire**
   `iwn.css` / `pages.css` / `hero.css` rather than patching them again.
4. Create a small set of **verbatim-copied Google components** as reusable HTML
   patterns + CSS (cards, media, carousel, table, hero variants, button pair,
   nav + sub-nav, accordion, stat strip, announcement strip, page-contents pill),
   recoloured with tokens. Build a local `components.html` showcase for visual
   comparison against the downloaded Google pages.
5. Build one shared **header + footer partial** with (a) sector-based nav labels
   per D2 and (b) a per-subsite active state + sub-nav — the single shell, but
   with genuine subsite identity instead of 8 identical copies.

### Phase 2 — Site architecture (the subsites)
6. Restructure into a main landing page + real subsite directories. Proposed map
   (descriptive main-page labels; trademarks live on subsites per D1/C6):
   - `/` — main overview: descriptive SEO copy, 4 "ways to buy" entry cards
     (no ™ in headings), high-level only, no pricing.
   - `/managed-it/` (i-World ONE™) — + 7 sector subsections/subsites:
     `/finance/`, `/healthcare/`, `/hospitality/`, `/retail/`, `/manufacturing/`,
     `/government/`, `/events/`.
   - `/edge-fiber/` (EdgeFiber™) — with buildings/plazas, estates, enterprise.
   - `/edge-wireless/` (EdgeWireless™) — home, SME, dedicated 1:1.
   - `/smart-schools/` (NGFEP K-12™) — + Smart K2/SmartLife.
   - `/workspace/` (Google Workspace / customizable software).
   - `/internet/`, `/hardware/`, `/renewable-energy/` — offering subsites from C5.
   - `/about/`, `/careers/`, `/contact/`, `/coverage/`, `/pricing/`, legal.
   (Final slugs depend on Phase 0 decision (b).)
7. Update `.htaccess`, `sitemap.xml`, `robots.txt`, all nav/footer links, and add
   **301 redirects** from the old flat `*.html` URLs so existing traffic/SEO is
   preserved.

### Phase 3 — Unique composition per page
8. Give each subsite a **distinct hero + section rhythm + signature block**,
   built from the Phase 1 components. Sketch (to be approved):
   - Main landing: campaign hero + 4-door entry grid + tinted action pair +
     "old way vs utility" comparison + trust/customer band + FAQ accordion.
   - Managed IT: product hero (muted eyebrow + headline) + 6-layer dark panel +
     NOC console card + sector card grid + adoption timeline.
   - Edge Fiber: full-bleed photo hero + 3-step activation strip + 3-tier pricing
     cards + comparison table + coverage list by city.
   - Edge Wireless: split hero + mast/power feature + 3 service-level cards +
     use-case carousel + coverage check.
   - Smart schools: editorial hero + problem/solution split + 6-item campus grid
     + numbered pilot timeline + FAQ.
   - About: editorial hero + stat strip + certification band + branch cards.
   - Careers: split hero + role summary table + benefits grid.
   - Contact: centred short hero + quickline tiles + form + branch band.
   Ensure no two pages share the same hero or the same section order.

### Phase 4 — Content (text from HTML, not design)
9. Harvest and re-use the verbatim copy catalogued in
   `_audit/content-architecture.md` §3 — it is already extracted from the HTML.
10. Apply the meeting's copy rules: Nigerian business tone; "trust" and "uptime"
    as themes; soften CTAs ("Start with a site assessment", "Estimate your
    monthly figure", "See your options" instead of "Book a free audit"); add
    36-month/15-month terms, SLA, clean power, dedicated fiber; broaden sector
    references to manufacturing/Nestle/breweries.
11. Fill content gaps: pricing/CPQ explanation on subsites (C4), promo + Nigerian-
    voice educational videos (C13), solar/renewable offering, Smart K2/SmartLife.

### Phase 5 — Responsive, accessibility, QA
12. Fix the narrow-width accordion breakage with minmax grids, `clamp()` type and
    real breakpoints (600/768/1024); never fixed-pixel columns.
13. Verify at 375/768/1440px with screenshots, keyboard/focus states, contrast in
    light/dark, and `prefers-reduced-motion`. Confirm no dead links after the
    restructure.

### Phase 6 — Verification & handoff
14. Compare each rebuilt component against its source Google page using the
    `components.html` showcase; check every page has a unique hero + rhythm.
15. Commit the result with a clear change note; hand over the audit docs as the
    design brief.

### Definition of done
- Main page has no trademark headings; every sector/product is a real subsite;
  nav labels are sector-based; brand tokens/fonts/icons are the original IWN ones;
  components match the measured Google patterns; every page has a distinct
  composition; content passes the tone rules; responsive + a11y verified.

---

## Open questions for the stakeholder
1. Which brand palette is canonical — `#F58C29/#34A853` (recommended) or legacy
   `#ff6600/#59AF17`?
2. True subdomains or directory paths for subsites (Phase 0b)?
3. Is the CPQ a build item for this website, or an external tool that subsites
   only link to? (Notes describe a back-end CPQ; no static page implements it.)
4. Are the promo/educational video assets available yet (notes reference a draft
   and a model video)?
