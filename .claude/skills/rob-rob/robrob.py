#!/usr/bin/env python3
"""Helpers for The Adventures of Rob Rob (p/8AqJ8hGBcxTP). Run from the repo root.

  python3 .claude/skills/rob-rob/robrob.py days                 # list sections: key, place, date, photo count, first/last ids
  python3 .claude/skills/rob-rob/robrob.py dupes FILE...        # compare uploads with every photo already on the page
  python3 .claude/skills/rob-rob/robrob.py add DAYKEY FILE=NUM[:cats] ...   # resize + insert phone photos into a section
        DAYKEY = an existing day key, or new:PLACE[:DATE] to make a new newest section
        cats   = comma list of nature,disco,street (default street)
  python3 .claude/skills/rob-rob/robrob.py addvideo DAYKEY MP4=NUM[:cats]   # add a phone video (poster frame from ffmpeg if present)
  python3 .claude/skills/rob-rob/robrob.py remove ID...         # take photos off the page (files stay)
  python3 .claude/skills/rob-rob/robrob.py recount              # fix every section's "N photos · M videos"
"""
import json, os, re, subprocess, sys, glob
PAGE = 'p/8AqJ8hGBcxTP'
HTML = f'{PAGE}/index.html'

def load():
    s = open(HTML, encoding='utf-8').read()
    i = s.index('const D = ') + 10; e = s.index('\n', i); raw = s[i:e]; semi = raw.endswith(';')
    return s, i, e, json.loads(raw.rstrip(';')), semi

def save(s, i, e, D, semi):
    for d in D['days']:
        v = sum(1 for x in d['items'] if x.get('video')); ph = len(d['items']) - v
        d['sub'] = ' · '.join(t for t in [f"{ph} photo{'s' * (ph != 1)}" if ph else '', f"{v} video{'s' * (v != 1)}" if v else ''] if t)
    D['days'] = [d for d in D['days'] if d['items']]
    make_smalls(D)
    add_focus(D)
    open(HTML, 'w', encoding='utf-8').write(s[:i] + json.dumps(D) + (';' if semi else '') + s[e:])

