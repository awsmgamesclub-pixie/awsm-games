"""Archive Rob Rob trip page comments and hearts from ntfy.sh (which keeps messages only ~12 hours)
into p/8AqJ8hGBcxTP/comments.json and hearts.json, so nothing is lost. Run by .github/workflows/robrob-archive.yml.
Mirrors cWrite()/heartSave() in the page: same file formats, same checks."""
import json, os, re, urllib.request

PAGE = 'p/8AqJ8hGBcxTP'
html = open(f'{PAGE}/index.html', encoding='utf-8').read()
topic = re.search(r'"comments": \{"topic": "([^"]+)"', html).group(1)
HEART_TOPIC = re.search(r"HEART_TOPIC = '([^']+)'", html).group(1)

def poll(t):
    req = urllib.request.Request(f'https://ntfy.sh/{t}/json?poll=1&since=all', headers={'User-Agent': 'robrob-archive'})
    with urllib.request.urlopen(req, timeout=30) as r:
        out = []
        for line in r.read().decode().splitlines():
            try:
                m = json.loads(line)
                if m.get('event') == 'message': out.append(m)
            except ValueError: pass
        return out

def s_ok(v, n): return isinstance(v, str) and len(v) <= n

def clean(o, t):
    if not isinstance(o, dict) or not s_ok(o.get('id'), 24) or not o.get('id'): return None
    c = {'id': o['id'], 't': int(t)}
    if s_ok(o.get('p'), 40) and o.get('p'): c['p'] = o['p']
    e = o.get('enc')
    if isinstance(e, dict) and all(s_ok(e.get(k), 3000) for k in 'x y iv ct'.split()):
        c['enc'] = {k: e[k] for k in ('x', 'y', 'iv', 'ct')}; return c
    if o.get('pub') and s_ok(o.get('text'), 1000) and o['text'].strip() and (o.get('name') is None or s_ok(o.get('name'), 40)):
        c.update(pub=True, name=o.get('name') or '', text=o['text']); return c
    return None

changed = []
# comments
cf = f'{PAGE}/comments.json'
d = json.load(open(cf)) if os.path.exists(cf) else {'c': [], 'del': []}
d.setdefault('del', [])
have, dele = {c['id'] for c in d['c']}, set(d['del'])
new = 0
for m in poll(topic):
    try: c = clean(json.loads(m['message']), m['time'] * 1000)
    except ValueError: c = None
    if c and c['id'] not in have and c['id'] not in dele: d['c'].append(c); have.add(c['id']); new += 1
if new:
    d['c'].sort(key=lambda c: c['t']); d['c'] = d['c'][-500:]; d['del'] = d['del'][-1000:]
    open(cf, 'w').write(json.dumps(d, indent=1, ensure_ascii=False) + '\n'); changed.append(f'{new} comment(s)')
# hearts
hf = f'{PAGE}/hearts.json'
a = json.load(open(hf)) if os.path.exists(hf) else {}
t0, seen = a.get('t', 0), set(a.get('ids', []))
add = []
for m in poll(HEART_TOPIC):
    if m['time'] < t0 or (m['time'] == t0 and m['id'] in seen): continue
    try: o = json.loads(m['message'])
    except ValueError: continue
    if isinstance(o, dict) and isinstance(o.get('h'), str) and len(o['h']) < 40: add.append((m['id'], m['time'], o['h']))
if add:
    counts = dict(a.get('counts', {}))
    for _, _, h in add: counts[h] = counts.get(h, 0) + 1
    t = max(t0, *[x[1] for x in add])
    ids = [i for i, tt, _ in add if tt == t] + (a.get('ids', []) if t == t0 else [])
    open(hf, 'w').write(json.dumps({'counts': counts, 't': t, 'ids': ids}) + '\n'); changed.append(f'{len(add)} heart(s)')
print('saved: ' + ', '.join(changed) if changed else 'nothing new')
