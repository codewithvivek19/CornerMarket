/* Final menu, transcribed from the three printed panels:
   Breakfast & Pizzas · Lunch & Dinner · Kitchen Creations / Wings / Pastries.
   Prices exactly as printed. Spelling tidied ("Sqeezed" → "Squeezed" etc).
   img: file name in assets/img/v2/ (your generated images); fb: fallback that exists today. */
window.MENU2 = {
  parts: [
    { id: 'breakfast', label: 'Breakfast', title: 'Breakfast & pizzas', note: 'Served from sunup.' },
    { id: 'lunch', label: 'Lunch & dinner', title: 'Lunch & dinner', note: 'Off the flat-top, all afternoon.' },
    { id: 'kitchen', label: 'Kitchen creations', title: 'Kitchen creations', note: 'The bigger plates.', hidden: true },  // hidden for now; set hidden:false to bring it back
    { id: 'icecream', label: 'Ice cream', title: 'Ice cream', note: 'Hand-dipped, small cone or big cone.' },
    { id: 'bar', label: 'Open bar', title: 'The open bar', note: 'Cold beer and wine. 21 and over with a valid ID.' },
    { id: 'drinks', label: 'Drinks & sweets', title: 'Drinks & sweets', note: 'Hot, iced and pressed to order.' },
  ],
  sections: [
    /* ---------------- Breakfast & pizzas ---------------- */
    { part: 'breakfast', id: 'breakfast-plates', title: 'Breakfast plates', tag: 'Sunup', img: 'menu-breakfast-plates', fb: 'v2/menu-egg-pancake.webp',
      items: [
        { n: 'Two Eggs & Bacon or Sausage', p: '6.00', d: 'Your choice of bacon or sausage, with a biscuit or toast.' },
        { n: 'One Egg & a Pancake', p: '5.50', d: 'Your choice of bacon or sausage, with one pancake.' },
        { n: 'One Egg, Biscuit & Gravy', p: '6.50', d: 'Your choice of bacon or sausage, with a biscuit and gravy.' },
        { n: 'One Egg & French Toast', p: '6.50', d: 'Your choice of bacon or sausage, with French toast.' },
        { n: 'The Big Two-Egg', p: '7.50', d: 'Bacon or sausage, home fries or grits, with a biscuit or toast.' },
        { n: 'Tenderloin or Country Ham', p: '8.00', d: 'One egg with tenderloin or country ham, biscuit and gravy.' },
      ] },
    { part: 'breakfast', id: 'double-deal', title: 'Double deal', feature: true, img: 'menu-double-deal', fb: 'cut-biscuits.webp',
      items: [ { n: 'The Double Deal', p: '9.50', d: 'Two eggs with two sausage or six pieces of bacon, served with two biscuits and gravy.' } ] },
    { part: 'breakfast', id: 'omelets', title: 'Omelets', note: 'Served with your choice of biscuit or toast.', img: 'menu-omelet', fb: 'cut-omelet.webp',
      items: [
        { n: 'Cheese Omelet', p: '6.00' }, { n: 'Ham & Cheese Omelet', p: '7.00' }, { n: 'Bacon & Cheese Omelet', p: '7.00' },
        { n: 'Veggie Omelet', p: '6.50', d: 'Peppers, onions, mushrooms, tomatoes and cheese.' },
        { n: 'Western Omelet', p: '9.00', d: 'Peppers, onions, mushrooms, tomatoes, ham and cheese.' },
      ] },
    { part: 'breakfast', id: 'biscuits', title: 'Biscuits', compact: true, img: 'menu-biscuits-gravy', fb: 'cut-biscuits.webp',
      items: [
        { n: 'One Biscuit & Gravy', p: '3.00' }, { n: 'Two Biscuits & Gravy', p: '6.00' }, { n: 'Jelly', p: '2.00' }, { n: 'Tomato', p: '2.00' },
        { n: 'Egg', p: '3.00' }, { n: 'Sausage', p: '3.25' }, { n: 'Bacon', p: '3.25' }, { n: 'BLT', p: '4.50' }, { n: 'Chicken', p: '4.00' },
        { n: 'Tenderloin', p: '4.00' }, { n: 'Country Ham', p: '4.00' }, { n: 'Sausage, Egg & Cheese', p: '5.00' }, { n: 'Bacon, Egg & Cheese', p: '5.00' },
        { n: 'Egg & Cheese', p: '4.00' }, { n: 'Bacon, Sausage, Egg & Cheese', p: '7.00' },
      ], addons: [ ['Add egg', '1.25'], ['Add cheese', '0.50'] ] },
    { part: 'breakfast', id: 'breakfast-sides', title: 'Breakfast sides', compact: true, img: 'menu-pancakes', fb: 'cut-pancakes.webp',
      items: [
        { n: 'Tomato Slices (3)', p: '1.75' }, { n: 'Egg (each)', p: '3.00' }, { n: 'Biscuit or Toast', p: '1.75' }, { n: 'Sausage Patty (1)', p: '2.25' },
        { n: 'Bacon (2)', p: '2.50' }, { n: 'Bowl of Gravy', p: '2.00' }, { n: 'Home Fries', p: '2.75' }, { n: 'Hashbrown Patties (2)', p: '2.50' }, { n: 'Grits', p: '2.50' },
      ] },
    { part: 'breakfast', id: 'pizza', title: '12" pizza', kind: 'pizza', img: 'menu-pizza', fb: 'cut-pizza.webp',
      items: [ { n: 'Any 12" Pizza', p: '11.99' }, { n: 'Each Additional Pizza', p: '10.99' }, { n: 'Add Double Cheese', p: '2.19', d: '60 cal per slice original, 30 thin.' } ],
      crusts: [ { n: 'Original', d: 'Cheese pizza, 8 slices', cal: 230 }, { n: 'Thin', d: 'Cheese pizza, 16 slices', cal: 90 } ],
      toppings: [ ['Pepperoni', 30, 15], ['Italian Sausage', 45, 25], ['Beef', 30, 15], ['Bacon', 30, 15], ['Banana Peppers', 0, 0],
                  ['Mushrooms', 0, 0], ['Jalapeño Peppers', 0, 0], ['Bell Peppers', 0, 0], ['Black Olives', 10, 5], ['Onions', 0, 0] ] },
    { part: 'breakfast', id: 'wings-classic', title: 'Wings & wingbites', img: 'menu-wings', fb: 'cut-wings.webp',
      items: [
        { n: 'Wings, Single Order', p: '4.99', d: 'Southern style or hot ’n spicy.' }, { n: 'Wings, Double Order', p: '9.69' },
        { n: 'Wings Combo', p: '21.19', d: 'A pizza and a double order of wings.' },
        { n: 'Wingbites, Single Order', p: '3.39', d: 'Buffalo or home style.' }, { n: 'Wingbites, Double Order', p: '6.19' },
        { n: 'Wingbites Combo', p: '17.59', d: 'A pizza and a double order of wingbites.' },
      ] },

    /* ---------------- Lunch & dinner ---------------- */
    { part: 'lunch', id: 'appetizers', title: 'Appetizers', note: 'Served with ranch, honey mustard or marinara.', img: 'menu-mozz-sticks', fb: 'cut-mozz.webp',
      items: [
        { n: 'Mozzarella Sticks (5)', p: '5.00' }, { n: 'Fried Pickles', p: '5.00' }, { n: 'Chilli Cheese Fries', p: '5.00' },
        { n: 'Jalapeño Poppers (5)', p: '5.00' }, { n: 'Chicken Nuggets (5)', p: '4.00' }, { n: 'Chicken Tenders (3)', p: '6.50' },
      ] },
    { part: 'lunch', id: 'burgers', title: 'Burgers', note: 'With your choice of lettuce, onion, tomato, mustard or mayo.', img: 'menu-bacon-cheeseburger', fb: 'hero-burger.webp',
      items: [ { n: 'Jumbo Hamburger', p: '5.50' }, { n: 'Jumbo Cheeseburger', p: '5.75' }, { n: 'Double Jumbo Hamburger', p: '8.75' }, { n: 'Jumbo Bacon Cheeseburger', p: '6.75' } ],
      pick: { label: 'Pick any one', opts: [ ['Bacon*', '1.00'], ['Chilli', '1.00'], ['Slaw', 'no charge'] ] } },
    { part: 'lunch', id: 'sandwiches', title: 'Sandwiches', note: 'On a bun, Texas toast, white or wheat bread.', img: 'menu-sandwich', fb: 'cut-sandwich.webp',
      items: [
        { n: 'BLT', p: '4.50' }, { n: 'Chuckwagon', p: '4.00' }, { n: 'Grilled Chicken', p: '5.00' }, { n: 'Chicken Salad Sandwich', p: '4.00' },
        { n: 'Fish Sandwich', p: '6.00' }, { n: 'Grilled Cheese', p: '3.50' }, { n: 'Grilled Ham & Cheese', p: '5.00' }, { n: 'Hot Dog', p: '2.75' },
      ] },
    { part: 'lunch', id: 'hoagies', title: 'Hoagies', img: 'menu-steak-hoagie', fb: 'cut-hoagie.webp',
      items: [
        { n: 'Steak & Cheese', p: '6.50', d: 'Peppers, onions, mushrooms, lettuce, tomato, mayo.' },
        { n: 'Submarine', p: '6.50', d: 'Ham, turkey, cheese, lettuce, tomato, mayo.' },
        { n: 'Club Sandwich', p: '6.50', d: 'Ham, turkey, cheese, bacon, lettuce, tomato and mayo on three slices of bread.' },
      ] },
    { part: 'lunch', id: 'entrees', title: 'Entrées', note: 'Served with your choice of two sides and one bread.', img: 'menu-entree', fb: 'cut-bread.webp',
      items: [
        { n: 'Pork BBQ Plate', p: '9.50' }, { n: 'Country Ham Plate', p: '9.50' }, { n: 'Chicken Fried Steak', p: '9.50' }, { n: 'Chicken Tenders (4)', p: '10.50' },
        { n: 'Vegetable Plate', p: '7.50' }, { n: 'Grilled Chicken Breast', p: '10.50' }, { n: '8 oz. Hamburger Steak', p: '10.50' },
        { n: 'Whitefish', p: '12.00' }, { n: 'Flounder', p: '12.00' }, { n: 'Popcorn Chicken', p: '8.00' },
      ] },
    { part: 'lunch', id: 'sides', title: 'Side orders', note: 'Pick two with any entrée.', compact: true, img: 'menu-sides', fb: 'cut-rings.webp',
      items: ['Mac & Cheese', 'Cole Slaw', 'Pinto Beans', 'Cottage Cheese', 'Green Beans', 'Baked Apples', 'Fried Okra', 'Orange Fluff Salad', 'Onion Rings',
              'Sweet Potato Fries', 'Mashed Potatoes', 'Potato Salad', 'Crinkle Cut Fries'].map(n => ({ n, p: '2.50' })) },
    { part: 'lunch', id: 'breads', title: 'Breads', compact: true, img: 'menu-breads', fb: 'cut-bread.webp',
      items: [ { n: 'Roll (1)', p: '1.00' }, { n: 'Cornbread (1)', p: '1.00' }, { n: 'Hushpuppies (5)', p: '1.00' }, { n: 'Texas Toast (1)', p: '1.00' } ] },
    { part: 'lunch', id: 'quesadillas', title: 'Quesadillas', note: 'Served with onions, peppers, mushrooms and salsa.', img: 'menu-quesadilla', fb: 'cut-quesadilla.webp',
      items: [ { n: 'Chicken & Cheese', p: '7.50' }, { n: 'Steak & Cheese', p: '7.50' } ] },
    { part: 'lunch', id: 'salads', title: 'Salads', note: 'Made fresh daily. Ranch, Italian, Thousand Island, French, blue cheese, raspberry vinaigrette or honey mustard.', img: 'menu-salad', fb: 'cut-cottage.webp',
      items: [
        { n: 'Side Salad', p: '3.50' },
        { n: 'Chef Salad', p: '7.50', d: 'Fresh lettuce and cucumber topped with shredded cheese and diced tomatoes.' },
        { n: 'Taco Salad', p: '7.50', d: 'Taco chips topped with lettuce, cucumber, diced tomatoes, shredded cheese, salsa and taco meat.' },
        { n: 'Cold Plate', p: '7.50', d: 'A bed of lettuce with cottage cheese, cucumber, diced tomatoes and chicken.' },
      ],
      pick: { label: 'Chef salad: pick any one', opts: [ ['Grilled chicken', ''], ['Ham & turkey', ''], ['Popcorn chicken', ''] ] } },

    /* ---------------- Kitchen creations ---------------- */
    { part: 'kitchen', id: 'creations', title: 'Kitchen creations', kind: 'feature-cards', img: 'menu-tacos', fb: 'cut-tacos.webp',
      items: [
        { n: 'Shrimp Taco', p: '18', d: 'Seasoned shrimp, sautéed, grilled or crispy battered, in warm corn or flour tortillas with crunchy slaw, a creamy sauce and bright citrus.', img: 'menu-shrimp-taco', fb: 'cut-tacos.webp' },
        { n: 'Philly Taco', p: '18', d: 'A Philadelphia mash-up: a cheesesteak wrapped inside a jumbo slice of pizza.', img: 'menu-philly-taco', fb: 'cut-hoagie.webp' },
        { n: 'Fish Taco', p: '18', d: 'Cooked fish in a tortilla, topped with fresh vegetables, sauce and lime.', img: 'menu-fish-taco', fb: 'cut-tacos.webp' },
      ] },
    { part: 'kitchen', id: 'garbage-burger', title: 'Garbage burger', kind: 'hero-item', img: 'menu-garbage-burger', fb: 'hero-burger.webp',
      items: [ { n: 'Garbage Burger*', p: '16', d: 'A juicy beef patty with cheddar, pulled pork BBQ, slaw and mayo, served with fries.' } ] },
    { part: 'kitchen', id: 'big-appetizers', title: 'Shareable appetizers', img: 'menu-nachos', fb: 'cut-tacos.webp',
      items: [
        { n: 'Pickle Poppers (V)', p: '12', d: 'Breaded fried pickles stuffed with cream cheese, served with ranch.' },
        { n: 'Nachos Grande', p: '14', d: 'Fresh tortilla chips with melted mixed cheese, onions, tomatoes, jalapeños and sour cream.' },
        { n: 'Street Corn Ribs', p: '12', d: 'Corn ribs with street-corn seasoning, lime, salt and parmesan, served with ranch.' },
      ],
      addons: [ ['Add jalapeño cheddar sauce', '1.00'] ],
      pick: { label: 'Nachos: pick any one', opts: [ ['Chilli', ''], ['Pulled pork BBQ', ''], ['Grilled chicken', ''] ] } },
    { part: 'kitchen', id: 'party-wings', title: 'Big party wings', kind: 'wings', img: 'menu-party-wings', fb: 'cut-wings.webp',
      sizes: [ ['Small', '6 pc', '10'], ['Medium', '12 pc', '16'], ['Large', '24 pc', '29'] ],
      sauces: ['BBQ', 'Garlic Parmesan', 'Lemon Pepper', 'Sweet Chilli Buffalo', 'Sweet Chilli Gochujang', 'Red Hot Mild', 'Mango Habanero', 'Garlic Buffalo', 'Red Hot Buffalo', 'Xtra Hot Buffalo'],
      items: [] },

    /* ---------------- Drinks & sweets ---------------- */
    { part: 'drinks', id: 'coffee', title: 'Coffee & tea', note: 'Espresso drinks served hot or cold.', img: 'menu-coffee', fb: 'hero-cup-coffee.webp',
      items: [
        { n: 'Coffee', p: '1.75', d: 'Regular or decaf.' }, { n: 'Single Espresso Shot', p: '3.00' }, { n: 'Cappuccino', p: '4.50' }, { n: 'Latte', p: '4.50' },
        { n: 'Iced Tea', p: '2.50', d: 'Sweet or unsweet.' }, { n: 'Hot Tea', p: '2.50', d: 'No refills.' }, { n: 'Fountain Drinks', p: '2.50' },
      ] },
    { part: 'drinks', id: 'oj', title: 'Fresh-squeezed OJ', feature: true, img: 'menu-fresh-oj', fb: 'hero-cup-oj.webp',
      items: [ { n: 'Fresh-Squeezed Orange Juice', p: '5.00', d: 'Per cup, pressed in front of you. No refills.' } ] },
    { part: 'drinks', id: 'pastries', title: 'Pastries', kind: 'sweets', img: 'menu-pastries', fb: 'cut-biscuits.webp',
      items: [
        { n: 'Peach Cobbler', p: '2.99' }, { n: 'Blackberry Cobbler', p: '2.99' }, { n: 'Cherry Cobbler', p: '2.99' },
        { n: 'Key Lime Pie', p: '3.99', check: 'Printed as “Keplene Pie”. Confirm with the owner.' },
        { n: 'Chocolate Pie', p: '3.99' }, { n: 'Lemon Pie', p: '3.99' }, { n: 'Coconut Cake', p: '3.99' }, { n: 'Chocolate Cake', p: '3.99' }, { n: 'Raspberry Cake', p: '3.99' },
      ] },

    /* ---------------- Ice cream (no prices) ---------------- */
    { part: 'icecream', id: 'ice-cream', title: 'Ice cream', kind: 'icecream', img: 'menu-icecream', fb: 'social-cone.jpg',
      cones: [ { n: 'Small cone', d: 'A classic cake or sugar cone.' }, { n: 'Big cone', d: 'A bigger cone for a bigger day.' } ],
      scoops: ['1 scoop', '2 scoops', '3 scoops'],
      note: 'Flavors change with the season. Ask what’s in the case today.' },

    /* ---------------- Open bar (separate from the drinks menu, no prices) ---------------- */
    { part: 'bar', id: 'bar', title: 'The open bar', kind: 'bar', img: 'menu-bar', fb: 'v2/bar-scene.svg',
      groups: [
        { n: 'Beer', ico: 'i-beer', d: 'Ice-cold bottles and cans, with local picks when we can get them.', items: ['Domestic bottles', 'Craft & local cans', 'Seasonal picks'] },
        { n: 'Wine', ico: 'i-wine', d: 'By the glass or the bottle.', items: ['Red', 'White', 'Rosé'] },
        { n: 'Cocktails', ico: 'i-cocktail', d: 'Mixed at the bar. Ask what’s shaking today.', items: ['House classics', 'Seasonal specials', 'Ask the bartender'] },
      ],
      note: 'Ask the counter what’s pouring today. 21 and over with a valid ID. Please drink responsibly.' },
  ],
  advisory: 'Disclosure/Consumer Advisory: Consumption of undercooked meat, poultry, eggs, or seafood may increase the risk of foodborne illness. Inform your server of any dietary restrictions. • These items may be served undercooked. Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illnesses.',
};
