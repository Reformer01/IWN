import io, re, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
f = "index.html"
s = io.open(f, encoding="utf-8").read()

def sub(tag_id, pat_a, pat_b, tag, count=1):
    global s
    m = re.search(pat_a, s)
    if m:
        s = re.sub(pat_a, pat_b, s, count=1, flags=re.S)
        print(tag, "OK")
    else:
        print(tag, "MISS")

# ---- Hero h1 ----
sub('hero-title',
    r'(<h1 class="phero__title"[^>]*>).*?(</h1>)',
    r'''\1When Power Changes Over, Is Your Network Down? We Say No. It Stays On.\2''',
    "hero-h1")

sub('hero-lead',
    r'(<p class="phero__lead"[^>]*>).*?(</p>)',
    r'''<p class="phero__lead" style="max-width:58ch;color:#000"><i class="ph ph-plug-circle-bolt" style="color:#000;vertical-align:-2px;margin-right:2px" aria-hidden="true"></i>When power falls, changeover or a surprise outage happens, your network should not reboot. Our secondary power backup keeps the lights on for your IT so the business never stops during a grid event. One trusted provider. One reliable price each month.</p>''',
    "hero-lead")

sub('hero-kicker',
    r'(<p class="phero__kicker"[^>]*>).*?(</p>)',
    r'''<p class="phero__kicker" style="color:#000;font-weight:800">Helping Your Business Live</p>''',
    "hero-kicker")

# ---- Announce bar ----
sub('announce',
    r'(<div class="announce announce--green">).*?(</div>)',
    r'''<div class="announce announce--green">
  <strong>In These Words, We Want To Be The Internet Nigerian Businesses Trust Most.</strong> <a href="tel:08000033000">0800 003 3000</a>, toll-free on every Nigerian network
</div>''',
    "announce")

# ---- Stat cards -> her four trust creds ----
# Card 1: value + label
sub('ww1',
    r'<div style="font-family:var\(-\w+-font-display, "Plus Jakarta Sans", sans-serif\);font-size:30px;line-height:1\.1;font-weight:700;color:#000000">2019</div>\s*<div style="margin-top:6px;font-size:13px;color:#4d4d4d">Established</div>',
    'NO\n              <div style="margin-top:6px;font-size:13px;color:#4d4d4d">We Put Our Word First.</div>',
    "ww-1")
sub('ww2',
    r'<div style="font-family:var\(-\w+-font-display, "Plus Jakarta Sans", sans-serif\);font-size:14px;line-height:1\.25;font-weight:700;color:#000000">Professional Development Partner</div>\s*<div style="margin-top:6px;font-size:13px;color:#4d4d4d">Cloud learning partner</div>',
    'Energy Data Team\n              <div style="margin-top:6px;font-size:13px;color:#4d4d4d">We Deliver Connections To Work.</div>',
    "ww-2")
sub('ww3',
    r'<div style="font-family:var\(-\w+-font-display, "Plus Jakarta Sans", sans-serif\);font-size:30px;line-height:1\.1;font-weight:700;color:#000000">5-time</div>\s*<div style="margin-top:6px;font-size:13px;color:#4d4d4d">ISP of the Year</div>',
    'One Way.\n              <div style="margin-top:6px;font-size:13px;color:#4d4d4d">One Price, Never a Late Fee.</div>',
    "ww-3")
sub('ww4',
    r'<div style="font-family:var\(-\w+-font-display, "Plus Jakarta Sans", sans-serif\);font-size:30px;line-height:1\.1;font-weight:700;color:#000000">Ultra-Fast</div>\s*<div style="margin-top:6px;font-size:13px;color:#4d4d4d">Capacity Increase</div>',
    '100%.\n              <div style="margin-top:6px;font-size:13px;color:#4d4d4d">All Fine When Power Changes Over.</div>',
    "ww-4")

