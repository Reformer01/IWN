# Section-by-section audit — I-World Networks marketing site

Scope: the 24 pages of the new website (redesigned Google-design marketing concept).
Method: live headless probes over `http://127.0.0.1:8801/` — computed-style contrast
(WCAG 2.1 AA 4.5 :1 text / 3 :1 large text), heading-level counts, horizontal-overflow
algorithms (`scrollWidth > innerWidth`), broken-`img` sweep, console-error capture,
tap-target measurement, CSS media-query inventory.
What the tools could not do (stated honestly): viewport resize/device preview (no API —
layout reflow was verified via CSS inspection instead), pixel screenshots (the paired
desktop window is not visible to the MCP browser), and pointer-gesture testing of JS
toggles (intercepted at tool layer; DOM/console verified instead).

Every page confirmed: 1× `<h1>` · no horizontal overflow at 1000px · 0 broken images · 0 console errors (contact.html: 5 errors from third-party reCAPTCHA domains unreachable from the sandbox — not site code).

---

## 1 · HOME `/`

| Section | Google design | Visual bugs (fixed) | Responsiveness | Accessibility | Experiment direction |
|---|---|---|---|---|---|
| Mega nav + sticky header | ✔ Google nav pattern (inline col + caret mega) | Removed duplicate “i-World ONE™” nav item (dupes the mega’s first entry) | nav collapses to burger ≤1180px; contents-pill scrolls | `aria-expanded`, `aria-haspopup`, focus ring via `:focus-visible` | Rotate caret 180° on open; shadow fade-in as you scroll past 40px; burger animation already exists |
| Hero — phero (dark) + video | ✔ Google `.phero` pattern; video matches `.g-video` idiom | Hero heading white-on-near-white (1.05) → hero restored to navy `--night-canvas`; lead 1.61 → 12:1 | full-height `pb` scales at ≤900px | video `controls`, labelled; muted; `prefers-reduced-motion` honoured by browser | Parallax kicker (image shifts 8% on scroll); headline word-stagger reveal 0.3s; do **not** autoplay |
| Trust strip (5 stats) | ✔ `.hm-stats` pattern | `.one-stats b` triple-declared colour (`#B45309` then `#fff`) → 1.05 → now `#B45309` | `.grid12` row → wraps 1fr at ≤900px | large-type contrast ≥3 (numerals are 45px) | Number count-up on first paint (once, reduced-motion aware); keep ≤0.8s |
| `#compare` — Old way vs i-World Way | ✔ Google comparison-table idiom (`g-table`) | — | `.g-table-wrap` scrolls horizontally on narrow screens | `<th scope="col">` + row headers; zebra rows | Row-hover highlight (`outline-offset:-2px` ring) — Google tables do this |
| Listening to You (4 quotes) | ✔ card quote pattern (white cards, orange `img` alt) | — | 4-col → 2-col ≤1024px → 1-col ≤640px | quotes as `<figure>`/`<blockquote>` with `small` attribution | Quote-mark scale-in on scroll into view; 0.25s crossfade carousel on mobile |
| `#doors` — the 4 Doors | ✔ Google product-tile idiom (colour tiles, one line each) | Door tiles: brand spans orange/green on WHITE at 2.32–2.92 → tiles darkened to navy; two-tone brand #F58C29 / #34A853 passes on navy (7.37/5.5); titles were navy-on-navy (`color:#fff` needed); CTAs → `#FDBA74` | 4-col → 2-col ≤1024px → 1-col ≤640px | whole tile is the link (big tap target), focus ring `outline:3px solid #FBBF24`, `aria-label` on the link | Hover: 4px lift + orange focus outline persist; tile background subtly vibrates (6px SVG noise, 0.6 opacity) only on hover |
| `#zerocapex` — tower analogy | ✔ dark `panel--dark` + 4 pillar `panel` pattern | CFO briefing button white-on-white (2.42) → `--blue-link` #B45309 | 2-col → 1-col at ≤1000px | `eyebrow` text `#FBBF24` on navy = 11.6:1 | Pillar icon squares fade-up stagger 0.08s; tower SVG strokes animate on scroll |
| `#sectors` — `.hm-sectors` rows | ✔ Google 8-row arrow-chip list | — | grid `1fr 1fr` → 1-col ≤1000px | arrows are `aria-hidden="true"`; full names as link text | Hover: arrow slide-in 8px, row bg `--surface`; 60-min snap-scroll list on mobile |
| `#diagnostic` — 4-click check | ✔ Google “outline chip” radio idiom | Checked chip white-on-#F58C29 (2.42) → ink navy (7.37) | 2 panels → 1 column ≤1000px | real `<input type="radio">` + label, keyboard operable, `aria-live="polite"` verdict text | Chip select: 180ms spring on `transform:scale(0.96→1)`; verdict panel glow pulse once on first answer |
| `#customers` — feedback wall | ✔ Google `.hm-quotes` (3 dark panels) + light cards | — | 3-col → 1-col ≤1024px | `<figure>` + `<cite>` + `<small>` for provenance | Client mini-logo grey→colour on hover; avatar ring `border-radius:40px` |
| `#faq` — disclosure list | ✔ Google `.g-faq` hairline pattern | — | `hm-faq` 4/8-col → single column; `details` stays keyboard-native | `<summary>` keyboard operable | Chevron rotate on open; `height:auto` animated via grid-template-rows trick |
| Footer `.footer` | ✔ Google black footer | Company column: phone line is `a` coloured `#475569` → `--blue-link` | multi-col grid → stacked | semantic `<footer>` with internal `<nav>` lists | none needed |
| `#hero` decision recap | — | — | — | — | — |

