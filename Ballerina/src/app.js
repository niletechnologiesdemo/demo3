{
// ---------- Catalogue and offers (edit prices here) ----------
const TEA = { 1: 10.95, 3: 17.95 }, REFILL = { 1: 9.75, 3: 15.99 };
const EARN = 500, GOAL = 5000, REWARD = 25, SHIP = 5.95, DAYS = [30, 45, 60];
const SAVE3 = Math.round((1 - TEA[3] / (3 * TEA[1])) * 100);
const P = [
  { id: 'extra', name: 'Extra Strength Original', kind: 'tea', bags: 18, level: 3, taste: 'Herbal, earthy', price: TEA, refill: REFILL,
    line: 'The classic green box, at full strength.',
    about: 'The box most people know us by. Our herbal blend at full strength, with a light, earthy taste and nothing added to sweeten it.' },
  { id: 'lemon', name: 'Extra Strength Lemon', kind: 'tea', bags: 18, level: 3, taste: 'Herbal with lemon', price: TEA, refill: REFILL,
    line: 'Full strength, with a bright lemon finish.',
    about: 'The same full-strength blend with lemon flavor. Good hot, and just as good poured over ice.' },
  { id: 'regular', name: 'Regular Strength', kind: 'tea', bags: 30, level: 1, taste: 'Herbal, mild', price: TEA, refill: REFILL,
    line: 'The milder blend, with 30 bags to a box.',
    about: 'New to 3 Ballerina? Start here. A milder version of the blend, with 30 bags to the box.' },
  { id: 'furikake', name: 'Furikake Party Mix', kind: 'snacks', price: { 1: 8.95 }, size: 'One bag',
    line: 'Pretzels, cereal and crackers in seaweed seasoning.',
    about: 'Pretzels, crackers and crunchy cereal tossed in furikake, the Japanese seaweed and sesame seasoning. Made in Hawaii by Cookies in Paradise.' },
  { id: 'shortbread', name: 'Macadamia Nut Shortbread', kind: 'snacks', price: { 1: 9.95 }, size: '5 oz pouch',
    line: 'Shortbread cookies in a resealable pouch.',
    about: 'Shortbread with macadamia nuts, in a resealable 5 oz pouch. Made in Hawaii by Cookies in Paradise.' },
];
const FLAVORS = { Orange: '#ee7f1c', Cinnamon: '#b02c20', Ginseng: '#d8bb78', Lemon: '#f1cf3a' };
const STEEP = ['Mild', 'Light', 'Medium', 'Full', 'Strongest'], AMBER = ['#f2cf7c', '#ecb552', '#dd942c', '#b8641a', '#8a3a0f'];

// ---------- Demo state (resets on reload) ----------
const S = {
  cart: [], sample: 'Orange', every: 30, points: 4500, welcome: false, useReward: false, last: null, sel: {}, tog: {}, steep: 3,
  quiz: { been: 'new', taste: 'plain' },
  sub: { id: 'extra', pack: 3, every: 30, next: 12, paused: false },
  orders: [
    { ago: 18, id: 'extra', pack: 3, what: 'Extra Strength Original, 3 boxes', total: 21.94 },
    { ago: 48, id: 'extra', pack: 3, what: 'Extra Strength Original, 3 boxes', total: 21.94 },
    { ago: 79, id: 'regular', pack: 1, what: 'Regular Strength, 1 box', total: 16.90 },
  ],
};

// ---------- Helpers ----------
const $ = q => document.querySelector(q), by = id => P.find(p => p.id === id);
const usd = n => '$' + n.toFixed(2), LONG = { month: 'long', day: 'numeric' };
const day = (n, o = { month: 'short', day: 'numeric' }) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-US', o); };
const packs = (p, n) => p.kind === 'tea' ? n + (n > 1 ? ' boxes' : ' box') : p.size;
const unit = l => (l.plan ? by(l.id).refill : by(l.id).price)[l.pack];
const src = f => window.IMG?.[f] || `assets/${f}.webp`;
const pic = (f, alt = '', c = '') => `<img src="${src(f)}" alt="${alt}" ${c ? `class="${c}"` : ''}>`;
const path = () => location.hash.replace(/^#\/?/, '').split('/');
const nextTea = id => { const t = ['extra', 'lemon', 'regular']; return t[(t.indexOf(id) + 1) % 3]; };
const totals = () => {
  const sum = f => S.cart.filter(f).reduce((t, l) => t + unit(l) * l.qty, 0);
  const sub = sum(() => true), off = S.welcome ? Math.round(sum(l => !l.plan) * 20) / 100 : 0;
  const reward = S.useReward && S.points >= GOAL ? Math.min(REWARD, sub - off) : 0;
  return { sub, off, reward, total: sub - off - reward + SHIP };
};
const gallery = p => p.kind === 'tea'
  ? [['p_' + p.id, `${p.name} box on a stone plinth`], ['c_' + p.id, 'A glass cup of the tea'], ['t_' + p.id, `Three boxes of ${p.name}`], [p.id, 'Front of the box', 1], ['sampler', 'Four sampler sachets: lemon, orange, cinnamon and ginseng']]
  : [['p_' + p.id, p.name + ' pack'], [p.id, 'Front of the pack', 1]];

// ---------- Artwork ----------
const icon = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  arrow: icon('<path d="M4 12h16M14 6l6 6-6 6"/>'), x: icon('<path d="M5 5l14 14M19 5 5 19"/>'), search: icon('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>'),
  moon: icon('<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>'), leaf: icon('<path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15zM5 19 14 10"/>'),
  bag: icon('<path d="M8 8h8l3 4v9H5v-9zM12 8V3h4M8.500 15c2-1.500 5-1.500 7 0"/>'), home: icon('<path d="M4 11 12 4l8 7v9H4zM10 20v-6h4v6"/>'),
  gift: icon('<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C9 7 7 6 7 4.500S9.500 2.500 12 7c2.500-4.500 5-4 5-2.500S15 7 12 7"/>'), star: icon('<path d="m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>'), loop: icon('<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>'),
};
const em = '<svg class="em" viewBox="30 20 1740 2050" aria-hidden="true"><use href="#d1"/><use href="#d2"/><use href="#d3"/><use href="#cp"/></svg>';
const leaping = '<svg class="em" viewBox="30 20 1740 2050" role="img" aria-label="Three ballerinas leaping out of a teacup"><g clip-path="url(#rim)"><use href="#d1" class="jump j1"/><use href="#d2" class="jump j2"/><use href="#d3" class="jump j3"/></g><use href="#cp"/></svg>';
const ticks = (pts, add = 0) => { const n = Math.min(10, Math.floor(pts / EARN)); return `<div class="ticks" role="img" aria-label="${n} of 10 orders toward $${REWARD} off">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : i < n + add ? 'new' : ''}"></i>`).join('')}</div>`; };
const member = (pts, who) => { const left = Math.ceil((GOAL - pts) / EARN); return `<div class="member">${em}<svg class="wm" role="img" aria-label="3 Ballerina"><use href="#wm"/></svg>
  <div><p class="pt num">${pts.toLocaleString()}</p><p>points</p></div><div>${ticks(pts)}<div class="mrow"><span>${who}</span><span>${left <= 0 ? `$${REWARD} ready to use` : `${left} ${left === 1 ? 'order' : 'orders'} to $${REWARD} off`}</span></div></div></div>`; };

// ---------- Components ----------
const seg = (name, val) => `<div class="seg" role="radiogroup" aria-label="Refill schedule">${DAYS.map(d => `<label><input type="radio" name="${name}" id="${name}${d}" value="${d}" ${d === val ? 'checked' : ''}><span>${d} days</span></label>`).join('')}</div>`;
const flavors = name => `<fieldset class="flav"><legend class="sr">Free sampler flavor</legend>${Object.entries(FLAVORS).map(([f, c]) => `<label><input type="radio" name="${name}" id="${name}${f}" value="${f}" ${S.sample === f ? 'checked' : ''}><div style="--c:${c}"><i></i>${f}</div></label>`).join('')}</fieldset>`;
const cardIn = p => { const n = S.tog[p.id] || 1, tea = p.kind === 'tea'; return `
  <a class="shot" href="#/product/${p.id}" tabindex="-1" aria-hidden="true">${tea && n === 3 ? `<span class="badge">Save ${SAVE3}%</span>` : ''}${pic((n === 3 ? 't_' : 'p_') + p.id)}${tea ? pic('c_' + p.id) : ''}</a>
  <div class="tt"><h3><a href="#/product/${p.id}">${p.name}</a></h3><span class="price num">${usd(p.price[n])}</span></div>
  <p>${p.line}</p>
  <div class="pickpack">${tea ? `<div class="tog" role="radiogroup" aria-label="Pack size">${[1, 3].map(k => `<label><input type="radio" name="tog-${p.id}" id="tog-${p.id}-${k}" value="${k}" ${k === n ? 'checked' : ''}><span>${packs(p, k)}</span></label>`).join('')}</div>` : ''}
  <button class="btn" id="add-${p.id}" data-do="quick" data-id="${p.id}" aria-label="Add ${p.name} to cart" ${tea ? '' : 'style="grid-column:1/-1"'}>Add to cart</button></div>`; };
const card = p => `<article class="card" data-card="${p.id}">${cardIn(p)}</article>`;
const spot = (id, x, y) => `<a class="spot" data-x="${x}" data-y="${y}" href="#/product/${id}" aria-label="${by(id).name}, ${usd(by(id).price[1])}"><i></i><span>${by(id).name}<small class="num">${usd(by(id).price[1])}</small></span></a>`;

const match = () => {
  const { been, taste } = S.quiz, p = by(been === 'new' ? 'regular' : taste === 'lemon' ? 'lemon' : 'extra');
  const why = been === 'new' ? `The milder blend is the place to begin.${taste === 'lemon' ? ' Choose lemon as your free sampler and you can try that flavor too.' : ' It has the same herbal taste, at a lower strength.'}`
    : taste === 'lemon' ? 'You know the strength already. This adds a bright lemon finish.' : 'You know what you like: the full-strength classic, just as it is.';
  return `${pic((taste === 'lemon' && been !== 'new' ? 'p_' : 'p_') + p.id, p.name + ' box')}<div><p class="small">Your match</p><h3>${p.name}</h3><p>${why}</p><p style="margin-top:14px;font-weight:600" class="num">${usd(p.price[1])} a box</p><button class="btn wide" data-do="matched" data-id="${p.id}">Add to cart</button></div>`;
};
const quizOpt = (name, v, t) => `<label><input type="radio" name="${name}" id="${name}-${v}" value="${v}" ${S.quiz[name] === v ? 'checked' : ''}><span>${t}</span></label>`;
const trail = () => `<ol class="trail" aria-label="Delivery schedule">${[0, 1, 2, 3].map(i => `<li><b>${i ? day(i * S.every) : 'Today'}</b>${i ? 'Three boxes' : 'First three boxes'}</li>`).join('')}</ol>`;
const steepTxt = () => `${S.steep} min <small>${STEEP[S.steep - 1]}</small>`;
const sumRows = t => `<div><span>Subtotal</span><span>${usd(t.sub)}</span></div>${t.off ? `<div><span>20% off first order</span><span>−${usd(t.off)}</span></div>` : ''}`;

// ---------- Pages ----------
const home = () => `
<section class="hero dark" id="hero"><picture><source media="(max-width:900px)" srcset="${src('hero_m')}">${pic('hero', 'Three boxes of 3 Ballerina Herbal Tea beside a glass cup of amber tea, with lemon slices and loose leaves')}</picture>
  <div class="say"><h1>The tea in the green box</h1><p>Straight from the family behind it, with a free sampler in every order and refills that arrive on your schedule.</p>
  <div class="row"><a class="btn gold" href="#/shop/tea">Shop the tea ${I.arrow}</a><a class="btn line" href="#/home/refills">How refills work</a></div></div>
  ${spot('extra', 1165, 640)}${spot('regular', 2010, 460)}${spot('lemon', 2130, 850)}</section>
