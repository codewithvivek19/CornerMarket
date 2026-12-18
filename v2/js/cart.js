/* Added items list + bottom dock (every page, every breakpoint).
   - Any element with data-add="Name" data-price="6.75" adds to the list
     (data-hook="pizza|wings" lets the menu page attach the chosen crust/toppings/sauce).
   - The list lives in this browser only (localStorage), so it survives page changes.
   - No direct online ordering: orders are placed on Uber Eats (UBER), or by phone or text. */
(() => {
  const TEL = '+12765794440', PHONE = '+1 276-579-4440', KEY = 'corner-order-v1';
  const UBER = 'https://www.order.store/store/corner-market-and-cafe/MAm30TLEQGOZM6IqsNmPCQ';
  const uberBtn = `<a class="pill pill--ink" href="${UBER}" target="_blank" rel="noopener">Order on Uber Eats ↗</a>`;
  const onMenu = /menu\.html$/.test(location.pathname);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const fmt = n => '$' + n.toFixed(2);
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY) || '[]').filter(i => i && i.n && i.q > 0); } catch (e) { items = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} };
  const count = () => items.reduce((a, i) => a + i.q, 0);
  const total = () => items.reduce((a, i) => a + i.q * i.p, 0);

  const I = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2zM9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  };

  /* ---------- dock ---------- */
  document.body.insertAdjacentHTML('beforeend', `
    <nav class="dock" aria-label="Menu, added items and call">
      ${onMenu
        ? `<a class="dock__btn dock__btn--menu" href="#menu-root">${I.menu}<span>Sections</span></a>`
        : `<a class="dock__btn dock__btn--menu" href="menu.html">${I.menu}<span>See the menu</span></a>`}
      <button class="dock__btn dock__btn--order" type="button" aria-haspopup="dialog" aria-controls="osheet">${I.bag}<span class="dock__lbl">Added items</span><b class="dock__count" aria-hidden="true">0</b><span class="dock__total"></span></button>
      <a class="dock__btn dock__btn--call" href="tel:${TEL}">${I.call}<span>Call</span></a>
    </nav>
    <div class="otoast" role="status" aria-live="polite"></div>
    <dialog class="osheet" id="osheet" aria-labelledby="osheet-h">
      <div class="osheet__in">
        <header class="osheet__head"><h2 id="osheet-h">Added items</h2><button class="osheet__x" type="button" aria-label="Close">${I.x}</button></header>
        <div class="osheet__body"></div>
        <footer class="osheet__foot"></footer>
      </div>
    </dialog>`);
  const dock = document.querySelector('.dock'), sheet = document.getElementById('osheet');
  const body = sheet.querySelector('.osheet__body'), foot = sheet.querySelector('.osheet__foot'), toast = document.querySelector('.otoast');
  if (onMenu) dock.querySelector('.dock__btn--menu').addEventListener('click', e => {
    e.preventDefault(); const t = document.getElementById('menu-root');
    (window.__lenis ? window.__lenis.scrollTo(t, { offset: -60 }) : scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: 'smooth' }));
  });

  const orderText = () => `Hi Corner Market & Café, I’d like to order:\n${items.map(i => `${i.q} × ${i.n} (${fmt(i.q * i.p)})`).join('\n')}\nTotal before tax: ${fmt(total())}\nName:\nPickup time:`;

  const render = () => {
    const n = count();
    dock.classList.toggle('has-items', n > 0);
    dock.querySelector('.dock__count').textContent = n;
    dock.querySelector('.dock__total').textContent = n ? fmt(total()) : '';
    dock.querySelector('.dock__btn--order').setAttribute('aria-label', n ? `Added items, ${n} item${n > 1 ? 's' : ''}, ${fmt(total())}` : 'Added items, empty');
    if (!n) {
      body.innerHTML = `<div class="osheet__empty"><b>Nothing here yet.</b><p>Tap the <span class="osheet__plus">+</span> next to anything on the menu and it lands here. Ready to order? Place it on Uber Eats or call the café.</p>${uberBtn}${onMenu ? '' : '<a class="pill" href="menu.html">Open the menu</a>'}</div>`;
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = `<ul class="olist">${items.map((i, k) => `
      <li class="oitem"><div class="oitem__n"><b>${esc(i.n)}</b><span>${fmt(i.p)} each</span></div>
        <div class="oitem__q"><button type="button" data-dec="${k}" aria-label="One fewer ${esc(i.n)}">−</button><output aria-live="polite">${i.q}</output><button type="button" data-inc="${k}" aria-label="One more ${esc(i.n)}">+</button></div>
        <b class="oitem__t">${fmt(i.q * i.p)}</b></li>`).join('')}</ul>`;
    const sms = `sms:${TEL}?&body=${encodeURIComponent(orderText())}`;
    foot.innerHTML = `
      <div class="osum"><span>${n} item${n > 1 ? 's' : ''}</span><b>${fmt(total())}</b></div>
      <p class="onote">Your list doesn’t carry over, so add the items again on Uber Eats. Prices there may differ.</p>
      <div class="oacts">
        ${uberBtn}
        <a class="pill" href="tel:${TEL}">${I.call} Call the café</a>
        <a class="pill pill--paper" href="${sms}">Text the list</a>
        <div class="olinks"><button class="olink" type="button" data-copy>Copy list</button><button class="olink" type="button" data-clear>Clear list</button></div>
      </div>`;
  };

  const show = msg => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(show.t); show.t = setTimeout(() => toast.classList.remove('on'), 2200); };
  const bump = () => { const b = dock.querySelector('.dock__btn--order'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };

  const addItem = (name, price) => {
    const p = parseFloat(price); if (!name || !(p >= 0)) return;
    const f = items.find(i => i.n === name);
    if (f) f.q += 1; else items.push({ n: name, p, q: 1 });
    save(); render(); bump();
    show(`Added ${name} · ${count()} added items`);
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault();
    let name = b.dataset.add, price = b.dataset.price;
    const hook = b.dataset.hook && window.__orderHooks && window.__orderHooks[b.dataset.hook];
    if (hook) ({ name, price } = hook(name, price));
    addItem(name, price);
    b.classList.add('is-added'); setTimeout(() => b.classList.remove('is-added'), 700);
  });

  dock.querySelector('.dock__btn--order').addEventListener('click', () => { render(); sheet.showModal ? sheet.showModal() : sheet.setAttribute('open', ''); document.documentElement.classList.add('sheet-open'); });
  const close = () => { sheet.close ? sheet.close() : sheet.removeAttribute('open'); };
  sheet.addEventListener('close', () => document.documentElement.classList.remove('sheet-open'));
  sheet.querySelector('.osheet__x').addEventListener('click', close);
  sheet.addEventListener('click', e => {
    if (e.target === sheet) return close(); // backdrop
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (inc) { items[+inc.dataset.inc].q++; save(); render(); }
    if (dec) { const k = +dec.dataset.dec; items[k].q--; if (items[k].q <= 0) items.splice(k, 1); save(); render(); }
    if (e.target.closest('[data-clear]')) { items = []; save(); render(); }
    if (e.target.closest('[data-copy]')) {
      const t = orderText();
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => show('List copied. Paste it into a text or email.'), () => show('Copy didn’t work here. Call ' + PHONE + ' instead.'));
    }
  });
  addEventListener('storage', e => { if (e.key === KEY) { try { items = JSON.parse(e.newValue || '[]'); } catch (x) { items = []; } render(); } });
  render();
})();
