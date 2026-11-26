import io, os, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

pages = ["index.html","about.html","careers.html","contact.html","pricing/index.html","coverage/index.html",
"hardware/index.html","renewable-energy/index.html","software/index.html","smart-k12/index.html","smart-k2/index.html",
"edge-fiber/index.html","edge-wireless/index.html","i-world-one/index.html"] + [f"i-world-one/{s}/index.html" for s in ["finance","healthcare","hospitality","retail","manufacturing","government","events"]] + [f"edge-fiber/{s}/index.html" for s in ["buildings","estates","enterprise"]]

global_pairs = [
("Pricing &amp; CPQ", "Pricing"),
("Pricing & CPQ", "Pricing"),
("Zero-capital, one uptime promise", "No big upfront payment, one promise"),
("(5 managed layers)", "(five things we do, day and night)"),
("guarantees 24/7 continuity", "keeps everything running"),
("from the NOC", "from our watch post"),
("by our NOC", "by our watch post"),
("our NOC", "our watch post"),
("the NOC", "the team from i-world"),
("NOC monitoring", "watching, day and night"),
("one uptime promise", "one promise"),
]
for p in pages:
    s = io.open(p, encoding="utf-8").read()
    orig = s
    for a, b in global_pairs:
        s = s.replace(a, b)
    if s != orig:
        io.open(p, "w", encoding="utf-8").write(s)
        print("global:", p)