<section class="usp" aria-label="About the tea"><ul class="wrap"><li>${I.moon}Naturally decaffeinated</li><li>${I.leaf}No sugar or additives</li><li>${I.bag}Bleach-free tea bags</li><li>${I.home}Family-run since 1989</li></ul></section>
<section class="band"><div class="wrap"><div class="head"><h2>Three boxes, one family blend</h2><p>Every box is naturally decaffeinated and packed in our own U.S. facility. Buy three and each one costs ${usd(TEA[3] / 3)}.</p></div>
  <div class="grid rise">${P.slice(0, 3).map(card).join('')}</div></div></section>
<section class="band finder"><div class="wrap"><div class="quiz"><h2>Not sure which one?</h2><p style="margin-top:16px;color:var(--mute);font-size:1.08rem">Two questions and we'll point you to a box.</p>
  <fieldset><legend>Have you had 3 Ballerina before?</legend><div class="two">${quizOpt('been', 'new', "It's my first time")}${quizOpt('been', 'yes', 'I know it well')}</div></fieldset>
  <fieldset><legend>How do you like your tea?</legend><div class="two">${quizOpt('taste', 'plain', 'Plain and herbal')}${quizOpt('taste', 'lemon', 'With lemon')}</div></fieldset></div>
  <div class="match" id="match" aria-live="polite">${match()}</div></div></section>
