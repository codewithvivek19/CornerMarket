/* Shared chrome: header, mobile menu, mobile dock, ticker, footer. */
(function () {
  const S = window.SITE, I = window.ICON;
  document.documentElement.classList.add('js');
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  /* ---------- Hours / open status (America/New_York) ---------- */
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const nyNow = () => {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = t => p.find(x => x.type === t).value;
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), mins: +g('hour') * 60 + +g('minute') };
  };
  const toMin = s => { const [h, m] = s.split(':'); return +h * 60 + +m; };
  const fmt = s => { let [h, m] = s.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, '0')}${ap}` : `${h}${ap}`; };
  window.openStatus = () => {
    const { day, mins } = nyNow(), t = S.hours[day];
    if (t && mins >= toMin(t.open) && mins < toMin(t.close)) return { open: true, text: `Open now · until ${fmt(t.close)}` };
    for (let i = 0; i < 7; i++) {
      const h = S.hours[(day + i) % 7]; if (!h) continue;
      if (i === 0 && mins < toMin(h.open)) return { open: false, text: `Closed · opens ${fmt(h.open)}` };
      if (i > 0) return { open: false, text: `Closed · opens ${i === 1 ? 'tomorrow' : DAYS[(day + i) % 7]} ${fmt(h.open)}` };
    }
    return { open: false, text: 'Closed' };
  };
  window.hoursList = () => {
    const today = nyNow().day, rows = [];
    [1, 2, 3, 4, 5, 6, 0].forEach(d => {
      const h = S.hours[d], key = h ? h.open + h.close : 'x', last = rows[rows.length - 1];
      last && last.key === key ? last.days.push(d) : rows.push({ key, days: [d], h });
    });
    const note = S.hoursPlaceholder ? '<li class="hours-tbc"><span>Hours to be confirmed — call ahead</span></li>' : '';
    return `<ul class="hours-list">${note}${rows.map(r => {
      const a = DAYS[r.days[0]], b = DAYS[r.days[r.days.length - 1]];
      return `<li class="${r.days.includes(today) ? 'today' : ''}"><span>${r.days.length > 1 ? a.slice(0, 3) + '–' + b.slice(0, 3) : a}</span><b>${r.h ? fmt(r.h.open) + ' – ' + fmt(r.h.close) : 'Closed'}</b></li>`;
    }).join('')}</ul>`;
  };
  const st = window.openStatus();
  window.statusPill = () => S.hoursPlaceholder
    ? `<a class="status" href="${S.tel}"><i></i><span>Call ahead for today’s hours</span></a>`
    : `<span class="status${st.open ? '' : ' closed'}" data-status><i></i><span>${st.text}</span></span>`;

  /* ---------- Header ---------- */
  const light = document.body.dataset.header === 'light';
  const logo = `<img class="on-dark" src="assets/img/logo-cream.svg" alt="Corner Market & Café" width="88" height="58"><img class="on-light" src="assets/img/logo.svg" alt="Corner Market & Café" width="88" height="58">`;
  const navItem = n => `<li><a href="${n.href}"${here === n.href ? ' aria-current="page"' : ''}>${n.label}${n.soon ? ' <span class="soon">Soon</span>' : ''}</a></li>`;
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="sr-only" href="#main">Skip to content</a>
  <header class="hdr${light ? ' hdr--light' : ''}">
    <div class="wrap"><div class="hdr__bar">
      <a class="logo" href="index.html" aria-label="Corner Market & Café — home">${logo}</a>
      <nav aria-label="Main"><ul class="hdr__nav">${S.nav.map(navItem).join('')}</ul></nav>
      <div class="hdr__right">
        ${window.statusPill()}
        <a class="btn btn--sm hdr__call" href="${S.tel}">${I.phone} Call to order</a>
        <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="ovl"><span></span><span></span></button>
      </div>
    </div></div>
  </header>
  <div class="ovl" id="ovl" aria-hidden="true">
    <ul>${S.nav.map((n, i) => `<li><a href="${n.href}" style="transition-delay:${0.08 + i * 0.05}s">${n.label}${n.soon ? ' <span class="soon">Soon</span>' : ''}</a></li>`).join('')}</ul>
    <div class="ovl__foot">
      <span>${S.address.line1}, ${S.address.line2}</span>
      <a class="btn" href="${S.tel}">${I.phone} ${S.phone}</a>
    </div>
  </div>`);

  /* ---------- Ticker ---------- */
  const main = document.querySelector('main');
  if (main) main.id = main.id || 'main';
  if (main && !document.body.hasAttribute('data-no-ticker')) {
    const keys = ['mountain', 'burger', 'cone', 'mug', 'pump', 'hotdog', 'tea', 'fries', 'bag', 'key', 'tent', 'sign'];
    main.insertAdjacentHTML('beforeend', `<section class="ticker" aria-hidden="true"><div class="ticker__track">${keys.map(k => `<span class="stk" data-sticker="${k}"></span>`).join('')}</div></section>`);
  }

  /* ---------- Footer + dock ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ftr">
    <div class="scallop-t"></div>
    <div class="wrap">
      <div class="ftr__top">
        <div class="ftr__brand">
          <a href="index.html" aria-label="Home"><img src="assets/img/logo-cream.svg" alt="Corner Market & Café" width="146" height="96"></a>
          <p>The corner stop on Troutdale Highway — café, market and fuel at the foot of the Highlands.</p>
          <div class="socials">
            <a href="${S.mapsLink}" target="_blank" rel="noopener" aria-label="Open in Google Maps">${I.pin}</a>
          </div>
        </div>
        <div><h4>Explore</h4><ul>${S.nav.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul></div>
        <div><h4>Hours</h4>${window.hoursList()}<p style="font-size:14px;color:rgba(251,244,227,.75);margin-top:8px">${S.address.line1}<br>${S.address.line2}</p></div>
        <div class="news">
          <h4>Order ahead</h4>
          <a class="ftr__call" href="${S.tel}">${I.phone} ${S.phone}</a>
          <p style="margin:14px 0 0">Call it in and it’ll be hot when you pull up. Big orders: give us a day’s notice.</p>
        </div>
      </div>
      <div class="word" aria-hidden="true">
        <svg class="word__ridges" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <path class="ridge1" fill="#22714a" d="M0 210 L120 150 L230 190 L360 100 L470 170 L600 120 L720 180 L860 90 L990 160 L1110 110 L1240 170 L1350 130 L1440 160 V400 H0Z"/>
          <path class="ridge2" fill="#1a5e3b" d="M0 270 L140 220 L260 250 L400 190 L540 240 L680 200 L800 250 L950 190 L1080 240 L1220 200 L1340 240 L1440 220 V400 H0Z"/>
          <path fill="#0f3e27" d="M0 330 C 200 300, 360 340, 560 316 S 940 300, 1120 322 S 1340 330, 1440 312 V400 H0Z"/>
        </svg>
        <span class="word__tag">Pull over. Fill up. Eat well.</span>
        <div class="word__letters">
          <span>C</span>
          <span class="word__mug"><svg viewBox="0 0 120 130">
            <g class="steam"><path d="M38 34c-8 10 8 14 0 24"/><path d="M60 26c-8 12 8 16 0 30"/><path d="M82 34c-8 10 8 14 0 24"/></g>
            <path fill="#fbf4e3" d="M8 62h88v34c0 18-14 32-32 32H40C22 128 8 114 8 96z"/>
            <path fill="none" stroke="#fbf4e3" stroke-width="11" d="M96 72h6c10 0 15 7 15 15s-5 15-15 15h-6"/>
            <path fill="#165234" d="M8 72h88v9H8z"/>
          </svg></span>
          <span>R</span><span>N</span><span>E</span><span>R</span>
        </div>
      </div>
      <div class="ftr__legal">
        <span>© ${new Date().getFullYear()} Corner Market &amp; Café · Mouth of Wilson, Virginia</span>
        <button class="totop" type="button">Back to top</button>
      </div>
    </div>
  </footer>
  <nav class="dock" aria-label="Quick actions">
    <a class="primary" href="${S.tel}">${I.phone} Call</a>
    <a href="${S.mapsLink}" target="_blank" rel="noopener">${I.pin} Directions</a>
    <a href="menu.html">Menu</a>
  </nav>`);

  if (window.mountSticker) document.querySelectorAll('[data-sticker]').forEach(window.mountSticker);

  setInterval(() => {
    const s = window.openStatus();
    document.querySelectorAll('[data-status]').forEach(el => { el.classList.toggle('closed', !s.open); el.querySelector('span').textContent = s.text; });
  }, 60000);
})();