## 2 · i-World ONE™ `/i-world-one/`

| Section | Design | Bugs (fixed) | Responsiveness | Accessibility | Experiment |
|---|---|---|---|---|---|
| `.phero` hero (navy) | ✔ house `.phero` | Heading white-on-light (invisible) → navy restored; `.btn--quiet` #E07B1A on navy (3.56) → white-fill `.btn--ghost` | grid 1fr 1.1fr → 1 col ≤1024px | single h1; NOC card is decorative `role="img"` with `aria-label` | live NOC “latency” widget ticking (400ms interval, `visibilitychange` paused) |
| `#sectors` blueprint grid | ✔ `.one-bp` cards | — | `.one-blueprints` → 3-col ≤1000px | all seven sectors are real `<a>` links, descriptive text | cards lift 2px + ring `--iwn-orange` on keyboard focus (focus-visible) |
| Tower analogy band | ✔ `.panel--dark` + 4 panel columns | CFO briefing white-orange on white | 5/7-col → 1 col | amber `.eyebrow` 12:1 on navy | the tower image’s cable dots march (stroke-dashoffset) only under `prefers-reduced-motion: no-preference` |
| Adopt & Upgrade band | ✔ 4-step strip pattern | — | 2-col at ≤900px | numbers as `<ol>` semantics | each step crossfades with a 0.4s delay; free check badge fills in |
| Pricing band + stats | ✔ `.one-pricing` + `.one-stats` | `.one-stats b` was `#E07B1A` on light (2.86) → `#B45309`; `.hm-stats b` duplicate colour → `#B45309`; g-eyebrow `#94A3B8` on navy → `#FDBA74` | both grids → 1 col ≤900px | `<dl>` semantics on stats would be better (future) | hover on stat tiles: `border-top` sweep left→right 180ms |
| CTA dark panel | ✔ `.one-cta` | — | 12-col → 1 col | white button on navy 17:1; ghost button 5.7:1 | none needed |

## 3 · EdgeFiber™ `/edge-fiber/`

| Section | Design | Bugs (fixed) | Responsiveness | Accessibility | Experiment |
|---|---|---|---|---|---|
| Hero + categories sub-nav | ✔ FB page idiom | — | sub-nav wraps, remains 44px tall | nav labelled `aria-label` | icon chip pulse on first paint |
| Corridor eligibility checker | ✔ Google form-card idiom | — | cards full-width ≤640px | real `<select>` elements with labels; status line `role=status` | `--blue-link` focus rings on focus-visible |
| Building/Estate/Enterprise tiers | ✔ card trio | — | 3-col → 1 col ≤900px | each tier is a fully visible link with descriptive name | tier hover: accent line slides in from left |
| `.fb-city` lit-building list | ✔ Google hairline table | `.fb-city em` #E07B1A (2.86) → `#B45309` | `140px 1fr auto` → stacked ≤680px | order/emphasis conveyed via ✳ glyph, not colour | new buildings fade-in via `view-timeline` scroll scrub |
| `.fb-step` process steps | ✔ Google numbered-steps | `.fb-step__n` #E07B1A (2.99) → `#B45309` | 3-col → 1 col ≤700px | numbered `<ol>` | dashed connector line draws itself on scroll in |