<section class="band refill" id="refills"><div class="wrap">${pic('carton', 'An open green shipping box holding three boxes of tea and two sampler sachets', 'ph')}
  <div><h2>Never run out</h2><p>Three boxes, delivered on the schedule you choose. Skip a delivery, pause, or switch flavors from your account.</p>
  <p class="lab">Send it every</p>${seg('every', S.every)}<div id="trail">${trail()}</div>
  <div class="cost num"><span class="disp">${usd(REFILL[3])}</span><s>${usd(TEA[3])}</s><span class="save">per delivery</span></div><button class="btn" data-do="setup">Start my refills ${I.arrow}</button></div></div></section>
<section class="perks dark" id="rewards"><div class="samp">${pic('sampler', 'Four sampler sachets in lemon, orange, cinnamon and ginseng')}<div><h2>A free sampler, every time</h2><p>Three tea bags in a flavor you haven't tried, tucked into every order you place here.</p>${flavors('hs')}</div></div>
  <div class="club"><h2>Your tenth order earns $${REWARD}</h2><p>Points add up on every order from this site and come off your total at checkout.</p>${member(4500, 'Maya Sample')}
  <div class="how num"><div><b>${EARN}</b>points per order</div><div><b>${GOAL.toLocaleString()}</b>points to reach</div><div><b>$${REWARD}</b>off your order</div></div></div></section>
<section class="ritual dark">${pic('ritual', 'A large glass cup of amber tea on a wooden table')}<div class="panel"><h2>Steep it your way</h2><p style="margin-top:16px">One bag, about 10 oz of boiling water. Less time makes a milder cup.</p>
  <div class="steep"><p class="disp" id="stx" aria-live="polite">${steepTxt()}</p><input type="range" id="steep" min="1" max="5" value="${S.steep}" aria-label="Steeping time in minutes" style="--tea:${AMBER[S.steep - 1]}"></div>
  <p class="note">Made with senna leaf, a natural laxative, and meant for occasional use. Follow the directions on the box, and ask your doctor first if you're pregnant, nursing or taking medication.</p></div></section>
