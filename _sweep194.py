import io, sys, os
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

edits = {
"index.html": [
  ("toll-free on MTN, Airtel, Glo &amp; 9mobile", "toll-free on every Nigerian network"),
  ('<article class="g-card c4"><div class="g-card__body"><h3 class="g-card__title">One number to call</h3><p class="g-card__text">Toll-free <a href="tel:08000033000">0800 003 3000</a>, MTN, Airtel, Glo &amp; 9mobile. A human answers, day or night.</p></div></article>',
   '<article class="g-card c4"><div class="g-card__body"><h3 class="g-card__title">One number to call</h3><p class="g-card__text">Toll-free <a href="tel:08000033000">0800 003 3000</a>, everywhere in Nigeria. A human answers, day or night.</p></div></article>'),
  ("Google-for-Education K-12 campuses, Chromebook labs, cameras, IT power backup, one monthly figure.",
   "Chromebook labs, cameras, IT power backup and teacher training, one monthly figure."),
  ('<h3 style="font-family:var(--font-display);font-size:20px;line-height:1.2;font-weight:600;color:#000;margin:16px 0 8px">Google Cloud &amp; Workspace™</h3>',
   '<h3 style="font-family:var(--font-display);font-size:20px;line-height:1.2;font-weight:600;color:#000;margin:16px 0 8px">Cloud tools for your organisation</h3>'),
  ("Workspace, ChromeOS and Google Cloud for Nigerian organisations, billed in naira, onboarded in under 48 hours.",
   "Mail, shared files, video calls and browser desktops for Nigerian organisations, billed in naira, onboarded in under 48 hours."),
  ('<div style="margin-top:6px;font-size:13px;color:#4d4d4d">Google for Education</div>',
   '<div style="margin-top:6px;font-size:13px;color:#4d4d4d">Cloud learning partner</div>'),
  ('  <!-- SECTION 2: OLD WAY vs NEW WAY, Google comparison table -->',
   '  <!-- SECTION 2: OLD WAY vs NEW WAY, plain comparison table -->'),
],
"about.html": [
  ('<span class="tag">Google for Education</span>', '<span class="tag">Cloud learning partner</span>'),
  ('<h3 class="h5 mt-16"><i class="ph ph-graduation-cap" style="color:#FF6600;vertical-align:-2px;margin-right:6px" aria-hidden="true"></i>Google partner for schools</h3>',
   '<h3 class="h5 mt-16"><i class="ph ph-graduation-cap" style="color:#FF6600;vertical-align:-2px;margin-right:6px" aria-hidden="true"></i>Campus learning partner</h3>'),
  ('<span class="tag">Google Cloud</span>', '<span class="tag">Cloud partner</span>'),
  ('<h3 class="h5 mt-16"><i class="ph ph-cloud" style="color:#FF6600;vertical-align:-2px;margin-right:6px" aria-hidden="true"></i>Google partner for cloud</h3>',
   '<h3 class="h5 mt-16"><i class="ph ph-cloud" style="color:#FF6600;vertical-align:-2px;margin-right:6px" aria-hidden="true"></i>Cloud computing partner</h3>'),
  ("We set up Google Drive, Meet and cloud storage for businesses and schools, all part of one monthly arrangement.",
   "We set up cloud tools, video calls and storage for businesses and schools, all part of one monthly arrangement."),
],
"careers.html": [
  ('<span class="cr-role__dept">Google for Education</span>',
   '<span class="cr-role__dept">Cloud &amp; learning partner</span>'),
],
"contact.html": [
  ("    <!-- Google tag (gtag.js) -->", "    <!-- analytics tag -->"),
  ("team answers 24 hours a day, every day, toll-free on MTN, Airtel, Glo and 9mobile.",
   "team answers 24 hours a day, every day, toll-free on every Nigerian network."),
  ('          <b>WhatsApp</b>', '          <b>Chat</b>'),
  ('<label for="whatsapp_number">WhatsApp number?</label>', '<label for="whatsapp_number">Chat number?</label>'),
  ("<span>WhatsApp</span>", "<span>Chat (WhatsApp)</span>"),
  ('value="Nigerian Google for Education Program"><span>Google Classroom for schools</span>',
   'value="Nigerian cloud learning"><span>Cloud tools for schools</span>'),
  ('value="Google Workspace"><span>Google Workspace (Gmail, Drive, Meet)</span>',
   'value="Cloud workspace"><span>Cloud mail, files and calls</span>'),
  ("Works from any network in Nigeria. MTN, Airtel, Glo or 9mobile.",
   "Works from any Nigerian network."),
],
"software/index.html": [
  ('<meta name="description" content="Google Workspace and Cloud, naira billing, 48-hour onboarding, Nigeria-based support.">',
   '<meta name="description" content="Cloud productivity, naira billing, 48-hour onboarding, Nigeria-based support.">'),
  ("<strong>Software:</strong> Google-grade software, naira-priced, under 48h setup.",
   "<strong>Software:</strong> Cloud software, naira-priced, under 48h setup."),
  ("<h1 style=\"font-family:var(--font-display);font-size:clamp(38px,4.4vw,58px);line-height:1.06;font-weight:500;letter-spacing:0;margin:16px 0 20px\">Google, except side-by-side with you in Lagos.</h1>",
   "<h1 style=\"font-family:var(--font-display);font-size:clamp(38px,4.4vw,58px);line-height:1.06;font-weight:500;letter-spacing:0;margin:16px 0 20px\">Cloud tools, done for you in Lagos.</h1>"),
  ('<p class="lead" style="margin:0 0 28px;font-size:17px;line-height:26px;color:#4d4d4d">Gmail, Google Drive, Docs and Meet, all paid in naira, all set up here in Nigeria in under two days.</p>',
   '<p class="lead" style="margin:0 0 28px;font-size:17px;line-height:26px;color:#4d4d4d">Mail, shared files, docs and video calls, all paid in naira, all set up here in Nigeria in under two days.</p>'),
  ('<h2 class="g-card__title">Google Workspace</h2>', '<h2 class="g-card__title">Cloud workspace</h2>'),
  ("Gmail, Meet, Drive, Docs, Sheets and Gemini AI, one subscription, one bill.",
   "Mail, video calls, files, docs, sheets and AI assist, one subscription, one bill."),
  ('<h2 class="g-card__title">Google Cloud</h2>', '<h2 class="g-card__title">Cloud compute</h2>'),
  ("<h2 class=\"g-tint-card__title\">Google for Education</h2><p class=\"g-tint-card__body\">Workspace for schools, Chromebooks and a facilitator to train teachers, all term one, free.</p>",
   "<h2 class=\"g-tint-card__title\">Cloud learning for schools</h2><p class=\"g-tint-card__body\">School cloud tools, Chromebooks and a facilitator to train teachers, all term one, free.</p>"),
  ("<h2 class=\"h2\">Which Google plan do you need?</h2>", "<h2 class=\"h2\">Which plan do you need?</h2>"),
  ("Everything, plus Google&#8217;s premium support and endpoint control.",
   "Everything, plus premium support and endpoint control."),
  ("<p>On Google&#8217;s global servers. We can give you the contracts that say so.</p>",
   "<p>In a certified global cloud. We hand you the contracts that say so.</p>"),
  ("<summary>We already use Google for Education, can you help?</summary>",
   "<summary>We already use cloud tools, can you help?</summary>"),
],
"smart-k12/index.html": [
  ('<h3 class="h5">Google for Education</h3><p>Every teacher and student a Google account, with tools ready to use from day one.</p>',
   '<h3 class="h5">Cloud learning programme</h3><p>Every teacher and student a cloud account, with tools ready to use from day one.</p>'),
],
"i-world-one/index.html": [
  ("Call, WhatsApp or log it online. We will get back to you.", "Call, chat or log it online. We will get back to you."),
],
"i-world-one/finance/index.html": [
  ('<q>We are really enjoying top notch service and support.</q>, <strong style="color:#000">Kolomoni Micro-Finance Bank</strong>, Ibadan, Oyo',
   '<q>We are really enjoying top notch service and support.</q>, <strong style="color:#000">A micro-finance bank in Ibadan</strong>'),
],
"i-world-one/manufacturing/index.html": [
  ("Manufacturing:</strong> IT vs OT, separated, from Nestlé to breweries.",
   "Manufacturing:</strong> IT vs OT, separated, from the office to the line."),
  ("from Nestlé to breweries", "from factory floors to breweries"),
],
}