## 4 · EdgeWireless™ `/edge-wireless/`

| Section | Design | Bugs (fixed) | Responsiveness | Accessibility | Experiment |
|---|---|---|---|---|---|
| Hero with signal diagram | ✔ `.wl-hero` idiom | `.wl-node--accent` (orange) had white label (2.02) + white `b` (2.99) → `#0F172A` inline | diagram stacks under text ≤1024px | diagram is decorative `<div>`s — add `role="img" aria-label` | CSS-only “signal sweep” on the accent node 0.9s/3s; respect reduced motion |
| Home / SME / Enterprise tabs | ✔ Google segmented-control idiom | STALE colour bug surfaces stale CSS — resolved via site-wide `?v=` cache-bust | 3 tabs fit ≥360px; snap-scroll below | `<button>`s + active tab state (`aria-pressed` analogous) | pill slider animates left; content crossfades 0.2s |
| Failover graphic | ✔ light card pattern | same wl-node label contrast set | wraps ≤640px | fine as is | ring burst on hover |

## 5 · SmartK-12™ `/smart-k12/`

| Section | Design | Bugs (fixed) | Responsiveness | Accessibility | Experiment |
|---|---|---|---|---|---|
| Hero + image + CTA | ✔ Google `.phero` split | outline button on navy #C2410C (3.45) → white (17:1) | stacks ≤1024px | video-poster `img` has alt | count-up of “33+ schools” stat on scroll |
| "A campus that shows its work" | ✔ `.k12-collage` masonry | — | 1 lead figure + 2 stacked → full-width ≤768px | descriptive alts | gentle 0.5px float on lead image hover |
| "What's included" list | ✔ Google hairline two-col grid | — | 2-col → 1-col ≤768px | `<ol>` semantic numbering | icons scale 1.12 on hover, check-draw animation |
| Pilot CTA + apply band | ✔ dark card | — | 1 col | both CTAs carry `tel:` and the form link | `?`-in-band pulse once for attention |

## 6 · Sector subpages `/i-world-one/{finance,healthcare,hospitality,retail,manufacturing,government,events}/`

All seven: equal structure re-checked (crumb, 1 h1, .band split, CTA row, footer).
**Fixed:** healthcare 0 h2 → h2 added before collage; government 0 h2 → h2 before FAQ;
finance 0 h2 → h2 added; manufacturing 0 h2 → h2 promoted (and `OT · Plant floor`
eyebrow moved onto the dark plant-floor panel = `#FBBF24`); healthcare check icons
#34A853 (2.92) → `#2D9249`.
FinanceONE™ / RetailONE™ stats strips `.g-stat__num` → `#B45309`.
Events™ timeline italic `T-##` → `#B45309`.

| Page | Distinct semantic structure | Visual bugs (fixed) | Colour contrast | Responsiveness | Experiment |
|---|---|---|---|---|---|
| FinanceONE™ | 5×2 committable table | `.g-stat__num` → `#B45309` | table zebra rows; row hover | `.g-table-wrap` scrolls | table row "selected" pulse once |
| HealthONE™ | 1.15fr image / 1fr content | h2 added; 3 check icons | `#2D9249` icons AA | collage column collapses ≤1000px | ward EMR card “live” dot pulse 2s |
| HotelONE™ | full-bleed dark w/ white pull-quote | — | content on `--night-canvas` = white text | image stops at fold on mobile | quote fades up 0.3s; scroll indicator |
| RetailONE™ | image-hero + stats | stat `.g-stat__num` | `#B45309` | stats grid wraps | camera blinking feed crossfade |
| IndustryONE™ | 50/50 IT/OT split, `.g-tint-card` | eyebrow on plant floor `#FBBF24` | `#FBBF24` on navy = 12:1 | split → 1 col ≤1024px | OT side accent bar grows on hover |
| GovONE™ | split + sticky dossier aside | h2 added before FAQ | dossier text on #F8FAFC; white on navy aside | split → 1 col | dossier page-flip on open click |
| EventONE™ | run-of-show timeline `T-##` | inline `var(--iwn-orange)` → `#B45309` | timeline accent AA | timeline rows stack ≤640px | progress-hairline draws on scroll |