<section class="band snacks"><div class="wrap"><div class="head"><h2>Something from Hawaii to go with it</h2><p>Two favorites from Cookies in Paradise, made in Hawaii and shipped in the same box as your tea.</p></div><div class="grid rise">${P.slice(3).map(card).join('')}</div></div></section>
<section class="band story" id="story"><div class="wrap"><div class="seal">${pic('seal', 'The gold 3 Ballerina seal, showing three dancers in a teacup')}</div>
  <div><p class="since num" style="margin-top:0">1989</p><h2>A family grocer with a gold seal</h2><p>Hung Tam Ly started Truong Giang Corp as a small wholesale grocery business. The family still runs it from Los Angeles, and every batch of tea is processed in our own U.S. facility.</p><p>Look for the seal in the corner of the box. It's how you know the tea came from us.</p></div></div></section>
<figure class="quote">${em}<blockquote>“A light, earthy flavor that’s easy to drink.”</blockquote><figcaption>Stephanie, customer</figcaption></figure>`;

const shop = f => {
  const k = f === 'tea' || f === 'snacks' ? f : 'all';
  return `<section class="page"><div class="wrap"><h1>${{ all: 'The whole pantry', tea: 'Herbal tea', snacks: 'Hawaiian snacks' }[k]}</h1>
  <nav class="filters" aria-label="Categories">${[['all', 'All'], ['tea', 'Tea'], ['snacks', 'Snacks']].map(([v, t]) => `<a ${v === k ? 'aria-current="page"' : ''} href="#/shop/${v}">${t}</a>`).join('')}</nav>
  <div class="grid" style="row-gap:64px">${P.filter(p => k === 'all' || p.kind === k).map(card).join('')}</div></div></section>`;
};

const sel = id => S.sel[id] ||= { pack: by(id).price[3] ? 3 : 1, plan: 0, every: 30, qty: 1, shot: 0 };
const selPrice = p => { const s = sel(p.id); return unit({ id: p.id, pack: s.pack, plan: s.plan }) * s.qty; };
const gal = p => { const g = gallery(p), i = sel(p.id).shot, [f, alt, flat] = g[i]; return `<div class="thumbs">${g.map(([f, a, fl], k) => `<button id="th${k}" data-do="shot" data-i="${k}" aria-pressed="${k === i}" aria-label="${a}" class="${fl ? 'flat' : ''}">${pic(f)}</button>`).join('')}</div><div class="big ${flat ? 'flat' : ''}" id="big">${pic(f, alt)}</div>`; };
const buyBox = p => {
  const s = sel(p.id);
  const opt = (name, v, on, title, sub, amt, note) => `<label class="opt"><input type="radio" name="${name}" id="${name}${v}" value="${v}" ${on ? 'checked' : ''}><div><span><b>${title}</b><span class="small">${sub}</span></span><span class="amt num">${amt}${note ? `<small>${note}</small>` : ''}</span></div></label>`;
  return `${p.refill ? `
  <fieldset><legend>Pack size</legend><div class="opts two">${[1, 3].map(n => opt('pack', n, s.pack === n, packs(p, n), n * p.bags + ' tea bags', usd(p.price[n]), n === 3 ? `save ${SAVE3}%` : '')).join('')}</div></fieldset>
  <fieldset><legend>Delivery</legend><div class="opts">${opt('plan', 0, !s.plan, 'Just this once', 'No schedule', usd(p.price[s.pack]))}${opt('plan', 1, s.plan, 'Refill and save', 'Skip, pause or stop any time', usd(p.refill[s.pack]), 'save ' + usd(p.price[s.pack] - p.refill[s.pack]))}</div></fieldset>
  ${s.plan ? `<div class="freq">${seg('freq', s.every)}<p class="small">First delivery ships today, then ${day(s.every)} and ${day(s.every * 2)}.</p></div>` : ''}` : ''}
  <div class="add"><div class="qty"><button id="qm" data-do="step" data-n="-1" aria-label="One fewer">−</button><span class="num" aria-live="polite">${s.qty}</span><button id="qp" data-do="step" data-n="1" aria-label="One more">+</button></div>
  <button class="btn num" data-do="add">Add to cart, ${usd(selPrice(p))}</button></div>`;
};
const compare = () => { const t = P.slice(0, 3), row = (h, f) => `<tr><th scope="row">${h}</th>${t.map(p => `<td class="num">${f(p)}</td>`).join('')}</tr>`; return `<section class="band cmp"><div class="wrap"><div class="head"><h2>How the three compare</h2></div><div class="scroll"><table><thead><tr><th><span class="sr">Feature</span></th>${t.map(p => `<th scope="col">${pic('p_' + p.id)}<a href="#/product/${p.id}">${p.name}</a></th>`).join('')}</tr></thead><tbody>
  ${row('Strength', p => `<div class="lvl" role="img" aria-label="${p.level > 1 ? 'Extra' : 'Regular'}">${[1, 2, 3].map(i => `<i class="${i <= p.level ? 'on' : ''}"></i>`).join('')}</div>`)}${row('Taste', p => p.taste)}${row('Tea bags per box', p => p.bags)}${row('One box', p => usd(p.price[1]))}${row('Three boxes', p => usd(p.price[3]))}${row('Price per cup, buying three', p => Math.round(p.price[3] / 3 / p.bags * 100) + '¢')}</tbody></table></div></div></section>`; };
const product = id => {
  const p = by(id); if (!p) return shop('all');
  const tea = p.kind === 'tea';
  return `<section class="pdp"><div class="gal" id="gal">${gal(p)}</div>
  <div class="info"><p class="crumb"><a href="#/shop">Shop</a> / <a href="#/shop/${p.kind}">${tea ? 'Herbal tea' : 'Hawaiian snacks'}</a></p><h1>${p.name}</h1><p class="lead">${p.about}</p>
  <ul class="facts">${(tea ? [['Caffeine', 'Naturally decaf'], ['Taste', p.taste], ['Per box', p.bags + ' tea bags']] : [['Made in', 'Hawaii'], ['By', 'Cookies in Paradise'], ['Size', p.size]]).map(([a, b]) => `<li>${a}<b>${b}</b></li>`).join('')}</ul>
  <div id="buy">${buyBox(p)}</div>
  <ul class="gets"><li>${I.gift}<span><strong>Free sampler</strong> in the flavor you choose</span></li><li>${I.star}<span><strong>${EARN} points</strong> toward $${REWARD} off</span></li></ul>
  ${tea ? `<details open><summary>How to brew it</summary><p>One bag in about 10 oz of boiling water, for up to five minutes. Steep for less time if you want it milder. Have one cup in the evening, when you're home for the night.</p></details>
  <details><summary>What's in it, and who should check first</summary><p>The blend is made with senna leaf, a natural laxative, and is meant for occasional use. Follow the directions on the box. Ask your doctor first if you're pregnant, nursing, taking medication or managing a health condition.</p></details>`
  : `<details open><summary>Allergens</summary><p>${id === 'shortbread' ? 'Contains macadamia nuts. ' : ''}Check the ingredient panel on the pack before eating if you have a food allergy.</p></details>`}
  <details><summary>Delivery and returns</summary><p>Orders ship from Los Angeles. Questions about an order? Call 1 (800) 909-8462 or write to sales@tgcorp.us.</p></details></div></section>
  <div class="stick"><strong class="num" id="sp">${usd(selPrice(p))}</strong><button class="btn" data-do="add">Add to cart</button></div>
  ${tea ? compare() : ''}
  <section class="band"><div class="wrap"><div class="head"><h2>Goes well with</h2></div><div class="grid">${[...P.filter(x => x.kind !== p.kind), ...P.filter(x => x.kind === p.kind && x !== p)].slice(0, 3).map(card).join('')}</div></div></section>`;
};

const line = (l, i, edit) => {
  const p = by(l.id);
  return `<li class="li">${pic((l.pack === 3 ? 't_' : 'p_') + p.id)}<div><div class="t"><span>${p.name}</span><span class="num">${usd(unit(l) * l.qty)}</span></div>
  <p class="small">${packs(p, l.pack)}${edit || l.qty === 1 ? '' : ' × ' + l.qty}</p>${l.plan ? `<span class="tag">Refills every ${l.plan} days</span>` : ''}
  ${edit ? `<div class="u"><div class="qty"><button id="m${i}" data-do="q" data-i="${i}" data-n="-1" aria-label="One fewer ${p.name}">−</button><span class="num">${l.qty}</span><button id="p${i}" data-do="q" data-i="${i}" data-n="1" aria-label="One more ${p.name}">+</button></div><button class="link small" data-do="rm" data-i="${i}" aria-label="Remove ${p.name}">Remove</button></div>
  ${p.refill && !l.plan ? `<button class="up" data-do="up" data-i="${i}">Refill every 30 days and save ${usd((p.price[l.pack] - p.refill[l.pack]) * l.qty)}</button>` : ''}` : ''}</div></li>`;
};
const drawer = () => {
  const extra = P.slice(3).find(p => !S.cart.some(l => l.id === p.id)), after = S.points % GOAL + EARN;
  return `<div class="dh"><h2 id="ct">Your cart</h2><button class="x" id="cx" data-do="close" aria-label="Close cart">${I.x}</button></div>${S.cart.length ? `
  <div class="goal">${S.points >= GOAL ? `You have $${REWARD} to use at checkout.` : after >= GOAL ? `This order earns you $${REWARD} off your next one.` : `This order adds ${EARN} points. ${(GOAL - after) / EARN} more after it for $${REWARD} off.`}${ticks(Math.min(S.points, GOAL), 1)}</div>
  <div class="db"><ul>${S.cart.map((l, i) => line(l, i, true)).join('')}</ul><div class="pickf"><strong>Choose your free sampler</strong>${flavors('cs')}</div>
  ${extra ? `<div class="also">${pic('p_' + extra.id)}<div><strong>${extra.name}</strong><p class="small num">${usd(extra.price[1])}</p></div><button class="link" data-do="quick" data-id="${extra.id}" aria-label="Add ${extra.name}">Add</button></div>` : ''}</div>
  <div class="df"><div class="sum num">${sumRows(totals())}</div><button class="btn wide" data-do="checkout">Check out</button></div>`
  : `<div class="db"><div class="empty">${em}<h3>Nothing brewing yet</h3><p>Add a box and choose your free sampler.</p><button class="btn" data-do="toshop">Shop the tea</button></div></div>`}`;
};
const hits = q => { const r = P.filter(p => (p.name + p.line + p.kind + p.about).toLowerCase().includes(q.trim().toLowerCase())); return r.length ? r.map(p => `<a href="#/product/${p.id}">${pic('p_' + p.id)}${p.name}<span class="small num" style="display:block;font-weight:400">${usd(p.price[1])}</span></a>`).join('') : '<p style="grid-column:1/-1">No matches. Try “lemon”, “regular” or “cookies”.</p>'; };
const finder = () => `<div class="wrap"><div class="sbar">${I.search}<label class="sr" for="sq">Search</label><input id="sq" type="search" placeholder="Search tea and snacks" autocomplete="off"><button class="x" data-do="nofind" aria-label="Close search">${I.x}</button></div><div class="hits" id="hits">${hits('')}</div></div>`;

const side = () => {
  const t = totals();
  return `<h2>Your order</h2><ul>${S.cart.map((l, i) => line(l, i, false)).join('')}
  <li class="li">${pic('sampler')}<div><div class="t"><span>${S.sample} sampler</span><span>Free</span></div><p class="small">3 tea bags</p></div></li></ul>
  ${S.points >= GOAL ? `<label class="check"><input type="checkbox" id="rew" ${S.useReward ? 'checked' : ''}> Use my $${REWARD} reward</label>` : ''}
  <div class="sum num">${sumRows(t)}${t.reward ? `<div><span>Reward</span><span>−${usd(t.reward)}</span></div>` : ''}<div><span>Shipping</span><span>${usd(SHIP)}</span></div><div class="tot"><span>Total</span><span>${usd(t.total)}</span></div></div>
  <button class="btn wide" form="cof" type="submit">Place order</button>
  <p class="small" style="margin-top:14px">You'll earn ${EARN} points.${S.cart.some(l => l.plan) ? " We'll email you before each refill ships, so you can skip or change it." : ''}</p>`;
};
const field = (id, label, val, c = '') => `<label class="${c}" for="${id}">${label}<input class="field" id="${id}" value="${val}" required autocomplete="off"></label>`;
const checkout = () => S.cart.length ? `<section class="page"><div class="wrap"><h1>Checkout</h1><div class="co"><form id="cof">
  <section><h2>Where should we send it?</h2><div class="form">${field('em1', 'Email', 'maya@example.com')}${field('fn', 'First name', 'Maya', 'h')}${field('ln', 'Last name', 'Sample', 'h')}${field('ad', 'Street address', '100 Example Street')}${field('ci', 'City', 'Los Angeles', 't')}${field('st', 'State', 'CA', 't')}${field('zp', 'ZIP code', '90001', 't')}</div></section>
  <section><h2>Payment</h2><div class="opts"><label class="opt"><input type="radio" name="pay" checked><div><span><b>Card on file</b><span class="small">Visa ending 4242, example only</span></span></div></label></div>
  <p class="small">In the finished store, your payment provider's secure card form goes here.</p></section></form>
  <aside class="side" id="side">${side()}</aside></div></div></section>`
  : `<section class="page"><div class="wrap"><h1>Your cart is empty</h1><a class="btn" href="#/shop">Shop the tea</a></div></section>`;

