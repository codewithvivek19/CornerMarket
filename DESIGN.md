---
name: Corner Market & Café
description: Country corner café, market and fuel stop on Troutdale Hwy — a remix of the Sunday Crumb template in the printed menu's greens.
colors:
  pine: "#0d3322"
  forest: "#165234"
  moss: "#2b6644"
  sage: "#b8cea0"
  mist: "#e4ecd8"
  cream: "#fbf4e3"
  kraft: "#f3e6c8"
  paper: "#fffaf0"
  mustard: "#f3b63a"
  mustard-deep: "#d99a1b"
  tomato: "#d6522d"
  ink: "#132b1d"
  ink-soft: "#3b5446"
  orange: "#c85f0c"
typography:
  display:
    fontFamily: "Lilita One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(52px, 11.5vw, 96px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  heading:
    fontFamily: "Lilita One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(40px, 8.4vw, 92px)"
    fontWeight: 400
    lineHeight: 0.98
  subheading:
    fontFamily: "Lilita One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(30px, 5vw, 58px)"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: "16px"
  lg: "28px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 5vw, 72px)"
  section: "clamp(80px, 12vw, 180px)"
  section-tight: "clamp(56px, 8vw, 110px)"
components:
  button-primary:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.pine}"
    typography: "{typography.display}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
    height: "52px"
  button-forest:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  price-tag:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.pine}"
    rounded: "{rounded.pill}"
    padding: "6px 15px"
  option-chip:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    height: "44px"
  option-chip-selected:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.pine}"
  card-paper:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "clamp(22px, 4vw, 44px)"
---

# Design System: Corner Market & Café

## Overview
A brief-pinned remix of the Sunday Crumb Framer template, re-coloured from the client's printed menu. The template's grammar stays: a staged hero where one food object sits on a lit backdrop with a ribbon looping behind and in front of it, scalloped pills, scalloped section edges, playful sticker art, a drifting product rail, click/drag card stacks and a giant footer wordmark. Mobile is the primary surface: travellers on Troutdale Hwy deciding in seconds whether to stop. Food imagery is the owner's own menu photography, cut out on-device; one stock hero burger was approved by the owner.

## Colors
Forest and pine own whole regions (hero stage, dark sections, footer); flour-sack cream is the page ground; mustard is the single action colour.
### Primary
Forest `#165234` for dark fields and headings on cream; pine `#0d3322` for the deepest stage and button text on mustard.
### Secondary
Mustard `#f3b63a` for CTAs, price tags, the hero ribbon, selected options and the badge blob.
### Tertiary
Tomato `#d6522d` for rare accents only (the "Soon" pill, the Inn key fob, form focus rule). Orange `#c85f0c` is reserved for the juice-station price.
### Neutral
Cream `#fbf4e3` ground, kraft `#f3e6c8` for alternate sections, paper `#fffaf0` for raised surfaces, ink `#132b1d` text, ink-soft `#3b5446` secondary text (green-tinted, never grey).
### Named Rules
- **One action colour.** Mustard means "do something" (or a price). Never decorate with it.
- **Green fields, not green accents.** Forest appears as whole sections, not borders or stripes.

## Typography
Lilita One is the only display voice (it matches the menu's chunky headers); Figtree carries all running text and controls. No monospace anywhere, no tracked-uppercase micro-labels, no eyebrows above headings.
### Hierarchy
display 52–96px (hero), heading 40–92px (section h2), subheading 30–58px (menu groups, form titles), card titles 22–30px in Lilita, body 17–18px Figtree, labels 15px Figtree bold. Prices use tabular numerals.

## Layout
Mobile-first, breakpoints at 700px, 900px (hero composition switches to the template's desktop layout), 1000px (two-column sections), 1180px (full nav). Max content width 1296px plus gutters. Sections breathe at 80–180px; headings carry more space above than below. On phones a sticky Call / Directions / Menu dock appears after the hero.

## Elevation & Depth
One soft lift shadow (`0 18px 40px -20px rgba(13,51,34,.45)` plus a 2px contact shadow) for raised paper surfaces; card stacks use a deeper drop. Food cutouts carry a photographic drop-shadow and a radial contact shadow. No hard offset shadows, no glows.

## Shapes
Scalloped pills for primary actions (CSS mask), true pills for chips and tags, 28px radius for large containers, 16px for small ones, a 140–200px arched corner on the story photo, scalloped section edges between colour fields, and the organic "blob" badge.

## Components
### Buttons
Scalloped pill, Lilita 18px, 52px min height (44px small). Hover tilts −1.5°, scales the fill, and nudges the arrow icon; active scales to 0.96. Variants: mustard (primary), forest, cream.
### Chips
Builder options: 44px pills, translucent cream on forest, mustard when selected, swatch dot for ingredients.
### Cards / Containers
Product cards: cutout on a radial forest square, mustard price tag overlapping the bottom edge, Lilita name. Paper containers (forms, ticket, visit card) use the lift shadow, never a border plus shadow.
### Inputs / Fields
Underline-only fields, 2.5px forest rule that turns tomato on focus or invalid, Figtree 19px.
### Navigation
Transparent over the hero with the cream logo; becomes a floating forest pill once scrolled, hides on scroll-down. Phones get a circular mustard menu button and a full-screen forest overlay with large Lilita links.
### 3D Order Builder (signature)
Three.js scene on a lit forest stage: burger layers, pizza toppings, dips and salads drop onto a wooden board with spring physics, drag to spin, live menu prices, Call and Copy order. Loads only when scrolled near; falls back to a still photo without WebGL.

## Do's and Don'ts
### Do:
- Use the owner's own menu photography (cut out) for food wherever it exists.
- Keep every price and option traceable to the printed menu.
- Label placeholder facts honestly (hours, flavours, stock, fuel grades).
### Don't:
- Don't mention events anywhere.
- Don't add eyebrows/kickers, monospace, gradient text or hard offset shadows.
- Don't present stock photography as the premises or as the café's own posts.
- Don't show a computed open/closed status until real hours are confirmed.
