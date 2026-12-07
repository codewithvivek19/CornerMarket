/* Sky hero (Machi-style): two Corner cups floating in the real sky over Mouth of Wilson.
   Takes over the home hero automatically once the Codex cup images exist in assets/img/.
   Preview before then with ?hero=sky (stand-in images) and ?sky=day|golden|night. */
(function () {
  const sky = document.querySelector('.skyhero'), stage = document.querySelector('.hero');
  if (!sky || !stage) { window.__heroChoice = Promise.resolve('stage'); return; }
  const q = new URLSearchParams(location.search);
  const preview = q.get('hero') === 'sky';
  const style = (window.SITE && SITE.heroStyle) || 'auto';
  const CUPS = ['assets/img/hero-cup-coffee.webp', 'assets/img/hero-cup-oj.webp'];
  const STAND_INS = ['assets/img/hero-burger.webp', 'assets/img/cut-pizza.webp'];
  const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; });

  const decide = preview ? Promise.resolve(true)
    : style === 'stage' ? Promise.resolve(false)
    : Promise.race([Promise.all(CUPS.map(load)).then(ok => ok.every(Boolean)), new Promise(r => setTimeout(() => r(false), 900))]);

  window.__heroChoice = decide.then(async useSky => {
    if (!useSky) { sky.remove(); return 'stage'; }

    // the sky over the corner right now (America/New_York)
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', hourCycle: 'h12' }).formatToParts(new Date());
    const g = t => (p.find(x => x.type === t) || {}).value;
    const h24 = +new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: '2-digit', hourCycle: 'h23' }).format(new Date());
    let tod = h24 >= 6 && h24 < 16 ? 'day' : h24 >= 16 && h24 < 20 ? 'golden' : 'night';
    if (['day', 'golden', 'night'].includes(q.get('sky'))) tod = q.get('sky');
    sky.classList.add('sky--' + tod);
    const chip = sky.querySelector('[data-sky-time]');
    if (chip) chip.textContent = `${g('hour')}:${g('minute')} ${(g('dayPeriod') || '').toLowerCase()} · the sky over Mouth of Wilson`;

    const bg = sky.querySelector('.sky__img');
    bg.onerror = () => bg.remove();          // gradient sky stands in until Codex skies exist
    bg.src = `assets/img/hero-sky-${tod}.jpg`;

    const real = await Promise.all(CUPS.map(load));
    sky.querySelectorAll('.sky__cup').forEach((img, i) => { img.src = real[i] ? CUPS[i] : STAND_INS[i]; if (!real[i]) img.classList.add('is-standin'); });

    if (tod === 'day') document.querySelector('.hdr')?.classList.add('hdr--light');
    stage.remove();
    sky.hidden = false;
    return 'sky';
  });
})();