def add_focus(D):
    """grid squares are cropped from the middle unless the item has "fp" (CSS object-position, e.g. "30% 50%").
    Pick it from faces (OpenCV Haar), else from a saliency map. Needs opencv-contrib-python-headless; skipped if missing."""
    try:
        import cv2, numpy as np
    except ImportError:
        print('(no OpenCV: grid crops stay centred; pip install opencv-contrib-python-headless)'); return
    fc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    sal = cv2.saliency.StaticSaliencySpectralResidual_create()
    for d in D['days']:
        for it in d['items']:
            if 'fp' in it: continue
            im = cv2.imread(f"{PAGE}/{it['thumb']}")
            if im is None: continue
            H, W = im.shape[:2]; side = min(W, H)
            if W == H: it['fp'] = '50% 50%'; continue
            g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
            faces = fc.detectMultiScale(g, 1.1, 6, minSize=(max(24, side // 14),) * 2)
            if len(faces):
                a = sum(w * h for x, y, w, h in faces)
                cx = sum((x + w / 2) * w * h for x, y, w, h in faces) / a; cy = sum((y + h / 2) * w * h for x, y, w, h in faces) / a
                prof = None
            else:
                ok, m = sal.computeSaliency(im); m = cv2.GaussianBlur((m * 255).astype('float32'), (0, 0), side / 20)
                prof = m.sum(axis=0) if W > H else m.sum(axis=1)
            L = max(W, H); span = L - side
            if prof is None:
                c = cx if W > H else cy; off = min(max(c - side / 2, 0), span)
            else:
                cs = np.concatenate([[0], np.cumsum(prof)]); win = cs[side:] - cs[:-side]
                bias = 1 - 0.4 * np.abs(np.arange(len(win)) - span / 2) / max(span / 2, 1)   # mild pull to the middle
                off = int(np.argmax(win * bias))
            p = round(100 * off / span) if span else 50
            it['fp'] = f'{p}% 50%' if W > H else f'50% {p}%'

def make_smalls(D):
    """grid squares use img/s/<same name>: short side 300px, q70 (the page swaps img/ -> img/s/ in the phone grid)"""
    from PIL import Image, ImageOps
    os.makedirs(f'{PAGE}/img/s', exist_ok=True)
    for d in D['days']:
        for it in d['items']:
            out = f"{PAGE}/img/s/{os.path.basename(it['thumb'])}"
            if os.path.exists(out): continue
            im = ImageOps.exif_transpose(Image.open(f"{PAGE}/{it['thumb']}")).convert('RGB'); w, h = im.size; k = 300 / min(w, h)
            im.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS).save(out, quality=70, optimize=True, progressive=True)

def sig(path):
    from PIL import Image, ImageOps
    return ImageOps.exif_transpose(Image.open(path)).convert('L').resize((24, 24))

def dupes(files):
    from PIL import ImageChops, ImageStat
    ex = {os.path.basename(f)[:-4]: sig(f) for f in glob.glob(f'{PAGE}/img/*.jpg')}
    _, _, _, D, _ = load(); on = {x['id'] for d in D['days'] for x in d['items']}
    for f in files:
        s = sig(f)
        best = sorted((ImageStat.Stat(ImageChops.difference(s, v)).mean[0], k) for k, v in ex.items())[:2]
        tag = lambda d, k: f"{k} {d:.1f}{'' if k in on else ' (file only, removed from page)'}"
        verdict = 'SAME PHOTO' if best[0][0] < 2 else 'very similar, look at both' if best[0][0] < 18 else 'new'
        print(f"{f}: {verdict} | closest {tag(*best[0])}, {tag(*best[1])}")

def make_item(path, num, cats):
    from PIL import Image, ImageOps
    im = ImageOps.exif_transpose(Image.open(path)).convert('RGB'); w, h = im.size
    f = im.copy(); f.thumbnail((2560, 2560), Image.LANCZOS); f.save(f'{PAGE}/img/full/p-{num}.jpg', quality=85, optimize=True)
    im.resize((1000, round(1000 * h / w)), Image.LANCZOS).save(f'{PAGE}/img/p-{num}.jpg', quality=82, optimize=True)
    return {"group": "", "note": "", "details": "", "thumb": f"img/p-{num}.jpg", "full": f"img/full/p-{num}.jpg",
            "w": w, "h": h, "tw": 1000, "fw": f.size[0], "id": f"p-{num}", "phone": True, "cats": cats}

def target(D, key):
    if key.startswith('new:'):
        parts = key[4:].split(':', 1); place = parts[0]; date = parts[1] if len(parts) > 1 else ''
        n = 1 + max([int(re.sub(r'\D', '', d.get('label', '0')) or 0) for d in D['days']] + [0])
        d = {"key": f"u{n:03d}", "label": f"UPLOAD_{n:03d}", "sub": "", "items": [], "date": date, "place": place}
        if D.get('order') == 'oldest': D['days'].append(d)   # page runs oldest first: new days go at the end
        else: D['days'].insert(0, d)
        return d
    for d in D['days']:
        if d['key'] == key: return d
    sys.exit(f'no section with key {key}; run "days"')

def parse(arg):
    f, rest = arg.split('=', 1); num, _, cats = rest.partition(':')
    cats = [c for c in (cats or 'street').split(',') if c]
    bad = [c for c in cats if c not in ('nature', 'disco', 'street')]
    if bad: sys.exit(f'unknown category {bad}')
    return f, num, cats

def insert_sorted(d, items):   # phone photos keep phone-number order among themselves; others stay where they are
    for it in items:
        n = int(it['id'][2:]); pos = len(d['items'])
        for k, x in enumerate(d['items']):
            if x['id'].startswith('p-') and x['id'][2:].isdigit() and int(x['id'][2:]) > 5000 and int(x['id'][2:]) > n: pos = k; break
        d['items'].insert(pos, it)

def main():
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == 'days':
        _, _, _, D, _ = load()
        for d in D['days']:
            ids = [x['id'] for x in d['items']]
            print(f"{d['key']:<10} {d.get('place',''):<18} {d.get('date',''):<22} {len(ids):>3}  {ids[0]} … {ids[-1]}")
    elif cmd == 'dupes': dupes(args)
    elif cmd in ('add', 'addvideo'):
        s, i, e, D, semi = load(); d = target(D, args[0]); new = []
        have = {x['id'] for dd in D['days'] for x in dd['items']}
        for a in args[1:]:
            f, num, cats = parse(a)
            if f'p-{num}' in have: print(f'skip p-{num}: already on the page'); continue
            if cmd == 'add': new.append(make_item(f, num, cats))
            else:
                os.makedirs(f'{PAGE}/img', exist_ok=True)
                subprocess.run(['cp', f, f'{PAGE}/img/p-{num}.mp4'], check=True)
                poster = f'/tmp/p-{num}.jpg'
                if subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, '-frames:v', '1', poster]).returncode: sys.exit('need ffmpeg (or a poster jpg) for the video frame')
                it = make_item(poster, num, cats); it['video'] = f'img/p-{num}.mp4'; new.append(it)
        insert_sorted(d, new); save(s, i, e, D, semi)
        print(f"added {[x['id'] for x in new]} to {d['key']} ({d.get('place')})")
    elif cmd == 'remove':
        s, i, e, D, semi = load()
        for d in D['days']: d['items'] = [x for x in d['items'] if x['id'] not in args]
        save(s, i, e, D, semi); print('removed', args)
    elif cmd == 'recount':
        save(*load()); print('recounted')
    else: print(__doc__)

if __name__ == '__main__': main()
