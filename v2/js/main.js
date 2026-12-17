/* Corner × Stillgrove — page behaviour: smooth scroll, header, reveals,
   marquees, cards, accordion, illustrated map. WebGL lives in gl.js. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const C = window.CORNER;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  document.documentElement.classList.add('js');

  /* ---------- menu cards ---------- */
  const cards = $('[data-cards]');
  if (cards) cards.innerHTML = C.menu.map(m => `
    <article class="card reveal">
      <div class="card__img"><img src="${C.img}v2/${m.v2}.webp" data-fb="${C.img}${m.img}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';this.classList.add('is-cut')}" alt="${m.n}" loading="lazy" decoding="async"></div>
      <h3>${m.n}</h3>
      <p>${m.d}</p>
      <div class="card__foot"><b>${m.p}</b><button type="button" class="pill pill--ink add-pill" data-add="${m.n}" data-price="${m.p.replace('$', '')}" aria-label="Add ${m.n} to your order"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>Add to order</span></button></div>
    </article>`).join('');

  /* ---------- FAQ accordion (first open, like the template) ---------- */
  const acc = $('[data-acc]');
  if (acc) {
    acc.innerHTML = C.faq.map((f, i) => `
      <div class="acc__item reveal${i === 0 ? ' open' : ''}">
        <h3><button class="acc__q" type="button" aria-expanded="${i === 0}" aria-controls="acc-${i}" id="accq-${i}">${f.q}<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus"/></svg></button></h3>
        <div class="acc__a" id="acc-${i}" role="region" aria-labelledby="accq-${i}"><div><p>${f.a}</p></div></div>
      </div>`).join('');
    acc.addEventListener('click', e => {
      const b = e.target.closest('.acc__q'); if (!b) return;
      const item = b.closest('.acc__item'), open = !item.classList.contains('open');
      $$('.acc__item', acc).forEach(x => { x.classList.remove('open'); $('.acc__q', x).setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  }

  /* ---------- illustrated map (Mouth of Wilson, not to scale) ---------- */
  const map = $('[data-map]');
  if (map) {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const fields = [];
    for (let i = 0; i < 46; i++) {
      const x = rnd() * 1240 - 20, y = rnd() * 660 - 20, w = 36 + rnd() * 46, h = 26 + rnd() * 34, r = (rnd() - .5) * 30;
      fields.push(`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" rx="4" transform="rotate(${r.toFixed(1)} ${(x + w / 2).toFixed(0)} ${(y + h / 2).toFixed(0)})" fill="${rnd() > .5 ? '#bccaa8' : '#f1ecdc'}"/>`);
    }
    map.innerHTML = `
      <g opacity=".95">${fields.join('')}</g>
      <path d="M-20 520 C 120 470, 220 540, 330 470 S 470 300, 560 330 S 760 470, 880 420 S 1080 250, 1240 300" fill="none" stroke="#bfdcea" stroke-width="56" stroke-linecap="round"/>
      <path d="M-20 520 C 120 470, 220 540, 330 470 S 470 300, 560 330 S 760 470, 880 420 S 1080 250, 1240 300" fill="none" stroke="#d4e6ef" stroke-width="40" stroke-linecap="round"/>
      <g fill="none" stroke="#fbf8f1" stroke-linecap="round">
        <path d="M-20 230 C 200 220, 330 260, 420 240 S 700 150, 1240 170" stroke-width="22"/>
        <path d="M300 -20 C 360 120, 400 190, 420 240 S 520 460, 600 640" stroke-width="22"/>
        <path d="M420 240 C 520 300, 640 260, 760 300 S 960 520, 1100 640" stroke-width="12"/>
        <path d="M120 -20 C 160 120, 120 300, 200 640" stroke-width="10"/>
        <path d="M-20 390 C 200 380, 360 420, 520 400" stroke-width="9"/>
        <path d="M640 -20 C 660 100, 700 140, 720 330" stroke-width="9"/>
      </g>
      <g font-family="DM Sans, sans-serif" font-size="15" font-weight="600" fill="#52675b">
        <text x="470" y="148" transform="rotate(-6 470 148)">Troutdale Hwy</text>
        <text x="40" y="214">US-58</text>
        <text x="640" y="380" transform="rotate(14 640 380)" fill="#5c8aa3">New River</text>
      </g>`;
  }

  /* ---------- Google map + store card (Home, Find us) ---------- */
  $$('[data-gmap]').forEach(m => {
    const q = encodeURIComponent('Corner Market and Cafe, 4013 Troutdale Hwy, Mouth of Wilson, VA 24363');
    m.innerHTML = `
      <iframe class="map__frame" title="Google Map: Corner Market & Café, 4013 Troutdale Hwy, Mouth of Wilson, VA" src="https://maps.google.com/maps?q=${q}&t=m&z=${innerWidth < 810 ? 16 : 17}&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <div class="store store--g">
        <span class="store__kicker"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-pin"/></svg>Visit the Corner Market &amp; Café</span>
        <h3>Corner Market &amp; Café</h3>
        <p>4013 Troutdale Hwy<br>Mouth of Wilson, VA 24363</p>
        <p class="store__hk">Café &amp; store hours</p><ul class="store__hours"><li><span>Weekdays</span><b>6 am – 10 pm</b></li><li><span>Sunday</span><b>6 am – 4 pm</b></li><li><span>Fuel pumps</span><b>24 hours</b></li></ul>
        <div class="store__btns">
          <a class="pill pill--ink" href="${C.tel}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-phone"/></svg>Call now</a>
          <a class="pill" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">Get directions</a>
        </div>
        <a class="store__open" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">See photos &amp; reviews on Google Maps ↗</a>
      </div>`;
  });

  /* ---------- ice cream cone builder: real photos, a scooper drops each change ---------- */
  $$('[data-cone]').forEach(box => {
    let size = 'small', n = 2, busy = null;
    const read = $('[data-cone-read]', box), imgs = $$('[data-cone-img]', box), scoop = $('[data-scooper]', box);
    const src = (s, k) => `../assets/img/v2/cone-${s}-${k}.webp`;
    ['small', 'big'].forEach(s => [1, 2, 3].forEach(k => { const i = new Image(); i.src = src(s, k); }));
    const sync = () => {
      read.textContent = `${size === 'big' ? 'Big' : 'Small'} cone, ${n} scoop${n > 1 ? 's' : ''}`;
      $$('[data-cone-size]', box).forEach(b => b.setAttribute('aria-checked', b.dataset.coneSize === size));
      $$('[data-scoops]', box).forEach(b => b.setAttribute('aria-checked', +b.dataset.scoops === n));
    };
    const show = () => {
      const cur = imgs.find(i => i.classList.contains('is-on')), nxt = imgs.find(i => i !== cur);
      const want = src(size, n);
      if (cur.getAttribute('src') === want) return;
      scoop.classList.remove('dip'); void scoop.offsetWidth; scoop.classList.add('dip');
      clearTimeout(busy);
      busy = setTimeout(() => {
        nxt.onload = () => { nxt.classList.add('is-on'); cur.classList.remove('is-on'); };
        nxt.src = want;
        if (nxt.complete && nxt.naturalWidth) nxt.onload();
      }, 380);
    };
    box.addEventListener('click', e => {
      const a = e.target.closest('[data-cone-size]'), b = e.target.closest('[data-scoops]');
      if (a) size = a.dataset.coneSize; if (b) n = +b.dataset.scoops;
      if (a || b) { sync(); show(); }
    });
    sync();
  });

  /* ---------- header + drawer ---------- */
  const nav = $('.nav'), burger = $('.nav__burger'), drawer = $('#drawer');
  const setScrolled = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', setScrolled, { passive: true }); setScrolled();
  burger?.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.hidden = !open;
  });
  drawer?.addEventListener('click', e => { if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); drawer.hidden = true; } });
  $$('[data-year]').forEach(n => n.textContent = new Date().getFullYear());
  // footer stub: live time on Troutdale Hwy (America/New_York) and a line for the hour
  const tEl = $('[data-local-time]'), mEl = $('[data-local-mood]');
  const tick = () => {
    const now = new Date();
    if (tEl) tEl.textContent = now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).toLowerCase();
    const h = +now.toLocaleString('en-US', { timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23' });
    if (mEl) mEl.textContent = h < 6 ? 'The pumps are open 24 hours.' : h < 11 ? 'Biscuits and gravy weather.' : h < 15 ? 'Lunch on the flat-top.' : h < 19 ? 'A cone for the road?' : 'The pumps are open all night.';
  };
  tick(); setInterval(tick, 30000);

  /* ---------- forms (Web3Forms-ready) ---------- */
  $$('[data-form]').forEach(box => {
    const form = $('form', box); if (!form) return;
    const done = $('.form-done', box), err = $('.form-err', box), btn = $('button[type="submit"]', form);
    const finish = (key, name) => { done.textContent = (done.dataset[key] || '').replace('{name}', name); form.hidden = true; done.hidden = false; done.focus(); };
    form.addEventListener('submit', async e => {
      e.preventDefault(); err.hidden = true;
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      if (fd.get('botcheck')) return;
      const name = String(fd.get('name') || 'friend').trim().split(' ')[0] || 'friend';
      const cfg = C.forms || {};
      if (!cfg.endpoint) return finish('off', name);
      const body = new FormData();
      for (const [k, v] of fd.entries()) if (k !== 'botcheck') body.append(k, v);
      body.append('subject', 'Corner Market & Café: ' + (box.dataset.form || 'Website form'));
      body.append('from_name', 'Corner Market & Café website');
      if (cfg.accessKey) body.append('access_key', cfg.accessKey);
      const label = btn.textContent; btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
        const r = await fetch(cfg.endpoint, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: ctl.signal });
        clearTimeout(to);
        if (!r.ok) throw new Error(r.status);
        finish('ok', name);
      } catch (x) {
        err.textContent = 'That didn’t go through. Please try again, or call +1 276-579-4440.'; err.hidden = false;
      } finally { btn.disabled = false; btn.textContent = label; }
    });
  });

  /* ---------- motion ---------- */
  const start = () => {
    const G = window.gsap; if (!G) { $$('.reveal').forEach(n => n.style.cssText = 'opacity:1;transform:none;filter:none'); return; }
    gsap.registerPlugin(ScrollTrigger); window.SplitText && gsap.registerPlugin(SplitText);

    let lenis = null;
    if (!reduce && fine && window.Lenis) {
      lenis = new Lenis({ lerp: .11 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70 }); } }));
    }
    window.__lenis = lenis;

    if (reduce) { $$('.reveal').forEach(n => n.style.cssText = 'opacity:1;transform:none;filter:none'); return; }

    // Framer-style appear: fade + rise + de-blur
    // IntersectionObserver: robust to late layout shifts and jump-scrolls
    let queue = [], qt = 0;
    const flush = () => { gsap.to(queue, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'expo.out', stagger: .08 }); queue = []; qt = 0; };
    const rio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; rio.unobserve(e.target); queue.push(e.target); qt = qt || requestAnimationFrame(flush); }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(n => rio.observe(n));
    new ResizeObserver(() => { clearTimeout(window.__rf); window.__rf = setTimeout(() => ScrollTrigger.refresh(), 200); }).observe(document.body);

    // display headlines rise line by line
    $$('.split').forEach(h => {
      const lines = $$('.line', h).length ? $$('.line', h) : [h];
      lines.forEach(l => { l.innerHTML = `<span class="li">${l.innerHTML}</span>`; });
      const inner = $$('.li', h); inner.forEach(i => i.style.display = 'inline-block');
      gsap.from(inner, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: .09, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });

    const has = sel => !!document.querySelector(sel);
    // hero headline on load
    const hl = $$('.hero__h .line');
    hl.forEach(l => { l.style.overflow = 'clip'; l.style.overflowClipMargin = '.14em'; l.innerHTML = `<span style="display:inline-block">${l.innerHTML}</span>`; });
    gsap.from($$('.hero__h .line > span'), { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .1 });
    has('.hero__label') && gsap.from('.hero__label', { scale: 0, rotate: -40, duration: 1, ease: 'back.out(1.6)', delay: .9 });
    has('.hero__seal') && gsap.from('.hero__seal', { scale: 0, duration: 1, ease: 'back.out(1.6)', delay: 1.05 });
    has('.hero__sub') && gsap.from('.hero__sub', { opacity: 0, y: 20, duration: 1, ease: 'expo.out', delay: .8 });
    has('.mhero__label') && gsap.from('.mhero__label', { scale: 0, rotate: -40, duration: 1, ease: 'back.out(1.6)', delay: .9 });
    // hero stickers drift with scroll
    has('.hero') && gsap.to('.hero__label', { y: -60, rotate: -16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } });
    has('.hero') && gsap.to('.hero__seal', { y: -100, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } });

    // flat tape marquees, nudged by scroll velocity
    $$('[data-marquee]').forEach(tr => {
      tr.innerHTML += tr.innerHTML;
      const dir = +(tr.dataset.dir || 1);
      const tw = gsap.fromTo(tr, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: 32, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ trigger: tr, start: 'top bottom', end: 'bottom top', onUpdate: s => { const v = Math.min(Math.abs(s.getVelocity()) / 500, 5); gsap.to(tw, { timeScale: 1 + v, duration: .2, overwrite: true }); gsap.to(tw, { timeScale: 1, duration: 1.2, delay: .2 }); } });
    });

    // stamps, quote circles and stickers float
    $$('.stamp, .qs, .seal-sm').forEach((n, i) => gsap.to(n, { y: i % 2 ? 10 : -10, rotate: i % 2 ? 8 : -8, duration: 2.6 + (i % 3) * .5, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    if (has('.story__board')) {
    gsap.from('.paper', { rotate: 4, y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.story__board', start: 'top 80%', once: true } });
    gsap.from('.note', { rotate: -10, y: 80, opacity: 0, duration: 1.3, ease: 'expo.out', delay: .15, scrollTrigger: { trigger: '.story__board', start: 'top 80%', once: true } });
    gsap.from('.story__card', { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.story__photo', start: 'top 80%', once: true } });
    gsap.fromTo('.story__photo > img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.story__photo', start: 'top bottom', end: 'bottom top', scrub: true } });
    }
    has('.tickets') && gsap.from('.tickets .ticket', { x: -40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.tickets', start: 'top 85%', once: true } });
    const ctaSel = has('.cta') ? '.cta' : '.mcta';
    has('.psticker--a') && gsap.from('.psticker--a', { rotate: -40, scale: .4, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', scrollTrigger: { trigger: ctaSel, start: 'top 70%', once: true } });
    has('.psticker--b') && gsap.from('.psticker--b', { rotate: 40, scale: .4, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', delay: .1, scrollTrigger: { trigger: ctaSel, start: 'top 70%', once: true } });
    has('.map') && gsap.from('.map__pin', { y: -120, opacity: 0, duration: 1.1, ease: 'bounce.out', scrollTrigger: { trigger: '.map', start: 'top 75%', once: true } });

    // count-up
    $$('[data-count]').forEach(n => {
      const o = { v: 0 }, to = +n.dataset.count, suf = n.dataset.suffix || '';
      gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: n, start: 'top 85%', once: true }, onUpdate: () => n.textContent = Math.round(o.v) + suf });
    });

    // fuel gauges sweep, Inn checklist ticks
    $$('.pump').forEach((p, i) => {
      const f = $('.gauge__fill', p), n = $('.gauge__needle', p); if (!f) return;
      const L = f.getTotalLength(); f.style.strokeDasharray = L; f.style.strokeDashoffset = L;
      const to = [.72, .9, .6][i % 3];
      gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 85%', once: true } })
        .to(f, { strokeDashoffset: L * (1 - to), duration: 1.4, ease: 'power3.out' }, .2)
        .fromTo(n, { rotation: -90, svgOrigin: '60 64' }, { rotation: -90 + 180 * to, svgOrigin: '60 64', duration: 1.4, ease: 'back.out(1.4)' }, .2);
    });
    $$('.todo2 li.done').forEach((li, i) => { li.classList.remove('done'); ScrollTrigger.create({ trigger: li, start: 'top 85%', once: true, onEnter: () => setTimeout(() => li.classList.add('done'), 400 + i * 450) }); });

    // footer word rises
    gsap.from('.foot__word', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.foot__word', start: 'top 95%', once: true } });

    addEventListener('load', () => ScrollTrigger.refresh());

    // magnetic pills (desktop pointers only). No 3D tilt: the photos are 2D and should stay flat.
    if (fine) {
      $$('.pill').forEach(b => {
        const qx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), qy = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
        b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .25); qy((e.clientY - r.top - r.height / 2) * .35); });
        b.addEventListener('pointerleave', () => { qx(0); qy(0); });
      });
    }
    // gentle scroll parallax inside photos
    $$('.moment__img img, .numbers__ph img, .words__photo img').forEach(img => gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  };
  if (document.readyState !== 'loading') start(); else addEventListener('DOMContentLoaded', start);
})();
