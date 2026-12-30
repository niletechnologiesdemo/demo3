/* Glitter, silk lines and scroll reveals.
   Everything here is decoration: the pages read the same with it switched off.
   It stays off for visitors whose device asks for reduced motion. */
{
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let on = !calm.matches && store.get('motion', 'on') !== 'off';

  /* silk: slow flowing lines, from the client's dark concept */
  const W = 1200, LINES = 26;
  const wave = i => {
    const k = i / LINES, y = x => 210 + (k - .5) * 210 * Math.sin(x / W * Math.PI * 2 + 1.1) + 74 * Math.sin(x / W * Math.PI * 2 + k * 1.5);
    let d = ''; for (let x = 0; x <= W * 2; x += 15) d += (x ? 'L' : 'M') + x + ' ' + y(x).toFixed(1); return `<path d="${d}" opacity="${(.15 + .75 * k).toFixed(2)}"/>`;
  };
  const silk = `<svg viewBox="0 0 ${W * 2} 420" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: LINES }, (_, i) => wave(i)).join('')}</svg>`;
  document.querySelectorAll('.silk').forEach(e => e.innerHTML = silk);

  /* glitter */
  const cv = document.createElement('canvas'); cv.className = 'glitter'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  const g = cv.getContext('2d'), rnd = (a, b) => a + Math.random() * (b - a);
  const COLORS = { light: ['#b56a1f', '#c2487f', '#8a2f66', '#cf8a2c'], dark: ['#ffe2ae', '#f6baff', '#ffffff', '#ff9fd8'] };
  let w, h, dpr, bits = [], sparks = [], sprites = [], raf = 0, last = 0, clock = 0;

  function sprite(color, star) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.translate(32, 32);
    const glow = x.createRadialGradient(0, 0, 0, 0, 0, star ? 16 : 26);
    glow.addColorStop(0, color); glow.addColorStop(.25, color + '99'); glow.addColorStop(1, color + '00');
    x.fillStyle = glow; x.fillRect(-32, -32, 64, 64);
    if (star) { // four-point glint
      x.fillStyle = color; x.beginPath();
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, b = a + Math.PI / 4; x.lineTo(Math.cos(a) * 31, Math.sin(a) * 31); x.lineTo(Math.cos(b) * 4, Math.sin(b) * 4) }
      x.fill();
    }
    return c;
  }
  const paint = () => { sprites = COLORS[root.dataset.theme === 'dark' ? 'dark' : 'light'].map(c => [sprite(c, false), sprite(c, true)]) };
  function size() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = w * dpr; cv.height = h * dpr;
    const quiet = ['shop', 'product', 'cart', 'checkout'].includes(document.body.dataset.page) ? .45 : 1; // calmer where people read prices
    const n = Math.round(quiet * Math.min(170, Math.max(52, w * h / 8200)));
    bits = Array.from({ length: n }, (_, i) => ({
      stream: i % 5 < 3, t: Math.random(), x: Math.random(), off: rnd(-1, 1) * rnd(.2, 1), speed: rnd(.018, .042), depth: rnd(.35, 1),
      size: rnd(6, 17), star: Math.random() < .5, c: i % 4, ph: rnd(0, 6.3), tw: rnd(1.1, 2.8)
    }));
  }
  function draw(s, x, y, size, a) { if (a > .02) { g.globalAlpha = a; g.drawImage(s, x - size / 2, y - size / 2, size, size) } }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    for (const b of bits) {
      b.t += b.speed * dt * (b.stream ? 1.5 : 1); if (b.t > 1) { b.t -= 1; b.x = Math.random() }
      let x, y;
      if (b.stream) { // a ribbon of glitter sweeping from lower left to upper right
        x = (b.t * 1.2 - .1) * w;
        y = h * (.8 - .55 * b.t) + Math.sin(b.t * 6 + clock * .22) * h * .13 + b.off * h * .16;
      } else { // loose flecks falling slowly
        x = b.x * w + Math.sin(b.ph + clock * .4) * 26; y = b.t * (h + 40) - 20;
      }
      y = ((y - scrollY * .12 * b.depth) % h + h) % h;
      const tw = Math.abs(Math.sin(b.ph + clock * b.tw)) ** 3, edge = Math.min(1, b.t * 9, (1 - b.t) * 9);
      draw(sprites[b.c][+b.star], x, y, b.size * b.depth * (b.star ? .9 + tw * .9 : 1), (.14 + tw * .82) * b.depth * edge);
    }
    sparks = sparks.filter(s => (s.life -= dt) > 0);
    for (const s of sparks) {
      s.vy += 46 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const k = s.life / s.max; draw(sprites[s.c][1], s.x, s.y, s.size * (.4 + k * .6), k);
    }
    g.globalAlpha = 1;
  }
  const spark = (x, y, v, size) => { if (sparks.length < 90) { const a = rnd(0, 6.3), m = rnd(.2, 1) * v, life = rnd(.5, 1.1); sparks.push({ x, y, vx: Math.cos(a) * m, vy: Math.sin(a) * m - v * .25, life, max: life, size, c: Math.random() * 4 | 0 }) } };
  let px = 0, py = 0;
  addEventListener('pointermove', e => {
    if (on && e.pointerType === 'mouse' && Math.hypot(e.clientX - px, e.clientY - py) > 26) { px = e.clientX; py = e.clientY; spark(px, py, 24, rnd(7, 14)) }
  }, { passive: true });
  addEventListener('click', e => { if (on && e.clientX && e.target.closest('.btn,[data-add]')) for (let i = 0; i < 20; i++) spark(e.clientX, e.clientY, 150, rnd(9, 20)) });

  /* sections ease in as they arrive; only those still below the screen are ever hidden */
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' });
  if (on) document.querySelectorAll('main section:not(.hero) .wrap > *, main section.wrap:not(.title) > *').forEach(e => {
    if (e.getBoundingClientRect().top > innerHeight && !e.closest('.login')) { e.classList.add('rv'); seen.observe(e) }
  });

  /* start, stop, and the visitor's own switch in the footer */
  function run() {
    cancelAnimationFrame(raf); raf = 0; root.dataset.motion = on ? 'on' : 'off'; cv.hidden = !on;
    if (on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame) }
    if (!on) document.querySelectorAll('.rv').forEach(e => e.classList.add('in'));
    const b = document.querySelector('#motion'); if (b) b.textContent = on ? 'Turn off glitter and motion' : 'Turn on glitter and motion';
  }
  document.querySelector('#motion').onclick = () => { on = !on; store.set('motion', on ? 'on' : 'off'); run() };
  calm.onchange = () => { on = !calm.matches; run() };
  document.addEventListener('visibilitychange', run);
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  let wait; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => { if (innerWidth !== w || Math.abs(innerHeight - h) > 120) size() }, 150) });
  paint(); size(); run();
}
