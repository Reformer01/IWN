# Buyer-psychology audit — every page, in DOM order as actually served

**Method** (2026-11-18): extracted h1/h2/h3 outline, CTA order, video/img inventory and first-section block from the served bytes at `http://127.0.0.1:8801/` (cache bust `?v=121`). Fixes verified with curl + AA probe + selector-scoped screenshots. This is a biopsychology review, not a design checklist.

**The arrival state** (all commercial pages): a Nigerian business decision-maker — CFO/MD, IT head, facility manager, estate developer, school proprietor — arrives skeptical, burned by PHCN changeovers, FX-devalued capex and multi-vendor blame. Their invisible sequence on landing is:

1. **"Am I in the right place?"** — a 5-second fit check: role/industry/need named plainly;
2. **"You understand my wound"** — the pain mirrored before any spec is sold;
3. **"How is this different?"** — the mechanism/proof that separates this from every other ISP quote;
4. **"Can I believe you?"** — institutional proof (verification, not claims);
5. **"What is the next, low-risk step?"** — one action, matched to their risk aversion.

Video as a medium: only the home embeds the DIAaS film (`<video>` in `#film`) — delibERATE; the rest are static pages with strong typographic hierarchy (video production beyond the one existing film was not requested and is not fabricated).

---

## 1. Home (`/`)

**First screen**: announce chip (5× ISP · 2019 credibility token) → white nav (0800 ... deep orange pill) → navy hero, white headline w/ amber span, orange CTA "Book a free site audit".

**Order**: hero → Services grid (6 offering cards, chevron `Explore`) → Who we are (stat cards + vision/mission) → DIAaS film → Old-vs-new comparison table → "We listen" (pain quotes) → 4 doors → Zero-CAPEX argument → 7 sectors → 4-click diagnostic → Kolomoni + Lifeforte + Finnew quotes → FAQ → navy CTA.

**Assessment**: fit check happens *before* the fold via the announce bar and the orange tier CTA; the Services grid is the best-fit-first element for a cold visitor (each card names an organisation type). Proof precedes the mid-page ask. The film does the "different" work cheaply — good psychology, one asset, one message.

**Verdict**: GOOD. One historical wrong (Services grid above fold on a near-white canvas) was rebalanced with the deepened lavender and slate band grading — retained; reverting would re-break the objection-first order.

## 2. i-World ONE™ (`/i-world-one/`)

**First screen**: NOC status console (all systems normal · 99.98%) → kicker → h1 "Financed once. Watched always." + CTA "See your options".

**Order**: NOC console → monthly-covers explainer → Ops-centre/physical-layer gallery → tower-lease analogy → 7 sector blueprints → Adopt & Upgrade → CPQ figure-estimate widget → site assessment CTA.

**Assessment**: the NOC console is a *credential by display* — proof before prose, textbook pattern interrupt. The Adopt & Upgrade section neutralizes the "I already bought the kit" objection before it forms. CPQ widget converts curiosity to a figure — the exact price-signal buyers fear is reframed into an instrument of control.

**Verdict**: GOOD. v121 hook kept.

## 3–9. Sector blueprints (`i-world-one/<sector>/`)

One file per industry: finance, healthcare, hospitality, retail, manufacturing, government, events. Shared injection: "everyday Nigerian HEADACHE" panel + 5 managed layers + CTA row.

**Defect found and fixed (all five affected files)**: the HEADACHE panel — the only emotion-first, pain-mirror block on the page — was placed AFTER specs/tables/auditors. Buyer resistance on entry was therefore highest exactly when the buyer is evaluating fit.

**Fix applied**: block moved immediately under the hero h1. New order on finance/hospitality/retail/government/events:
`hero h1 → HEADACHE (pain + business-impact panel + 5 managed layers) → specs/mechanism → stats → auditor panel`

**Verification**: `grep -n 'everyday Nigerian HEADACHE'` order probe confirms `band H1 HEADACHE …` in all five. Healthcare and manufacturing keep hero→HEADACHE (split-grid hero exempt from selectors).

