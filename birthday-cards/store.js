// One interface, two homes: this browser (demo) or the server (live).
import { checkParty, checkEntry } from './filter.js';
const LIVE = window.CARDS.mode === 'live';
export const isDemo = !LIVE;
const rid = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2, '0')).join('');
export const params = () => new URLSearchParams(location.hash.slice(1));
const KEY = 'birthday-cards-demo';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = v => localStorage.setItem(KEY, JSON.stringify(v));
export const link = (page, p) => new URL(page + '#' + new URLSearchParams(p), location.href).href;
export const hostKeyFor = id => { try { return localStorage.getItem('host-' + id); } catch (e) { return null; } };
export const keepHostKey = (id, k) => { try { localStorage.setItem('host-' + id, k); } catch (e) {} };

async function api(path, method = 'GET', body, key) {
  const r = await fetch('/api' + path, { method, headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...(key ? { authorization: 'Bearer ' + key } : {}) }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
  return j;
}
const must = r => { if (r.error) throw new Error(r.error); return r.value; };
const demoParty = (id, key) => { const p = load()[id]; if (!p || (key !== undefined && p.key !== key)) throw new Error('We could not find that party. Check the link.'); return p; };
const view = (p, all) => ({ theme: p.theme, child: p.child, age: p.age, date: p.date, paid: true, entries: all ? p.entries : p.entries.filter(e => e.status === 'ok') });

const demo = {
  async create(raw) { const v = must(checkParty(raw)), all = load(), id = rid(16), key = rid(16); all[id] = { ...v, key, entries: [] }; save(all); keepHostKey(id, key); return { id, key }; },
  async party(id) { return view(demoParty(id)); },
  async send(id, raw) { const all = load(), p = all[id]; if (!p) throw new Error('We could not find that party. Check the link.');
    p.entries.push({ id: rid(8), status: 'new', at: Date.now(), ...must(checkEntry(p.theme, raw)) }); try { save(all); } catch (e) { throw new Error('This demo is full. Delete an old party first.'); } },
  async host(id, key) { return view(demoParty(id, key), true); },
  async set(id, key, eid, status) { demoParty(id, key); const all = load(); const es = all[id].entries; if (status === 'gone') all[id].entries = es.filter(e => e.id !== eid); else es.find(e => e.id === eid).status = status; save(all); },
  async destroy(id, key) { demoParty(id, key); const all = load(); delete all[id]; save(all); },
};
const live = {
  async create(raw) { must(checkParty(raw)); const r = await api('/parties', 'POST', raw); keepHostKey(r.id, r.key); return r; },
  party: id => api('/parties/' + id),
  send: (id, raw) => api('/parties/' + id + '/entries', 'POST', raw),
  host: (id, key) => api('/parties/' + id + '/host', 'GET', null, key),
  set: (id, key, eid, status) => api('/parties/' + id + '/entries/' + eid, 'PATCH', { status }, key),
  destroy: (id, key) => api('/parties/' + id, 'DELETE', null, key),
};
export const Store = LIVE ? live : demo;
/* call fn now and whenever the party may have changed */
export function watch(get, fn, fail) {
  let last = ''; const go = async () => { try { const v = await get(), j = JSON.stringify(v); if (j !== last) { last = j; fn(v); } } catch (e) { fail && fail(e); } };
  go(); addEventListener('storage', go); setInterval(() => { if (!document.hidden) go(); }, LIVE ? 8000 : 1500); return go;
}
