/* "How to squeeze fresh orange juice" — a 2D motion-graphic player.
   Flat vector scene (SVG) driven by one GSAP timeline, with video-style
   controls: play/pause, a 4-segment progress bar you can click to jump to a
   step, and captions. Mount anywhere with <div data-ojv></div>. */
(() => {
  const mounts = [...document.querySelectorAll('[data-ojv]')];
  if (!mounts.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEPS = [
    { t: 'Load four oranges', d: 'Load your four oranges into the orange pathway at the top.' },
    { t: 'Cup under the spout', d: 'Place your cup under the juice collection area.' },
    { t: 'Press green, once', d: 'Press the green start button one time. The machine does the rest.' },
    { t: 'Knob off when it’s full', d: 'Once the cup is full, turn off the knob. Fresh OJ, $5 a cup.' },
  ];

  const orange = (cx, cy, r, cls = '') => `<g class="${cls}"><g transform="translate(${cx} ${cy})">
      <circle r="${r}" fill="url(#oj-peel)"/>
      <circle r="${r}" fill="none" stroke="#d4620e" stroke-width="2" opacity=".35"/>
      <ellipse cx="${-r * .35}" cy="${-r * .38}" rx="${r * .28}" ry="${r * .16}" fill="#fff" opacity=".35" transform="rotate(-30)"/>
      <path d="M0 ${-r} c3 -6 9 -9 15 -8" stroke="#3d6b2c" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g></g>`;
  const squeezer = (cx, cy, cls) => `<g class="${cls}"><g transform="translate(${cx} ${cy})">
      <circle r="54" fill="#f07f22"/><circle r="54" fill="none" stroke="#c95d10" stroke-width="3"/>
      <circle r="38" fill="#f6a63d"/>
      <g stroke="#fbd28a" stroke-width="5" stroke-linecap="round"><path d="M0 -34V34M-34 0H34M-24 -24 24 24M-24 24 24 -24"/></g>
      <circle r="9" fill="#c95d10"/>
    </g></g>`;

  const svg = `
  <svg class="ojv__svg" viewBox="0 0 1200 760" role="img" aria-label="Animation: how to squeeze fresh orange juice in four steps">
    <defs>
      <linearGradient id="oj-steel" x1="0" x2="1"><stop offset="0" stop-color="#c9d0d5"/><stop offset=".45" stop-color="#f1f3f4"/><stop offset=".7" stop-color="#dfe3e6"/><stop offset="1" stop-color="#aeb6bc"/></linearGradient>
      <linearGradient id="oj-steel-d" x1="0" x2="1"><stop offset="0" stop-color="#9aa3a9"/><stop offset="1" stop-color="#c6cdd2"/></linearGradient>
      <radialGradient id="oj-peel" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#ffb347"/><stop offset=".6" stop-color="#f68b1f"/><stop offset="1" stop-color="#e06a10"/></radialGradient>
      <linearGradient id="oj-juice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc34a"/><stop offset="1" stop-color="#f39219"/></linearGradient>
      <clipPath id="oj-cupclip"><path d="M-46 0H46L38 96H-38Z"/></clipPath>
    </defs>

    <!-- backdrop: cream, faint ridgeline, splash that blooms during the pour -->
    <rect width="1200" height="760" fill="#faf3e4"/>
    <path d="M0 470 L120 380 L210 430 L330 300 L430 390 L520 330 L640 420 L760 310 L880 400 L1000 320 L1110 390 L1200 350 V760 H0Z" fill="#f1e7d2"/>
    <g class="oj-splash" opacity="0">
      <path d="M760 690 C 840 620, 930 640, 990 560 C 1030 500, 1090 520, 1110 470 C 1120 560, 1060 640, 980 690 C 920 730, 820 740, 760 690Z" fill="#f6a623" opacity=".55"/>
      <path d="M300 700 C 250 640, 180 650, 140 590 C 120 640, 150 700, 210 730 C 250 750, 290 735, 300 700Z" fill="#f6a623" opacity=".45"/>
      <g fill="#f39219"><circle cx="1050" cy="430" r="9"/><circle cx="1085" cy="470" r="5"/><circle cx="1010" cy="520" r="6"/><circle cx="175" cy="560" r="7"/><circle cx="205" cy="600" r="4"/><circle cx="140" cy="620" r="5"/></g>
    </g>

    <!-- machine -->
    <g class="oj-machine">
      <!-- stand -->
      <path d="M410 600 H520 V738 H410Z M700 600 H800 V738 H700Z" fill="url(#oj-steel)" stroke="#8f989e" stroke-width="2"/>
      <rect x="520" y="720" width="180" height="16" rx="4" fill="#b8c0c5"/>
      <g stroke="#8f989e" stroke-width="2"><path d="M535 728H685"/></g>
      <!-- body -->
      <rect x="400" y="250" width="400" height="360" rx="18" fill="url(#oj-steel)" stroke="#8f989e" stroke-width="2"/>
      <rect x="400" y="250" width="44" height="360" rx="12" fill="url(#oj-steel-d)"/>
      <!-- control plate -->
      <rect x="406" y="350" width="32" height="96" rx="6" fill="#e9ecee" stroke="#8f989e"/>
      <circle class="oj-btn-green" cx="422" cy="378" r="11" fill="#2f9e4a" stroke="#1d6b31" stroke-width="2"/>
      <circle cx="422" cy="418" r="11" fill="#d23a2a" stroke="#8f2418" stroke-width="2"/>
      <circle class="oj-led" cx="422" cy="352" r="0" fill="#7fe08f"/>
      <circle class="oj-ripple" cx="422" cy="378" r="11" fill="none" stroke="#2f9e4a" stroke-width="3" opacity="0"/>
      <!-- window with the press inside -->
      <rect x="458" y="278" width="324" height="270" rx="14" fill="#f4a04a" opacity=".22"/>
      ${squeezer(548, 392, 'oj-sq oj-sq-a')}${squeezer(694, 392, 'oj-sq oj-sq-b')}
      <path d="M470 470 L770 470 L700 540 L540 540Z" fill="#f08a2a" opacity=".35"/>
      <rect x="458" y="278" width="324" height="270" rx="14" fill="none" stroke="#c8762a" stroke-width="3"/>
      <path d="M476 296 L520 296 L476 360Z" fill="#fff" opacity=".35"/>
      <!-- intake hole (the orange pathway) -->
      <ellipse cx="482" cy="262" rx="30" ry="9" fill="#5b6268"/>
      <!-- tray + tap -->
      <rect x="440" y="566" width="360" height="40" rx="8" fill="#d9dee1" stroke="#8f989e" stroke-width="2"/>
      <rect x="606" y="598" width="28" height="40" rx="7" fill="#262a2d"/>
      <path d="M612 634 h16 l-3 14 h-10z" fill="#262a2d"/>
      <g class="oj-knob"><rect x="630" y="604" width="44" height="14" rx="7" fill="#f07f22" stroke="#b9530c" stroke-width="2"/></g>
      <!-- wire basket on top -->
      <g class="oj-basket">
        <g class="oj-rest">${orange(500, 214, 30)}${orange(560, 206, 30)}${orange(622, 212, 30)}${orange(684, 206, 30)}${orange(740, 214, 28)}</g>
        <g stroke="#9aa3a8" stroke-width="3" fill="none">
          <rect x="452" y="150" width="320" height="100" rx="6"/>
          <path d="M484 150V250M516 150V250M548 150V250M580 150V250M612 150V250M644 150V250M676 150V250M708 150V250M740 150V250"/>
          <path d="M452 200H772"/>
          <path d="M760 150 L820 112 L828 124" stroke-width="5" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- the four oranges you load -->
    <g class="oj-drop">${orange(470, -60, 30, 'oj-o oj-o1')}${orange(520, -60, 30, 'oj-o oj-o2')}${orange(470, -60, 30, 'oj-o oj-o3')}${orange(520, -60, 30, 'oj-o oj-o4')}</g>

    <!-- stream + cup -->
    <g class="oj-cup"><g transform="translate(620 658)">
      <g clip-path="url(#oj-cupclip)"><rect class="oj-fill" x="-50" y="0" width="100" height="96" fill="url(#oj-juice)"/></g>
      <path d="M-46 0H46L38 96H-38Z" fill="#fff" opacity=".18" stroke="#9fb0b8" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-34 10 L-28 86" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/>
      <g class="oj-garnish" opacity="0">
        <rect x="14" y="-58" width="8" height="70" rx="4" fill="#f3c21a" transform="rotate(14 18 0)"/>
        <g transform="translate(-34 -4) rotate(-24)"><path d="M0 0 A26 26 0 0 1 52 0Z" fill="#f68b1f"/><path d="M5 0 A21 21 0 0 1 47 0Z" fill="#ffd27a"/><path d="M26 0V-19M26 0L12 -14M26 0L40 -14" stroke="#f68b1f" stroke-width="2"/></g>
      </g>
    </g></g>

    <rect class="oj-stream" x="616" y="648" width="8" height="96" rx="4" fill="url(#oj-juice)"/>

    <!-- pointer -->
    <g class="oj-cursor" opacity="0"><circle r="20" fill="#133d2b" opacity=".18"/><circle r="9" fill="#133d2b"/></g>

    <!-- hand-drawn arrows -->
    <g fill="none" stroke="#133d2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path class="oj-arr oj-arr1" d="M210 210 C 260 160, 330 170, 320 220 C 312 258, 262 236, 290 196 C 320 156, 380 170, 420 214 M404 196 L422 216 L396 222"/>
      <path class="oj-arr oj-arr2" d="M780 760 C 760 730, 740 760, 760 720 C 780 690, 720 690, 700 696 M716 684 L698 698 L718 708"/>
      <path class="oj-arr oj-arr3" d="M250 560 L300 470 L330 520 L384 400 M362 404 L386 396 L392 420"/>
      <path class="oj-arr oj-arr4" d="M930 410 C 880 380, 840 440, 880 460 C 920 480, 900 400, 820 470 C 760 520, 720 560, 690 596 M712 596 L688 600 L690 576"/>
    </g>

    <!-- step badges (scalloped seals, like the poster) -->
    ${[[150, 205, '01'], [860, 700, '02'], [190, 600, '03'], [980, 410, '04']].map(([x, y, n], i) => `
    <g class="oj-badge oj-badge${i + 1}" opacity="0"><g transform="translate(${x} ${y})">
      <path d="${Array.from({ length: 16 }, (_, k) => { const a = k / 16 * Math.PI * 2, r = k % 2 ? 46 : 52; return `${k ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(' ')}Z" fill="#133d2b"/>
      <text y="-6" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="17" fill="#faf3e4" letter-spacing="1">STEP</text>
      <text y="22" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="28" fill="#faf3e4">${n}</text>
    </g></g>`).join('')}

    <!-- title + end cards -->
    <g class="oj-title">
      <rect x="300" y="300" width="600" height="170" rx="24" fill="#133d2b"/>
      <text x="600" y="368" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="26" fill="#d3deab">How to squeeze</text>
      <text x="600" y="432" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="54" fill="#faf3e4">FRESH ORANGE JUICE</text>
    </g>
    <g class="oj-end" opacity="0">
      <rect x="820" y="120" width="320" height="190" rx="24" fill="#133d2b"/>
      <text x="980" y="190" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="#faf3e4">FRESH OJ</text>
      <text x="980" y="250" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="54" fill="#efc26a">$5</text>
      <text x="980" y="285" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="18" fill="#d3deab">a cup · no refills</text>
    </g>
  </svg>`;

  mounts.forEach(mount => build(mount));

  function build(mount) {
    mount.classList.add('ojv');
    mount.innerHTML = `
      <div class="ojv__screen">${svg}
        <button class="ojv__big" type="button" aria-label="Play the how-to"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
      </div>
      <div class="ojv__bar">
        <button class="ojv__pp" type="button" aria-label="Pause"><svg class="i-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg><svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
        <div class="ojv__segs">${STEPS.map((s, i) => `<button type="button" class="ojv__seg" data-step="${i}" aria-label="Step ${i + 1}: ${s.t}"><i><b></b></i><span>0${i + 1} · ${s.t}</span></button>`).join('')}</div>
      </div>
      <p class="ojv__cap" aria-live="polite"><span class="ojv__badge">Step 01</span><span class="ojv__txt">${STEPS[0].d}</span></p>`;
    const q = s => mount.querySelector(s), qa = s => [...mount.querySelectorAll(s)];
    const root = q('.ojv__svg');
    const $ = s => root.querySelectorAll(s);
    if (!window.gsap) { mount.classList.add('is-static'); return; }

    // draw-on arrows
    $('.oj-arr').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });

    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.4, defaults: { ease: 'power3.out' } });
    const B = [1.6, 5.2, 8.2, 12.8, 16.4]; // step boundaries (seconds)
    // reset state at t=0 so every loop starts clean
    tl.set($('.oj-o'), { x: 0, y: 0, opacity: 1 }, 0)
      .set($('.oj-cup'), { x: 420 }, 0)
      .set($('.oj-fill'), { scaleY: 0, svgOrigin: '0 96' }, 0)
      .set($('.oj-stream'), { scaleY: 0, svgOrigin: '620 648' }, 0)
      .set($('.oj-knob'), { rotation: 0, svgOrigin: '637 611' }, 0)
      .set($('.oj-garnish'), { opacity: 0, y: 20 }, 0)
      .set($('.oj-led'), { attr: { r: 0 } }, 0)
      .set($('.oj-end'), { opacity: 0, y: 20 }, 0)
      .set($('.oj-badge'), { opacity: 0, scale: .4, transformOrigin: '50% 50%' }, 0)
      .set($('.oj-arr'), { strokeDashoffset: (i, el) => el.getTotalLength() }, 0)
      .set($('.oj-splash'), { opacity: 0 }, 0)
      .set($('.oj-cursor'), { opacity: 0, x: 980, y: 560 }, 0)
      .set($('.oj-sq'), { rotation: 0 }, 0);

    // intro title
    tl.fromTo($('.oj-machine'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .8 }, 0)
      .fromTo($('.oj-title'), { opacity: 0, scale: .9, transformOrigin: '600px 385px' }, { opacity: 1, scale: 1, duration: .5 }, .1)
      .to($('.oj-title'), { opacity: 0, y: -20, duration: .4, ease: 'power2.in' }, 1.2);

    // 01 — load four oranges into the pathway
    const s1 = B[0];
    tl.to($('.oj-badge1'), { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, s1)
      .to($('.oj-arr1'), { strokeDashoffset: 0, duration: .8, ease: 'power2.inOut' }, s1 + .2);
    $('.oj-o').forEach((o, i) => {
      const t = s1 + .5 + i * .6;
      tl.fromTo(o, { y: 0, x: i % 2 ? 40 : -20 }, { y: 300, x: 12, duration: .5, ease: 'power2.in' }, t)
        .to(o, { y: 288, duration: .12, ease: 'power1.out' }, t + .5)
        .to(o, { y: 322, scale: .4, opacity: 0, duration: .22, ease: 'power2.in', transformOrigin: '50% 50%' }, t + .62);
    });

    // 02 — cup under the spout
    const s2 = B[1];
    tl.to($('.oj-badge1'), { opacity: .25, duration: .3 }, s2)
      .to($('.oj-badge2'), { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, s2)
      .to($('.oj-arr2'), { strokeDashoffset: 0, duration: .6, ease: 'power2.inOut' }, s2 + .1)
      .to($('.oj-cup'), { x: 0, duration: 1.1, ease: 'power3.out' }, s2 + .3)
      .fromTo($('.oj-cup'), { scaleX: 1, scaleY: 1 }, { scaleX: 1.06, scaleY: .94, duration: .12, yoyo: true, repeat: 1, svgOrigin: '620 754' }, s2 + 1.35);

    // 03 — press green once: button press, light on, press spins, juice pours
    const s3 = B[2];
    tl.to($('.oj-badge2'), { opacity: .25, duration: .3 }, s3)
      .to($('.oj-badge3'), { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, s3)
      .to($('.oj-arr3'), { strokeDashoffset: 0, duration: .6, ease: 'power2.inOut' }, s3 + .1)
      .to($('.oj-cursor'), { opacity: 1, duration: .2 }, s3 + .2)
      .to($('.oj-cursor'), { x: 422, y: 378, duration: .9, ease: 'power2.inOut' }, s3 + .2)
      .to($('.oj-cursor'), { scale: .7, duration: .12, yoyo: true, repeat: 1, transformOrigin: '50% 50%' }, s3 + 1.15)
      .fromTo($('.oj-ripple'), { attr: { r: 11 }, opacity: .9 }, { attr: { r: 40 }, opacity: 0, duration: .7 }, s3 + 1.2)
      .to($('.oj-led'), { attr: { r: 6 }, duration: .25 }, s3 + 1.25)
      .to($('.oj-cursor'), { opacity: 0, duration: .3 }, s3 + 1.6)
      .to($('.oj-sq-a'), { rotation: 720, svgOrigin: '548 392', duration: 3.2, ease: 'none' }, s3 + 1.3)
      .to($('.oj-sq-b'), { rotation: -720, svgOrigin: '694 392', duration: 3.2, ease: 'none' }, s3 + 1.3)
      .to($('.oj-stream'), { scaleY: 1, duration: .35, ease: 'power2.in' }, s3 + 1.7)
      .to($('.oj-fill'), { scaleY: .86, duration: 2.6, ease: 'power1.inOut' }, s3 + 1.95)
      .to($('.oj-stream'), { scaleY: .32, duration: 2.6, ease: 'power1.inOut' }, s3 + 2.05)
      .to($('.oj-splash'), { opacity: 1, duration: 1.2 }, s3 + 1.9);

    // 04 — knob off when it's full
    const s4 = B[3];
    tl.to($('.oj-badge3'), { opacity: .25, duration: .3 }, s4)
      .to($('.oj-badge4'), { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, s4)
      .to($('.oj-arr4'), { strokeDashoffset: 0, duration: .7, ease: 'power2.inOut' }, s4 + .1)
      .to($('.oj-cursor'), { opacity: 1, x: 666, y: 611, duration: .8, ease: 'power2.inOut' }, s4 + .2)
      .to($('.oj-knob'), { rotation: -90, duration: .5, ease: 'back.out(1.6)' }, s4 + 1.05)
      .to($('.oj-cursor'), { x: 650, y: 580, duration: .5 }, s4 + 1.05)
      .to($('.oj-stream'), { scaleY: 0, svgOrigin: '620 744', duration: .3, ease: 'power2.in' }, s4 + 1.15)
      .set($('.oj-stream'), { svgOrigin: '620 648' }, s4 + 1.5)
      .to($('.oj-led'), { attr: { r: 0 }, duration: .2 }, s4 + 1.2)
      .to($('.oj-cursor'), { opacity: 0, duration: .3 }, s4 + 1.5)
      .to($('.oj-fill'), { scaleY: .9, duration: .3 }, s4 + 1.1)
      .to($('.oj-garnish'), { opacity: 1, y: 0, duration: .6, ease: 'back.out(2)' }, s4 + 1.6)
      .to($('.oj-end'), { opacity: 1, y: 0, duration: .6 }, s4 + 1.9)
      .to({}, { duration: 1.8 });

    const total = B[4];
    const segs = qa('.ojv__seg'), cap = q('.ojv__txt'), badge = q('.ojv__badge');
    let cur = -1;
    const stepAt = t => t < B[1] ? 0 : t < B[2] ? 1 : t < B[3] ? 2 : 3;
    const sync = () => {
      const t = tl.time();
      segs.forEach((s, i) => { const a = B[i], b = B[i + 1]; s.style.setProperty('--p', Math.max(0, Math.min(1, (t - a) / (b - a)))); });
      const k = t < B[0] ? 0 : stepAt(t);
      if (k !== cur) { cur = k; segs.forEach((s, i) => s.toggleAttribute('aria-current', i === k)); badge.textContent = `Step 0${k + 1}`; cap.textContent = STEPS[k].d; }
    };
    tl.eventCallback('onUpdate', sync);

    const pp = q('.ojv__pp'), big = q('.ojv__big');
    let userPaused = false;
    const setPlaying = on => { mount.classList.toggle('is-playing', on); pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
    const play = () => { tl.play(); setPlaying(true); };
    const pause = () => { tl.pause(); setPlaying(false); };
    pp.addEventListener('click', () => { if (tl.paused()) { userPaused = false; play(); } else { userPaused = true; pause(); } });
    big.addEventListener('click', () => { userPaused = false; play(); });
    segs.forEach((s, i) => s.addEventListener('click', () => { tl.seek(B[i] + .01); sync(); userPaused = false; play(); }));

    if (reduce) { tl.seek(total - .5).pause(); sync(); setPlaying(false); mount.classList.add('is-reduced'); return; }
    tl.seek(.01); sync();
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !userPaused) play(); else if (!e.isIntersecting) pause(); }, { threshold: .45 }).observe(mount);
  }
})();