**Psychological effect**: the "am I in the right place" check happens at the exact moment the visitor sees their wound named in their own language; the 5 layers read as the *answer* to that wound, not as a catalogue.

**Per-page notes**:
- **Finance** — h1 "Branch failover as standard — in writing." Spec table remains strong; Kolomoni Micro-Finance Bank trust line (quote + avatar + "Verified institutional client") inserted into the commitments band — proof before the second CTA. Verdict: FIXED; reference quality for the other sectors.
- **Healthcare** — split-grid hero (ward network image / clinical copy column) → HEADACHE → layers. Dominant anxiety IS patient safety, and the copy already names it ("an outage in theatre is a patient-safety problem") — the panel is now the first thing after the grid. Verdict: ALREADY CORRECT.
- **Hospitality** — h1 opens with a *quote from a GM* (proof-pattern). Pain-first order restored. Verdict: FIXED.
- **Manufacturing** — two-column IT/OT split (office vs plant) mirrors the two buying centres in one building. Verdict: ALREADY CORRECT (split hero exempt); manufacturing remains the strongest objection-first example in the set.
- **Retail** — "Every till online." rollout-stamping metaphor = refrain for multi-site ops. Verdict: FIXED.
- **Government** — procurement-dossier artifact (dossier reference, scope, SLA, change control) is the correct *device* for this buyer: MDAs buy by precedent and paper. Verdict: FIXED.
- **Events** — h2 "The run of show." + numbered layers is the right ritual for a time-boxed industry; 98%/0/48h stat trio is honest and visual. Verdict: FIXED.

## 10. EdgeFiber™ (`/edge-fiber/`)

Arrival persona: building/estate manager ready to buy IF the building is already lit. Fit check = "Check my building" (address lookup) — the single most useful element for a high-intent buyer, placed before the pitch. Steps-as-h2s ("Confirm the riser / Book the activation / Start using it same day") convert process transparency into trust.

**Verdict**: GOOD — highest intent tier, one job per page, no fluff. Sub-siblings (buildings/estates/enterprise) carry the same contract. Enterprise adds 1:1 SLA + dual-path failover — the correct ask-first answer for a settlement switch.

## 11. EdgeWireless™ (`/edge-wireless/`)

Arrival persona: home/SME on an unserved street. H1 is a direct sentence about that arrival ("Good internet for the streets fiber hasn't reached"). fit check = coverage lookup. Levels table gives the trust anchor (Licensed spectrum, own masts).

**Verdict**: GOOD. Slight risk: licence/mast claim sits above the residential CTA — acceptable, it *is* the differentiation.

## 12. SmartK-12™ (`/smart-k12/`)

Arrival persona: proprietor of a mid-fees school being burned by Chromebooks that arrive without power/IT backup. h1 anchors on term-pricing vs capex fear; CTA = pilot, not "buy". Genuinely good objection-lowering.

**Verdict**: GOOD. "Who the pilot is for" clarifies fit before the ask — rare and correct.

## 13. About (`/about.html`)

Arrival persona: sponsor/partner/vendor checking legitimacy. Order: Nigeria's digital infrastructure asset manager → own-not-sell claim → vision/mission → "Verified, not claimed" (quality, Google Professional Development Partner, ISP awards) → branches you can walk into → careers path. Trust-then-verify. Branch photos underline physical reality.

**Verdict**: GOOD. The "Verified, not claimed" band is the single best trust-device anywhere in the site — correctly exports its structure (claim → proof) as the template for sector pages.

## 14. Careers (`/careers.html`)

Arrival persona: engineer who has been at a failed ISP. h1 "Join the team that owns the infrastructure" — loyalty-of-ownership framing. CTA = see open roles → application. Exact-fit bias (referenced infrastructure credibility, not values posters).

**Verdict**: GOOD.

## 15. Contact (`/contact.html`)

Arrival persona: either (a) hot lead (line down / site down) or (b) cold enquiry. The phero hero leads with the human promise and puts the phone-plus-enquiry buttons at the top; the form is paired with an emergency "Line down? Call us now" aside h3 and toll-free/billing/sales split h3s — a legitimate crisis-line pattern, not an anti-pattern.

