import { Store, params, link, watch, isDemo } from './store.js';
import { SAMPLES } from './samples.js';
/* Load the party named in the link. #sample shows made-up guests. */
export async function openParty(theme) {
  const p = params(), id = p.get('p'); let v;
  if (p.has('sample')) v = SAMPLES[theme];
  else try { v = await Store.party(id); if (v.theme !== theme) { location.replace(link(v.theme + '.html', { p: id })); await new Promise(() => {}); } }
  catch (e) { const d = document.createElement('p'); d.textContent = e.message; d.style.cssText = 'position:fixed;inset:0;z-index:99;margin:0;display:grid;place-items:center;background:#0b0820;color:#fffaf0;font:600 22px Fredoka,sans-serif;padding:24px;text-align:center'; document.body.append(d); await new Promise(() => {}); }
  const w = document.createElement('span'); w.className = 'wip'; w.textContent = isDemo ? 'WIP demo' : 'WIP'; w.style.cssText = 'position:absolute;left:12px;top:12px;z-index:9'; document.getElementById('stage').append(w);
  return { ...v, signURL: id && !p.has('sample') ? link('sign.html', { p: id }) : '', follow: fn => p.has('sample') ? fn(v.entries) : watch(() => Store.party(id), x => fn(x.entries)) };
}
