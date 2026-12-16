# Codex: Corner Market & Café image pack (final)

> **Faster route:** Claude can now generate these directly with `python3 v2/tools/codex_img.py` (run from the project root). It runs your local Codex in a lean mode (about 11k Codex tokens per image instead of about 19k) and saves webp files straight into `assets/img/v2/`. Example: `python3 v2/tools/codex_img.py --name menu-pie --prompt "a slice of apple pie on a plate"`, or `--jobs list.json` for a batch. Existing files are kept unless `--force` is given.

Paste the block between the two lines into Codex as one task. It produces every food, ice cream, bar and merchandise photo the site uses.
Codex should save each file to `assets/img/v2/` under the exact name in the tables. A file that matches a name already there replaces it, and each new slot replaces its stand-in automatically. No code changes are needed.

---

You are producing the complete photo set for **Corner Market & Café**, a country café, market, ice cream counter, bar and fuel stop in Mouth of Wilson, Virginia, at the foot of the Blue Ridge. Generate every file below in one consistent style. Save each one under its exact filename and size in `assets/img/v2/`, as `.webp` at quality 90.

## Rules for every image (read twice)
1. **No logos, no branding, no text.** Packaging, paper, cups, sleeves, boats and stickers are plain: plain forest-green paper, plain kraft or plain cream. There are no circles, badges, labels or blank areas where a logo would go. No words or numbers anywhere in the frame.
2. **Photorealistic food photography.** Real ingredients, honest diner-style portions, natural textures (crisp edges, melted cheese, grill marks, steam where hot). Nothing plastic, waxy or over-saturated. No impossible geometry: count the items you were asked for and show exactly that many.
3. **Match the menu.** Show only the ingredients listed for each item. Do not add garnishes that aren't listed.
4. **House look.** Seamless warm peach backdrop `#F2DCC6`. Soft daylight key from the upper left, a gentle shadow falling lower right, and a slight vignette at most. Camera at a three-quarter angle about 30° above the table, 85 mm, with the dish fully sharp. The subject fills about 70% of the frame, centred, with clear backdrop on all four sides and nothing cropped by the edge.
5. **Props only from this set:** cream enamel plates with a thin forest-green rim (`#133D2B`), plain forest-green paper boats lined with cream deli paper, worn wooden boards, plain clear cups, plain cream ramekins. At most one prop per image beyond the dish.
6. No people, no hands, no cutlery in motion, no smoke effects, no watermarks.

