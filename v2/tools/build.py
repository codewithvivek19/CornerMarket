"""Build the v2 pages: shared head, header, CTA band and footer + each page's body.

Edit page content in v2/pages/<name>.html, shared chrome here, then run:
    python3 v2/tools/build.py

The finished pages are written to the project root, so the site has clean
addresses (/, /menu, /contact). Preview them with: python3 v2/tools/serve.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ROOT / "pages"
SITE = ROOT.parent  # finished pages go here
V = "16"  # cache-buster for css/js

TEL = "tel:+12765794440"
PHONE = "+1 276-579-4440"
MAPS = "https://www.google.com/maps/search/?api=1&amp;query=4013+Troutdale+Hwy+Mouth+of+Wilson+VA+24363"

# Grayson-style site map (no Ice Cream, no Events; the Inn is "coming soon")
NAV = [
    ("index.html", "Home"),
    ("find-us.html", "Find us"),
    ("inn.html", "The Inn"),
    ("menu.html", "Café"),
    ("merchandise.html", "Merchandise"),
    ("fuels.html", "Fuels"),
    ("contact.html", "Contact"),
]

PAGES_CFG = [
    # file, title, description, gl (three.js), extra scripts, add shared CTA band
    ("index.html", "Corner Market &amp; Café — Mouth of Wilson, Virginia",
     "Breakfast at sunup, jumbo burgers, 12-inch pizza, fresh-squeezed orange juice, groceries and fuel on Troutdale Hwy in Mouth of Wilson, Virginia. Call +1 276-579-4440.",
     True, ["oj.js"], False),
    ("menu.html", "Café menu — Corner Market &amp; Café",
     "The full Corner Market &amp; Café menu with prices: breakfast plates, omelets, biscuits, 12-inch pizza, wings, burgers, sandwiches, hoagies, entrées, salads, kitchen creations, coffee and pastries.",
     True, ["menu-data.js", "menu.js", "oj.js"], False),
    ("find-us.html", "Find us — Corner Market &amp; Café",
     "Directions, map, phone and hours for Corner Market &amp; Café at 4013 Troutdale Hwy, Mouth of Wilson, VA 24363.",
     False, [], True),
    ("inn.html", "The Inn (coming soon) — Corner Market &amp; Café",
     "The Inn at Corner Market &amp; Café in Mouth of Wilson, Virginia is coming soon. Sign the guest book to hear first.",
     False, [], True),
    ("merchandise.html", "Merchandise — Corner Market &amp; Café",
     "Groceries, cold drinks and ice, trail and camp supplies, home and auto, health and everyday items, and Corner goods.",
     False, [], True),
    ("fuels.html", "Fuels — Corner Market &amp; Café",
     "Regular unleaded, diesel and non-ethanol fuel at the pumps on Troutdale Hwy in Mouth of Wilson, Virginia.",
     False, [], True),
    ("contact.html", "Contact — Corner Market &amp; Café",
     "Questions about the café, big orders, the market, fuel or the Inn. Call +1 276-579-4440 or send a message.",
     False, [], True),
]


# Links to the old /v2/... addresses still open (browsers may have saved the old
# permanent redirect, so the server must not redirect them back). Tidy the address bar.
CLEAN = ("<script>if(/^\\/v2(\\/|$)/.test(location.pathname))history.replaceState(null,'',"
         "location.pathname.replace(/^\\/v2\\/?/,'/').replace(/(index)?\\.html$|index$/,'')+location.search+location.hash)</script>")


def clean_urls(html):
    """Source files use plain relative paths; the site uses paths from the domain root."""
    html = html.replace("../assets/", "/assets/")
    html = re.sub(r'(href|src)="(css|js)/', r'\1="/v2/\2/', html)
    names = "|".join(f[0][:-5] for f in PAGES_CFG)
    html = re.sub(rf'href="({names})\.html(#[^"]*)?"',
                  lambda m: f'href="/{"" if m[1] == "index" else m[1]}{m[2] or ""}"', html)
    return html


def head(title, desc, gl, file):
    pre = ""
    if file == "index.html":
        pre = ('<link rel="preload" as="image" crossorigin="anonymous" href="../assets/img/hero-cup-coffee.webp">\n'
               '<link rel="preload" as="image" crossorigin="anonymous" href="../assets/img/hero-cup-oj.webp">\n')
    elif file == "menu.html":
        pre = '<link rel="preload" as="image" crossorigin="anonymous" href="../assets/img/hero-burger.webp">\n'
    imap = ('<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js",'
            '"three/addons/":"https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/"}}</script>\n') if gl else ""
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
{CLEAN}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#faf7f0">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="../assets/img/v2/og-v2.jpg">
<link rel="icon" href="../assets/img/logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css?v={V}">
{pre}{imap}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
"""