const thanks = () => {
  const o = S.last; if (!o) return home();
  const ready = S.points >= GOAL;
  return `<section class="page thanks dark"><div class="wrap">${leaping}<h1>${ready ? `You've earned $${REWARD} off your next order` : 'Your tea is on its way'}</h1>
  <p>${ready ? `This order took you to ${S.points.toLocaleString()} points.` : `You earned ${EARN} points and now have ${S.points.toLocaleString()}.`} Your ${o.sample.toLowerCase()} sampler is in the box.${o.plan ? ` Your next refill ships ${day(o.plan, LONG)}.` : ''}</p>
  <div class="row"><a class="btn gold" href="#/account">See my account</a><a class="btn line" href="#/shop">Keep shopping</a></div></div></section>`;
};

const account = () => {
  const s = S.sub, p = by(s.id);
  return `<section class="page"><div class="wrap"><h1>Welcome back, Maya</h1><div class="acct">${member(S.points, 'Maya Sample')}
  <div class="ref dark"><div><h2>${s.paused ? 'Your refills are paused' : 'Next refill ships'}</h2><p class="next">${s.paused ? 'Nothing scheduled' : day(s.next, LONG)}</p><p>${p.name}, ${packs(p, s.pack)}, ${usd(p.refill[s.pack])}</p>
  <p class="lab">Send it every</p>${seg('sev', s.every)}
  <div class="row"><button class="btn line" id="skip" data-do="skip" ${s.paused ? 'hidden' : ''}>Skip this one</button><button class="btn line" id="pause" data-do="pause">${s.paused ? 'Resume' : 'Pause'}</button><button class="btn line" id="swap" data-do="swap">Switch to ${by(nextTea(s.id)).name}</button></div></div>${pic((s.pack === 3 ? 't_' : 'p_') + p.id, p.name)}</div></div>
  <div class="hist"><h2>Recent orders</h2><ul>${S.orders.slice(0, 4).map((o, i) => `<li>${pic((o.pack === 3 ? 't_' : 'p_') + o.id)}<strong>${o.what}</strong><span class="small">${o.ago ? day(-o.ago, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Today'}</span><span class="num">${usd(o.total)}</span>${o.ago ? `<button class="link" data-do="again" data-i="${i}" aria-label="Order ${o.what} again">Order again</button>` : '<span class="tag">Packing</span>'}</li>`).join('')}</ul></div></div></section>`;
};

// ---------- Rendering ----------
// Redraws a region while keeping keyboard focus and drawer scroll
const paint = (el, html) => {
  if (!el) return;
  const id = document.activeElement?.id, y = el.querySelector('.db')?.scrollTop;
  el.innerHTML = html;
  const db = el.querySelector('.db'); if (y && db) db.scrollTop = y;
  if (id) el.querySelector('#' + CSS.escape(id))?.focus({ preventScroll: true });
};
const sync = () => {
  const n = S.cart.reduce((t, l) => t + l.qty, 0);
  $('#count').textContent = $('#count').dataset.n = n;
  $('#bag').setAttribute('aria-label', `Cart, ${n} ${n === 1 ? 'item' : 'items'}`);
  paint($('#cart'), drawer());
  if (path()[0] === 'checkout') S.cart.length ? paint($('#side'), side()) : go();
};
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600); };
const openCart = () => { sync(); if (!$('#cart').open) $('#cart').showModal(); };
const put = l => { const m = S.cart.find(x => x.id === l.id && x.pack === l.pack && x.plan === l.plan); if (m) m.qty += l.qty; else S.cart.push(l); openCart(); };
const rebuy = () => { const p = by(path()[1]); paint($('#buy'), buyBox(p)); $('#sp').textContent = usd(selPrice(p)); };
const regal = () => paint($('#gal'), gal(by(path()[1])));
const reacct = () => paint($('#view'), account());
// Keep hotspots pinned to the products as the hero photo crops
const pins = () => {
  const h = $('#hero'); if (!h) return;
  const m = matchMedia('(max-width:900px)').matches, W = 2400, H = 1350, k = Math.max(h.clientWidth / W, h.clientHeight / H);
  h.querySelectorAll('.spot').forEach(s => { s.hidden = m; s.style.left = s.dataset.x * k + (h.clientWidth - W * k) * .62 + 'px'; s.style.top = s.dataset.y * k + (h.clientHeight - H * k) * .5 + 'px'; });
};
const solid = () => $('.top').classList.toggle('solid', scrollY > 60);

let shown = null;
const go = () => {
  const [a, b] = path(), key = a === 'home' ? '' : a, first = shown === null;
  const real = { shop, product, checkout, thanks, account }[key] ? key : '';
  if (first || shown !== '' || real !== '') $('#view').innerHTML = ({ shop: () => shop(b), product: () => product(b), checkout, thanks, account }[real] || home)();
  shown = real;
  document.body.className = real === '' || (real === 'thanks' && !S.last) ? 'home' : '';
  const p = real === 'product' && by(b);
  document.title = (p ? p.name + ' | ' : { shop: 'Shop | ', checkout: 'Checkout | ', account: 'My account | ', thanks: 'Order placed | ' }[real] || '') + '3 Ballerina Tea';
  $('#toast').classList.remove('on'); $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  if ($('#find').open) $('#find').close();
  $('.drop').classList.add('shut');
  const at = a === 'home' && b && document.getElementById(b);
  if (at) at.scrollIntoView(); else scrollTo({ top: 0, behavior: 'instant' });
  if (!first && !at) $('#view').focus({ preventScroll: true });
  pins(); solid();
};

// ---------- Actions ----------
const act = {
  open: openCart, close: () => $('#cart').close(), nofind: () => $('#find').close(),
  find: () => { $('#find').innerHTML = finder(); $('#find').showModal(); $('#sq').focus(); },
  menu: () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open')),
  toshop: () => { $('#cart').close(); location.hash = '#/shop/tea'; },
  checkout: () => { $('#cart').close(); location.hash = '#/checkout'; },
  quick: d => put({ id: d.id, pack: S.tog[d.id] || 1, plan: 0, qty: 1 }),
  matched: d => { if (S.quiz.taste === 'lemon' && d.id === 'regular') S.sample = 'Lemon'; put({ id: d.id, pack: 1, plan: 0, qty: 1 }); },
  setup: () => { Object.assign(sel('extra'), { pack: 3, plan: 1, every: S.every, shot: 2 }); location.hash = '#/product/extra'; },
  add: () => { const id = path()[1], s = sel(id); put({ id, pack: s.pack, plan: s.plan ? s.every : 0, qty: s.qty }); },
  shot: d => { sel(path()[1]).shot = +d.i; regal(); },
  step: d => { const s = sel(path()[1]); s.qty = Math.max(1, s.qty + +d.n); rebuy(); },
  q: d => { const l = S.cart[d.i]; l.qty += +d.n; if (l.qty < 1) S.cart.splice(d.i, 1); sync(); },
  rm: d => { S.cart.splice(d.i, 1); sync(); $('#cx').focus(); },
  up: d => {
    const l = S.cart[d.i], m = S.cart.find(x => x !== l && x.id === l.id && x.pack === l.pack && x.plan === 30);
    if (m) { m.qty += l.qty; S.cart.splice(d.i, 1); } else l.plan = 30;
    sync(); $('#cx').focus();
  },
  skip: () => { S.sub.next += S.sub.every; reacct(); toast('Skipped. Next refill ships ' + day(S.sub.next, LONG) + '.'); },
  pause: () => { S.sub.paused = !S.sub.paused; reacct(); toast(S.sub.paused ? 'Refills paused.' : 'Refills are back on.'); },
  swap: () => { S.sub.id = nextTea(S.sub.id); reacct(); toast('Switched to ' + by(S.sub.id).name + '.'); },
  again: d => { const o = S.orders[d.i]; put({ id: o.id, pack: o.pack, plan: 0, qty: 1 }); },
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-do]');
  if (b) act[b.dataset.do](b.dataset);
  else if (e.target.id === 'cart' || e.target.id === 'find') e.target.close();
  else if (e.target.closest('a')?.hash === location.hash && location.hash) go();
});
document.addEventListener('change', e => {
  const { name, value, id, checked } = e.target;
  if (name === 'every') { S.every = +value; paint($('#trail'), trail()); }
  else if (name === 'been' || name === 'taste') { S.quiz[name] = value; paint($('#match'), match()); }
  else if (name.startsWith('tog-')) { const k = name.slice(4); S.tog[k] = +value; document.querySelectorAll(`[data-card="${k}"]`).forEach(c => paint(c, cardIn(by(k)))); }
  else if (name === 'hs') { S.sample = value; toast(value + ' sampler will be in your box.'); }
  else if (name === 'cs') { S.sample = value; sync(); }
  else if (name === 'pack' || name === 'plan') { const s = sel(path()[1]); s[name] = +value; if (name === 'pack') { s.shot = s.pack === 3 ? 2 : 0; regal(); } rebuy(); }
  else if (name === 'freq') { sel(path()[1]).every = +value; rebuy(); }
  else if (name === 'sev') { S.sub.next = Math.max(1, S.sub.next + +value - S.sub.every); S.sub.every = +value; reacct(); }
  else if (id === 'rew') { S.useReward = checked; sync(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'sq') $('#hits').innerHTML = hits(e.target.value);
  if (e.target.id === 'steep') { S.steep = +e.target.value; e.target.style.setProperty('--tea', AMBER[S.steep - 1]); $('#stx').innerHTML = steepTxt(); }
});
document.addEventListener('mousemove', e => { const b = e.target.closest?.('#big'); if (!b) return; const r = b.getBoundingClientRect(); b.firstElementChild.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'join') {
    S.welcome = true; sync();
    e.target.innerHTML = '<p style="font-weight:600;font-size:1.1rem;margin:0;padding:16px 0">Done. 20% comes off one-time items in your cart.</p>';
  }
  if (e.target.id === 'cof') {
    const t = totals(), r = S.cart.find(l => l.plan), l = S.cart[0], p = by(l.id), more = S.cart.length - 1;
    if (t.reward) S.points -= GOAL;
    S.points += EARN; S.useReward = S.welcome = false;
    S.orders.unshift({ ago: 0, id: l.id, pack: l.pack, what: `${p.name}, ${packs(p, l.pack)}${l.qty > 1 ? ' × ' + l.qty : ''}${more ? ` and ${more} more` : ''}`, total: t.total });
    if (r) S.sub = { id: r.id, pack: r.pack, every: r.plan, next: r.plan, paused: false };
    S.last = { sample: S.sample, plan: r?.plan }; S.cart = [];
    location.hash = '#/thanks'; sync();
  }
});
$('#mega').innerHTML = P.map(p => `<a href="#/product/${p.id}">${pic('p_' + p.id)}${p.name}<small>${p.line}</small></a>`).join('');
$('.drop').addEventListener('mouseleave', () => $('.drop').classList.remove('shut'));
$('.drop').addEventListener('mouseenter', () => $('.drop').classList.remove('shut'));
$('.drop').addEventListener('focusin', () => $('.drop').classList.remove('shut'));
addEventListener('hashchange', go); addEventListener('resize', pins); addEventListener('scroll', solid, { passive: true });
sync(); go();
}
