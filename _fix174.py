import io, os, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

fixes = {
"index.html": [
("Why depreciation, downtime and finger-pointing are a financing problem, and how putting the whole stack on one balance sheet removes all three.",
 "Why broken gear, downtime and people pointing at each other cost you money, and how one simple monthly deal ends all three."),
("one promise, one NOC, one number.", "one promise, one team watching, one number to call."),
("<h3 class=\"g-card__title\">Zero upfront capital</h3><p class=\"g-card__text\">We buy, install, own and manage the equipment. Your balance sheet keeps its cash for what grows the business.</p>",
 "<h3 class=\"g-card__title\">Nothing to buy upfront</h3><p class=\"g-card__text\">We buy it, install it, keep it running. Your cash stays in your business where it works hard for you.</p>"),
("cameras and the IT power backup system sit on our balance sheet, and we replace them as they age.",
 "cameras and the IT power backup system stay our property, and we replace them as they age."),
],
"i-world-one/index.html": [
("Book a CFO briefing · 0800 003 3000", "Book a free chat · 0800 003 3000"),
],
"hardware/index.html": [
("Most customers lease through our balance sheet so devices refresh on schedule rather than being nursed to failure.",
 "Most customers pay monthly and let us refresh the devices on schedule. Nobody nurses broken gear."),
],
"i-world-one/government/index.html": [
("documentation aligned to NITDA guidance. Built for buyment officers who need a file that closes.",
 "documentation aligned to NITDA guidance. Built for government buying officers who need a file that closes."),
],
"i-world-one/retail/index.html": [
("<meta name=\"description\" content=\"Every till online, every branch identical. Tills on their own network, one rollout template, NOC-monitored estate.\">",
 "<meta name=\"description\" content=\"Every till online, every branch the same. Tills on their own network, watched by us day and night.\">"),
],
}
for p, pairs in fixes.items():
    s = io.open(p, encoding="utf-8").read()
    orig = s
    for a, b in pairs:
        if a not in s:
            print("MISS", p, ":", a[:70])
        s = s.replace(a, b)
    if s != orig:
        io.open(p, "w", encoding="utf-8").write(s)
        print("rewrote:", p)

print()
print("=== balance sheet remaining in 22 redesigned pages ===")
pages = ["index.html","about.html","careers.html","contact.html","pricing/index.html","coverage/index.html","hardware/index.html",
"renewable-energy/index.html","software/index.html","smart-k12/index.html","smart-k2/index.html",
"edge-fiber/index.html","edge-wireless/index.html","i-world-one/index.html"] + [f"i-world-one/{s}/index.html" for s in ["finance","healthcare","hospitality","retail","manufacturing","government","events"]] + [f"edge-fiber/{s}/index.html" for s in ["buildings","estates","enterprise"]]
for p in pages:
    s = io.open(p, encoding="utf-8", errors="ignore").read()
    n = s.count("balance sheet")
    if n:
        print(f"{n:2d}  {p}")

print()
print("=== em/en dashes ===")
for p in pages:
    s = io.open(p, encoding="utf-8", errors="ignore").read()
    n = sum(s.count(c) for c in ["\u2014", "\u2013"])
    if n:
        print(f"{n:2d}  {p}")