# ---- Diagnostic (her four verbatim) ----
reps = [
 ("""                    <div class="panel panel--grey"><p class="kicker">1 · provider fragmentation</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">When something breaks, who blames whom?</p><div class="chipset mt-16" role="group" aria-label="provider fragmentation"><label><input type="radio" name="dg-q1" value="multi" checked><span>3-4+ contractors blame each other</span></label><label><input type="radio" name="dg-q1" value="split"><span>2 providers + our internal IT team</span></label></div></div>""",
  """                    <div class="panel panel--grey"><p class="kicker">1 · trusted partner</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">Who do you trust with your IT? You, or multiple contractors blaming each other?</p><div class="chipset mt-16" role="group" aria-label="trusted partner"><label><input type="radio" name="dg-q1" value="multi" checked><span>We do, one trusted set of people</span></label><label><input type="radio" name="dg-q1" value="split"><span>3 to 4+ contractors blaming each other</span></label></div></div>""", "diag-1"),
 ("""                    <div class="panel panel--grey"><p class="kicker">2 · Capital lock-up</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">Has the price tag stopped you from fixing things?</p><div class="chipset mt-16" role="group" aria-label="Capital lock-up"><label><input type="radio" name="dg-q2" value="delayed" checked><span>Yes, we protect working capital</span></label><label><input type="radio" name="dg-q2" value="bought"><span>No, we buy kit up front, slowly</span></label></div></div>""",
  """                    <div class="panel panel--grey"><p class="kicker">2 · keeping more money for business</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">Have you held back upgrades to your network, Wi-Fi, or security because it cost too much up front?</p><div class="chipset mt-16" role="group" aria-label="Capital lock-up"><label><input type="radio" name="dg-q2" value="delayed" checked><span>We still buy depreciating gear upfront</span></label><label><input type="radio" name="dg-q2" value="bought"><span>Yes, we preserve cash for core operations</span></label></div></div>""", "diag-2"),
 ("""                    <div class="panel panel--grey"><p class="kicker">3 · Power changeover</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">Does changeover freeze your till or network?</p><div class="chipset mt-16" role="group" aria-label="Power changeover"><label><input type="radio" name="dg-q3" value="freezes" checked><span>Yes, systems freeze at changeover</span></label><label><input type="radio" name="dg-q3" value="covered"><span>No, we already have IT-grade backup</span></label></div></div>""",
  """                    <div class="panel panel--grey"><p class="kicker">3 · secondary power backup for IT</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">If the power changes and your network resets, you lose money. Is your network protected from it?</p><div class="chipset mt-16" role="group" aria-label="Power changeover"><label><input type="radio" name="dg-q3" value="freezes" checked><span>No, power transitions still cause IT drops.</span></label><label><input type="radio" name="dg-q3" value="covered"><span>Yes, it keeps going. We built it to last.</span></label></div></div>""", "diag-3"),
 ("""                    <div class="panel panel--grey"><p class="kicker">4 · Failure invoicing</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">When a server or switch fails, who pays for it?</p><div class="chipset mt-16" role="group" aria-label="Failure invoicing"><label><input type="radio" name="dg-q4" value="invoice" checked><span>Us, an unbudgeted emergency bill</span></label><label><input type="radio" name="dg-q4" value="swap"><span>Sorted, same-week swap, no fee</span></label></div></div>""",
  """                    <div class="panel panel--grey"><p class="kicker">4 · who pays when something breaks?</p><p class="h5 mt-12" style="font-size:16px;line-height:1.35;font-weight:600">If a router, switch, or camera breaks from a power surge, who pays to replace it?</p><div class="chipset mt-16" role="group" aria-label="Failure invoicing"><label><input type="radio" name="dg-q4" value="invoice" checked><span>Your organization pays. We cover it. No charge.</span></label><label><input type="radio" name="dg-q4" value="swap"><span>We fix it now. No charge.</span></label></div></div>""", "diag-4"),
]
for a, b, tag in reps:
    if a in s:
        s = s.replace(a, b, 1)
        print(tag, "OK")
    else:
        print(tag, "MISS")

# ---- Diagnostic JS ----
for a, b in [
    ("multi: 1, delayed: 1, freezes: 1, invoice: 1", "multi: 0, delayed: 1, freezes: 1, invoice: 1, split: 1, bought: 0, covered: 0, swap: 0"),
]:
    if a in s:
        s = s.replace(a, b, 1)
        print("READ map fixed")

# verdicts reworded to her tone
for a, b in [
    ("title.textContent = 'High exposure, act now'", "title.textContent = 'Their Business Is about Downtime without us now'"),
    ("text.innerHTML = '<strong style=\"color:#000\">You are refereeing multiple contractors while absorbing 100% of the capital, replacement and changeover risk</strong>, exactly the pattern No upfront payment was built to end.'",
     "text.innerHTML = '<strong style=\"color:#000\">We understand: you do not want a partner who keeps saying sorry. What you want is someone who stays quiet about uptime, and never lets it drop.</strong>'"),
    ("title.textContent = 'Elevated exposure'", "title.textContent = 'Mostly covered — tighten the gaps'"),
    ("text.innerHTML = '<strong style=\"color:#000\">Two of the four levers are pulling against you.</strong> A free site audit will show, in writing, what your current setup is costing, and what one subscription replaces.'",
     "text.innerHTML = '<strong style=\"color:#000\">Your exposure is low, but not zero.</strong> We pay for a second source of power that stays on during the day and runs even as the grid switches, so nothing breaks.'"),
    ("title.textContent = 'Mostly covered, tighten the gaps'", "title.textContent = 'Act now — let us verify before things slip'"),
    ("text.innerHTML = '<strong style=\"color:#000\">Your exposure is low, but not zero.</strong> Keep your existing kit folds your existing working gear into the the ones we run for you at a lower fee, replacing it when it ages out.'",
     "text.innerHTML = '<strong style=\"color:#000\">One phone call starts the trust conversation. We prove uptime first — then you move over or stay protected, whichever helps you.</strong>'"),
]:
    if a in s:
        s = s.replace(a, b, 1)
        print("verdict swap:", a[:30])
    else:
        print("verdict MISS:", a[:30])

io.open(f, "w", encoding="utf-8").write(s)
print("DONE")
