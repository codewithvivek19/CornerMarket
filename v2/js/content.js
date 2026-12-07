/* Content for the Stillgrove-structure build. Prices are exactly as printed on the menu. */
window.CORNER = {
  tel: 'tel:+12765794440',
  phone: '+1 276-579-4440',
  img: '../assets/img/',
  /* Forms: paste a Web3Forms access key to switch them on.
     endpoint 'https://api.web3forms.com/submit', accessKey '<key from web3forms.com>'.
     Empty endpoint = forms tell people plainly that nothing was sent and to call. */
  forms: { endpoint: '', accessKey: '' },
  // Nine counter favorites (the template's nine-card grid). img → assets/img/
  menu: [
    { n: 'One Egg & a Pancake',       d: 'With your choice of bacon or sausage.',            p: '$5.50',  v2: 'menu-egg-pancake', img: 'cut-pancakes.webp' },
    { n: 'Jumbo Bacon Cheeseburger',  d: 'Lettuce, onion, mustard or mayo.',                 p: '$6.75',  v2: 'menu-bacon-cheeseburger', img: 'hero-burger.webp' },
    { n: 'Any 12" Pizza',             d: 'Original or thin crust. Every topping free.',      p: '$11.99', v2: 'menu-pizza', img: 'cut-pizza.webp' },
    { n: 'Steak & Cheese Hoagie',     d: 'Peppers, onions, mushrooms, lettuce, tomato.',     p: '$6.50',  v2: 'menu-steak-hoagie', img: 'cut-hoagie.webp' },
    { n: 'Wings',                     d: 'Southern style or hot ’n spicy. Single order.',    p: '$4.99',  v2: 'menu-wings', img: 'cut-wings.webp' },
    { n: 'Chicken Quesadilla',        d: 'Onions, peppers, mushrooms and salsa.',            p: '$7.50',  v2: 'menu-quesadilla', img: 'cut-quesadilla.webp' },
    { n: 'Mozzarella Sticks',         d: 'Five, with ranch, honey mustard or marinara.',     p: '$5.00',  v2: 'menu-mozz-sticks', img: 'cut-mozz.webp' },
    { n: 'Two Biscuits & Gravy',      d: 'Soft biscuits under a ladle of country gravy.',    p: '$6.00',  v2: 'menu-biscuits-gravy', img: 'cut-biscuits.webp' },
    { n: 'Fresh-Squeezed OJ',         d: 'Four oranges, pressed while you watch.',           p: '$5.00',  v2: 'menu-fresh-oj', img: 'hero-cup-oj.webp' },
  ],
  faq: [
    { q: 'Can I call my order in?', a: 'Yes. Call +1 276-579-4440 and it’ll be hot when you pull in.' },
    { q: 'What comes with an entrée?', a: 'Every entrée plate comes with two sides and one bread: a roll, cornbread, five hushpuppies or Texas toast.' },
    { q: 'How do the burger extras work?', a: 'Choose lettuce, onion, mustard or mayo. Then pick any one: bacon or chilli for $1, or slaw at no extra charge.' },
    { q: 'What’s the deal on pizza?', a: 'Any 12" pizza is $11.99 and each additional pizza $10.99. Original or thin crust, every topping free, double cheese +$2.19.' },
    { q: 'Is the orange juice really fresh?', a: 'Pressed in the machine right in front of you. Four oranges per cup, $5, no refills.' },
  ],
};
