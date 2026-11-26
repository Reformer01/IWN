import io, re

# ---------- contact: nav parity + no dead space under the hero buttons -----
p = 'contact.html'
s = io.open(p, encoding='utf-8', newline='').read()
old = '''      <a class="nav__link" href="about.html">About</a>
      <a class="nav__link" href="careers.html">Careers</a>'''
new = '''      <a class="nav__link" href="index.html#customers">Customers</a>
      <a class="nav__link" href="index.html#faq">FAQs</a>'''
assert old in s, 'contact nav links not found'
s = s.replace(old, new)
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('contact nav matched to the other pages')

# ---------- edge-fiber: drop the stat strip inside the photo hero ----------
p = 'edge-fiber.html'
s = io.open(p, encoding='utf-8', newline='').read()
before = s.count('ghero__stats')
s = re.sub(r'\n?\s*<ul class="ghero__stats">[\s\S]*?</ul>\n?', '\n', s)
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('edge-fiber hero stats:', before, '->', s.count('ghero__stats'))

# ---------- css ----------
css = r'''
/* ---- from looking at 1440 --------------------------------------------- */

/* .wl-level is a column flexbox, so the inline-flex tag stretched to the full
   card width and read as an empty input field. */
.wl-level > .tag,
.card > .tag { align-self: flex-start; }

/* The last quickline tile was taller and offset from its three neighbours. */
.quickline { align-items: stretch; }
.quickline > a {
  position: static;
  transform: none;
  margin: 0;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Contact hero: short copy against a tall aside left 175px of white under the
   buttons. Centre the short column instead. */
.page-contact .phero__grid { align-items: center; }
'''
with io.open('Assets/css/pages.css', 'a', encoding='utf-8', newline='') as f:
    f.write(css)
print('pages.css updated')