## A. Menu food (1254 × 1254)
| File | Subject |
|---|---|
| `menu-egg-pancake.webp` | One sunny-side-up egg, one thick buttermilk pancake with a melting pat of butter, two strips of crisp bacon, on a cream enamel plate |
| `menu-breakfast-plates.webp` | Two fried eggs, two sausage links and a split buttermilk biscuit on a cream enamel plate |
| `menu-double-deal.webp` | Two eggs, two sausage patties, two split biscuits under peppered sausage gravy, on a cream enamel plate |
| `menu-omelet.webp` | A folded western omelet showing peppers, onions, mushrooms, tomato and diced ham, a buttered biscuit beside it |
| `menu-biscuits-gravy.webp` | Two split buttermilk biscuits smothered in peppered country sausage gravy, on a cream enamel plate |
| `menu-pancakes.webp` | Breakfast sides: a small bowl of grits with butter, two hashbrown patties, home fries and two strips of bacon |
| `menu-mozz-sticks.webp` | Five golden mozzarella sticks in a plain forest-green paper boat, one pulled apart with a cheese stretch, a ramekin of marinara |
| `menu-bacon-cheeseburger.webp` | A jumbo bacon cheeseburger: sesame bun, beef patty, melted American cheese, crisp bacon, lettuce, onion, a line of mustard, on plain cream deli paper |
| `menu-sandwich.webp` | A BLT on toasted Texas toast, cut on the diagonal, on a cream enamel plate |
| `menu-steak-hoagie.webp` | A steak and cheese hoagie with peppers, onions, mushrooms, lettuce, tomato and mayo, half-wrapped in plain cream deli paper |
| `menu-entree.webp` | A chicken-fried steak with country gravy, mac and cheese, green beans and a square of cornbread on a cream enamel plate |
| `menu-sides.webp` | Four side portions in plain forest-green paper boats: crinkle-cut fries, onion rings, cole slaw, mac and cheese |
| `menu-breads.webp` | A small woven basket lined with plain green cloth: one dinner roll, one square of cornbread, five hushpuppies, one slice of Texas toast |
| `menu-quesadilla.webp` | A grilled chicken and cheese quesadilla cut into four wedges with onions, peppers and mushrooms visible, a ramekin of salsa, on a wooden board |
| `menu-salad.webp` | A chef salad: lettuce, cucumber, diced tomato, shredded cheese and sliced grilled chicken in a forest-green bowl |
| `menu-pizza.webp` | A whole 12-inch original-crust pizza with pepperoni, mushrooms and green bell pepper, one slice pulled out with a cheese stretch, on a round wooden board |
| `menu-wings.webp` | A single order of golden southern-style fried wings in a plain forest-green paper boat, a ramekin of ranch beside it |
| `menu-coffee.webp` | A plain cream paper hot-coffee cup with a plain forest-green sleeve beside a clear cup of iced latte with a plain green sleeve, five roasted beans at the base |
| `menu-fresh-oj.webp` | Fresh-squeezed orange juice in a clear plastic cup with ice and a mustard-yellow straw, a plain forest-green sleeve, an orange slice on the rim, two halved oranges at the base |
| `menu-pastries.webp` | A ramekin of peach cobbler, a slice of chocolate pie with whipped cream, and a slice of coconut cake, each on a cream enamel plate |

## B. Ice cream: premium, hand-dipped
| File | Size | Subject |
|---|---|---|
| `ice-hero.webp` | 1200 × 1500 | Editorial close-up of a tall waffle cone with three hand-dipped scoops (vanilla bean, strawberry, chocolate), soft rolled edges and a single slow drip, held in a cone stand on a peach backdrop. Shallow depth of field, creamy texture, condensation on the scoops. |
| `dept-icecream.webp` | 1200 × 825 | A small cake cone with one scoop and a big waffle cone with two scoops standing side by side in a wooden cone stand, peach backdrop, soft daylight. |
| `menu-icecream.webp` | 1254 × 1254 | A tray of three cones from small to big (one, two and three scoops) in a wooden cone stand, a few waffle-cone crumbs, peach backdrop. |

## C. Open bar (21+): no brand names, no readable labels
| File | Size | Subject |
|---|---|---|
| `bar-hero.webp` | 1200 × 1500 | A plain wooden bar top at golden hour: a pint of amber beer with a creamy head, a glass of red wine, and an unlabelled green wine bottle, warm window light, the Blue Ridge softly out of focus through the window behind. |
| `dept-bar.webp` | 1200 × 825 | The same bar top, wider: two pints of beer and two glasses of wine (one red, one white) on wooden coasters. |
| `menu-bar.webp` | 1254 × 1254 | On the peach backdrop: an unlabelled brown beer bottle, a pint of lager with a creamy head, a glass of rosé and a glass of red wine, plus a few ice cubes. |

## D. Merchandise
| File | Size | Subject |
|---|---|---|
| `merch-drinks.webp` | 1200 × 825 | A cooler shelf in a country store: unlabelled six-packs of bottled beer, unlabelled wine bottles (red and white), bottles of water and soda with plain caps, and a bag of ice. Labels are plain colour bands with no text. |

Before saving, check every file against the rules: no logos or empty logo spaces, nothing cropped, item counts correct, ingredients match the table, and no text anywhere.

---

## After Codex finishes
- Look at each image at full size and regenerate any with text, a logo shape, the wrong count, or warped food.
- The hero cups (`assets/img/hero-cup-coffee.webp`, `hero-cup-oj.webp`) keep the real Corner logo. They're not in this pack, so don't regenerate them.