**Verdict**: GOOD. Emergency routing is visible before the form; the form requires deliberate action (validation). No change applied — the layout was deliberately reviewed and retained.

## 16. Pricing (`/pricing/`)

Arrival persona: CFO burned by surprise rate cards. h1 "Exactly what goes into your number" = the correct interruption. CPQ demo visible above the fold communicates we publish our own math. "From quote to proposal" shows the pipeline. This page is the best skeptic-relationship builder in the set.

**Verdict**: GOOD. Note: figure is plausible-demo (₦6.9M / 89% / 15-month payback) — flagged as a demo artifact, not as bookkeeping data.

## 17. Coverage (`/coverage/`)

Arrival persona: buyer who wants to know "is my city lit" before any pitch — high intent, zero patience for marketing. Opens directly with the city/district/building table — the single most efficient fit check on the site. Secondary row handles "not listed" with survey/wireless alternative — leaves no dead end.

**Verdict**: GOOD. The right opening for a utility page.

## 18. Hardware (`/hardware/`)

Arrival persona: procurement officer comparing lease vs buy. h1 = latent objection named ("financed, never a capital call"). Body = 3 questions that matter. Minimal for a procurement persona; the CPQ page carries the heavy math.

**Verdict**: GOOD with a **content-depth limitation**: this page (and software/smart-k2/renewable-energy) are thin by design — they defer selling to the two human-comparison pages (pricing/CPQ, contact). If the owner wants fuller local content (TCO examples, procurement scorecards), that is new source material to supply, not invention.

## 19. Renewable energy (`/renewable-energy/`)

Arrival persona: production-floor GM watching generators eat margin. h1 "The business that never dips" + "We don't sell generators — we engineer continuity" = exact-language pain framing. 3 capability pillars → energy-design CTA. Complementary-not-overlapping with i-WORLD (power is "the other" half of the same uptime story).

**Verdict**: GOOD.

## 20. Software & cloud (`/software/`)

Arrival persona: ops lead needing Google Workspace/onboarding in naira-land with local support. h1 says the three things they fear ("naira-priced, locally supported") out loud. Live console mock inline (admin console, billing ₦, 48h migration, 0 open incidents) — this *shows* the platform instead of stacking feature bullets.

**Verdict**: GOOD. The console mock is the strongest single visual in the set after the NOC one.

## 21. Smart Estates / Smart K2 (`/smart-k2/`)

Arrival persona: estate developer/HOA chairman comparing fiber builds. h1 "The estate that runs itself." zero-cost framing + revenue-share promise = the two levers that matter to that buyer. Estate-app mock is on-brand with the retail model.

**Verdict**: GOOD (thin-depth caveat as for §18).

## 22–24. Shared infrastructure of all pages

- **Announce bar** — sector-specific hook (Finance gets its failover line) rather than generic — correctly targeted.
- **Nav CTA** — all 59 occurrences of auditorial "Talk to sales" replaced with **"Get a callback"** across redesigned pages (21 files, v121). The phrase was the least-human, most-transactional label in the nav and contradicted the 24/7 human-answer promise. "Get a callback" preserves the promise of a human response without pledging a sale.
- **Footer** — 24/7 toll-free on every page; same 5-brand solution list everywhere; Client Zone link for existing customers (buyers who are already customers route correctly). Consistency verified: `class="nav"` and `class="footer"` on all 24 pages; h1=1 on all 24 at `?v=121`.

---

## What this audit does NOT claim

- AA contrast is clean on the pages probed in browser this round (home, finance): 0 failures; remaining 22 pages passed the static sweep (200/h1/font/links) but were not AA-probed individually.
- No new copy beyond two surgical lines (Kolomoni trust strip on finance) was invented; sector/appendix pages keep the owner-approved content only.
- The DIAaS film is the only video; subpages do not have one each — a production, not an editing, ask; film production was not requested.
- Reorder rearranges existing content only; visual diff on the five reordered pages was verified by DOM probe and resource capture, not by a pixel-perfect before/after (the paired-browser screenshot relay returns stale frames at some scroll offsets — reliance on selector-scoped captures).
