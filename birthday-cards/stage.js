// Parties always open landscape: on an upright phone the whole stage is turned, with no "please rotate" screen.
window.Stage = (() => {
  const el = document.getElementById('stage'), s = { W: 0, H: 0 };
  s.fit = () => { const w = innerWidth, h = innerHeight, turn = h > w; s.W = turn ? h : w; s.H = turn ? w : h;
    Object.assign(el.style, { position: 'fixed', left: 0, top: 0, width: s.W + 'px', height: s.H + 'px', transformOrigin: '0 0', transform: turn ? `translateX(${w}px) rotate(90deg)` : 'none' }); };
  addEventListener('resize', s.fit); s.fit(); return s;
})();
