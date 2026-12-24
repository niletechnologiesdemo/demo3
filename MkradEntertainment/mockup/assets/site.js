/* Shared behaviour for the design draft. No data leaves the browser. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const memory = {};
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('mkrad.' + k)) ?? d } catch { return memory[k] ?? d } },
  set(k, v) { memory[k] = v; try { localStorage.setItem('mkrad.' + k, JSON.stringify(v)) } catch {} }
};
const param = k => new URLSearchParams(location.search).get(k);
const LEVEL = { guest: 0, free: 1, basic: 2, premium: 3 };
const plan = () => { const p = store.get('plan', 'guest'); return p in LEVEL ? p : 'guest' };
const photo = id => PHOTOS.find(p => p.id === id);
const cart = () => store.get('cart', []).filter(c => photo(c.id));
const cost = c => photo(c.id).price + (c.use === 'commercial' ? COMMERCIAL_EXTRA : 0);
const usd = n => '$' + n.toFixed(2);
const small = id => `../assets/photos/${id}-900.jpg`, big = id => `../assets/photos/${id}.jpg`;
/* a light copy for small slots, the full-resolution file when the slot or screen needs it */
const pic = (id, alt = '', sizes = '33vw', extra = '') => { const p = photo(id), w = p && p.w > p.h ? 2400 : 1800; return `<img src="${small(id)}" srcset="${small(id)} 900w, ${big(id)} ${w}w" sizes="${sizes}" alt="${alt}" loading="lazy" ${extra}>` };

