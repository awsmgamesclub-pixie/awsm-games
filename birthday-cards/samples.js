// Made-up guests for the "see it in action" parties. Drawn in code, no real children's drawings.
const circ = (x, y, r, ry = r, n = 22) => Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(i / n * 6.283) * r, y + Math.sin(i / n * 6.283) * ry]).flat().map(Math.round).join(',');
const D = (name, c, c2, s) => ({ id: name, name, drawing: { w: 200, h: 260, vw: 390, s: s(c, c2) } });
const S = (c, w, p) => ({ c, w, p });
const kid = (c, k) => [S(c, 8, circ(100, 50, 34)), S(c, 14, '100,86,100,170'), S(k, 9, '100,108,50,80,28,50'), S(k, 9, '100,108,150,80,172,50'), S(k, 9, '100,170,70,215,60,250'), S(k, 9, '100,170,130,215,142,250'), S(c, 6, '84,58,92,68,108,68,116,58'), S('#ffffff', 7, '88,42,89,43'), S('#ffffff', 7, '112,42,113,43')];
const cat = (c, k) => [S(c, 9, circ(100, 160, 46, 56)), S(c, 9, circ(100, 78, 40, 34)), S(c, 9, '68,58,62,16,92,46'), S(c, 9, '108,46,138,16,132,58'), S(k, 8, '144,180,184,160,180,110'), S(k, 9, '76,210,70,250'), S(k, 9, '124,210,130,250'), S('#ffffff', 8, '86,74,87,75'), S('#ffffff', 8, '114,74,115,75'), S(k, 5, '92,92,100,98,108,92')];
const blob = (c, k) => [S(c, 12, circ(100, 130, 68, 74)), S(k, 9, '40,110,10,70'), S(k, 9, '160,110,192,70'), S(k, 9, '72,200,62,252'), S(k, 9, '128,200,138,252'), S('#ffffff', 10, circ(100, 104, 18)), S('#ffffff', 9, '100,104,101,105'), S(k, 8, '66,150,84,168,116,168,134,150'), S(k, 8, '80,56,70,18'), S(k, 8, '120,56,130,18')];
export const SAMPLES = {
  forest: { theme: 'forest', child: 'Poppy', age: 8, entries: [D('Finn', '#2fd0ff', '#ffd60a', kid), D('Whiskers', '#ff9f1c', '#ffd60a', cat), D('Zog', '#2bd96b', '#ff5fa2', blob), D('Auntie Jo', '#ff5fa2', '#9b5de5', kid), D('Mo', '#9b5de5', '#2fd0ff', blob), D('Luna', '#ffffff', '#ff5fa2', cat), D('Sam', '#ffd60a', '#ff4b4b', kid)] },
  beatbox: { theme: 'beatbox', child: 'Leo', age: 10, entries: [
    { name: 'Finn', message: 'Happy birthday Leo! You are the best at football.', faves: { animal: 'Penguin' } }, { name: 'Auntie Jo', message: 'Ten years old already! Have a brilliant day.', faves: { animal: 'Horse' } },
    { name: 'Grandad', message: 'Save me some cake!', faves: { fun: 'Reading' } }, { name: 'Luna', message: '', faves: { colour: 'Purple', animal: 'Cat' } }, { name: 'Mo', message: 'Party time!', faves: { fun: 'Dancing' } }].map((e, i) => ({ id: 's' + i, ...e })) },
};
