/* Transcribed from the two-page printed menu (Lunch & Dinner · Breakfast & Pizzas).
   Spelling cleaned up; prices exactly as printed. */
window.MENU = [
  { part: 'Breakfast', id: 'breakfast-plates', title: 'Breakfast Plates', img: 'assets/img/cut-eggs.webp',
    items: [
      { n: 'Two Eggs, Bacon or Sausage', p: '$6.00', d: 'With a biscuit or toast.' },
      { n: 'One Egg & a Pancake', p: '$5.50', d: 'With your choice of bacon or sausage.' },
      { n: 'One Egg, Biscuit & Gravy', p: '$6.50', d: 'With your choice of bacon or sausage.' },
      { n: 'One Egg & French Toast', p: '$6.50', d: 'With your choice of bacon or sausage.' },
      { n: 'The Big Two-Egg', p: '$7.50', d: 'Bacon or sausage, home fries or grits, and a biscuit or toast.' },
      { n: 'Tenderloin or Country Ham', p: '$8.00', d: 'One egg with tenderloin or country ham, biscuit and gravy.' },
    ] },
  { part: 'Breakfast', id: 'omelets', title: 'Omelets', note: 'Served with your choice of biscuit or toast.', img: 'assets/img/cut-omelet.webp',
    items: [
      { n: 'Cheese Omelet', p: '$6.00' },
      { n: 'Ham & Cheese Omelet', p: '$7.00' },
      { n: 'Bacon & Cheese Omelet', p: '$7.00' },
      { n: 'Veggie Omelet', p: '$6.50', d: 'Peppers, onions, mushrooms, tomatoes and cheese.' },
      { n: 'Western Omelet', p: '$9.00', d: 'Peppers, onions, mushrooms, tomatoes, ham and cheese.' },
    ] },
  { part: 'Breakfast', id: 'biscuits', title: 'Biscuits & Sandwiches', img: 'assets/img/cut-biscuits.webp',
    items: [
      { n: 'One Biscuit & Gravy', p: '$3.00' }, { n: 'Two Biscuits & Gravy', p: '$6.00' },
      { n: 'Jelly', p: '$2.00' }, { n: 'Tomato', p: '$2.00' }, { n: 'Egg', p: '$3.00' },
      { n: 'Sausage', p: '$3.25' }, { n: 'Bacon', p: '$3.25' }, { n: 'Tenderloin', p: '$4.00' },
      { n: 'Country Ham', p: '$4.00' }, { n: 'BLT', p: '$4.50' }, { n: 'Chicken', p: '$4.00' },
    ], addons: ['Add egg +$1.25', 'Add cheese +$0.50'] },
  { part: 'Breakfast', id: 'double-deal', title: 'Double Deal', img: 'assets/img/cut-sausage.webp',
    items: [ { n: 'The Double Deal', p: '$9.50', d: 'Two eggs with two sausage or six pieces of bacon, served with two biscuits and gravy.' } ] },
  { part: 'Breakfast', id: 'breakfast-sides', title: 'Breakfast Sides', img: 'assets/img/cut-pancakes.webp',
    items: [
      { n: 'Tomato Slices (3)', p: '$1.75' }, { n: 'Egg (each)', p: '$3.00' }, { n: 'Biscuit or Toast', p: '$1.75' },
      { n: 'Sausage Patty (1)', p: '$2.25' }, { n: 'Bacon (2)', p: '$2.50' }, { n: 'Bowl of Gravy', p: '$2.00' },
      { n: 'Home Fries', p: '$2.75' }, { n: 'Hashbrown Patties (2)', p: '$2.50' }, { n: 'Grits', p: '$2.50' },
      { n: 'Tenderloin', p: '$4.00' }, { n: 'Country Ham', p: '$4.00' }, { n: 'Sausage, Egg & Cheese', p: '$5.00' },
      { n: 'Bacon, Egg & Cheese', p: '$5.00' }, { n: 'Egg & Cheese', p: '$4.00' }, { n: 'Bacon, Sausage, Egg & Cheese', p: '$7.00' },
    ] },

  { part: 'Lunch & Dinner', id: 'appetizers', title: 'Appetizers', note: 'Served with your choice of Ranch, Honey Mustard or Marinara.', img: 'assets/img/cut-mozz.webp',
    items: [
      { n: 'Mozzarella Sticks (5)', p: '$5.00' }, { n: 'Fried Pickles', p: '$5.00' }, { n: 'Chilli Cheese Fries', p: '$5.00' },
      { n: 'Jalapeño Poppers (5)', p: '$5.00' }, { n: 'Chicken Nuggets (5)', p: '$4.00' }, { n: 'Chicken Tenders (3)', p: '$6.50' },
    ] },
  { part: 'Lunch & Dinner', id: 'burgers', title: 'Burgers', note: 'Served with your choice of lettuce, onion, mustard or mayo.', img: 'assets/img/cut-burger.webp',
    items: [
      { n: 'Jumbo Hamburger', p: '$5.50' }, { n: 'Jumbo Cheeseburger', p: '$5.75' },
      { n: 'Double Jumbo Hamburger', p: '$8.75' }, { n: 'Jumbo Bacon Cheeseburger', p: '$6.75' },
    ], addons: ['Pick any one: bacon +$1.00', 'Chilli +$1.00', 'Slaw — no extra charge'] },
  { part: 'Lunch & Dinner', id: 'sandwiches', title: 'Sandwiches', note: 'On a bun, Texas toast, white or wheat bread.', img: 'assets/img/cut-sandwich.webp',
    items: [
      { n: 'BLT', p: '$4.50' }, { n: 'Chuckwagon', p: '$4.00' }, { n: 'Grilled Chicken', p: '$5.00' }, { n: 'Chicken Salad Sandwich', p: '$4.00' },
      { n: 'Fish Sandwich', p: '$6.00' }, { n: 'Grilled Cheese', p: '$3.50' }, { n: 'Grilled Ham & Cheese', p: '$5.00' }, { n: 'Hot Dog', p: '$2.75' },
    ] },
  { part: 'Lunch & Dinner', id: 'hoagies', title: 'Hoagies', img: 'assets/img/cut-hoagie.webp',
    items: [
      { n: 'Steak & Cheese', p: '$6.50', d: 'Peppers, onions, mushrooms, lettuce, tomato, mayo.' },
      { n: 'Submarine', p: '$6.50', d: 'Ham, turkey, cheese, lettuce, tomato, mayo.' },
      { n: 'Club Sandwich', p: '$6.50', d: 'Ham, turkey, cheese, bacon, lettuce, tomato, mayo on three slices of bread.' },
    ] },
  { part: 'Lunch & Dinner', id: 'entrees', title: 'Entrées', note: 'Served with your choice of two sides and one bread.', img: 'assets/img/cut-bread.webp',
    items: [
      { n: 'Pork BBQ Plate', p: '$9.50' }, { n: 'Country Ham Plate', p: '$9.50' }, { n: 'Chicken Fried Steak', p: '$9.50' },
      { n: 'Chicken Tenders (4)', p: '$10.50' }, { n: 'Vegetable Plate', p: '$7.50' }, { n: 'Grilled Chicken Breast', p: '$10.50' },
      { n: '8 oz. Hamburger Steak', p: '$10.50' }, { n: 'Whitefish', p: '$12.00' }, { n: 'Flounder', p: '$12.00' }, { n: 'Popcorn Chicken', p: '$8.00' },
    ] },
  { part: 'Lunch & Dinner', id: 'quesadillas', title: 'Quesadillas', note: 'Served with onions, peppers, mushrooms and salsa.', img: 'assets/img/cut-quesadilla.webp',
    items: [ { n: 'Chicken & Cheese', p: '$7.50' }, { n: 'Steak & Cheese', p: '$7.50' } ] },
  { part: 'Lunch & Dinner', id: 'salads', title: 'Salads', note: 'Made fresh daily. Dressings: Ranch, Italian, Thousand Island, French, Blue Cheese, Raspberry Vinaigrette, Honey Mustard.', img: 'assets/img/cut-tacos.webp',
    items: [
      { n: 'Side Salad', p: '$3.50' },
      { n: 'Chef Salad', p: '$7.50', d: 'Fresh lettuce and cucumber topped with shredded cheese and diced tomatoes. Pick any one: grilled chicken, ham-turkey or popcorn chicken.' },
      { n: 'Taco Salad', p: '$7.50', d: 'Taco chips topped with lettuce, cucumber, diced tomatoes, shredded cheese, salsa and taco meat.' },
      { n: 'Cold Plate', p: '$7.50', d: 'A bed of lettuce with cottage cheese, cucumber, diced tomatoes and chicken salad.' },
    ] },
  { part: 'Lunch & Dinner', id: 'sides', title: 'Side Orders', note: 'Pick two with any entrée.', img: 'assets/img/cut-rings.webp',
    items: ['Mac & Cheese', 'Cole Slaw', 'Pinto Beans', 'Cottage Cheese', 'Green Beans', 'Baked Apples', 'Fried Okra', 'Orange Fluff Salad', 'Onion Rings', 'Sweet Potato Fries', 'Mashed Potatoes', 'Potato Salad', 'Crinkle Cut Fries'].map(n => ({ n, p: '$2.50' })) },
  { part: 'Lunch & Dinner', id: 'breads', title: 'Breads', img: 'assets/img/cut-bread.webp',
    items: [ { n: 'Roll (1)', p: '$1.00' }, { n: 'Cornbread (1)', p: '$1.00' }, { n: 'Hushpuppies (5)', p: '$1.00' }, { n: 'Texas Toast (1)', p: '$1.00' } ] },

  { part: 'Pizza & Wings', id: 'pizza', title: '12" Pizza', note: 'Original crust: 8 slices, 230 cal/slice. Thin crust: 16 slices, 90 cal/slice. All toppings, no extra charge.', img: 'assets/img/cut-pizza.webp',
    items: [
      { n: 'Any 12" Pizza', p: '$11.99' }, { n: 'Each Additional Pizza', p: '$10.99' }, { n: 'Add Double Cheese', p: '$2.19' },
    ], addons: ['Pepperoni', 'Italian Sausage', 'Beef', 'Bacon', 'Banana Peppers', 'Mushrooms', 'Jalapeño Peppers', 'Bell Peppers', 'Black Olives', 'Onions'] },
  { part: 'Pizza & Wings', id: 'wings', title: 'Wings & Wingbites', img: 'assets/img/cut-wings.webp',
    items: [
      { n: 'Wings — Single Order', p: '$4.99', d: 'Southern style or Hot ’n Spicy.' }, { n: 'Wings — Double Order', p: '$9.69' },
      { n: 'Wings Combo', p: '$21.19', d: 'A pizza and a double order of wings.' },
      { n: 'Wingbites — Single Order', p: '$3.39', d: 'Buffalo or home style.' }, { n: 'Wingbites — Double Order', p: '$6.19' },
      { n: 'Wingbites Combo', p: '$17.59', d: 'A pizza and a double order of wingbites.' },
    ] },

  { part: 'Drinks', id: 'drinks', title: 'Drinks', note: 'Espresso drinks served hot or cold.', img: 'assets/img/cut-juicer.webp',
    items: [
      { n: 'Coffee', p: '$1.75', d: 'Regular or decaf.' }, { n: 'Single Espresso Shot', p: '$3.00' },
      { n: 'Cappuccino', p: '$4.50' }, { n: 'Latte', p: '$4.50' },
      { n: 'Iced Tea', p: '$2.50', d: 'Sweet or unsweet.' }, { n: 'Hot Tea', p: '$2.50', d: 'No refills.' },
      { n: 'Fountain Drinks', p: '$2.50' }, { n: 'Fresh-Squeezed Orange Juice', p: '$5.00', d: 'Per cup, pressed in front of you. No refills.' },
    ] },
];
window.MENU_ADVISORY = 'Consumption of undercooked meat, poultry, eggs or seafood may increase the risk of foodborne illness. Some items may be served undercooked. Please tell us about any dietary restrictions.';
