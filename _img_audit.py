# -*- coding: utf-8 -*-
"""Definitive site-wide image-existence audit (decode-aware)."""
import io, re, glob, os
os.chdir('C:/Users/NGFEP/IWN')
EXC = ('login redesign','about.google','cloud.google.com','workspace.google.com','node_modules','.git','apps_script','src','.claude','Assets/bootstrap','Assets/forms/vendor')
pages = set(glob.glob('*.html'))
for root, dirs, files in os.walk('.'):
    for d in list(dirs):
        if d.startswith('_') or d in EXC:
            dirs.remove(d)
    for f in files:
        if f.endswith('.html'):
            p = os.path.join(root, f).replace('\\', '/')
            if p.startswith('./'): p = p[2:]
            if p.split('/')[0] in EXC: continue
            pages.add(p)
missing = []
for f in sorted(pages):
    base = f.rsplit('/', 1)[0] if '/' in f else ''
    s = io.open(f, encoding='utf-8', errors='ignore').read()
    for m in re.findall(r'\bsrc="([^"]+)"', s):
        for attr_target in (m,):
            path = attr_target.split('?')[0].split('#')[0]
            if not path or path.startswith(('http','https','data:','mailto:','tel:')): continue
            if path.startswith('/'):
                local = path[1:]
            elif base:
                local = os.path.normpath(os.path.join(base, path))
            else:
                local = path
            if not os.path.exists(local):
                missing.append((f, path))
print('site pages:', len(pages))
if missing:
    for f, p in missing:
        print('BROKEN', f, '->', p)
    print('total broken refs:', len(missing))
else:
    print('ALL IMAGE REFERENCES RESOLVE — zero missing')
