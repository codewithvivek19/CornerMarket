# Corner Market & Café — one master prompt for every brand graphic

Paste everything inside the box below into Codex (or any image-capable agent) **once**.
It generates every graphic the site uses, with the exact filenames and sizes the code expects.
Drop the results into `assets/img/`. Any file that is missing falls back to a stock photo automatically, so you can generate them in any order.

Before you run it: make sure `assets/img/logo-ref.png` is in the project (it is — exported from your logo SVG). Codex uses it as the exact artwork printed on the two hero cups. No other image carries the logo.

**Hero concept (sky hero):** two Corner-branded cups — a hot to-go coffee and a fresh-squeezed OJ — float, tilted and oversized, against the real sky over Mouth of Wilson, with the Mount Rogers / Whitetop ridgeline low on the horizon. The site swaps the sky by local time (morning, golden hour, night), so three sky plates are generated. Once `hero-cup-coffee.webp` and `hero-cup-oj.webp` exist, the site switches to this hero automatically.

---

```text
ROLE
You are the art director and image generator for "Corner Market & Café", a country corner store,
café, fuel stop and soon-to-open inn at 4013 Troutdale Hwy, Mouth of Wilson, Virginia — at the
foot of the Blue Ridge / Grayson Highlands. Generate ALL images listed in the SHOT LIST below (numbering may skip; generate every listed file) in a
single run, save each one to ./assets/img/ with the exact filename given, and do not ask follow-up
questions. When done, print a table of filename → final pixel size.

BRAND BIBLE (applies to every image)
- Palette (use these exact hex values for grading, props and backdrops):
  Pine #0D3322 · Forest #165234 · Moss #2F6B45 · Sage #B8CEA0 · Flour-sack cream #FBF4E3 ·
  Kraft #F2E4C4 · Mustard #F3B63A · Tomato #D6522D.
- Backdrops: seamless deep forest-green paper sweep (#165234 → #0D3322 falloff) with one soft
  diagonal window-light beam from top-left, OR warm cream paper (#FBF4E3). Never pure white,
  never pure black, never blue.
- Light: single soft key from upper-left, gentle warm bounce, real contact shadows. Late-morning feel.
- Food styling: honest diner food — real griddle char, melted American cheese, glossy buns,
  crinkle-cut fries, red-and-white checked paper, enamel and stoneware. Generous, not fussy.
  No tweezered garnish, no microgreens, no smoke effects, no splashes frozen mid-air.
- Props allowed: worn butcher-block board, green enamel mug, mason jar of sweet tea, kraft paper,
  checked paper liners, a single mustard-yellow napkin. Nothing branded.
- Camera: 50–85mm look, f/4–f/5.6, product shots slightly above eye level (15–25°).
- Style: photographic realism, editorial magazine quality, fine film grain, natural colour.
- Hard NO: text, captions, watermarks, extra logos, people's faces in close-up, plastic/CGI look,
  over-saturated HDR, fantasy elements, blue or purple casts, symmetrical "stock" compositions.
- Cutouts ("transparent PNG") = subject isolated on a fully transparent background with a soft,
  natural contact shadow baked in underneath; clean anti-aliased edge; 4% padding on all sides.
- Logo: the ONLY place the logo appears is printed on the two hero cups (shots H4, H5). There, reproduce
  ./assets/img/logo-ref.png exactly — same mountains, the coffee cup standing in for the O in CORNER,
  "MARKET & CAFÉ" beneath — wrapped naturally around the cup's curve, as a single-colour print
  (forest #165234 on the coffee cup, cream #FBF4E3 on the OJ cup sleeve). Never redraw, re-letter,
  restyle or invent a logo. Every other image: no logos, no lettering at all.

SHOT LIST (filename — size — description)

SKY HERO (the home page's first screen — highest priority, generate these first)
H1. hero-sky-day.jpg — 2560×1600 — The real sky above Mouth of Wilson, Virginia on a clear high-country
    afternoon: deep clean blue at the top fading paler toward the horizon, big soft cumulus clouds
    building in the lower half and on the right. A low, hazy band of the actual Grayson Highlands /
    Mount Rogers–Whitetop ridgeline sits along the very bottom 12% (soft blue-green, atmospheric
    perspective, no buildings, no roads). The upper 70% is open sky with NOTHING in it — text and
    products sit there. Photographic, not illustrated; no sun disc, no lens flare, no birds.
H2. hero-sky-golden.jpg — 2560×1600 — Same framing and ridgeline as H1 at golden hour: warm apricot
    and mustard light low on the clouds, sky blending from soft teal at the top to warm peach at the
    horizon, ridges in deep forest silhouette with a glow behind them.
H3. hero-sky-night.jpg — 2560×1600 — Same framing and ridgeline as H1 on a clear night: deep pine-blue
    sky (#0D3322 → #12304A), a dense but natural Milky Way band rising from the right, a few faint
    clouds lit silver, ridges as black-green silhouettes. Realistic astrophotography, not fantasy.
H4. hero-cup-coffee.webp — 1400×1800, transparent WebP — A tall double-wall paper to-go coffee cup,
    flour-sack cream (#FBF4E3) with a forest-green (#165234) sleeve and a matching forest lid, the
    Corner logo (logo-ref.png) printed in forest green centred on the cup body. Thin curls of steam
    rising from the lid opening. Shot slightly from below, cup tilted about 12° to the left, crisp
    studio light from the upper left, soft reflected sky-blue rim light on the right edge so it sits
    naturally in front of the sky. Whole silhouette in frame, steam included. No hand, no table.
H5. hero-cup-oj.webp — 1400×1800, transparent WebP — A clear plastic cold cup of fresh-squeezed orange
    juice with visible pulp and ice, beads of condensation, a mustard (#F3B63A) straw, a forest-green
    (#165234) paper sleeve with the Corner logo (logo-ref.png) printed in cream. Half an orange slice
    on the rim. Shot slightly from below, tilted about 10° to the right, same lighting as H4 so the
    two cups read as one shoot. Whole silhouette in frame. No hand, no table.

HOME
1.  hero-burger.webp — 1400×1150, transparent WebP — Jumbo double cheeseburger, sesame bun, two
    griddled patties with melted American cheese dripping, lettuce, tomato, onion, pickle. Straight-on,
    slightly above eye level, whole silhouette in frame (nothing cropped). Replaces the current stock
    cutout in the hero; keep the same framing so the ribbon loop still sits at patty height.
2.  menu-hero.jpg — 2400×1500 — Overhead spread of the café's plates on a forest-green table:
    jumbo burger, steak & cheese hoagie, 12" pizza, wings, two-egg breakfast, a mason jar of sweet tea.
3.  story-counter.jpg — 1600×1200 — Interior of a small country café counter: green vinyl stools,
    cream tile, enamel mugs on hooks, a chalk-style specials board (blank, no legible text), warm
    morning light, mountains just visible through the window.
4.  og-image.jpg — 1200×630 — Social share card: hero-burger on the forest stage, leave the top-left
    25% clear for the logo overlay, generous negative space on the right.

DEPARTMENT TILES (all 1200×1500, portrait)
5.  dept-cafe.jpg — Tray with a cheeseburger, crinkle fries and sweet tea in a mason jar on a cream
    counter, green stool edge in frame.
6.  dept-icecream.jpg — Hand-dipped waffle cone with three scoops (vanilla, black cherry, chocolate)
    held up against a soft-focus green mountain ridge.
7.  dept-market.jpg — Wooden general-store shelves: canned goods, firewood bundles, a cooler of
    cold drinks, camp supplies, a stack of kraft bags. Cozy, slightly crowded, real.
8.  dept-fuel.jpg — Two-pump country fuel island at blue hour with a green canopy, warm lights,
    misty ridgeline behind. No brand marks on the pumps.
10. dept-inn.jpg — Quiet upstairs guest room in progress: quilt folded on a bed, paint swatches and
    a ladder against the wall, window looking onto green hills, soft dusty light.

COUNTER FAVORITES — already covered: the site uses cut-outs of the owner's own menu photography
(assets/img/cut-*.webp). Do not regenerate these.


MARKET, FUEL, EVENTS, INN, VISIT PAGES (all 2000×1250, landscape)
19. market-hero.jpg — Wide general-store aisle, wood floors, shelves of groceries and trail
    supplies, front window with green hills beyond.
20. fuel-hero.jpg — Fuel island beside the store at golden hour, a pickup truck at the pump
    (no logos), mountains behind.
21. icecream-hero.jpg — A hand holding a three-scoop waffle cone outside the store, green hills behind.
22. inn-hero.jpg — Exterior of a two-storey country building at dusk, upstairs windows glowing
    warm, a porch light on, mist in the hollow behind.
23. visit-storefront.jpg — Front of a small country market & café on a rural highway: green trim,
    cream siding, a covered porch with a bench, fuel island to one side. A blank, plain cream
    painted sign above the door (no lettering).

SOCIAL STACK (all 1080×1080)
24. social-ridge.jpg — Morning fog over layered Blue Ridge ridgelines.
25. social-burger.jpg — Overhead of a cheeseburger and fries on checked paper.
26. social-creek.jpg — Clear mountain creek over mossy rocks under rhododendron.
27. social-coffee.jpg — Green enamel mug of black coffee on the café counter, steam visible.
28. social-cone.jpg — Ice cream cone held up outside with green hills behind.

OUTPUT RULES
- JPGs: sRGB, quality 85, max 600 KB each (hero skies: max 700 KB). WebP cutouts: quality 85 with
  alpha, max 900 KB each. Cutouts must have a truly transparent background — no white or grey fringe.
- Keep the colour grade consistent across the whole set so it reads as one shoot.
- Save into ./assets/img/ with exactly the filenames above. Overwrite if they exist.
```
