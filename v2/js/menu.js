/* Menu page renderer — builds every part from MENU2 (menu-data.js).
   Every item gets an "add" button (cart.js handles the order).
   Runs before main.js wires motion, so reveals pick these nodes up. */
(() => {
  const M = window.MENU2; if (!M) return;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const IMG = '../assets/img/';
  const money = p => /^[\d.]+$/.test(p) ? `$${p}` : p;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const SHORT = { breakfast: 'Breakfast', lunch: 'Lunch', kitchen: 'Kitchen', drinks: 'Drinks', icecream: 'Ice cream', bar: 'Bar' };
  const PARTS = M.parts.filter(p => !p.hidden);
  // your generated image if present (assets/img/v2/<name>.webp), otherwise today's cutout
  const art = (name, fb, alt = '') => `<img src="${IMG}v2/${name}.webp" data-fb="${IMG}${fb}" onload="if(this.src.indexOf('/v2/')>-1)this.classList.add('is-photo')" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb=''}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  // a round "+" (rows, tiles) or a labelled pill (features, cards)
  const add = (n, p, o = {}) => `<button type="button" class="${o.pill ? 'pill pill--ink add-pill' : 'add'}" data-add="${esc(n)}" data-price="${p}"${o.hook ? ` data-hook="${o.hook}"` : ''} aria-label="Add ${esc(n)} to your order">${o.pill ? `${PLUS}<span>${o.label || 'Add to order'}</span>` : PLUS}</button>`;

  const row = (it, sec) => `<li class="mrow"><span class="mrow__n">${esc(it.n)}</span><i aria-hidden="true"></i><b class="mrow__p">${money(it.p)}</b>${add(it.n, it.p, { hook: it.hook })}${it.d ? `<span class="mrow__d">${esc(it.d)}</span>` : ''}</li>`;
  const pick = p => p ? `<div class="mpick ticket ticket--sky"><b>${esc(p.label)}</b><ul>${p.opts.map(([n, x]) => `<li>${esc(n)}${x ? ` <em>${/^\d/.test(x) ? '+$' + x : esc(x)}</em>` : ''}</li>`).join('')}</ul></div>` : '';
  const addons = a => a ? `<div class="maddons">${a.map(([n, p]) => `<span>${esc(n)} <b>+$${p}</b>${add(n, p)}</span>`).join('')}</div>` : '';

  const block = (s, i) => {
    switch (s.kind) {
      case 'pizza': return pizza(s);
      case 'wings': return wings(s);
      case 'feature-cards': return creations(s);
      case 'hero-item': return heroItem(s);
      case 'sweets': return sweets(s);
      case 'icecream': return icecream(s);
      case 'bar': return bar(s);
    }
    if (s.feature) {
      const it = s.items[0];
      return `<article class="mfeature reveal" id="${s.id}">
        <div class="mfeature__art mblock__art">${art(s.img, s.fb, it.n)}</div>
        <div class="mfeature__copy"><span class="tag">${esc(s.title)}</span><h3 class="h2">${esc(it.n)}</h3><p>${esc(it.d || '')}</p><b class="mfeature__p">${money(it.p)}</b>${add(it.n, it.p, { pill: true })}</div>
      </article>${s.id === 'oj' ? '<div class="mojv reveal"><h3 class="h3">How to squeeze it yourself</h3><div data-ojv></div></div>' : ''}`;
    }
    return `<article class="mblock${i % 2 ? ' mblock--flip' : ''}${s.compact ? ' mblock--compact' : ''} reveal" id="${s.id}">
      <div class="mblock__art">${art(s.img, s.fb, s.title)}</div>
      <div class="mblock__body">
        <h3 class="h2">${esc(s.title)}</h3>
        ${s.note ? `<p class="mblock__note">${esc(s.note)}</p>` : ''}
        <ul class="mlist">${s.items.map(it => row(it, s)).join('')}</ul>
        ${addons(s.addons)}${pick(s.pick)}
      </div>
    </article>`;
  };

  function pizza(s) {
    const items = s.items.map((it, i) => i === 0 ? { ...it, hook: 'pizza' } : it);
    return `<article class="mblock mpizza reveal" id="${s.id}">
      <div class="mblock__art">${art(s.img, s.fb, '12-inch pizza')}</div>
      <div class="mblock__body">
        <h3 class="h2">${esc(s.title)}</h3>
        <p class="mblock__note">Every topping, no extra charge. Pick a crust and toppings first, then add the pizza and your choices go with it.</p>
        <div class="crusts" role="radiogroup" aria-label="Crust">
          ${s.crusts.map((c, i) => `<button type="button" class="crust ticket ${i ? 'ticket--sage' : 'ticket--honey'}" role="radio" aria-checked="${!i}" data-crust="${i}"><b>${c.n}</b><span>${c.d}<br>${c.cal} cal per slice</span></button>`).join('')}
        </div>
        <div class="tops" aria-label="Toppings">${s.toppings.map(([n, o, t], i) => `<button type="button" class="top" aria-pressed="false" data-top="${i}">${esc(n)}<em>${o}/${t}</em></button>`).join('')}</div>
        <label class="dbl"><input type="checkbox" data-dbl> Double cheese <em>+$2.19</em></label>
        <p class="slice" aria-live="polite"><b data-cal>230</b> cal per slice · <span data-slices>8 slices</span></p>
        <ul class="mlist">${items.map(it => row(it, s)).join('')}</ul>
      </div>
    </article>`;
  }

  function wings(s) {
    return `<article class="mwings reveal" id="${s.id}">
      <div class="mwings__head"><h3 class="h2">${esc(s.title)}</h3><p class="mblock__note">Pick a sauce, then add a size. Hover or tap a sauce to read the heat.</p></div>
      <div class="mwings__grid">
        <div class="mwings__sizes">${s.sizes.map(([n, pc, p], i) => `<div class="ticket ${['ticket--sky', 'ticket--sage', 'ticket--honey'][i]}"><b>$${p}</b><span>${n}<br><em>${pc}</em></span>${add(`Big Party Wings, ${n} (${pc})`, p, { hook: 'wings' })}</div>`).join('')}
          <div class="mwings__art mblock__art">${art(s.img, s.fb, 'A pile of sauced party wings')}</div>
        </div>
        <div class="heat">
          <div class="heat__bar" aria-hidden="true"><i data-heat-fill></i></div>
          <p class="heat__read" aria-live="polite"><b data-heat-name>${esc(s.sauces[0])}</b> <span data-heat-lvl>Heat 1 of ${s.sauces.length}</span></p>
          <div class="heat__list">${s.sauces.map((n, i) => `<button type="button" class="sauce" style="--h:${i / (s.sauces.length - 1)}" data-sauce="${i}">${esc(n)}</button>`).join('')}</div>
        </div>
      </div>
    </article>`;
  }

  function creations(s) {
    return `<div class="mcards" id="${s.id}">${s.items.map(it => `
      <article class="mcard reveal">
        <div class="card__img">${art(it.img, it.fb, it.n)}</div>
        <div class="mcard__top"><h3>${esc(it.n)}</h3><b>${money(it.p)}</b></div>
        <p>${esc(it.d)}</p>
        ${add(it.n, it.p, { pill: true })}
      </article>`).join('')}</div>`;
  }

  function heroItem(s) {
    const it = s.items[0];
    return `<article class="mstar reveal" id="${s.id}">
      <div class="mstar__copy"><span class="tag">House favorite</span><h3 class="h1x"><span class="line">The garbage</span><span class="line">burger.</span></h3><p>${esc(it.d)}</p>${add(it.n, it.p, { pill: true })}</div>
      <div class="mstar__art">${art(s.img, s.fb, 'The Garbage Burger')}<span class="mstar__seal"><b>${money(it.p)}</b><span>with fries</span></span></div>
    </article>`;
  }

  function sweets(s) {
    const kind = n => /cobbler/i.test(n) ? 'Cobbler' : /pie/i.test(n) ? 'Pie' : 'Cake';
    return `<article class="msweets reveal" id="${s.id}">
      <div class="msweets__head"><span class="medal medal--honey" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg></span><h3 class="h2">${esc(s.title)}</h3><p class="mblock__note">From the pastry case, by the slice or the bowl.</p></div>
      <div class="msweets__grid">${s.items.map(it => `<div class="sweet"><span>${kind(it.n)}</span><h4>${esc(it.n)}</h4><b>${money(it.p)}</b>${add(it.n, it.p)}</div>`).join('')}</div>
      <div class="msweets__art mblock__art">${art(s.img, s.fb, 'Pastries')}</div>
    </article>`;
  }

  function icecream(s) {
    return `<article class="mice reveal" id="${s.id}">
      <div class="mice__art mblock__art">${art(s.img, s.fb, 'A hand-dipped ice cream cone')}</div>
      <div class="mice__body">
        <h3 class="h2">Build a cone.</h3>
        <p class="mblock__note">${esc(s.note)}</p>
        <div class="mice__group"><span class="mice__k">1 · Pick a cone</span><div class="mice__cones">${s.cones.map((c, i) => `<div class="ticket ${i ? 'ticket--honey' : 'ticket--sky'} mice__cone"><svg viewBox="0 0 40 56" aria-hidden="true" style="--k:${i ? 1.2 : .9}"><circle cx="20" cy="15" r="11" fill="#f2a4ae"/><path d="M9 21h22L20 52z" fill="#e8a64f"/></svg><span><b>${esc(c.n)}</b><em>${esc(c.d)}</em></span></div>`).join('')}</div></div>
        <div class="mice__group"><span class="mice__k">2 · Pick your scoops</span><div class="mice__scoops">${s.scoops.map((n, i) => `<span class="mice__scoop"><i style="--n:${i + 1}"></i>${esc(n)}</span>`).join('')}</div></div>
        <p class="mice__hint">Prices at the counter.</p>
      </div>
    </article>`;
  }

  function bar(s) {
    return `<article class="mbar reveal" id="${s.id}">
      <div class="mbar__head"><h3 class="h2">What’s pouring.</h3><p class="mblock__note">${esc(s.note)}</p></div>
      <div class="mbar__grid">${s.groups.map(g => `<div class="mbar__card"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#${g.ico}"/></svg><h4>${esc(g.n)}</h4><p>${esc(g.d)}</p><ul>${g.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
        <figure class="mbar__art">${art(s.img, s.fb, 'Illustration of a pint, a wine bottle and a glass of red wine')}</figure></div>
    </article>`;
  }

  /* ---------- render ---------- */
  const root = $('#menu-root');
  root.innerHTML = PARTS.map(part => {
    const secs = M.sections.filter(s => s.part === part.id);
    let k = 0;
    return `<section class="mpart mpart--${part.id}" id="${part.id}" aria-labelledby="${part.id}-h">
      <div class="wrap">
        <header class="mpart__head"><span class="tag reveal">${esc(part.label)}</span><h2 id="${part.id}-h" class="h1x split center">${esc(part.title)}.</h2><p class="lede center reveal">${esc(part.note)}</p>
          <nav class="mpart__index reveal" aria-label="${esc(part.title)} sections">${secs.map(s => `<a href="#${s.id}">${esc(s.title)}</a>`).join('')}</nav>
        </header>
        ${secs.map(s => block(s, s.kind || s.feature ? 0 : k++)).join('')}
      </div>
    </section>`;
  }).join('');
  $('[data-advisory]').textContent = M.advisory;

  /* ---------- tabs: part bar + section chips for the part you're in ---------- */
  const tabs = $('[data-tabs]'), ink = $('.mtabs__ink'), subs = $('[data-subs]');
  tabs.insertAdjacentHTML('beforeend', PARTS.map(p => `<a href="#${p.id}" data-tab="${p.id}"><span class="mtabs__full">${esc(p.label)}</span><span class="mtabs__short">${SHORT[p.id] || esc(p.label)}</span></a>`).join(''));
  const links = $$('a[data-tab]', tabs);
  let curPart = '';
  const fillSubs = id => {
    if (!subs || id === curPart) return; curPart = id;
    subs.innerHTML = M.sections.filter(s => s.part === id).map(s => `<a href="#${s.id}" data-sub="${s.id}">${esc(s.title)}</a>`).join('');
  };
  const setInk = a => { if (!a) return; ink.style.width = a.offsetWidth + 'px'; ink.style.transform = `translateX(${a.offsetLeft}px)`; links.forEach(l => l.toggleAttribute('aria-current', l === a)); fillSubs(a.dataset.tab); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setInk(links.find(l => l.dataset.tab === e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.mpart').forEach(s => io.observe(s));
  // highlight the section chip you are reading
  const secIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || !subs) return;
    const a = subs.querySelector(`[data-sub="${e.target.id}"]`); if (!a) return;
    $$('a', subs).forEach(x => x.toggleAttribute('aria-current', x === a));
    subs.scrollTo({ left: a.offsetLeft - subs.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
  }), { rootMargin: '-40% 0px -55% 0px' });
  M.sections.forEach(s => { const el = document.getElementById(s.id); if (el) secIO.observe(el); });
  requestAnimationFrame(() => setInk(links[0]));
  addEventListener('resize', () => setInk($('a[aria-current]', tabs)));
  // sticky art sits just under the header + menu bar, whatever their real height
  const navEl = $('.nav'), barEl = $('.mtabs');
  const setStick = () => document.documentElement.style.setProperty('--stick', (navEl ? navEl.offsetHeight : 80) + (barEl ? barEl.offsetHeight : 0) + 18 + 'px');
  setStick(); addEventListener('resize', setStick); new ResizeObserver(setStick).observe(barEl || document.body);

  /* ---------- pizza calories (and what gets added to the order) ---------- */
  const pz = M.sections.find(s => s.kind === 'pizza'), pEl = $('.mpizza');
  if (pz && pEl) {
    let crust = 0; const on = new Set();
    const calc = () => {
      const base = pz.crusts[crust].cal, addc = [...on].reduce((a, i) => a + pz.toppings[i][1 + crust], 0), dbl = $('[data-dbl]', pEl).checked ? (crust ? 30 : 60) : 0;
      $('[data-cal]', pEl).textContent = base + addc + dbl; $('[data-slices]', pEl).textContent = crust ? '16 slices' : '8 slices';
    };
    pEl.addEventListener('click', e => {
      const c = e.target.closest('[data-crust]'), t = e.target.closest('[data-top]');
      if (c) { crust = +c.dataset.crust; $$('[data-crust]', pEl).forEach(b => b.setAttribute('aria-checked', b === c)); calc(); }
      if (t) { const i = +t.dataset.top; on.has(i) ? on.delete(i) : on.add(i); t.setAttribute('aria-pressed', on.has(i)); calc(); }
    });
    $('[data-dbl]', pEl).addEventListener('change', calc);
    window.__orderHooks = window.__orderHooks || {};
    window.__orderHooks.pizza = (name, price) => {
      const tops = [...on].map(i => pz.toppings[i][0]);
      const dbl = $('[data-dbl]', pEl).checked;
      const n = `12" Pizza, ${pz.crusts[crust].n.toLowerCase()} crust${tops.length ? ' · ' + tops.join(', ') : ' · cheese'}${dbl ? ' · double cheese' : ''}`;
      return { name: n, price: (+price + (dbl ? 2.19 : 0)).toFixed(2) };
    };
  }

  /* ---------- wing heat meter (the chosen sauce goes with the order) ---------- */
  const wEl = $('.mwings'), ws = M.sections.find(s => s.kind === 'wings');
  if (wEl && ws) {
    const n = ws.sauces.length, fill = $('[data-heat-fill]', wEl);
    let sauce = 0;
    const set = (i, choose) => { if (choose) sauce = i; fill.style.setProperty('--p', (i + 1) / n); $('[data-heat-name]', wEl).textContent = ws.sauces[i]; $('[data-heat-lvl]', wEl).textContent = `Heat ${i + 1} of ${n}`; $$('.sauce', wEl).forEach((b, j) => b.toggleAttribute('aria-current', j === sauce)); };
    $$('.sauce', wEl).forEach(b => {
      b.addEventListener('mouseenter', () => set(+b.dataset.sauce));            // preview the heat
      b.addEventListener('mouseleave', () => set(sauce));                       // back to your pick
      b.addEventListener('click', () => set(+b.dataset.sauce, true));           // choose it
      b.addEventListener('focus', () => set(+b.dataset.sauce, true));
    });
    set(0, true);
    window.__orderHooks = window.__orderHooks || {};
    window.__orderHooks.wings = (name, price) => ({ name: `${name} · ${ws.sauces[sauce]}`, price });
  }
})();