const PATHS = {
  bag: '<path d="M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 13l4 4L19 7"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
  down: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>', shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>', doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>', star: '<path d="M12 3l2.700 6 6.300.600-4.800 4.300 1.500 6.300L12 17l-5.700 3.200 1.500-6.300L3 9.600 9.300 9z"/>',
  pin: '<path d="M12 21c-5-6-7-8.500-7-11.500a7 7 0 0 1 14 0c0 3-2 5.500-7 11.500z"/><circle cx="12" cy="9.500" r="2.500"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 6l9 7 9-7"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', play: '<path d="M7 5l12 7-12 7z"/>',
  photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.500" cy="9.500" r="1.500"/><path d="M3 17l5-4 4 3 4-5 5 5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', moon: '<path d="M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10z"/>',
  heart: '<path d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;
const logo = '<a class="logo" href="index.html" aria-label="Mkrad Entertainment, home"><i></i><span>Entertainment</span></a>';

function toast(msg) {
  $('.toast')?.remove();
  const t = Object.assign(document.createElement('div'), { className: 'toast', textContent: msg });
  t.setAttribute('role', 'status'); document.body.append(t); setTimeout(() => t.remove(), 3200);
}

/* light and dark are two separate sets of pages: the switch opens this page in the other set */
const dark = () => document.documentElement.dataset.theme === 'dark';
const flip = () => { location.href = `../${dark() ? 'light' : 'dark'}/${document.body.dataset.page}.html${location.search}${location.hash}` };

/* header, footer, reviewer panel */
const NAV = [['about', 'About me'], ['gallery', 'Gallery'], ['shop', 'Shop'], ['membership', 'Membership'], ['contact', 'Contact']];
function chrome() {
  const here = document.body.dataset.page, inn = plan() !== 'guest', n = cart().length;
  $('#top').classList.add('top');
  $('#top').innerHTML = `<div class="wrap">${logo}
    <nav class="nav" id="nav" aria-label="Main">${NAV.map(([k, t]) => `<a href="${k}.html"${here === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <div class="side">
      <button class="mode" role="switch" aria-label="Dark mode" aria-checked="${dark()}">${icon('sun')}${icon('moon')}<i></i></button>
      <a class="bag" href="cart.html" aria-label="Cart, ${n} item${n === 1 ? '' : 's'}">${icon('bag')}${n ? `<b>${n}</b>` : ''}</a>
      <a class="bag log" href="${inn ? 'members' : 'login'}.html" aria-label="${inn ? 'My account' : 'Log in'}">${icon('user')}<span>${inn ? 'My account' : 'Log in'}</span></a>
      ${inn ? '' : '<a class="btn join" href="signup.html">Join me</a>'}
      <button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
    </div></div>`;
  $('.mode').onclick = flip;
  $('.burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
}
function footer() {
  const col = (h, l) => `<div><h3>${h}</h3><ul>${l.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul></div>`;
  $('#foot').innerHTML = `<div class="wrap"><div class="foot"><div>${logo}<em>A little more personal.</em></div>
    ${col('My world', [['About me', 'about.html'], ['Gallery', 'gallery.html'], ['Bookings', 'contact.html']])}
    ${col('Come closer', [['Membership', 'membership.html'], ['Member updates', 'members.html'], ['Shop single photos', 'shop.html']])}
    ${col('Help', [['Contact', 'contact.html'], ['Questions', 'membership.html#questions'], ['Photo licenses', 'legal.html#licenses']])}
    ${col('The details', [['Terms of service', 'legal.html#terms'], ['Privacy policy', 'legal.html#privacy'], ['Content policy', 'legal.html#content']])}
    </div><div class="legal"><span>© 2026 Mkrad Entertainment LLC</span><span>18+ only</span><button class="linkish" id="motion">Turn off glitter and motion</button><span>Design draft. Photos are stand-ins and do not show Annette.</span></div></div>`;
}
function reviewer() {
  const d = document.createElement('details'); d.className = 'review';
  const set = (k, opts, now) => `<div class="chips" data-k="${k}">${opts.map(([v, t]) => `<button aria-pressed="${v === now}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const draw = () => {
    d.innerHTML = `<summary>Preview options</summary><div><p>For reviewing this draft only. This panel is not part of the website.</p>
      <b>See the site as</b>${set('plan', [['guest', 'Visitor'], ['free', 'Free'], ['basic', 'Basic'], ['premium', 'Premium']], plan())}</div>`;
    $$('button', d).forEach(b => b.onclick = () => {
      const k = b.parentNode.dataset.k, v = b.dataset.v; store.set(k, v);
      render();
      draw(); $(`[data-k=${k}] [data-v=${v}]`, d).focus();
    });
  };
  draw(); document.body.append(d);
}

/* shared pieces */
const use = () => store.get('use', 'personal');
const price = (p, u = use()) => p.price + (u === 'commercial' ? COMMERCIAL_EXTRA : 0);
const goods = l => l.map(p => `<article class="good"><div class="im"><a href="product.html?p=${p.id}" tabindex="-1" aria-hidden="true">${pic(p.id, '', '(max-width:820px) 50vw, 25vw')}</a>
  <button class="quick" data-quick="${p.id}" aria-label="Quick view, ${p.title}">Quick view</button></div>
  <div class="meta"><h3><a href="product.html?p=${p.id}">${p.title}</a></h3><b>${usd(price(p))}</b><span>${p.set}</span><span>${p.w} × ${p.h} px</span></div>
  <button class="btn line wide" data-add="${p.id}" aria-label="Add ${p.title} to cart">Add to cart</button></article>`).join('');
const plans = () => PLANS.map(p => `<article class="plan ${p.cls || ''}">${p.id === 'premium' ? '<span class="best">Best value</span>' : ''}<h3>${p.name}</h3><div class="price">${p.price} <small>/ month</small></div><p>${p.line}</p>
  <ul>${p.has.map(h => `<li>${icon('check')}<span>${h}</span></li>`).join('')}</ul>
  ${plan() === p.id ? '<a class="btn line" href="members.html">Your current plan</a>' : `<a class="btn ${p.id === 'free' ? 'line' : ''}" href="signup.html?plan=${p.id}">${p.cta}</a>`}</article>`).join('');
const posts = l => l.map(p => {
  const open = LEVEL[plan()] >= p.need, need = PLANS[p.need - 1].name;
  return `<article class="post ${open ? '' : 'locked'}"><button class="pic" data-post="${POSTS.indexOf(p)}" aria-label="${open ? 'Open' : 'Locked, needs ' + need}: ${p.title}">
    ${pic(p.img, '', '(max-width:820px) 100vw, 60vw', `style="object-position:${p.pos}"`)}
    ${open ? (p.kind === 'video' ? `<span class="mid-lbl"><span class="play">${icon('play')}</span></span>` : '') : `<span class="mid-lbl">${icon('lock')}<span>${p.need === 1 ? 'Free account' : 'Included in ' + need}</span></span>`}
    <span class="len">${p.kind === 'video' ? 'Video, ' + p.len : p.count + ' photos'}</span></button>
    <span class="date">${p.date}</span><h3>${p.title}</h3><p>${p.text}</p></article>`;
}).join('');

function dialog(html, cls = '') {
  let d = $('dialog'); if (!d) { d = document.createElement('dialog'); document.body.append(d); d.onclick = e => { if (e.target === d) d.close() } }
  d.className = cls; d.onkeydown = null;
  d.innerHTML = `<button class="x" aria-label="Close">${icon('x')}</button>${html}`; $('.x', d).onclick = () => d.close();
  if (d.open) d.focus(); else { d.tabIndex = -1; d.showModal() }
  d.scrollTop = 0; return d;
}
function lightbox(id) {
  const l = shown.some(p => p.id === id) ? shown : PHOTOS, at = l.findIndex(p => p.id === id), p = l[at], lv = LEVEL[plan()], step = n => l[(at + n + l.length) % l.length].id;
  const how = lv >= 2
    ? `<p>${lv === 3 ? 'Your Premium plan covers personal and commercial use of this photo.' : 'Your Basic plan covers personal and social use of this photo.'}</p><button class="btn wide" data-say="In the live site this downloads the full-size photo and its license.">Download with license</button>`
    : `<p>Free to look at. To use it in your own work, join a paid plan or buy this photo on its own.</p><a class="btn wide" href="membership.html">See membership plans</a>`;
  const d = dialog(`<div class="lb"><div class="frame"><img src="${big(p.id)}" alt="${p.alt}">${lv < 2 ? '<i class="mark"></i>' : ''}
      <button class="arrow prev" data-shot="${step(-1)}" aria-label="Previous photo">${icon('left')}</button><button class="arrow next" data-shot="${step(1)}" aria-label="Next photo">${icon('right')}</button></div>
    <div class="info stack"><p class="muted small">${at + 1} of ${l.length}</p><h2>${p.title}</h2><p class="muted">${p.set}</p>${how}<a class="btn line wide" href="product.html?p=${p.id}">Buy this photo, from ${usd(p.price)}</a></div></div>`, 'wide');
  d.onkeydown = e => { if (e.key === 'ArrowLeft') lightbox(step(-1)); if (e.key === 'ArrowRight') lightbox(step(1)) };
}
function quick(id) {
  const p = photo(id);
  dialog(`<div class="lb"><div class="frame"><img src="${big(p.id)}" alt="${p.alt}"><i class="mark"></i></div>
    <div class="info stack"><h2>${p.title}</h2><p class="muted">${p.set}, ${p.w} × ${p.h} px</p><p class="cost">${usd(price(p))}</p><p>${use() === 'commercial' ? 'Commercial' : 'Personal'} license, instant download.</p>
    <button class="btn wide" data-add="${p.id}">Add to cart</button><a class="btn line wide" href="product.html?p=${p.id}">See all details</a></div></div>`, 'wide');
}
/* the cart slides in from the side, so adding a photo never leaves the page */
function drawer() {
  const c = cart(), sum = c.reduce((s, x) => s + cost(x), 0);
  const d = dialog(`<div class="cartside"><h2>Your cart</h2><div class="lines">${c.map((x, i) => `<div class="row"><img src="${small(x.id)}" alt=""><div><b>${photo(x.id).title}</b><p class="small muted">${x.use === 'commercial' ? 'Commercial' : 'Personal'} license</p><button data-drop="${i}" aria-label="Remove ${photo(x.id).title}">Remove</button></div><b>${usd(cost(x))}</b></div>`).join('') || '<p style="padding-block:24px">Your cart is empty.</p>'}</div>
    <div class="sum total"><span>Total</span><span>${usd(sum)}</span></div>${c.length ? '<a class="btn wide" href="checkout.html">Checkout</a><a class="btn line wide" href="cart.html">View cart</a>' : ''}</div>`, 'drawer');
  $$('[data-drop]', d).forEach(b => b.onclick = () => { const l = cart(); l.splice(b.dataset.drop, 1); store.set('cart', l); chrome(); drawer() });
}
function openPost(i) {
  const p = POSTS[i], need = PLANS[p.need - 1];
  if (LEVEL[plan()] < p.need) return dialog(`<div class="center" style="padding:72px 28px 48px">${icon('lock')}<h2 style="margin-top:14px">${p.title}</h2><p>${p.need === 1 ? 'Open this with a free account.' : `This update is included in ${need.name}, at ${need.price} a month.`}</p><div style="margin-top:26px"><a class="btn" href="signup.html?plan=${need.id}">${need.cta}</a></div></div>`);
  dialog(`<div class="lb"><div class="frame"><img src="${big(p.img)}" alt=""></div><div class="info stack"><h2 style="font-size:34px">${p.title}</h2><p>${p.text}</p><p class="muted">${p.kind === 'video' ? `The ${p.len} video plays here once Annette uploads it. This frame is the cover image.` : `All ${p.count} photos in this set appear here once Annette uploads them.`}</p></div></div>`);
}
function add(id, u = use()) {
  const c = cart(), was = c.find(x => x.id === id);
  if (was) was.use = u; else c.push({ id, use: u });
  store.set('cart', c); chrome(); drawer();
}

/* page renderers */
let filter = 'All', shown = PHOTOS;
const shop = { sets: [], shape: '', max: '', q: '', sort: 'new' };
const SIZES = {
  wide: { Portrait: [15, 9, 12, 8, 13, 10, 16, 9, 11], Landscape: [21, 17, 25, 18], min: { Portrait: 7, Landscape: 13 }, max: { Portrait: 17, Landscape: 28 }, gap: 1.05, drop: [0, 1.8, .4, 2.4, .9, 0, 1.4] },
  phone: { Portrait: [29, 21, 20, 30, 24, 26], Landscape: [50, 50], min: { Portrait: 17, Landscape: 40 }, max: { Portrait: 32, Landscape: 50 }, gap: 1.8, drop: [0, 2.500, 0, 1.500] }
};
/* Finds the highest open spot, then sizes the photo to suit it. Works for any number of photos in any shape. */
function scatter(list) {
  const s = innerWidth > 820 ? SIZES.wide : SIZES.phone, U = 50, floor = Array(U).fill(0), n = { Portrait: 0, Landscape: 0 };
  const tiles = list.map((p, i) => {
    const lo = s.min[p.shape], hi = s.max[p.shape]; let w = s[p.shape][n[p.shape]++ % s[p.shape].length], x, y, run;
    for (let tries = 0; tries < 60; tries++) {
      y = Math.min(...floor); x = floor.indexOf(y); run = 0;
      while (x + run < U && floor[x + run] <= y + .01) run++;
      if (run >= lo) break;
      const near = Math.min(x ? floor[x - 1] : Infinity, x + run < U ? floor[x + run] : Infinity); floor.fill(near, x, x + run); // too narrow to use
    }
    if (w > run || (run - w < 7 && run <= hi)) w = Math.min(run, hi);
    if (run - w < 7 && run - w > 0) w = Math.max(lo, run - 7);
    if (i % 3 === 1 && run - w >= 7) x += run - w; // alternate sides so it never reads as columns
    const h = w * p.h / p.w, top = y + (y ? s.gap : 0) + s.drop[i % s.drop.length];
    floor.fill(top + h, x, x + w);
    return `<button class="tile" data-shot="${p.id}" style="left:${x * 2 + s.gap / 2}%;top:${(top * 2).toFixed(2)}cqw;width:${w * 2 - s.gap}%;aspect-ratio:${p.w}/${p.h}">${pic(p.id, p.alt, innerWidth > 820 ? w * 2 + 'vw' : '60vw')}<span>${p.title}<small>${p.set}</small></span></button>`;
  });
  return `<div class="scatter" style="height:${(Math.max(...floor) * 2).toFixed(1)}cqw">${tiles.join('')}</div>`;
}
const PAGES = {
  gallery() {
    shown = PHOTOS.filter(p => filter === 'All' || p.set === filter);
    $('#grid').innerHTML = scatter(shown); $('#count').textContent = `${shown.length} photos`;
  },
  shop() {
    const hit = (p, skip) => (skip === 'sets' || !shop.sets.length || shop.sets.includes(p.set)) && (!shop.shape || p.shape === shop.shape) && (!shop.max || p.price < +shop.max) && `${p.title} ${p.set} ${p.alt}`.toLowerCase().includes(shop.q.toLowerCase().trim());
    const l = PHOTOS.filter(p => hit(p)), cap = v => 'Under $' + (+v + (use() === 'commercial' ? COMMERCIAL_EXTRA : 0));
    $$('[data-cap]').forEach(e => { if (e.dataset.cap) e.textContent = cap(e.dataset.cap) });
    if (shop.sort !== 'new') l.sort((a, b) => shop.sort === 'low' ? a.price - b.price : shop.sort === 'high' ? b.price - a.price : a.title.localeCompare(b.title));
    $$('#sets output').forEach(o => o.textContent = PHOTOS.filter(p => p.set === o.dataset.set && hit(p, 'sets')).length);
    $('#found').textContent = `${l.length} photo${l.length === 1 ? '' : 's'}`;
    const on = [...shop.sets.map(v => ['sets', v, v]), ...(shop.shape ? [['shape', '', shop.shape]] : []), ...(shop.max ? [['max', '', cap(shop.max)]] : []), ...(shop.q.trim() ? [['q', '', 'Search']] : [])];
    $('#active').innerHTML = on.map(([k, v, t]) => `<button data-off="${k}" data-v="${v}" aria-label="Remove filter ${t}">${t}${icon('x')}</button>`).join('') + (on.length > 1 ? '<button class="linkish" data-off="all">Clear all</button>' : '');
    $('#goods').innerHTML = goods(l) || '<div class="stack none"><h3>No photos match</h3><p class="muted">Try a different search or remove a filter.</p><button class="btn line" data-off="all">Clear all filters</button></div>';
    $$('[data-off]').forEach(b => b.onclick = () => {
      const k = b.dataset.off; if (k === 'all') Object.assign(shop, { sets: [], shape: '', max: '', q: '' }); else if (k === 'sets') shop.sets = shop.sets.filter(x => x !== b.dataset.v); else shop[k] = '';
      sync(); PAGES.shop(); $('#found').focus();
    });
  },
  product() {
    const p = photo(param('p')) || PHOTOS[0], u = use(); document.title = `${p.title} | Mkrad Entertainment`; $('#crumb').textContent = p.title;
    const views = [['full', 'Full photo'], ['close', 'Close up'], ['wall', 'On a wall'], ['web', 'On a website']];
    const view = v => ({
      full: `<img src="${big(p.id)}" alt="${p.alt}"><i class="mark"></i>`,
      close: `<img class="close" src="${big(p.id)}" alt="Close up of ${p.title}"><i class="mark"></i>`,
      wall: `<div class="room ${p.shape === 'Landscape' ? 'broad' : ''}"><img src="${small(p.id)}" alt="${p.title} framed on a wall"></div>`,
      web: `<div class="web"><i></i><div><img src="${big(p.id)}" alt="${p.title} used on a sample website"><b>Your headline here</b></div></div>`
    })[v];
    $('#prod').innerHTML = `<div class="views"><div class="thumbs" role="group" aria-label="Views">${views.map(([v, t], i) => `<button data-view="${v}" aria-pressed="${!i}"><span class="${v}"><img src="${small(p.id)}" alt=""></span>${t}</button>`).join('')}</div><div class="stage" id="stage">${view('full')}</div></div>
      <form class="buybox form" id="buy"><div><p class="muted">${p.set}</p><h1>${p.title}</h1><p class="cost" id="cost">${usd(price(p))}</p></div>
      <fieldset><legend>Choose a license</legend>
        <label class="opt pick"><input type="radio" name="use" value="personal"${u === 'personal' ? ' checked' : ''}><span>Personal<small>Personal projects, prints at home and social posts</small></span><b>${usd(price(p, 'personal'))}</b></label>
        <label class="opt pick"><input type="radio" name="use" value="commercial"${u === 'commercial' ? ' checked' : ''}><span>Commercial<small>Business websites, advertising and printed material</small></span><b>${usd(price(p, 'commercial'))}</b></label></fieldset>
      <div class="two-btn"><button class="btn wide">Add to cart</button><button class="btn line wide" name="now" value="1">Buy now</button></div>
      <ul class="assure">${[['down', 'Instant download'], ['doc', 'Written license'], ['shield', 'Secure checkout']].map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul>
      <div><details class="q" open><summary>Photo details</summary><dl class="facts">${[['Full size', `${p.w} × ${p.h} px`], ['Prints well up to', `${Math.floor(p.w / 200)} × ${Math.floor(p.h / 200)} in`], ['Shape', p.shape], ['Format', 'JPEG, no watermark']].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></details>
      <details class="q"><summary>What the license covers</summary><p>Use the photo as often as you like within the license you choose. Reselling or passing on the file is not included. <a href="legal.html#licenses">Compare licenses</a></p></details>
      <details class="q"><summary>Want more than one?</summary><p>Members can use every gallery photo from $8.99 a month. <a href="membership.html">See membership plans</a></p></details></div></form>`;
    $$('[data-view]').forEach(b => b.onclick = () => { $$('[data-view]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#stage').innerHTML = view(b.dataset.view) });
    $$('#buy [name=use]').forEach(r => r.onchange = () => { store.set('use', r.value); $('#cost').textContent = usd(price(p, r.value)) });
    $('#buy').onsubmit = e => { e.preventDefault(); add(p.id, new FormData(e.target).get('use')); if (e.submitter?.name === 'now') location.href = 'checkout.html' };
    $('#also').innerHTML = goods(PHOTOS.filter(x => x !== p).sort((a, b) => (b.set === p.set) - (a.set === p.set)).slice(0, 4));
  },
  cart() {
    const c = cart();
    $('#cart').innerHTML = c.length ? `<div class="split"><div>${c.map((x, i) => { const p = photo(x.id); return `<div class="row"><img src="${small(p.id)}" alt=""><div><h3>${p.title}</h3>
      <label class="small">License<select data-use="${i}" id="use${i}"><option value="personal">Personal</option><option value="commercial"${x.use === 'commercial' ? ' selected' : ''}>Commercial</option></select></label>
      <button data-del="${i}" aria-label="Remove ${p.title}">Remove</button></div><b>${usd(cost(x))}</b></div>` }).join('')}</div>
      <aside class="panel"><div class="sum"><span>${c.length} photo${c.length > 1 ? 's' : ''}</span><span>${usd(c.reduce((s, x) => s + cost(x), 0))}</span></div><p class="small muted">Any tax is worked out at checkout.</p>
      <div class="sum total"><span>Total</span><span>${usd(c.reduce((s, x) => s + cost(x), 0))}</span></div><a class="btn wide" style="margin-top:16px" href="checkout.html">Go to checkout</a></aside></div>`
      : '<div class="stack"><p>Your cart is empty. Every photo in the shop is sold on its own, with its license included.</p><a class="btn" href="shop.html">Browse the shop</a></div>';
    $$('[data-use]').forEach(s => s.onchange = () => { const l = cart(); l[s.dataset.use].use = s.value; store.set('cart', l); PAGES.cart() });
    $$('[data-del]').forEach(b => b.onclick = () => { const l = cart(); l.splice(b.dataset.del, 1); store.set('cart', l); chrome(); PAGES.cart() });
  },
  checkout() {
    const pl = PLANS.find(p => p.id === param('plan') && p.id !== 'free'), c = cart(), btn = $('#pay');
    const sum = pl ? Number(pl.price.slice(1)) : c.reduce((s, x) => s + cost(x), 0);
    $('#order').innerHTML = (pl ? `<div class="sum"><span>${pl.name} membership, monthly</span><span>${pl.price}</span></div>`
      : c.map(x => `<div class="sum"><span>${photo(x.id).title}<br><small class="muted">${x.use === 'commercial' ? 'Commercial' : 'Personal'} license</small></span><span>${usd(cost(x))}</span></div>`).join('') || '<p>Your cart is empty. <a href="shop.html">Browse the shop</a></p>')
      + `<div class="sum total"><span>Total</span><span>${usd(sum)}${pl ? ' <small style="font:14px var(--text)">/ month</small>' : ''}</span></div>${pl ? '<p class="small muted">Renews monthly until you cancel. You can cancel from your account.</p>' : ''}`;
    btn.disabled = !sum; btn.textContent = pl ? 'Start membership' : 'Place order';
    $('#co').onsubmit = e => {
      e.preventDefault();
      if (pl) store.set('plan', pl.id); else store.set('cart', []);
      $('#checkout').innerHTML = `<div class="stack" style="max-width:620px"><h1>${pl ? 'Welcome in' : 'Thank you'}</h1><p>${pl ? `Your ${pl.name} membership is active.` : 'Your photos and licenses are ready to download, and a copy is on its way to your email.'}</p><p class="muted small">This is a design draft. Nothing was charged or sent.</p><a class="btn" href="${pl ? 'members' : 'gallery'}.html">${pl ? 'See member updates' : 'Back to the gallery'}</a></div>`;
      chrome(); scrollTo(0, 0);
    };
  },
  signup() {
    const want = param('plan');
    $('#pick').innerHTML = PLANS.map((p, i) => `<label class="opt pick"><input type="radio" name="plan" value="${p.id}"${(want ? want === p.id : !i) ? ' checked' : ''}><span>${p.name}<small>${p.line}</small></span><b>${p.price}</b></label>`).join('');
    $('#join').onsubmit = e => {
      e.preventDefault(); const v = new FormData(e.target).get('plan') || 'free';
      if (v === 'free') { store.set('plan', 'free'); location.href = 'members.html' } else location.href = 'checkout.html?plan=' + v;
    };
  },
  login() { $('#log').onsubmit = e => { e.preventDefault(); if (plan() === 'guest') store.set('plan', 'basic'); location.href = 'members.html' } },
  members() {
    const k = plan(), p = PLANS.find(x => x.id === k), n = POSTS.filter(x => LEVEL[k] >= x.need).length;
    $('#hello').textContent = p ? 'Welcome back' : 'Member updates';
    $('#status').innerHTML = p ? `You are on the ${p.name} plan, which opens ${n} of the ${POSTS.length} updates below.` : 'New photos and videos, posted here for members first. Join to open them.';
    $('#acct').innerHTML = p ? `<div class="panel"><div class="book" style="padding:0"><div><h3>${p.name} membership</h3><p class="muted">${p.price} a month</p></div><div class="btns">${k === 'premium' ? '' : '<a class="btn" href="membership.html">Upgrade</a>'}<button class="btn line" data-say="In the live site this opens billing, invoices and cancellation.">Manage billing</button><button class="btn line" id="out">Log out</button></div></div></div>`
      : '<div class="btns"><a class="btn" href="membership.html">See membership plans</a><a class="btn line" href="login.html">Log in</a></div>';
    if ($('#out')) $('#out').onclick = () => { store.set('plan', 'guest'); render(); scrollTo(0, 0) };
    $('#feed').innerHTML = posts(POSTS.filter(x => filter === 'All' || x.kind === filter));
  },
  contact() { if (param('about') === 'booking') $('#topic').value = 'booking' }
};
function render() {
  chrome();
  $$('[data-plans]').forEach(e => e.innerHTML = plans());
  $$('[data-posts]').forEach(e => e.innerHTML = posts(POSTS.slice(0, 3)));
  $$('[data-goods]').forEach(e => e.innerHTML = goods(PHOTOS.filter(p => ['lilac-gown', 'spotlight', 'old-master', 'rose-satin'].includes(p.id))));
  PAGES[document.body.dataset.page]?.();
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-shot],[data-add],[data-post],[data-say],[data-quick]'); if (!t) return;
  const d = t.dataset;
  if (d.shot) lightbox(d.shot); else if (d.quick) quick(d.quick); else if (d.add) add(d.add); else if (d.post) openPost(+d.post); else { $('dialog')?.close(); toast(d.say) }
});
$$('[data-filter] button').forEach(b => b.onclick = () => {
  filter = b.dataset.v; $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); render();
});
/* shop controls */
function sync() {
  $$('#sets input').forEach(i => i.checked = shop.sets.includes(i.value));
  $$('[name=shape]').forEach(i => i.checked = i.value === shop.shape); $$('[name=max]').forEach(i => i.checked = i.value === shop.max);
  $('#q').value = shop.q; $$('[name=lic]').forEach(i => i.checked = i.value === use());
}
if (document.body.dataset.page === 'shop') {
  if (innerWidth <= 1020) $('#filters').open = false;
  if (SETS.includes(param('set'))) shop.sets = [param('set')];
  sync();
  $$('#sets input').forEach(i => i.onchange = () => { shop.sets = $$('#sets input:checked').map(x => x.value); PAGES.shop() });
  $$('[name=shape],[name=max]').forEach(i => i.onchange = () => { shop[i.name] = i.value; PAGES.shop() });
  $$('[name=lic]').forEach(i => i.onchange = () => { store.set('use', i.value); PAGES.shop() });
  $('#q').oninput = e => { shop.q = e.target.value; PAGES.shop() };
  $('#sort').onchange = e => { shop.sort = e.target.value; PAGES.shop() };
}
let was = innerWidth > 820; addEventListener('resize', () => { if (innerWidth > 820 !== was) { was = !was; if (document.body.dataset.page === 'gallery') PAGES.gallery() } });
$$('form[data-thanks]').forEach(f => f.onsubmit = e => { e.preventDefault(); toast(f.dataset.thanks); f.reset() });
$$('[data-icon]').forEach(e => e.outerHTML = icon(e.dataset.icon));
const reel = ['garden-steps', 'veil', 'camel-coat', 'tall-grass', 'red-velvet', 'black-tie', 'emerald', 'rose-satin', 'tweed'];
$$('.track').forEach(e => e.innerHTML = [...reel, ...reel].map(n => pic(n, '', '20vw')).join(''));
addEventListener('scroll', () => $('#top').classList.toggle('slim', scrollY > 40), { passive: true });
footer(); render(); reviewer();
