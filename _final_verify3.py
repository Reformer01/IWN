# -*- coding: utf-8 -*-
"""Final end-to-end verification sweep for the deployed site scope."""
import io, re, glob, os, hashlib

os.chdir('C:/Users/NGFEP/IWN')
EXC = ('login redesign','about.google','cloud.google.com','workspace.google.com',
       'apps_script','src','.claude','assets/bootstrap','assets/forms')

def collect():
    pages = set(glob.glob('*.html')) | set(glob.glob('assets/**/*.html', recursive=True))
    for root, dirs, files in os.walk('.'):
        dirs[:] = [d for d in dirs if not d.startswith('_')]
        for f in files:
            if f.endswith('.html'):
                p = os.path.join(root, f).replace('\\', '/')
                while p.startswith('./'): p = p[2:]
                pages.add(p)
    return sorted(p for p in pages if not any(p.split('/')[0] == x for x in EXC))

def page_fingerprint(s):
    for i, tag in ((0, '<main'), ):
        pass
    main_i = s.find('<main')
    if main_i != -1 and s.find('</main>', main_i) != -1:
        body = s[main_i:s.find('</main>', main_i) + 7]
    else:
        body_i = s.find('<body')
        body_e = s.find('</body>')
        body = s[body_i:body_e if body_e != -1 else len(s)]
    return re.sub(r'\s+', ' ', re.sub(r'>[^<]*<', '><', re.sub(r'"[^"]*"', '""', body))).strip()

pages = collect()
print('site pages in scope:', len(pages))

seq = []
for f in pages:
    s = io.open(f, encoding='utf-8', errors='ignore').read()
    seq.append((f, hashlib.md5(page_fingerprint(s).encode()).hexdigest()[:10]))
by = {}
for f, fp in seq:
    by.setdefault(fp, []).append(f)
print('distinct fingerprints:', len(by), '/', len(pages))
print('duplicate fingerprints:', sum(1 for v in by.values() if len(v) > 1))
for k, v in sorted(by.items(), key=lambda kv: kv[1][0]):
    if len(v) > 1: print('  DUP', v)

# bytes identical
bytemap = {}
for f in pages:
    bytemap.setdefault(hashlib.md5(open(f, 'rb').read()).hexdigest(), []).append(f)
print('byte-identical duplicate groups:', sum(1 for v in bytemap.values() if len(v) > 1))
for v in bytemap.values():
    if len(v) > 1: print('  BYTE DUP', v)

# one h1 per page
bad = [f for f in pages
       if len(re.findall(r'<h1[\s>]', io.open(f, encoding='utf-8', errors='ignore').read())) != 1]
print('pages with !=1 h1:', bad)

# announce bar uniqueness (deployed scope only)
anno = {}
for f in pages:
    s = io.open(f, encoding='utf-8', errors='ignore').read()
    m = re.search(r'<div class="announce[^"]*"[^>]*>(.*?)</div>', s, re.S)
    if m:
        t = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', m.group(1))).strip()
        anno.setdefault(t, []).append(f)
print('announce pages:', sum(len(v) for v in anno.values()), '| distinct texts:', len(anno), '| duped:', sum(1 for v in anno.values() if len(v) > 1))
for t, v in anno.items():
    if len(v) > 1: print('  DUP:', t[:60], v)

# missing image references
missing = []
for f in pages:
    s = io.open(f, encoding='utf-8', errors='ignore').read()
    for m in re.findall(r'<img\b[^>]*\bsrc="([^"]+)"', s):
        p = m.split('?')[0].split('#')[0]
        if p.startswith(('http', 'data:')): continue
        p2 = p if p.startswith('www') or not p.startswith('/') else p[1:]
        if not os.path.exists(p2):
            missing.append((f, m))
print('missing image refs:', len(missing))
for f, m in missing: print('  ', m, '<-', f)

print()
print('unique pages:', all(len(v) == 1 for v in by.values()))
print('all images exist:', not missing)
print('one h1 each:', not bad)
