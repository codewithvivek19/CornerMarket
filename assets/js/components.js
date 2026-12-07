/* Data-driven components. <div data-c="name"></div> anywhere. */
(function () {
  const S = window.SITE, I = window.imgTag, ICO = window.ICON;
  const R = {};

  R.img = el => { el.outerHTML = I(el.dataset.img, el.dataset.alt || '', el.className || '', el.dataset.attrs || ''); };

  R.favorites = el => {
    el.innerHTML = `<div class="rail" role="region" aria-label="Counter favorites — drag or use the arrows"><div class="rail__track">${S.favorites.map(f => `
      <article class="card">
        <div class="card__img">${I(f.img, f.name)}</div>
        <span class="price">${f.price}</span>
        <h3>${f.name}</h3>
        <p>${f.text}</p>
      </article>`).join('')}</div></div>
      <div class="rail-ctl"><button class="round-btn" data-rail="-1" aria-label="Previous dishes">${ICO.left}</button><button class="round-btn" data-rail="1" aria-label="Next dishes">${ICO.arrow}</button></div>`;
  };

  R.depts = el => {
    el.className = 'depts';
    el.innerHTML = S.departments.map(d => `
      <a class="dept${d.soon ? ' dept--soon' : ''}${d.tone ? ' dept--' + d.tone : ''}" href="${d.link}" data-reveal>
        ${I(d.img, '')}
        ${d.soon ? '<span class="dept__stamp">Coming soon</span>' : ''}
        <h3>${d.title}</h3>
        <p>${d.text}</p>
        <span class="dept__go">${d.cta} <i>${ICO.arrow}</i></span>
      </a>`).join('');
  };

  R.juice = el => {
    // hotspot positions over cut-juicer.webp (% of the art box)
    const spots = [[62, 9], [45, 84], [33, 44], [49, 70]];
    el.className = 'juice__grid';
    el.innerHTML = `
      <div class="juice__art" data-reveal>
        ${I('cut-juicer', 'Orange juice press with a basket of oranges on top')}
        ${spots.map((p, i) => `<button class="hot" type="button" style="left:${p[0]}%;top:${p[1]}%" data-step="${i}" aria-label="Step ${i + 1}: ${S.juice[i].t}">${i + 1}</button>`).join('')}
        <svg class="cup" viewBox="0 0 80 100" aria-hidden="true">
          <path d="M10 8h60l-7 86H17z" fill="rgba(255,255,255,.55)" stroke="#d6522d" stroke-width="3" stroke-linejoin="round"/>
          <path class="fill" d="M13.5 30h53l-5.2 62H18.7z" fill="#f39a1e" style="scale:1 .05"/>
        </svg>
      </div>
      <div>
        <div class="head head--left" style="margin-bottom:22px">
          <h2 class="split">Squeezed while you watch.</h2>
          <p>Four whole oranges, one cup, no shortcuts. Run the press yourself — here’s how.</p>
        </div>
        <ol class="steps">${S.juice.map((s, i) => `
          <li class="step" data-step="${i}" tabindex="0"><span class="step__n">${i + 1}</span><span class="step__txt"><b>${s.t}</b><span>${s.d}</span></span></li>`).join('')}
        </ol>
        <div class="juice__price"><span class="tag">$5</span><span>a cup · no refills · pressed to order</span></div>
      </div>`;
  };

  R.flavors = el => {
    el.className = 'ice__grid';
    el.innerHTML = `
      <div data-reveal>
        <div class="cone-box">
          <p class="cone-box__msg" aria-live="polite">Tap flavors to stack your cone</p>
          <div class="cone-box__scoops"></div>
          <svg class="cone-svg" viewBox="0 0 200 230" aria-hidden="true">
            <defs><pattern id="waffle" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="#e3a54a"/><path d="M0 0H22M0 0V22" stroke="#b97a2a" stroke-width="4"/></pattern></defs>
            <path d="M8 8 L100 226 L192 8 Z" fill="url(#waffle)" stroke="#8a5a1e" stroke-width="5" stroke-linejoin="round"/>
            <path d="M4 4 H196 V24 H4Z" fill="#f0c063" stroke="#8a5a1e" stroke-width="5" stroke-linejoin="round"/>
          </svg>
          <button class="btn btn--forest btn--sm cone-box__reset" type="button">Start over</button>
        </div>
      </div>
      <div>
        <div class="head head--left" style="margin-bottom:24px">
          <h2 class="split">The Flavor Board</h2>
          <p>Pick up to three. We’ll stack ’em, you lick ’em. Flavors rotate — ask what’s in the case today.</p>
        </div>
        <div class="flavors">${S.flavors.map((f, i) => `
          <button class="flv" type="button" data-flavor="${i}">
            <span class="dot" style="background:radial-gradient(circle at 35% 30%, ${f.c1}, ${f.c2})"></span>
            <span><b>${f.name}</b><span>${f.note}</span></span>
          </button>`).join('')}
        </div>
      </div>`;
  };

  R.store = el => {
    el.className = 'store';
    el.innerHTML = `
      <div class="aisles">${S.stock.map(c => `<div class="aisle" data-reveal><h3>${c.title}</h3><p>${c.items.join(' · ')}</p></div>`).join('')}</div>
      <aside class="hours-board" data-reveal>
        <h3>Open seven days</h3>
        ${window.statusPill()}
        ${window.hoursList()}
        <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="${S.tel}">${ICO.phone} Call ahead</a></div>
      </aside>`;
  };

  R.fuels = el => {
    el.className = 'pumps';
    el.innerHTML = S.fuels.map(f => `
      <div class="pump" data-reveal>
        <div class="pump__top"><span class="pump__now">Now available</span><span class="stk" data-sticker="pump" style="width:42px;height:42px;color:var(--cream)"></span></div>
        <div class="pump__grade">${f.grade}</div>
        <h3>${f.name}</h3>
        <p>${f.note}</p>
        <div class="gauge" aria-hidden="true"><svg viewBox="0 0 100 56">
          <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke="rgba(251,244,227,.18)" stroke-width="8" stroke-linecap="round"/>
          <path class="gauge__arc" d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke="#f3b63a" stroke-width="8" stroke-linecap="round" stroke-dasharray="132" stroke-dashoffset="132"/>
          <g class="needle" style="rotate:-90deg"><path d="M50 50 L50 14" stroke="#fbf4e3" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#fbf4e3"/></g>
        </svg></div>
      </div>`).join('');
  };

  R.faq = el => {
    el.innerHTML = S.faq.map(f => `
      <div class="qa"><button aria-expanded="false"><span class="plus">${ICO.plus}</span>${f.q}</button>
      <div class="qa__a"><div><p>${f.a}</p></div></div></div>`).join('');
  };

  R.social = el => {
    el.className = 'photo-deck';
    el.tabIndex = 0;
    el.setAttribute('role', 'group');
    el.setAttribute('aria-roledescription', 'photo stack');
    el.setAttribute('aria-label', 'Photos from around the corner. Tap, press Enter or drag for the next photo.');
    el.innerHTML = S.social.map(s => `<figure>${I(s.img, s.cap)}<figcaption>${s.cap}</figcaption></figure>`).join('');
  };

  R.map = el => {
    el.className = 'visit__grid';
    el.innerHTML = `
      <div class="map" data-reveal><iframe title="Map to Corner Market & Café" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${S.mapsEmbed}"></iframe></div>
      <div class="visit-card" data-reveal>
        <p class="addr">${S.address.line1}<br>${S.address.line2}</p>
        ${window.statusPill()}
        ${window.hoursList()}
        <div class="row">
          <a class="btn btn--forest" href="${S.mapsLink}" target="_blank" rel="noopener">${ICO.pin} Directions</a>
          <a class="btn" href="${S.tel}">${ICO.phone} Call</a>
        </div>
      </div>`;
  };

  /* 3D builder shell — the scene itself lives in builder3d.js (lazy module) */
  R.builder = el => {
    el.className = 'bld';
    el.innerHTML = `
      <div class="bld__tabs" role="tablist" aria-label="What are you building?">
        <button class="bld__tab" role="tab" aria-selected="true" data-mode="burger">${I('cut-burger', '')}Burger</button>
        <button class="bld__tab" role="tab" aria-selected="false" data-mode="pizza">${I('cut-pizza', '')}12" Pizza</button>
        <button class="bld__tab" role="tab" aria-selected="false" data-mode="dips">${I('cut-mozz', '')}Dips &amp; dressings</button>
      </div>
      <div class="bld__stage" role="img" aria-label="3D preview of your order">
        <p class="bld__loading">Warming up the griddle…</p>
        <div class="bld__fallback"><img src="assets/img/cut-burger.webp" alt="Jumbo cheeseburger"></div>
        <span class="bld__hint">${ICO.rotate} Drag to spin</span>
      </div>
      <div class="bld__panel">
        <div class="bld__opts"></div>
        <div class="ticket" aria-live="polite">
          <div class="ticket__row"><span class="ticket__name">Your order</span><span class="ticket__total">$0.00</span></div>
          <ul class="ticket__lines"></ul>
          <p class="ticket__note">Prices from the menu. Call it in and it’ll be ready when you pull up.</p>
          <div class="ticket__actions">
            <a class="btn btn--forest" href="${S.tel}">${ICO.phone} Call ${S.phone}</a>
            <button class="btn btn--sm btn--cream" type="button" data-copy style="--bg:var(--kraft)">Copy order</button>
          </div>
        </div>
      </div>`;
  };

  document.querySelectorAll('[data-c]').forEach(el => { const f = R[el.dataset.c]; if (f) f(el); });
  document.querySelectorAll('[data-img]').forEach(R.img);
  if (window.mountSticker) document.querySelectorAll('[data-sticker]').forEach(window.mountSticker);
})();