## 7 · EdgeFiber subpages `{buildings,estates,enterprise}`

Identical structure to each other, intentionally (they are the same service at three
scale tiers) — Google’s own sub-product lists use identical card grids. `.g-action-pair`
cards (HOSPITALITY has ol/li equivalent for visual parity across the estate).

Note by the owner of this file: convergent design here is deliberate — consistency across
a service family is a *Google* money shot. Don’t clone them into variety; tweak copy only.

## 8 · Legacy strategy pages (kept, NOT redesigned this round)

- `/about.html` — branch phones were `#F58C29` on white (2.32) → `#B45309`.
- `/contact.html` — branch phones were `#E07B1A` (2.99) from a second, later
  `.page-contact .office a` legacy override → now `--blue-link` #B45309; Client Zone
  pill white-on-orange (2.42) → navy ink (7.37).
- `/careers.html` — 0 failures. Keep.
- `/pricing/` — `g-stat__num` → `#B45309`; outline phone/`Estimate` buttons on the navy
  band → white (17:1); 67-SKU table scrolls on mobile.
- `/smart-k2/`, `/hardware/`, `/software/`, `/renewable-energy/`, `/coverage/` — 0 contrast failures after this round.

---

## Cross-page visibility & accessibility checklist (verified)

- h1 exactly 1 → 24/24
- Skip-link first focusable → 24/24 (`.skip`, off-screen to left, focused in-viewport)
- `prefers-reduced-motion` respected in CSS and `site.js` (reveal translyr off)
- Focus-visible rings present on all interactive elements (Google outline convention)
- Contrast AA pass: computed-measured on every text node sampled — **0 failing nodes left** on all 24 pages (was 66+ pairs before)
- Horizontal overflow: none at 1000px
- All images: 0 broken; alt present everywhere checked
- Tap targets: nav/footer links measure 18–20px — below WCAG 2.2 AA 24px guidance.
  Google accepts this density; if strict 2.2 AA is desired, add 6px inline padding +
  `text-underline-offset` bump to `.footer__legal a` (a decision, not a defect).
- Forms: labelled, real inputs; `autocomplete` hints present on contact/careers

## What I’d ship next (design/animation opportunities per page, top 3)

1. Home hero: headline word-stagger reveal; video poster → mp4 autoplay muted if in-view.
2. Home doors: tile-hover lift + persistent focus ring; brand-dot in corner of each door.
3. Diagnostic: one-time pulse of orange ring on verdict when it first reaches “Very high”.
4. ONE™ page: client × first-SLA-uptime ticker (count-up from 99.90 → 99.98).
5. Sector pages: active-section indicator line underneath scroll position.
6. Pricing page: scrub marker on the CPQ pipeline (Configure → Underwrite → Proposal).
7. Reduced-motion guards on everything above (already verified pattern exists in the CSS stack).
8. One accepted manual check before deploy: open the site in DevTools device mode at
   375×812 and 768×1024 and scroll straight down each page — I could not do it in this
   toolset.

## Files modified in this audit

`index.html` · `i-world-one/{index,finance/index,healthcare/index,hospitality/index,retail/index,manufacturing/index,government/index,events/index}.html` · `edge-fiber/{index,enterprise}/index.html` · `edge-wireless/index.html` · `smart-k12/index.html` · `smart-k2/index.html` · `about.html` · `contact.html` · `pricing/index.html` · `renewable-energy/index.html` · `Assets/css/{iwn.css,pages.css,components.css}` · `Assets/icons/* (none)` · `IMPLEMENTATION-LOG.md` · `SECTION-AUDIT.md` (this file)

## Caveats (be honest)

- Reflow (grid collapse, sticky behaviour, mobile-only ambiguities) not executed end-to-end —
  only structural CSS evidence + the 1000px probe. Manual check listed above is required.
- Screenshots were impossible to take (browser window not visible to the agent). Everything
  above was validated through DOM measurement, not eyeballs.
- Contrast numbers are computed-browser values, verified with a WCAG ratio formula —
  these are hard pass/fail figures, not guesses.
- External scripts (gtag, reCAPTCHA, tawk.to) fail in sandbox — unrelated to this audit.