def header(file):
    cta = (f'<a class="pill nav__cta" href="{TEL}">Call to order</a>' if file == "menu.html"
           else '<a class="pill pill--ink nav__cta nav__cta--menu" href="menu.html">See the full menu</a>')
    def link(href, label):
        cur = ' aria-current="page"' if href == file else ""
        soon = ' <em class="soon-dot">Soon</em>' if href == "inn.html" else ""
        return f'<a href="{href}"{cur}>{label}{soon}</a>'
    links = "".join(link(h, l) for h, l in NAV)
    return f"""
<!-- ============ Utility bar (Grayson: hours + phone strip) ============ -->
<div class="util"><div class="util__in"><span>4013 Troutdale Hwy, Mouth of Wilson, VA</span><span class="util__mid">Café &amp; store 6 am daily · Fuel 24 hours</span><span>Call ahead for today’s hours <a href="{TEL}">{PHONE}</a></span></div></div>

<!-- ============ Header ============ -->
<header class="nav" id="top">
  <div class="nav__in">
    <a class="nav__logo" href="index.html" aria-label="Corner Market &amp; Café, home"><img src="../assets/img/logo.svg" alt="" width="906" height="594"></a>
    <nav class="nav__links" aria-label="Primary">{links}</nav>
    {cta}
    <button class="nav__burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Open menu"><span></span><span></span></button>
  </div>
  <div class="drawer" id="drawer" hidden>
    {links}
    <a class="pill" href="{TEL}">Call {PHONE}</a>
  </div>
</header>
"""


CTA = f"""
<section class="mcta" aria-labelledby="mcta-h">
  <span class="psticker psticker--a" aria-hidden="true"><img src="../assets/img/social-burger.jpg" alt=""></span>
  <span class="psticker psticker--b" aria-hidden="true"><img src="../assets/img/social-cone.jpg" alt=""></span>
  <h2 id="mcta-h" class="cta__h split"><span class="line">Pull over</span><span class="line">for a plate.</span></h2>
  <p class="cta__sub reveal">Eggs, a jumbo burger or a 12" pizza. Call it in and it’ll be hot when you pull up.</p>
  <div class="mcta__btns reveal"><a class="pill" href="{TEL}">Call {PHONE}</a><a class="pill pill--paper" href="menu.html">See the menu</a></div>
</section>
"""


def footer():
    explore = "".join(f'<a href="{h}">{l}</a>' for h, l in NAV)
    return f"""
<!-- ============ Footer ============ -->
<footer class="foot">
  <div class="wrap">
    <div class="foot__top">
      <div class="foot__brand">
        <img src="../assets/img/logo-cream.svg" alt="Corner Market &amp; Café" width="906" height="594">
        <p>A corner stop for a better pause.<br>Café, market and fuel at the foot of the Highlands.</p>
      </div>
      <div class="foot__col"><h3>Explore</h3>{explore}</div>
      <div class="foot__col"><h3>Visit</h3><a href="{MAPS}" target="_blank" rel="noopener">4013 Troutdale Hwy<br>Mouth of Wilson, VA 24363</a><a href="{TEL}">{PHONE}</a><span class="foot__muted">Café &amp; store<br>Weekdays 6 am – 10 pm<br>Sunday 6 am – 4 pm<br>Fuel pumps open 24 hours</span></div>
    </div>
    <div class="foot__bottom">
      <p class="foot__legal">© <span data-year>2026</span> Corner Market &amp; Café · 4013 Troutdale Hwy, Mouth of Wilson, Virginia</p>
      <p class="foot__now">It’s <b data-local-time>now</b> on Troutdale Hwy · <span data-local-mood>The coffee’s on.</span></p>
      <a class="foot__up" href="#top">Back to top <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    </div>
  </div>
</footer>
"""


def scripts(gl, extra):
    out = """<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/SplitText.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
"""
    out += f'<script src="js/content.js?v={V}" defer></script>\n'
    for e in [x for x in extra if x != "oj.js"]:
        out += f'<script src="js/{e}?v={V}" defer></script>\n'
    out += f'<script src="js/main.js?v={V}" defer></script>\n'
    if "oj.js" in extra:
        out += f'<script src="js/oj.js?v={V}" defer></script>\n'
    out += f'<script src="js/cart.js?v={V}" defer></script>\n'
    if gl:
        out += f'<script type="module" src="js/gl.js?v={V}"></script>\n'
    return out


def build():
    sprite = (PAGES / "_sprite.html").read_text()
    for file, title, desc, gl, extra, cta in PAGES_CFG:
        body = (PAGES / file).read_text()
        html = (head(title, desc, gl, file) + header(file) + '\n<main id="main">\n' + body
                 + "</main>\n" + footer() + "\n" + sprite + "\n" + scripts(gl, extra) + "</body>\n</html>\n")
        (SITE / file).write_text(clean_urls(html))
        print("built", file)


if __name__ == "__main__":
    build()