specific = {
"index.html": [
("<span class=\"mega__desc\">Zero-capital, one uptime promise</span>", "<span class=\"mega__desc\">No big upfront payment, one promise</span>"),
("Open CPQ challenge before it fails, knowing what a monthly figure is made of beats any surprise rate card.",
 "See exactly what a monthly figure is made of, line by line, before you ever sign. No surprise rate cards."),
("one uptime promise, one NOC, one number.", "one promise, one team watching, one number to call."),
("Not sure which blueprint fits? Call <a href=\"tel:08000033000\">0800 003 3000</a>, we map it to your operation on one call.",
 "Not sure which plan fits? Call <a href=\"tel:08000033000\">0800 003 3000</a>, one call and we match you to the right one."),
("No. We take the equipment and wires and the uptime obligation. Your team keeps the applications, the users and the business decisions.",
 "No. We take the network and the promise to keep it up. Your team keeps the systems you use every day and the business decisions."),
("I-World engineers reviewing a site assessment", "I-World engineers during their first visit"),
("Target availability for enterprise sites", "Target availability for big sites"),
],
"pricing/index.html": [
("Pricing & CPQ explained | I-World Networks", "How our price is built | I-World Networks"),
("<p style=\"color:#CBD5E1;margin:0\">quote &middot; Farms &middot; industry 1 (agriculture)</p>",
 "<p style=\"color:#CBD5E1;margin:0\">Sample quote &middot; farm in Lagos</p>"),
("<p style=\"margin:0\">raw capex&nbsp;&nbsp;&nbsp;&nbsp;₦6,900,000</p>",
 "<p style=\"margin:0\">buying everything&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;₦6,900,000</p>"),
("<p style=\"margin:0\">buffered&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;₦8,600,000</p>",
 "<p style=\"margin:0\">what you would pay&nbsp;&nbsp;&nbsp;&nbsp;₦8,600,000</p>"),
("<p style=\"margin:0\">gross margin&nbsp;&nbsp;&nbsp;89%</p>",
 "<p style=\"margin:0\">our spread&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;89%</p>"),
("<p style=\"color:#34d399;margin:0\">retainer&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;~₦1,200,000/mo</p>",
 "<p style=\"color:#34d399;margin:0\">monthly fee&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;~₦1,200,000</p>"),
("<p style=\"color:#CBD5E1;margin:8px 0 0\">15-month payback: PASS &middot; 2M→20M credit limit OK</p>",
 "<p style=\"color:#CBD5E1;margin:8px 0 0\">Pays for itself in 15 months. Approved up to 20M credit.</p>"),
("Our goal is 15 months to get our investment back and 99.9% availability for you. That is what your monthly figure pays for.",
 "We buy the equipment and spread the cost across your monthly fee. You get 99.9% running, or we fix it."),
("Uptime &amp; how we recover",
 "Running &amp; fixing fast"),
("Months to get our investment back", "Months to pay itself back"),
("Profit margin in the worked example", "What our share is in this printout"),
],
"hardware/index.html": [
("Every SKU is lifecycle-tracked: put in placement, utilisation, looking after it and replacement at end of life, monitored by our NOC.",
 "Every item is tracked from the day we install it to the day we swap it out. Our team watches it day and night."),
("from Chromebook fleets for the K-12 pilot to managed endpoints across headquarters and branches.",
 "from Chromebooks for school pilots to laptops and desktops across your head office and branches."),
("36 months: buy vs lease, told with numbers your CFO recognises.", "36 months: buy it yourself, or pay monthly. Real numbers."),
("Illustrative model for a 12-branch retail group, roughly 234 devices (core gateways, Wi-Fi APs, POS routers and cameras). CPQ demo values, directionally true; your number comes from a live site audit.",
 "Sample numbers for a 12-branch retail group, about 234 devices (core routers, Wi-Fi access points, till routers and cameras). Your actual number comes from a real visit to your site."),
("What buyment actually wants in the file.", "What the buying team actually wants in the file."),
("We do, they sit on our balance sheet. Your organisation holds usage rights, uptime promise rights and zero disposal duty.",
 "We do. We keep them and look after them. You use them the whole agreement. You never need to sell or throw them away."),
("<summary>What does the buyment sign-off packet contain?</summary><p>Asset register, depreciation schedule, monthly uptime promise report, looking after it logs, insurance certificate and an NDPA-aligned processing note.</p>",
 "<summary>What do I get at the end of the agreement?</summary><p>A full list of every device, monthly reports for the whole period, service logs, insurance papers, and a data-protection note. Everything you need to show your board.</p>"),
("The agreement survives change of control; device ownership and uptime promise obligations transfer with the estate.",
 "If we are bought or we sell, the agreement passes to the new owners with everything intact. The devices and the promise stay with you."),
],
"renewable-energy/index.html": [
("<title>Clean power & continuity | I-World Networks</title>", "<title>Clean power for your IT | I-World Networks</title>"),
("<meta name=\"description\" content=\"Solar-backed IT power that never blinks, grid event detected, solar engages, NOC logs it.\">",
 "<meta name=\"description\" content=\"Solar and battery keep your IT alive when the mains change over. In writing, 99.9%.\">"),
("mains dips or fails, changeover to dedicated IT supply",
 "dips or fails, solar takes over for the IT only"),
("<strong style=\"display:block;font-size:15px\">Grid event detected</strong>",
 "<strong style=\"display:block;font-size:15px\">Mains power went</strong>"),
("<strong style=\"display:block;font-size:15px\">Solar + battery engages</strong><span style=\"color:#475569;font-size:13px\">zero downtime for the network, cameras and access points</span>",
 "<strong style=\"display:block;font-size:15px\">Solar and battery take over</strong><span style=\"color:#475569;font-size:13px\">no break for network, cameras and Wi-Fi</span>"),
("<strong style=\"display:block;font-size:15px\">NOC logs the event</strong><span style=\"color:#475569;font-size:13px\">power event appears in your monthly availability report</span>",
 "<strong style=\"display:block;font-size:15px\">We log the event</strong><span style=\"color:#475569;font-size:13px\">it shows up in your monthly report</span>"),
("Settlement continuity, the load that pays you", "This is the load that keeps your tills running"),
("99.9% availability target in writing, credits apply, and the root cause appears in the monthly report, not inside a helpdesk ticket.",
 "99.9% in writing. If we miss a month, you get money back off the bill. You also see exactly what happened in your monthly report."),
("We do not sell generators. We engineer continuity.", "We do not sell generators. We fix that."),
],
"smart-k2/index.html": [
("Guards, gates, meters and network watched from our watch post", "Guards, gates, meters and network watched day and night"),
("<strong>Monthly governance report</strong>, availability, revenue share statement, incident log, camera uptime, the board sees its money and its uptime on one page.",
 "<strong>Monthly report</strong>. How the site ran, what was paid out, what was fixed. The board sees everything on one page."),
],
"edge-wireless/index.html": [
("<b style=\"color:#000\">IP-MPLS backbone</b>", "<b style=\"color:#000\">Core network</b>"),
("Monitored 24/7 from our watch post", "Watched 24/7 by our team"),
],
"edge-fiber/index.html": [
("24/7 team watching, toll-free", "24/7 team, toll-free"),
],
"edge-fiber/enterprise/index.html": [
("<p class=\"g-tint-card__eyebrow\">For CFO</p>", "<p class=\"g-tint-card__eyebrow\">For your finance team</p>"),
],
"i-world-one/index.html": [
("NOC &middot; 24/7", "Team on watch &middot; 24/7"),
(">Explore continuity options</a>",
 ">See what keeps IT alive</a>"),
("Book a CFO briefing &middot; 0800 003 3000",
 "Book a free chat &middot; 0800 003 3000"),
("Out-of-band entry for the core system", "A separate way in when the network fails"),
(">Open the Banks &amp; finance blueprint", ">See the full Banks &amp; finance plan"),
(">Open the Hospitals blueprint", ">See the full Hospitals plan"),
(">Open the Hotels blueprint", ">See the full Hotels plan"),
(">Open the Stores blueprint", ">See the full Stores plan"),
(">Open the Factories blueprint", ">See the full Factories plan"),
(">Open the Government blueprint", ">See the full Government plan"),
(">Open the Events blueprint", ">See the full Events plan"),
("with a shorter blueprint", "with a shorter plan"),
("Support and watching, day and night", "Support and watching, day and night"),
("Support and NOC monitoring", "Support and watching, day and night"),
("Start with a site assessment.", "Start with a site visit."),
("Security blueprints", "Security plan"),
],
"i-world-one/healthcare/index.html": [
("Clinical uptime, not best effort.", "Steady network the ward can depend on."),
("equipment on our balance sheet, one promise, one number to call.", "we own the equipment, one promise, one number to call."),
],
"i-world-one/finance/index.html": [
("Signed SLA. Measured monthly. Reported to you.", "Signed promise. Measured monthly. Reported to you."),
("Out-of-band access", "A separate way in"),
],
"i-world-one/government/index.html": [
("Availability: 99.9% under uptime promise", "Availability: 99.9%, in writing"),
("built for buyment officers who need a file that closes.", "built for government buying officers who need a file that closes."),
("Request the full dossier for buyment review.", "Request the full file for the buying team to review."),
("Three questions buyment should ask.", "Three questions the buying officer should ask."),
("<summary>What does buyment get?</summary>", "<summary>What does the buying officer get?</summary>"),
("central NOC oversight are our standard model.", "everything watched from one place is our standard model."),
],
"i-world-one/retail/index.html": [
("Card terminals and POS on their own segment, unreachable from staff Wi-Fi and cameras.",
 "Card machines on their own network. Staff Wi-Fi and cameras cannot reach them."),
("One repeatable build: same layout, same VLANs, same firewall policy, every store, every time.",
 "The same setup in every store. Same layout, same rules, same protection."),
("NOC monitors uptime, latency and terminals, one dashboard across your estate.",
 "We watch every store from one screen. Uptime, speed, card terminals."),
("Terminals segmented from guest and staff networks.", "Terminals on their own network, away from everyone else."),
("Branch opens in days, not design workshops.", "A new branch opens in days, not months of design meetings."),
("Retention sized to policy, monitored from our watch post.", "Footage kept as long as your policy says, watched day and night."),
("<span class=\"g-stat__label\">NOC monitoring across the estate</span>", "<span class=\"g-stat__label\">Day and night, across every store</span>"),
("Isolated POS", "Tills on their own network"),
("monitored from the NOC", "watched day and night"),
],

"contact.html": [
("\"ISP serving Lagos with enterprise-grade fiber internet\",", "\"Fast fiber internet for businesses in Lagos\","),
],
}

for p, pairs in specific.items():
    if not os.path.exists(p):
        print("MISSING FILE", p); continue
    s = io.open(p, encoding="utf-8").read()
    orig = s
    for a, b in pairs:
        if a not in s:
            print(f"MISS {p}: {a[:80]}")
        s = s.replace(a, b)
    if s != orig:
        io.open(p, "w", encoding="utf-8").write(s)
        print("rewrote:", p)
