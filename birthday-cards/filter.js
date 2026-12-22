// Shared by the pages (friendly early message) and the server (the check that counts).
// A word list never catches everything, which is why a parent also approves each entry.
const LEET = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '@': 'a', '$': 's', '!': 'i', '|': 'i', '€': 'e' };
// matched inside words, with spelled-out letters joined and repeats squashed. Keep these unambiguous.
const STRONG = ['fuck', 'cunt', 'nigger', 'nigga', 'faggot', 'whore', 'bitch', 'asshole', 'arsehole', 'wanker', 'bollocks', 'motherf', 'pussy', 'penis', 'vagina', 'porn',
  'kanker', 'godver', 'klootzak', 'neuken', 'hoeren'];
// matched as whole words, so names and places containing them still pass
const WORDS = ['shit\\w*', 'crap', 'ass', 'arse', 'bastards?', 'damn', 'piss\\w*', 'cocks?', 'dicks', 'dickhead\\w*', 'twats?', 'sluts?', 'tits?', 'titties', 'boobs?', 'sex\\w*', 'willy', 'willies', 'bum', 'bums', 'butt', 'butts',
  'poo+', 'poop\\w*', 'wee', 'pee', 'fart\\w*', 'fags?', 'retard\\w*', 'spastic', 'kill\\w*', 'dead', 'murder\\w*', 'suicide', 'guns?', 'knife', 'bomb\\w*', 'stupid', 'idiots?', 'hate\\w*', 'ugly', 'fat', 'dumb', 'losers?', 'smelly', 'stinky', 'sucks?', 'shut ?up', 'bloody', 'bugger',
  'hell', 'drugs?', 'beer', 'vodka', 'drunk', 'vape\\w*', 'naked', 'nudes?', 'nazi\\w*', 'hitler',
  'kut\\w*', 'lul', 'lullen', 'hoer', 'tering\\w*', 'tyfus\\w*', 'kak', 'stront', 'eikel', 'mongool', 'dood', 'stom', 'lelijk', 'dik', 'haat', 'poep\\w*', 'piemel\\w*', 'reet', 'sukkel'];
const WORD_RE = new RegExp('(?:^|[^a-z])(?:' + WORDS.join('|') + ')(?=$|[^a-z])', 'i');
const plain = t => String(t || '').normalize('NFKD').replace(/[\u0300-\u036f\u200b-\u200f\u2060\ufeff]/g, '').toLowerCase();
const leet = t => t.replace(/[0134578@$!|€]/g, c => LEET[c] || c);
export function isRude(text) {
  const p = plain(text), l = leet(p);
  // a trailing "!" is punctuation far more often than an "i", so test both readings
  for (const v of [p, l]) if (WORD_RE.test(v)) return true;
  // join spelled-out letters ("f u c k", "f.u.c.k") and then look inside each word
  for (const v of [p, l]) for (const w of v.replace(/(?<![a-z])[a-z](?:[^a-z]+[a-z](?![a-z]))+/g, m => m.replace(/[^a-z]/g, '')).split(/[^a-z]+/)) {
    if (!w || w.startsWith('scunthorpe')) continue;
    const one = w.replace(/(.)\1+/g, '$1');
    if (STRONG.some(x => w.includes(x) || one.includes(x.replace(/(.)\1+/g, '$1')))) return true;
    if (WORD_RE.test(w)) return true;
  }
  return false;
}
export const hasContact = t => /https?:|www\.|\.(com|net|org|nl|co|uk|io|app|me)\b|\S+@\S+\.\S+/i.test(t) || String(t).replace(/[\s().+-]/g, '').search(/\d{7,}/) >= 0;
export const tidy = (t, max) => String(t || '').normalize('NFC').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060\ufeff]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
export function checkName(raw) {
  const v = tidy(raw, 20);
  if (!v) return { error: 'Please add a name.' };
  if (!/^[\p{L}\p{M}][\p{L}\p{M} '’.\-]*$/u.test(v)) return { error: 'Names can only use letters.' };
  if (isRude(v)) return { error: "Let's pick a kinder name." };
  return { value: v };
}
export function checkMessage(raw, max = 160) {
  const v = tidy(raw, max);
  if (hasContact(v)) return { error: 'Please leave out links, emails and phone numbers.' };
  if (isRude(v)) return { error: "Let's keep it kind. Try different words." };
  return { value: v };
}
export function checkDrawing(d) {
  const bad = { error: 'That drawing did not come through. Please try again.' };
  const num = (v, a, b) => typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b;
  if (!d || !num(d.w, 0, 4000) || !num(d.h, 0, 4000) || !num(d.vw, 50, 4000) || !Array.isArray(d.s) || !d.s.length) return bad;
  if (d.s.length > 200) return { error: 'That is a lot of lines! Try a simpler drawing.' };
  let pts = 0; const s = [];
  for (const k of d.s) {
    if (!k || !/^#[0-9a-f]{6}$/i.test(k.c) || !num(k.w, 1, 60) || !/^\d{1,4}(,\d{1,4})+$/.test(k.p)) return bad;
    const n = k.p.split(',').length; if (n % 2) return bad; pts += n / 2; s.push({ c: k.c, w: k.w, p: k.p });
  }
  if (pts > 8000) return { error: 'That drawing is too detailed to send. Try a simpler one.' };
  return { value: { w: d.w, h: d.h, vw: d.vw, s } };
}
const FAVES = ['animal', 'colour', 'fun'];
/* One gate for everything a guest sends. Returns {value} or {error}. */
export function checkEntry(theme, raw) {
  const n = checkName(raw && raw.name); if (n.error) return n;
  if (theme === 'forest') { const d = checkDrawing(raw.drawing); return d.error ? d : { value: { name: n.value, drawing: d.value } }; }
  const m = checkMessage(raw.message); if (m.error) return m;
  const faves = {};
  for (const k of FAVES) { const f = checkMessage((raw.faves || {})[k], 24); if (f.error) return f; if (f.value) faves[k] = f.value; }
  if (!m.value && !Object.keys(faves).length) return { error: 'Pick a favourite or write a message first.' };
  return { value: { name: n.value, message: m.value, faves } };
}
export const THEMES = ['forest', 'beatbox'];
export function checkParty(raw) {
  if (!raw || !THEMES.includes(raw.theme)) return { error: 'Please choose a card.' };
  const n = checkName(raw.child); if (n.error) return n;
  const age = raw.age === '' || raw.age == null ? 0 : Number(raw.age);
  if (!Number.isInteger(age) || age < 0 || age > 17) return { error: 'Age should be from 1 to 17, or left empty.' };
  const t = Date.parse(raw.date + 'T00:00:00Z'), now = Date.now(), day = 864e5;
  if (!/^\d{4}-\d\d-\d\d$/.test(raw.date) || !Number.isFinite(t)) return { error: 'Please add the birthday date.' };
  if (t < now - 2 * day || t > now + 180 * day) return { error: 'Choose a date in the next six months.' };
  return { value: { theme: raw.theme, child: n.value, age, date: raw.date } };
}