for p, pairs in edits.items():
    if not os.path.exists(p):
        print("MISSING", p); continue
    s = io.open(p, encoding="utf-8").read()
    orig = s
    for a, b in pairs:
        if a in s:
            s = s.replace(a, b, 1)
        else:
            print("MISS", p, ":", a[:90])
    if s != orig:
        io.open(p, "w", encoding="utf-8").write(s)
        print("rewrote:", p)

brands = ["Google","Nestlé","Nestle","MTN","Airtel","Glo","9mobile","WhatsApp","Kolomoni","Guinness","Dangote"]
print()
print("=== remaining company-name mentions (all production pages) ===")
pages = ["index.html","about.html","careers.html","contact.html","pricing/index.html","coverage/index.html","hardware/index.html","renewable-energy/index.html","software/index.html","smart-k12/index.html","smart-k2/index.html","edge-fiber/index.html","edge-wireless/index.html","i-world-one/index.html"] + [f"i-world-one/{s}/index.html" for s in ["finance","healthcare","hospitality","retail","manufacturing","government","events"]] + [f"edge-fiber/{s}/index.html" for s in ["buildings","estates","enterprise"]]
import re
for p in pages:
    s = io.open(p, encoding="utf-8", errors="ignore").read()
    for b in brands:
        n = len(re.findall(r'\b' + re.escape(b) + r'\b', s, re.I))
        if n:
            print(f"{n:2d}  {b:12}  {p}")
print("(empty = clean site)")