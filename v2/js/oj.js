/* "How to squeeze fresh orange juice" — motion graphic in the site's own language.
   The real juicer photo sits on a peach tile; a camera eases in on each part as the
   step changes; Anton headlines rise in like the site's headings; sky tags, honey
   tickets, a forest end card and a sage tape marquee frame it. One GSAP timeline,
   video-style controls (play/pause, 4-part progress you can click, captions).
   Mount anywhere with <div data-ojv></div>. */
(() => {
  const mounts = [...document.querySelectorAll('[data-ojv]')];
  if (!mounts.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = '../assets/img/oj-juicer.webp';
  // focus points are fractions of the photo (square): where the camera looks, and how close
  const STEPS = [
    { n: '01', h: ['Fill the', 'basket.'], d: 'Set four whole oranges in the basket on top. They feed in one at a time.', cap: 'Put four whole oranges in the wire basket on top.', f: [.5, .14, 1.8], pin: 'Basket' },
    { n: '02', h: ['Cup under', 'the tap.'], d: 'Stand your cup on the drip tray, right under the juice tap.', cap: 'Set your cup on the drip tray, under the juice tap.', f: [.55, .79, 2.0], pin: 'Drip tray' },
    { n: '03', h: ['Press', 'green.'], d: 'Press the green button on the side. Inside, each orange is halved and squeezed.', cap: 'Press the green start button on the side of the machine.', f: [.3, .41, 2.1], pin: 'Start' },
    { n: '04', h: ['Close the tap,', 'press red.'], d: 'Cup full? Turn the tap closed, then press the red button to stop.', cap: 'Cup full? Close the tap, then press the red stop button.', f: [.57, .69, 2.1], pin: 'Tap' },
  ];
  const B = [1.6, 5.6, 9.4, 13.4, 17.6];   // step boundaries in seconds

  mounts.forEach(build);

  function build(mount) {
    mount.classList.add('ojv');
    mount.innerHTML = `
      <div class="ojv__screen ojx">
        <div class="ojx__photo">
          <div class="ojx__cam">
            <img src="${IMG}" alt="" draggable="false">
            <span class="ojx__ring"></span>
            <span class="ojx__pin"><i></i><b></b></span>
            <span class="ojx__btn"><i></i></span>
            <span class="ojx__ripple"></span>
            <span class="ojx__stream"></span>
            <svg class="ojx__turn" viewBox="0 0 100 100" aria-hidden="true"><path d="M78 50a28 28 0 1 1-8-20"/><path d="M62 22l9 8-11 4"/></svg>
            ${[0, 1, 2, 3].map(i => `<span class="ojx__o ojx__o${i}"></span>`).join('')}
          </div>
          <span class="ojx__tag tag">Fresh-squeezed OJ</span>
        </div>
        <div class="ojx__copy">
          <div class="ojx__block ojx__intro"><span class="tag">How to</span><h3><span class="ln"><span>Squeeze it</span></span><span class="ln"><span>yourself.</span></span></h3><p>Four whole oranges, one cup, no shortcuts.</p></div>
          ${STEPS.map((s, i) => `<div class="ojx__block ojx__s${i}"><span class="tag">Step ${s.n} of 04</span><b class="ojx__num">${s.n}</b><h3>${s.h.map(l => `<span class="ln"><span>${l}</span></span>`).join('')}</h3><p>${s.d}</p></div>`).join('')}
          <div class="ojx__end"><b>4</b><span>oranges a cup</span><em>Squeezed in front of you</em></div>
        </div>
        <div class="ojx__tape" aria-hidden="true"><div>${'Fresh-squeezed · Four oranges · One cup · No shortcuts ✦ '.repeat(6)}</div></div>
        <button class="ojv__big" type="button" aria-label="Play the how-to"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
      </div>
      <div class="ojv__bar">
        <button class="ojv__pp" type="button" aria-label="Pause"><svg class="i-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg><svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
        <div class="ojv__segs">${STEPS.map((s, i) => `<button type="button" class="ojv__seg" data-step="${i}" aria-label="Step ${i + 1}: ${s.h.join(' ')}"><i><b></b></i><span>${s.n} · ${s.h.join(' ').replace(/\.$/, '')}</span></button>`).join('')}</div>
      </div>
      <p class="ojv__cap" aria-live="polite"><span class="ojv__badge">Step 01</span><span class="ojv__txt">${STEPS[0].cap}</span></p>`;
    const q = s => mount.querySelector(s), qa = s => [...mount.querySelectorAll(s)];
    if (!window.gsap) { mount.classList.add('is-static'); return; }

    const photo = q('.ojx__photo'), cam = q('.ojx__cam'), img = q('.ojx__cam img');
    const ring = q('.ojx__ring'), pin = q('.ojx__pin'), btn = q('.ojx__btn'), ripple = q('.ojx__ripple'), stream = q('.ojx__stream'), turn = q('.ojx__turn');
    const at = (el, fx, fy) => { el.style.left = fx * 100 + '%'; el.style.top = fy * 100 + '%'; };
    at(btn, .272, .392); at(ripple, .272, .392); at(turn, .575, .672); at(stream, .556, .705);
    // camera: scale about the image and translate so the focus point lands mid-tile
    const camTo = (f) => () => {
      const W = photo.clientWidth, H = photo.clientHeight, iw = cam.clientWidth, ih = cam.clientHeight;
      return { x: W / 2 - f[0] * iw * f[2] - (W - iw) / 2, y: H / 2 - f[1] * ih * f[2] - (H - ih) / 2, scale: f[2] };
    };
    const go = (f, dur, pos, tl) => { tl.to(cam, { x: () => camTo(f)().x, y: () => camTo(f)().y, scale: f[2], duration: dur, ease: 'power3.inOut' }, pos); };
    const lines = blk => qa(`${blk} .ln > span`);

    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1, defaults: { ease: 'expo.out' } });
    // reset for each loop
    tl.set(cam, { x: 0, y: 0, scale: 1, transformOrigin: '0 0' }, 0)
      .set(qa('.ojx__block'), { autoAlpha: 0 }, 0)
      .set(qa('.ln > span'), { yPercent: 110 }, 0)
      .set(qa('.ojx__block p, .ojx__block .tag, .ojx__num'), { autoAlpha: 0, y: 16 }, 0)
      .set([ring, pin, btn, turn], { autoAlpha: 0, scale: .6 }, 0)
      .set(ripple, { autoAlpha: 0, scale: .4 }, 0)
      .set(stream, { scaleY: 0, transformOrigin: '50% 0%' }, 0)
      .set(qa('.ojx__o'), { autoAlpha: 0, y: -260, x: 0, scale: 1 }, 0)
      .set(q('.ojx__end'), { autoAlpha: 0, y: 40, rotate: 4 }, 0);

    // intro
    const intro = '.ojx__intro';
    tl.fromTo(photo, { clipPath: 'inset(8% 8% 8% 8% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1, ease: 'power3.out' }, 0)
      .set(q(intro), { autoAlpha: 1 }, 0)
      .to(q(`${intro} .tag`), { autoAlpha: 1, y: 0, duration: .5 }, .1)
      .to(lines(intro), { yPercent: 0, duration: .9, stagger: .08 }, .15)
      .to(q(`${intro} p`), { autoAlpha: 1, y: 0, duration: .6 }, .45)
      .to(q(intro), { autoAlpha: 0, y: -14, duration: .35, ease: 'power2.in' }, B[0] - .35);

    STEPS.forEach((s, i) => {
      const t0 = B[i], blk = `.ojx__s${i}`;
      tl.set(q(blk), { autoAlpha: 1, y: 0 }, t0)
        .to(q(`${blk} .tag`), { autoAlpha: 1, y: 0, duration: .5 }, t0 + .05)
        .fromTo(q(`${blk} .ojx__num`), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .8 }, t0 + .05)
        .to(lines(blk), { yPercent: 0, duration: .9, stagger: .08 }, t0 + .12)
        .to(q(`${blk} p`), { autoAlpha: 1, y: 0, duration: .6 }, t0 + .4);
      go(s.f, 1.1, t0, tl);
      // focus ring + label on the part
      tl.set(ring, { left: s.f[0] * 100 + '%', top: s.f[1] * 100 + '%' }, t0)
        .set(pin, { left: s.f[0] * 100 + '%', top: s.f[1] * 100 + '%' }, t0)
        .call(() => { q('.ojx__pin b').textContent = s.pin; }, null, t0)
        .to(ring, { autoAlpha: 1, scale: 1, duration: .6, ease: 'back.out(2)' }, t0 + .7)
        .to(pin, { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, t0 + .85)
        .to([ring, pin], { autoAlpha: 0, scale: .8, duration: .3, ease: 'power2.in' }, B[i + 1] - .3);
      if (i < 3) tl.to(q(blk), { autoAlpha: 0, y: -14, duration: .35, ease: 'power2.in' }, B[i + 1] - .35);
    });

    // 01 — four oranges drop into the pathway, one by one
    qa('.ojx__o').forEach((o, i) => {
      const t = B[0] + 1.2 + i * .42;
      tl.set(o, { left: (.46 + (i % 2) * .08) * 100 + '%', top: '4%' }, B[0])
        .to(o, { autoAlpha: 1, y: 0, duration: .55, ease: 'bounce.out' }, t)
        .to(o, { x: () => -(i % 2) * photo.clientWidth * .02, y: 30, scale: .3, autoAlpha: 0, duration: .35, ease: 'power2.in' }, t + .7);
    });
    // 03 — green button press: button pops, ripple, then juice runs into the cup
    tl.to(btn, { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(2.2)' }, B[2] + .6)
      .to(btn, { scale: .82, duration: .12, yoyo: true, repeat: 1 }, B[2] + 1.5)
      .fromTo(ripple, { autoAlpha: .9, scale: .4 }, { autoAlpha: 0, scale: 2.4, duration: .9, ease: 'power2.out' }, B[2] + 1.55)
      .to(btn, { autoAlpha: 0, scale: .7, duration: .3 }, B[3] - .3)
      .to(stream, { scaleY: 1, duration: .5, ease: 'power2.in' }, B[2] + 2.0);
    // 04 — turn the knob, juice stops, end card
    tl.to(turn, { autoAlpha: 1, scale: 1, duration: .45, ease: 'back.out(2)' }, B[3] + .7)
      .fromTo(turn, { rotate: 0 }, { rotate: -100, duration: .9, ease: 'power2.inOut' }, B[3] + 1.0)
      .to(stream, { scaleY: 0, transformOrigin: '50% 100%', duration: .35, ease: 'power2.in' }, B[3] + 1.5)
      .set(stream, { transformOrigin: '50% 0%' }, B[3] + 1.9)
      .to(turn, { autoAlpha: 0, duration: .3 }, B[3] + 2.2)
      .add(() => {}, B[3] + 2.2);
    go([.5, .5, 1], 1.1, B[3] + 2.2, tl);
    tl.to(q('.ojx__s3'), { autoAlpha: 0, y: -14, duration: .35 }, B[3] + 2.3)
      .to(q('.ojx__end'), { autoAlpha: 1, y: 0, rotate: -3, duration: .8, ease: 'back.out(1.6)' }, B[3] + 2.5)
      .to({}, { duration: B[4] - (B[3] + 3.3) });

    // tape marquee runs on its own
    if (!reduce) gsap.to(q('.ojx__tape > div'), { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });

    /* ---------- controls ---------- */
    const segs = qa('.ojv__seg'), cap = q('.ojv__txt'), badge = q('.ojv__badge');
    let cur = -1;
    const sync = () => {
      const t = tl.time();
      segs.forEach((s, i) => s.style.setProperty('--p', Math.max(0, Math.min(1, (t - B[i]) / (B[i + 1] - B[i])))));
      const k = t < B[1] ? 0 : t < B[2] ? 1 : t < B[3] ? 2 : 3;
      if (k !== cur) { cur = k; segs.forEach((s, i) => s.toggleAttribute('aria-current', i === k)); badge.textContent = `Step 0${k + 1}`; cap.textContent = STEPS[k].cap; q('.ojx__pin b').textContent = STEPS[k].pin; }
    };
    tl.eventCallback('onUpdate', sync);
    const pp = q('.ojv__pp'), big = q('.ojv__big');
    let userPaused = false;
    const setPlaying = on => { mount.classList.toggle('is-playing', on); pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
    const play = () => { tl.play(); setPlaying(true); };
    const pause = () => { tl.pause(); setPlaying(false); };
    pp.addEventListener('click', () => { if (tl.paused()) { userPaused = false; play(); } else { userPaused = true; pause(); } });
    big.addEventListener('click', () => { userPaused = false; play(); });
    segs.forEach((s, i) => s.addEventListener('click', () => { tl.seek(B[i] + .02); sync(); userPaused = false; play(); }));
    new ResizeObserver(() => { const t = tl.time(); tl.invalidate(); tl.seek(t); }).observe(photo);

    if (reduce) { tl.seek(B[4] - .2).pause(); sync(); setPlaying(false); mount.classList.add('is-reduced'); return; }
    const start = () => { tl.seek(.01); sync(); new IntersectionObserver(([e]) => { if (e.isIntersecting && !userPaused) play(); else if (!e.isIntersecting) pause(); }, { threshold: .45 }).observe(mount); };
    img.complete ? start() : img.addEventListener('load', start, { once: true });
  }
})();
