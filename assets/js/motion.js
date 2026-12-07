/* Motion + interactions. GSAP 3.13 (ScrollTrigger, SplitText, DrawSVG) + Lenis.
   Content is visible by default; motion is layered on top. */
(() => {
  const root = document.documentElement;
  const BASE = document.currentScript ? document.currentScript.src : location.href;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) root.classList.add('reduced');
  const G = !!window.gsap && !reduce;
  if (window.gsap) gsap.registerPlugin(...[window.ScrollTrigger, window.SplitText, window.DrawSVGPlugin].filter(Boolean));
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fine = matchMedia('(pointer:fine)').matches;
  if ('scrollRestoration' in history && !location.hash) { history.scrollRestoration = 'manual'; window.scrollTo(0, 0); }

  /* ---------- Smooth scroll (desktop only — native momentum on phones) ---------- */
  let lenis = null;
  if (!reduce && window.Lenis && fine) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    window.__lenis = lenis;
    if (window.gsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  }
  const go = (t, off = -80) => {
    if (lenis) return lenis.scrollTo(t, { offset: off });
    const top = typeof t === 'number' ? t : t.getBoundingClientRect().top + scrollY + off;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]'); if (!a) return;
    const url = new URL(a.href, location.href); if (url.pathname !== location.pathname || !url.hash) return;
    const t = $(url.hash); if (!t) return; e.preventDefault(); closeMenu(); go(t);
  });
  $('.totop')?.addEventListener('click', () => go(0, 0));

  /* ---------- Header ---------- */
  const hdr = $('.hdr'), dock = $('.dock');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY, past = y > 140;
    hdr.classList.toggle('is-fixed', past);
    if (!past) hdr.classList.remove('is-hidden');
    else if (y > lastY + 6 && y > 600 && !document.body.classList.contains('menu-open')) hdr.classList.add('is-hidden');
    else if (y < lastY - 6) hdr.classList.remove('is-hidden');
    dock?.classList.toggle('on', y > innerHeight * .6);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const btn = $('.menu-btn'), ovl = $('#ovl');
  function closeMenu() { document.body.classList.remove('menu-open'); btn?.setAttribute('aria-expanded', 'false'); btn?.setAttribute('aria-label', 'Open menu'); ovl?.setAttribute('aria-hidden', 'true'); lenis?.start(); }
  btn?.addEventListener('click', () => {
    const open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); ovl.setAttribute('aria-hidden', !open);
    open ? lenis?.stop() : lenis?.start();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Menu page ---------- */
  const menuRoot = $('#menu-root');
  if (menuRoot && window.MENU) {
    const parts = [...new Set(MENU.map(g => g.part))];
    const bar = $('.mparts');
    parts.forEach((p, i) => {
      const id = 'part-' + p.toLowerCase().replace(/[^a-z]+/g, '-');
      const sec = document.createElement('section'); sec.className = 'mpart wrap'; sec.id = id;
      sec.innerHTML = `<h2>${p}</h2>` + MENU.filter(g => g.part === p).map(g => `
        <div class="mgroup" id="${g.id}">
          <div class="mgroup__head">${g.img ? `<img src="${g.img}" alt="" loading="lazy">` : ''}<div><h3>${g.title}</h3>${g.note ? `<p class="mgroup__note">${g.note}</p>` : ''}</div></div>
          <ul class="mlist">${g.items.map(it => `<li><span class="n">${it.n}</span><span class="p">${it.p}</span>${it.d ? `<span class="d">${it.d}</span>` : ''}</li>`).join('')}</ul>
          ${g.addons ? `<div class="addons">${g.addons.map(a => `<span>${a}</span>`).join('')}</div>` : ''}
        </div>`).join('');
      menuRoot.appendChild(sec);
      const b = document.createElement('button'); b.type = 'button'; b.textContent = p; b.dataset.target = id; if (!i) b.classList.add('on');
      b.addEventListener('click', () => go($('#' + id), -130)); bar.appendChild(b);
    });
    menuRoot.insertAdjacentHTML('beforeend', `<div class="wrap"><p class="advisory">${window.MENU_ADVISORY || ''}</p></div>`);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      $$('button', bar).forEach(b => b.classList.toggle('on', b.dataset.target === e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('.mpart', menuRoot).forEach(s => io.observe(s));
  }

  /* ---------- HERO: the template's staged drop ---------- */
  const stageHero = hero => {
    const h1 = $('h1', hero);
    const words = window.SplitText ? new SplitText(h1, { type: 'words,lines', linesClass: 'split-line', mask: 'lines' }).words : [h1];
    const back = $$('.ribbon--back path', hero), front = $$('.ribbon--front path', hero);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: .05 });
    tl.from('.hero__bg', { scale: 1.08, duration: 2 }, 0)
      .from('.hero__beam', { opacity: 0, xPercent: -20, duration: 2.2 }, 0)
      .from(words, { yPercent: 110, duration: 1.1, stagger: .07 }, .15)
      .from('.hero__obj > img', { yPercent: -150, rotate: -10, duration: .9, ease: 'power3.in' }, .3)
      .to('.hero__obj > img', { scaleY: .9, scaleX: 1.06, transformOrigin: '50% 100%', duration: .12, ease: 'power2.out' }, 1.2)
      .to('.hero__obj > img', { scaleY: 1, scaleX: 1, duration: .9, ease: 'elastic.out(1,.35)' }, 1.32)
      .from('.hero__contact', { scaleX: .2, opacity: 0, duration: .9, ease: 'power3.in' }, .3);
    if (window.DrawSVGPlugin && back.length) {
      tl.from(back[0], { drawSVG: '0%', duration: .7, ease: 'power2.in' }, 1.2)
        .from(front, { drawSVG: '0%', duration: .5, ease: 'none' }, 1.9);
      if (back[1]) tl.from(back[1], { drawSVG: '0%', duration: .7, ease: 'power2.out' }, 2.4);
    }
    tl.from('.hero__stk', { scale: 0, rotate: -40, duration: .9, ease: 'back.out(2.2)', stagger: .12 }, 1.35)
      .from('.hero__bottom > *', { y: 24, opacity: 0, duration: .9, stagger: .08 }, 1.0);

    const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: .5 };
    gsap.to('.hero__obj', { yPercent: -14, scale: 1.08, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__bg', { yPercent: 8, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__stk--r', { y: -120, rotate: 24, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__stk--l', { y: -60, rotate: -30, ease: 'none', scrollTrigger: st });
    if (fine) {
      const obj = $('.hero__obj'), qx = gsap.quickTo(obj, 'rotationY', { duration: 1, ease: 'power3' }), qy = gsap.quickTo(obj, 'rotationX', { duration: 1, ease: 'power3' });
      gsap.set(obj, { transformPerspective: 900 });
      hero.addEventListener('pointermove', e => { qx((e.clientX / innerWidth - .5) * 14); qy(-(e.clientY / innerHeight - .5) * 8); });
    }
  };

  const skyHero = sky => {
    const h1 = $('h1', sky);
    const words = window.SplitText ? new SplitText(h1, { type: 'words,lines', linesClass: 'split-line', mask: 'lines' }).words : [h1];
    const [a, b] = $$('.sky__cup', sky);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.sky__bg', { scale: 1.12, duration: 2.4 }, 0)
      .from('.sky__marquee', { opacity: 0, duration: 1.6 }, .2)
      .from(a, { yPercent: 70, rotate: -28, opacity: 0, duration: 1.5, ease: 'back.out(1.3)' }, .25)
      .from(b, { yPercent: 80, rotate: 26, opacity: 0, duration: 1.5, ease: 'back.out(1.3)' }, .4)
      .from(words, { yPercent: 110, duration: 1.1, stagger: .07 }, .5)
      .from('.sky__copy p, .sky__actions > *, .sky__chip', { y: 22, opacity: 0, duration: .9, stagger: .07 }, .8);
    gsap.to(a, { y: -14, rotate: '+=2', duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
    gsap.to(b, { y: -18, rotate: '-=2', duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 });
    const track = $('.sky__track', sky);
    if (track) gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    const st = { trigger: sky, start: 'top top', end: 'bottom top', scrub: .6 };
    gsap.to('.sky__cups', { yPercent: -18, ease: 'none', scrollTrigger: st });
    gsap.to(a, { xPercent: -14, rotate: '-=10', ease: 'none', scrollTrigger: st });
    gsap.to(b, { xPercent: 14, rotate: '+=10', ease: 'none', scrollTrigger: st });
    gsap.to('.sky__bg', { yPercent: 10, scale: 1.06, ease: 'none', scrollTrigger: st });
    if (fine) {
      const qx = gsap.quickTo('.sky__cups', 'x', { duration: 1.2, ease: 'power3' }), qy = gsap.quickTo('.sky__cups', 'y', { duration: 1.2, ease: 'power3' });
      sky.addEventListener('pointermove', e => { qx((e.clientX / innerWidth - .5) * -30); qy((e.clientY / innerHeight - .5) * -20); });
    }
  };
  /* ---------- HERO: sky hero when its images exist, otherwise the staged drop ---------- */
  (window.__heroChoice || Promise.resolve('stage')).then(choice => {
    if (!G) return;
    if (choice === 'sky' && $('.skyhero')) skyHero($('.skyhero'));
    else if ($('.hero')) stageHero($('.hero'));
    window.ScrollTrigger && ScrollTrigger.refresh();
  });

  /* ---------- Sub-page hero ---------- */
  const ph = $('.phero');
  if (ph && G) {
    const h1 = $('h1', ph);
    const w = window.SplitText ? new SplitText(h1, { type: 'words,lines', linesClass: 'split-line', mask: 'lines' }).words : [h1];
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.phero__img', { scale: 1.15, duration: 2 }, 0)
      .from(w, { yPercent: 110, duration: 1.1, stagger: .06 }, .15)
      .from('.crumbs, .phero p, .phero__ctas > *', { y: 22, opacity: 0, duration: .9, stagger: .07 }, .4);
    gsap.to('.phero__img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- Reveals ---------- */
  if (G) {
    $$('.split').forEach(el => {
      if (el.closest('.hero, .phero')) return;
      const w = window.SplitText ? new SplitText(el, { type: 'words,lines', linesClass: 'split-line', mask: 'lines' }).words : [el];
      gsap.from(w, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    ScrollTrigger.batch('[data-reveal]', { start: 'top 92%', once: true, onEnter: b => gsap.to(b, { opacity: 1, translate: '0 0', duration: 1, ease: 'expo.out', stagger: .08, overwrite: true }) });
    $$('[data-pop]').forEach(el => gsap.from(el, { scale: 0, rotate: -25, duration: 1, ease: 'back.out(2.2)', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    const ap = $('.about__photo');
    if (ap) {
      gsap.fromTo('.about__photo img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: ap, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from(ap, { clipPath: 'inset(14% 10% 14% 10% round 140px 28px 28px 28px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: ap, start: 'top 85%', once: true } });
    }
    if ($('.word')) {
      gsap.from('.word__letters > *', { yPercent: 80, opacity: 0, duration: 1.1, ease: 'back.out(1.6)', stagger: .07, scrollTrigger: { trigger: '.word', start: 'top 95%', once: true } });
      gsap.from('.ridge1', { yPercent: 26, ease: 'none', scrollTrigger: { trigger: '.word', start: 'top bottom', end: 'bottom bottom', scrub: true } });
      gsap.from('.ridge2', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.word', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    }
  } else {
    $$('[data-reveal]').forEach(el => { el.style.opacity = 1; el.style.translate = 'none'; });
  }

  /* ---------- Favorites rail ---------- */
  $$('.rail').forEach(rail => {
    const track = $('.rail__track', rail);
    [...track.children].forEach(c => { const cl = c.cloneNode(true); cl.setAttribute('aria-hidden', 'true'); track.appendChild(cl); });
    const cards = [...track.children];
    let x = 0, v = reduce ? 0 : -.4, dragging = false, sx = 0, sp = 0, sy = 0, hover = false, last = 0, vel = 0, push = 0, locked = null, onScreen = true;
    const half = () => track.scrollWidth / 2;
    new IntersectionObserver(es => onScreen = es[0].isIntersecting).observe(rail);
    rail.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    rail.addEventListener('pointerleave', () => hover = false);
    rail.addEventListener('pointerdown', e => { dragging = true; locked = null; sx = e.clientX; sy = e.clientY; sp = x; last = e.clientX; });
    rail.addEventListener('pointermove', e => {
      if (!dragging) return;
      if (locked === null) { const dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy); if (dx > 6 || dy > 6) { locked = dx > dy; if (locked) { rail.setPointerCapture(e.pointerId); rail.classList.add('is-drag'); } } }
      if (!locked) return;
      x = sp + (e.clientX - sx); vel = e.clientX - last; last = e.clientX;
    });
    const end = () => { dragging = false; rail.classList.remove('is-drag'); };
    rail.addEventListener('pointerup', end); rail.addEventListener('pointercancel', end);
    rail.parentElement.querySelectorAll('[data-rail]').forEach(b => b.addEventListener('click', () => { push += -(+b.dataset.rail) * (cards[0].offsetWidth + 18); }));
    const tick = () => {
      requestAnimationFrame(tick);
      if (!onScreen) return;
      if (!(dragging && locked)) { x += hover ? v * .25 : v; x += vel; vel *= .92; const p = push * .08; x += p; push -= p; }
      const h = half(); if (x <= -h) { x += h; sp += h; } if (x > 0) { x -= h; sp -= h; }
      track.style.transform = `translate3d(${x}px,0,0)`;
      const rr = rail.getBoundingClientRect(), mid = rr.left + rr.width / 2;
      cards.forEach(c => { const r = c.getBoundingClientRect(), cx = r.left + r.width / 2, d = Math.min(1, Math.abs(cx - mid) / (rr.width * .6)); c.style.transform = `translateY(${d * 20}px) scale(${1 - d * .07}) rotate(${(cx < mid ? -1 : 1) * d * 2.5}deg)`; });
    };
    requestAnimationFrame(tick);
  });

  /* ---------- Card decks (template) ---------- */
  const deck = (el, { offX = 18, offY = 14, rot = [-1.5, 4, -4.5, 6, -6] } = {}) => {
    const cards = [...el.children].filter(c => c.matches('.deck__card, figure'));
    if (!cards.length) return;
    let order = cards.slice(), busy = false;
    const wrap = el.parentElement, dots = $('.deck__dots', wrap), live = $('[data-deck-live]', wrap);
    if (dots && !dots.children.length) dots.innerHTML = cards.map(() => '<i></i>').join('');
    const layout = instant => {
      order.forEach((c, i) => {
        c.style.zIndex = order.length - i; c.setAttribute('aria-hidden', i ? 'true' : 'false');
        $$('a,button', c).forEach(a => a.tabIndex = i ? -1 : 0);
        const t = { x: i * offX, y: i * offY, rotation: rot[i % rot.length] * (i ? 1 : .6), scale: 1 - i * .035, opacity: i > 3 ? 0 : 1 };
        window.gsap ? (instant || reduce ? gsap.set(c, t) : gsap.to(c, { ...t, duration: .7, ease: 'back.out(1.5)' })) : (c.style.transform = `translate(${t.x}px,${t.y}px) rotate(${t.rotation}deg) scale(${t.scale})`);
      });
      if (dots) [...dots.children].forEach((d, i) => d.classList.toggle('on', i === cards.indexOf(order[0])));
      if (live) live.textContent = `${cards.indexOf(order[0]) + 1} of ${cards.length}`;
    };
    const next = (dir = -1) => {
      if (busy) return; busy = true;
      const top = order[0], done = () => { order.push(order.shift()); layout(); busy = false; };
      window.gsap && !reduce ? gsap.to(top, { x: dir * 440, y: -60, rotation: dir * 18, opacity: 0, duration: .42, ease: 'power2.in', onComplete: () => { gsap.set(top, { opacity: 0 }); done(); } }) : done();
    };
    const prev = () => { order.unshift(order.pop()); layout(); };
    let sx = null, sy = 0, moved = 0, horiz = null;
    el.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; sx = e.clientX; sy = e.clientY; moved = 0; horiz = null; });
    el.addEventListener('pointermove', e => {
      if (sx === null) return;
      if (horiz === null && (Math.abs(e.clientX - sx) > 6 || Math.abs(e.clientY - sy) > 6)) horiz = Math.abs(e.clientX - sx) > Math.abs(e.clientY - sy);
      if (!horiz) return; moved = e.clientX - sx; window.gsap && gsap.set(order[0], { x: moved, rotation: moved / 20 });
    });
    el.addEventListener('pointerup', () => { if (sx === null) return; if (horiz === false) { sx = null; return; } Math.abs(moved) > 70 ? next(Math.sign(moved)) : Math.abs(moved) < 6 ? next(-1) : layout(); sx = null; });
    el.addEventListener('pointercancel', () => { sx = null; layout(); });
    el.addEventListener('keydown', e => { if (['Enter', ' ', 'ArrowRight'].includes(e.key)) { e.preventDefault(); next(-1); } if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); } });
    $$('[data-deck-prev]', wrap).forEach(b => b.addEventListener('click', prev));
    $$('[data-deck-next]', wrap).forEach(b => b.addEventListener('click', () => next(-1)));
    layout(true);
  };
  $$('.deck').forEach(d => deck(d));
  $$('.photo-deck').forEach(d => deck(d, { offX: 10, offY: 8, rot: [-3, 5, -6, 3, 7] }));

  /* ---------- FAQ ---------- */
  $$('.qa button').forEach(b => b.addEventListener('click', () => {
    const qa = b.closest('.qa'), open = !qa.classList.contains('open');
    $$('.qa', qa.parentElement).forEach(o => { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); });
    qa.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 520);
  }));

  /* ---------- Ticker ---------- */
  $$('.ticker__track').forEach(t => [...t.children].forEach(c => { const cl = c.cloneNode(true); cl.setAttribute('aria-hidden', 'true'); t.appendChild(cl); }));

  /* ---------- Juice station ---------- */
  const juice = $('.juice__grid');
  if (juice) {
    const steps = $$('.step', juice), hots = $$('.hot', juice), fill = $('.cup .fill', juice);
    let cur = 0, timer = null;
    const set = i => {
      cur = i;
      [...steps, ...hots].forEach(el => +el.dataset.step === i ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current'));
      if (fill) fill.style.scale = `1 ${[.05, .05, .55, 1][i]}`;
    };
    const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => set((cur + 1) % 4), 3200); };
    [...steps, ...hots].forEach(el => {
      const pick = () => { set(+el.dataset.step); auto(); };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
    set(0);
    new IntersectionObserver(es => es[0].isIntersecting ? auto() : clearInterval(timer), { threshold: .3 }).observe(juice);
  }

  /* ---------- Ice cream cone ---------- */
  const cone = $('.cone-box');
  if (cone) {
    const stack = $('.cone-box__scoops', cone), msg = $('.cone-box__msg', cone), picks = [];
    const draw = () => msg.textContent = picks.length ? picks.map(i => SITE.flavors[i].name).join(' + ') : 'Tap flavors to stack your cone';
    $$('[data-flavor]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.flavor, f = SITE.flavors[i];
      if (picks.length >= 3) { picks.shift(); stack.firstElementChild?.remove(); }
      picks.push(i);
      const s = document.createElement('div'); s.className = 'scoop';
      s.style.background = f.speck ? `radial-gradient(circle 2.4px, rgba(40,30,25,.75) 98%, transparent) 0 0/15px 13px, radial-gradient(circle at 35% 30%, ${f.c1}, ${f.c2})` : `radial-gradient(circle at 35% 30%, ${f.c1}, ${f.c2})`;
      stack.appendChild(s);
      if (G) gsap.from(s, { y: -300, rotate: gsap.utils.random(-25, 25), duration: .9, ease: 'bounce.out' });
      draw();
    }));
    $('.cone-box__reset', cone).addEventListener('click', () => { picks.length = 0; stack.innerHTML = ''; draw(); });
  }

  /* ---------- Fuel gauges ---------- */
  $$('.pump').forEach((p, i) => {
    const needle = $('.needle', p), arc = $('.gauge__arc', p);
    const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; setTimeout(() => { needle.style.rotate = '68deg'; arc.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.34,1.56,.64,1)'; arc.style.strokeDashoffset = '16'; }, 200 + i * 160); io.disconnect(); }, { threshold: .4 });
    io.observe(p);
  });

  /* ---------- Inn checklist ---------- */
  const todo = $('.todo');
  if (todo) {
    const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; $$('li[data-done]', todo).forEach((li, i) => setTimeout(() => li.classList.add('done'), reduce ? 0 : 350 + i * 450)); io.disconnect(); }, { threshold: .4 });
    io.observe(todo);
  }

  /* ---------- Forms: POST to SITE.forms.endpoint (Web3Forms / Formspree) ---------- */
  $$('[data-form]').forEach(box => {
    const form = $('form', box); if (!form) return;
    const done = $('.form-done', box), err = $('.form-err', box), btn = $('button[type="submit"]', form);
    const finish = (key, name) => { done.textContent = (done.dataset[key] || '').replace('{name}', name); box.classList.add('is-sent'); done.focus(); };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const name = String(fd.get('name') || 'friend').trim().split(' ')[0] || 'friend';
      if (fd.get('botcheck')) return; // honeypot: bots fill hidden fields
      const cfg = (window.SITE && SITE.forms) || {};
      if (!cfg.endpoint) return finish('off', name);
      const body = new FormData();
      for (const [k, v] of fd.entries()) if (k !== 'botcheck') body.append(k, v);
      body.append('subject', 'Corner Market & Café — ' + (box.dataset.form || 'Website form'));
      body.append('from_name', 'Corner Market & Café website');
      body.append('page', location.pathname);
      if (cfg.accessKey) body.append('access_key', cfg.accessKey);
      const label = btn.innerHTML;
      btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Sending…';
      if (err) err.hidden = true;
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
        const res = await fetch(cfg.endpoint, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: ctl.signal });
        clearTimeout(t);
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === false) throw new Error(data.message || 'Send failed');
        finish('ok', name);
      } catch (x) {
        if (err) {
          err.hidden = false;
          err.textContent = navigator.onLine === false
            ? 'You look to be offline. Check your signal and try again, or call +1 276-579-4440.'
            : 'That didn’t go through. Try again in a moment, or call +1 276-579-4440.';
        }
      } finally { btn.disabled = false; btn.removeAttribute('aria-busy'); btn.innerHTML = label; }
    });
  });
  $$('.news form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.closest('.news').classList.add('is-done'); }));

  /* ---------- 3D builder: load Three.js only when it's close ---------- */
  const bld = $('.bld');
  if (bld) {
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; io.disconnect();
      import(new URL('builder3d.js?v=5', BASE).href)
        .then(m => m.init(bld)).catch(err => { console.warn(err); bld.classList.add('no-webgl'); $('.bld__loading', bld)?.remove(); });
    }, { rootMargin: '600px 0px' });
    io.observe(bld);
  }

  if (window.ScrollTrigger) { addEventListener('load', () => ScrollTrigger.refresh()); document.fonts?.ready.then(() => ScrollTrigger.refresh()); }
})();
