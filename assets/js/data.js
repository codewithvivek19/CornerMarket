/* ================================================================
   Corner Market & Café — single source of content
   PLACEHOLDER = owner still needs to confirm.
   ================================================================ */
(function () {
  const U = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;
  const C = n => `assets/img/cut-${n}.webp`;

  /* Image slots: optional generated file (GRAPHICS-PROMPT.md) → fallback.
     cut-* files are the owner's own menu photography, cut out on-device. */
  const IMG = {
    'hero-burger':   { src: C('burger'), cut: true },
    'story-counter': { src: 'assets/img/story-counter.jpg', fb: U('1794433981801-680b57055fb4') },
    'dept-cafe':     { src: 'assets/img/dept-cafe.jpg',     fb: U('1568901346375-23c9450c58cd', 900) },
    'dept-icecream': { src: 'assets/img/dept-icecream.jpg', fb: U('1497034825429-c343d7c6a68f', 900) },
    'dept-market':   { src: 'assets/img/dept-market.jpg',   fb: U('1771772238766-8d6ebde8437e', 900) },
    'dept-fuel':     { src: 'assets/img/dept-fuel.jpg',     fb: U('1764538737417-3345e9f649e3', 900) },
    'dept-inn':      { src: 'assets/img/dept-inn.jpg',      fb: U('1711443418892-244b303a8cad', 900) },
    'icecream-hero': { src: 'assets/img/icecream-hero.jpg', fb: U('1782381513962-6395e8ea4de1', 2000) },
    'market-hero':   { src: 'assets/img/market-hero.jpg',   fb: U('1771772238766-8d6ebde8437e', 2000) },
    'market-firewood': { src: 'assets/img/market-firewood.jpg', fb: U('1761655622268-3707c5467749', 1000) },
    'fuel-hero':     { src: 'assets/img/fuel-hero.jpg',     fb: U('1780443217787-69f8ced5bb6d', 2000) },
    'inn-hero':      { src: 'assets/img/inn-hero.jpg',      fb: U('1711443418892-244b303a8cad', 2000) },
    'visit-storefront': { src: 'assets/img/visit-storefront.jpg', fb: U('1598559069352-3d8437b0d42c', 2000) },
    'menu-hero':     { src: 'assets/img/menu-hero.jpg',     fb: U('1607013251379-e6eecfffe234', 2000) },
    'social-ridge':  { src: 'assets/img/social-ridge.jpg',  fb: U('1612211894457-06f6f6cf8635', 900) },
    'social-creek':  { src: 'assets/img/social-creek.jpg',  fb: U('1706810693459-25f649381663', 900) },
    'social-cone':   { src: 'assets/img/social-cone.jpg',   fb: U('1629385697093-57be2cc97fa6', 900) },
    'social-coffee': { src: 'assets/img/social-coffee.jpg', fb: U('1521304243632-16b1b1d1cb51', 900) },
    'social-burger': { src: 'assets/img/social-burger.jpg', fb: U('1568901346375-23c9450c58cd', 900) },
  };
  ['burger','sandwich','hoagie','mozz','bread','quesadilla','juicer','rings','cottage','eggs','sausage','pancakes','omelet','pizza','wings','wingbites','biscuits','tacos']
    .forEach(n => { IMG['cut-' + n] = { src: C(n), cut: true }; });

  window.SITE = {
    name: 'Corner Market & Café',
    address: { line1: '4013 Troutdale Hwy', line2: 'Mouth of Wilson, VA 24363' },
    mapsLink: 'https://www.google.com/maps/search/?api=1&query=4013+Troutdale+Hwy+Mouth+of+Wilson+VA+24363',
    mapsEmbed: 'https://www.google.com/maps?q=4013+Troutdale+Hwy,+Mouth+of+Wilson,+VA+24363&z=14&output=embed',
    phone: '+1 276-579-4440',
    tel: 'tel:+12765794440',
    links: { instagram: '#', facebook: '#' }, // PLACEHOLDER

    /* FORMS — fill in one service and every form on the site starts sending.
       Web3Forms: endpoint 'https://api.web3forms.com/submit', accessKey '<key from web3forms.com>'
       Formspree: endpoint 'https://formspree.io/f/<form id>', accessKey ''
       Leave endpoint empty and forms say plainly that nothing was sent. */
    forms: { endpoint: '', accessKey: '' },

    /* PLACEHOLDER HOURS — day index 0 = Sunday */
    hours: [
      { open: '08:00', close: '18:00' }, { open: '07:00', close: '20:00' }, { open: '07:00', close: '20:00' },
      { open: '07:00', close: '20:00' }, { open: '07:00', close: '20:00' }, { open: '07:00', close: '20:00' },
      { open: '07:00', close: '20:00' },
    ],
    hoursPlaceholder: true,

    nav: [
      { label: 'Menu', href: 'menu.html' },
      { label: 'Build your order', href: 'index.html#builder' },
      { label: 'Ice Cream', href: 'icecream.html' },
      { label: 'Market', href: 'market.html' },
      { label: 'Fuel', href: 'fuel.html' },
      { label: 'The Inn', href: 'inn.html', soon: true },
      { label: 'Visit', href: 'visit.html' },
    ],

    departments: [
      { key: 'cafe',     title: 'The Café',   text: 'Breakfast plates, jumbo burgers, hoagies, 12" pizza and wings — all day off the flat-top.', link: 'menu.html', cta: 'See the menu', img: 'dept-cafe' },
      { key: 'icecream', title: 'Ice Cream',  text: 'Hand-dipped cones and cups for the drive home, or for right now.', link: 'icecream.html', cta: 'Flavor board', img: 'dept-icecream' },
      { key: 'market',   title: 'Market',     text: 'Groceries, cold drinks, camp basics and a little hardware.', link: 'market.html', cta: 'What we carry', img: 'dept-market' },
      { key: 'fuel',     title: 'Fuel',       text: 'Pumps right out front. Top off before the climb.', link: 'fuel.html', cta: 'At the pump', img: 'dept-fuel' },
      { key: 'inn',      title: 'The Inn',    text: 'A few quiet rooms upstairs. Not open yet — sign the guest book to hear first.', link: 'inn.html', cta: 'Coming soon', img: 'dept-inn', soon: true },
    ],

    favorites: [
      { name: 'Jumbo Bacon Cheeseburger', price: '$6.75', text: 'Lettuce, onion, mustard or mayo. Add chilli or slaw.', img: 'cut-burger' },
      { name: 'Steak & Cheese Hoagie',    price: '$6.50', text: 'Peppers, onions, mushrooms, lettuce, tomato, mayo.', img: 'cut-hoagie' },
      { name: 'Any 12" Pizza',            price: '$11.99', text: 'Original or thin crust. Every topping, no extra charge.', img: 'cut-pizza' },
      { name: 'Two-Egg Breakfast',        price: '$6.00', text: 'Bacon or sausage, with a biscuit or toast.', img: 'cut-eggs' },
      { name: 'Mozzarella Sticks',        price: '$5.00', text: 'Five of them, with Ranch, Honey Mustard or Marinara.', img: 'cut-mozz' },
      { name: 'Wings',                    price: '$4.99', text: 'Southern style or Hot ’n Spicy. Double order $9.69.', img: 'cut-wings' },
      { name: 'Chicken Quesadilla',       price: '$7.50', text: 'With onions, peppers, mushrooms and salsa.', img: 'cut-quesadilla' },
      { name: 'Western Omelet',           price: '$9.00', text: 'Ham, peppers, onions, mushrooms, tomato, cheese.', img: 'cut-omelet' },
    ],

    juice: [
      { t: 'Load four oranges', d: 'Drop four whole oranges into the orange pathway up top.' },
      { t: 'Cup under the spout', d: 'Set your cup under the juice collection area.' },
      { t: 'Press green, once', d: 'One press of the green start button. The machine does the rest.' },
      { t: 'Knob off when it’s full', d: 'Once your cup fills up, turn off the knob. That’s $5 well spent.' },
    ],

    /* PLACEHOLDER — confirm the real flavor list */
    flavors: [
      { name: 'Vanilla Bean',      note: 'The classic. Goes with everything, especially pie.', c1: '#f6ead0', c2: '#e9d3a3' },
      { name: 'Double Chocolate',  note: 'Dark, fudgy and unapologetic.',                      c1: '#7a4a2e', c2: '#4a2a18' },
      { name: 'Strawberry Patch',  note: 'Real berry pieces, summer in a scoop.',              c1: '#f4a3a8', c2: '#d9707b' },
      { name: 'Butter Pecan',      note: 'Buttery base with toasted pecans.',                  c1: '#f0cf8e', c2: '#c99a4e' },
      { name: 'Black Cherry',      note: 'Deep red with whole dark cherries.',                 c1: '#b8344c', c2: '#7d1f35' },
      { name: 'Cookies & Cream',   note: 'Vanilla packed with chocolate cookie chunks.',       c1: '#eee8dc', c2: '#cfc6b6', speck: true },
      { name: 'Mint Chip',         note: 'Cool mint with dark chocolate flakes.',              c1: '#bfe3c5', c2: '#86c495', speck: true },
      { name: 'Coffee Crunch',     note: 'Coffee ice cream with a toffee crunch.',             c1: '#c49a6c', c2: '#8a6040' },
    ],

    /* PLACEHOLDER — confirm shelves */
    stock: [
      { title: 'Groceries',            items: ['Milk & eggs', 'Bread', 'Cereal', 'Canned goods', 'Pasta', 'Cheese & deli', 'Condiments', 'Snacks'] },
      { title: 'Cold drinks & ice',    items: ['Soda & water', 'Sweet tea', 'Juice', 'Energy drinks', 'Bagged ice', 'Jerky', 'Candy'] },
      { title: 'Trail & camp',         items: ['Firewood', 'Charcoal', 'Bug spray', 'Sunscreen', 'Flashlights', 'Rain ponchos', 'Lighters'] },
      { title: 'Home & auto',          items: ['Motor oil', 'Washer fluid', 'Batteries', 'Cleaning supplies', 'Paper goods', 'Pet food'] },
      { title: 'Health & everyday',    items: ['First aid', 'Pain relief', 'Toothpaste', 'Soap & shampoo'] },
      { title: 'Corner goods',         items: ['Corner tees', 'Caps', 'Stickers', 'Mugs'] },
    ],

    /* PLACEHOLDER — confirm grades */
    fuels: [
      { name: 'Regular Unleaded', grade: '87', note: 'Everyday fill-ups.' },
      { name: 'Diesel',           grade: 'D',  note: 'For trucks and tractors.' },
      { name: 'Non-Ethanol',      grade: '90', note: 'Boats, mowers and small engines.' },
    ],

    faq: [
      { q: 'Can I call my order in?', a: 'Yes — call +1 276-579-4440 and it’ll be hot when you pull in. Use the builder above to figure out exactly what you want first.' },
      { q: 'What comes with an entrée?', a: 'Every entrée plate comes with two sides and one bread: a roll, cornbread, five hushpuppies or Texas toast.' },
      { q: 'How do the burger extras work?', a: 'Choose lettuce, onion, mustard or mayo. Then pick any one: bacon or chilli for $1, or slaw at no extra charge.' },
      { q: 'What’s the deal on pizza?', a: 'Any 12" pizza is $11.99 and each additional pizza $10.99. Original or thin crust, every topping free, double cheese +$2.19.' },
      { q: 'Is the orange juice really fresh?', a: 'Pressed in the machine right in front of you — four oranges per cup, $5, no refills.' },
      { q: 'When does the Inn open?', a: 'Soon — we’re still fluffing pillows. Sign the guest book on the Inn page and you’ll hear first.' },
    ],

    social: [
      { img: 'social-ridge',  cap: 'Morning over the ridge' },
      { img: 'social-burger', cap: 'Lunch, sorted' },
      { img: 'social-creek',  cap: 'Down by the creek' },
      { img: 'social-cone',   cap: 'One more scoop' },
      { img: 'social-coffee', cap: 'Coffee’s always on' },
    ],
    IMG,
  };

  /* <img> with automatic fallback */
  window.imgTag = (slot, alt = '', cls = '', attrs = '') => {
    const s = IMG[slot] || { src: slot };
    const fb = s.fb ? ` data-fb="${s.fb}"` : '';
    const lazy = /loading=/.test(attrs) ? '' : ' loading="lazy"';
    return `<img class="${cls}${s.cut ? ' is-cut' : ''}" src="${s.src}"${fb} alt="${alt}"${lazy} decoding="async" onerror="window.__fb&&__fb(this)" ${attrs}>`;
  };
  window.__fb = (el) => {
    if (el.dataset.fb && el.src.indexOf(el.dataset.fb) === -1) { el.src = el.dataset.fb; }
    else { el.onerror = null; el.classList.add('is-missing'); }
  };

  /* Shared icon set (one stroke weight) */
  const ico = (d, extra = '') => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  window.ICON = {
    arrow: ico('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    left: ico('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    phone: ico('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    pin: ico('<path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
    plus: ico('<path d="M12 5v14M5 12h14"/>'),
    rotate: ico('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),
    ig: ico('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'),
    fb: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.2V10H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
  };
})();
