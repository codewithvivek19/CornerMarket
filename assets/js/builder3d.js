/* =====================================================================
   Corner Market & Café — 3D order builder
   Burger toppings · 12" pizza crust & toppings · dips · salad dressings
   Prices come straight from the printed menu.
   ===================================================================== */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = n => '$' + n.toFixed(2);

/* ---------------- menu-backed options ---------------- */
const MODES = {
  burger: {
    title: 'Burger',
    groups: [
      { id: 'base', label: 'Pick your burger', type: 'one', opts: [
        { id: 'jumbo', name: 'Jumbo Hamburger', price: 5.50 },
        { id: 'cheese', name: 'Jumbo Cheeseburger', price: 5.75 },
        { id: 'double', name: 'Double Jumbo Hamburger', price: 8.75 },
        { id: 'bacon', name: 'Jumbo Bacon Cheeseburger', price: 6.75 },
      ], def: 'cheese' },
      { id: 'tops', label: 'Your choice of', note: 'no charge', type: 'many', opts: [
        { id: 'lettuce', name: 'Lettuce', sw: '#6fb33f' }, { id: 'onion', name: 'Onion', sw: '#e9d6ee' },
        { id: 'mustard', name: 'Mustard', sw: '#e8b800' }, { id: 'mayo', name: 'Mayo', sw: '#fff4d6' },
      ], def: ['lettuce', 'onion', 'mustard'] },
      { id: 'extra', label: 'Pick any one', type: 'one', opts: [
        { id: 'none', name: 'Keep it simple', price: 0 },
        { id: 'xbacon', name: 'Bacon', price: 1, sw: '#b5452c' },
        { id: 'chilli', name: 'Chilli', price: 1, sw: '#7a2e16' },
        { id: 'slaw', name: 'Slaw', price: 0, sw: '#dfeccb', x: 'free' },
      ], def: 'none' },
    ],
  },
  pizza: {
    title: '12" Pizza',
    groups: [
      { id: 'crust', label: 'Choose your crust', type: 'one', opts: [
        { id: 'original', name: 'Original', x: '8 slices' }, { id: 'thin', name: 'Thin', x: '16 slices' },
      ], def: 'original' },
      { id: 'tops', label: 'Toppings', note: 'all free', type: 'many', opts: [
        { id: 'pepperoni', name: 'Pepperoni', sw: '#a8321f', cal: [30, 15] },
        { id: 'sausage', name: 'Italian Sausage', sw: '#7d4a2c', cal: [45, 25] },
        { id: 'beef', name: 'Beef', sw: '#5b3a26', cal: [30, 15] },
        { id: 'bacon', name: 'Bacon', sw: '#b5452c', cal: [30, 15] },
        { id: 'banana', name: 'Banana Peppers', sw: '#e9d34a', cal: [0, 0] },
        { id: 'mushroom', name: 'Mushrooms', sw: '#d8c3a5', cal: [0, 0] },
        { id: 'jalapeno', name: 'Jalapeños', sw: '#4e8f2f', cal: [0, 0] },
        { id: 'bell', name: 'Bell Peppers', sw: '#3f9b3a', cal: [0, 0] },
        { id: 'olive', name: 'Black Olives', sw: '#26221f', cal: [10, 5] },
        { id: 'onion', name: 'Onions', sw: '#cfa6d6', cal: [0, 0] },
      ], def: ['pepperoni', 'mushroom', 'bell'] },
      { id: 'cheese', label: 'Extra', type: 'many', opts: [ { id: 'double', name: 'Double cheese', price: 2.19, x: '+$2.19' } ], def: [] },
      { id: 'qty', label: 'How many pizzas?', note: 'each extra $10.99', type: 'one', opts: [
        { id: '1', name: 'One' }, { id: '2', name: 'Two' }, { id: '3', name: 'Three' },
      ], def: '1' },
    ],
  },
  dips: {
    title: 'Appetizer',
    groups: [
      { id: 'app', label: 'Pick an appetizer', type: 'one', opts: [
        { id: 'mozz', name: 'Mozzarella Sticks (5)', price: 5 }, { id: 'pickles', name: 'Fried Pickles', price: 5 },
        { id: 'fries', name: 'Chilli Cheese Fries', price: 5 }, { id: 'poppers', name: 'Jalapeño Poppers (5)', price: 5 },
        { id: 'nuggets', name: 'Chicken Nuggets (5)', price: 4 }, { id: 'tenders', name: 'Chicken Tenders (3)', price: 6.5 },
      ], def: 'mozz' },
      { id: 'sauce', label: 'Dip it in', note: 'included', type: 'one', opts: [
        { id: 'ranch', name: 'Ranch', sw: '#f3efe2' }, { id: 'honey', name: 'Honey Mustard', sw: '#e0a428' }, { id: 'marinara', name: 'Marinara', sw: '#a3301c' },
      ], def: 'marinara' },
    ],
  },
  salad: {
    title: 'Salad',
    groups: [
      { id: 'base', label: 'Pick a salad', type: 'one', opts: [
        { id: 'chef', name: 'Chef Salad', price: 7.5 }, { id: 'taco', name: 'Taco Salad', price: 7.5 },
        { id: 'cold', name: 'Cold Plate', price: 7.5 }, { id: 'side', name: 'Side Salad', price: 3.5 },
      ], def: 'chef' },
      { id: 'protein', label: 'Pick any one', note: 'Chef Salad', type: 'one', when: s => s.base === 'chef', opts: [
        { id: 'grilled', name: 'Grilled Chicken', sw: '#c98a45' }, { id: 'hamturkey', name: 'Ham-Turkey', sw: '#e9a3a0' }, { id: 'popcorn', name: 'Popcorn Chicken', sw: '#d9952f' },
      ], def: 'grilled' },
      { id: 'dressing', label: 'Dressing', note: 'included', type: 'one', opts: [
        { id: 'ranch', name: 'Ranch', sw: '#f4f0e4' }, { id: 'italian', name: 'Italian', sw: '#d9a441' }, { id: 'thousand', name: 'Thousand Island', sw: '#ef9a6a' },
        { id: 'french', name: 'French', sw: '#e9692c' }, { id: 'blue', name: 'Blue Cheese', sw: '#eef0e6' }, { id: 'rasp', name: 'Raspberry Vinaigrette', sw: '#b4234f' },
        { id: 'honey', name: 'Honey Mustard', sw: '#e0a428' },
      ], def: 'ranch' },
    ],
  },
};
// the 4th tab (salad) is added by the module so the static shell stays small
const SAUCE = { ranch: '#f3efe2', honey: '#e0a428', marinara: '#a3301c' };

/* ---------------- tiny helpers ---------------- */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const reseed = s => { seed = s; };
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .75, metalness: 0, ...o });

function lathe(profile, segs = 64) { return new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(p[0], p[1])), segs); }
function roundedDisc(r, h, bev = .08, steps = 6) {
  const pts = [[0, 0]];
  for (let i = 0; i <= steps; i++) { const a = -Math.PI / 2 + (i / steps) * Math.PI / 2; pts.push([r - bev + Math.cos(a) * bev, bev + Math.sin(a) * bev]); }
  for (let i = 0; i <= steps; i++) { const a = (i / steps) * Math.PI / 2; pts.push([r - bev + Math.cos(a) * bev, h - bev + Math.sin(a) * bev]); }
  pts.push([0, h]);
  return lathe(pts);
}
function wobble(geo, amt = .03) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), th = Math.atan2(z, x), k = 1 + amt * (Math.sin(th * 7) + .6 * Math.sin(th * 13 + 1.3));
    p.setX(i, x * k); p.setZ(i, z * k);
  }
  geo.computeVertexNormals(); return geo;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function tubeZigzag(color, y, r = .05, spread = 1.05, n = 7) {
  const pts = []; for (let i = 0; i <= n * 4; i++) { const t = i / (n * 4); pts.push(new THREE.Vector3((t * 2 - 1) * spread, y + Math.sin(t * 40) * .005, Math.sin(t * Math.PI * n) * spread * .75 * Math.sqrt(1 - (t * 2 - 1) ** 2))); }
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, r, 8), mat(color, { roughness: .35 }));
}
function scatter(n, radius, minGap = 0) {
  const out = [];
  for (let k = 0; out.length < n && k < n * 40; k++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * radius, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (minGap && out.some(o => (o[0] - x) ** 2 + (o[1] - z) ** 2 < minGap * minGap)) continue;
    out.push([x, z, rnd()]);
  }
  return out;
}

/* ---------------- shared textures ---------------- */
let TEX = {};
function makeTextures() {
  TEX.bacon = canvasTex(256, 32, (g, w, h) => { g.fillStyle = '#9b3420'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#f0c7a8' : '#c2563a'; g.fillRect(0, 4 + i * 5.5, w, 2.6); } });
  TEX.board = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#a06a3c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${90 + rnd() * 40},${50 + rnd() * 30},${20 + rnd() * 20},${.15 + rnd() * .2})`; g.lineWidth = 1 + rnd() * 3; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rnd() * 20 - 10, w * .7, y + rnd() * 20 - 10, w, y + rnd() * 16 - 8); g.stroke(); } });
  TEX.shadow = canvasTex(256, 256, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(0,0,0,.5)'); gr.addColorStop(.6, 'rgba(0,0,0,.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
  TEX.cheese = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f5d36d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${220 + rnd() * 30},${140 + rnd() * 50},40,${.25 + rnd() * .3})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 4 + rnd() * 14, 0, 7); g.fill(); } });
}

/* ---------------- builders for each ingredient ---------------- */
const B = {
  bunBottom() { const m = new THREE.Mesh(wobble(roundedDisc(1.32, .38, .14), .012), mat('#c47a32', { roughness: .62 })); return m; },
  bunTop() {
    const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24 * Math.PI / 2; pts.push([1.36 * Math.cos(t), .1 + 0.95 * Math.sin(t) * (1 - .12 * Math.cos(t))]); }
    pts.unshift([1.3, 0], [1.36, .06]); pts.unshift([0, 0]);
    const g = new THREE.Group();
    g.add(new THREE.Mesh(wobble(lathe(pts), .012), mat('#b0601c', { roughness: .42 })));
    const seeds = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 8, 6), mat('#f7ecd0', { roughness: .6 }), 46);
    const d = new THREE.Object3D();
    for (let i = 0; i < 46; i++) {
      const u = rnd() * Math.PI * 2, v = .18 + rnd() * .9, x = Math.cos(u) * 1.3 * Math.cos(v), z = Math.sin(u) * 1.3 * Math.cos(v), y = .1 + .95 * Math.sin(v) * (1 - .12 * Math.cos(v));
      d.position.set(x * 1.01, y + .01, z * 1.01); d.scale.set(1, .45, 1.6); d.lookAt(x * 3, y * 3 + 1, z * 3); d.updateMatrix(); seeds.setMatrixAt(i, d.matrix);
    }
    g.add(seeds); return g;
  },
  patty() { return new THREE.Mesh(wobble(roundedDisc(1.42, .36, .12), .035), mat('#4a2a18', { roughness: .95 })); },
  cheese() {
    const g = new THREE.PlaneGeometry(2.6, 2.6, 48, 48); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI / 4);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z); if (d > 1.1) p.setY(i, -Math.pow(d - 1.1, 1.4) * .42); }
    g.computeVertexNormals();
    return new THREE.Mesh(g, mat('#f6b324', { roughness: .4, side: THREE.DoubleSide }));
  },
  lettuce() {
    const g = new THREE.RingGeometry(.02, 1.62, 72, 8); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), th = Math.atan2(z, x); p.setY(i, .09 * Math.sin(th * 11) * (r / 1.62) ** 2 - Math.max(0, r - 1.25) * .25); }
    g.computeVertexNormals();
    return new THREE.Mesh(g, mat('#4c9a2a', { roughness: .62, side: THREE.DoubleSide }));
  },
  onion() {
    const g = new THREE.Group(), m = mat('#efe2f1', { roughness: .3 });
    [[.0, .0, .62], [.35, -.3, .48], [-.4, .25, .52], [.1, .45, .4]].forEach(([x, z, r]) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .045, 10, 48), m); t.rotation.x = Math.PI / 2; t.position.set(x, .03, z); g.add(t); });
    return g;
  },
  bacon() {
    const g = new THREE.Group();
    [[-.35, .2], [.35, -.25]].forEach(([z, rot]) => {
      const geo = new THREE.PlaneGeometry(2.7, .42, 40, 2); geo.rotateX(-Math.PI / 2);
      const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.sin(p.getX(i) * 4.2) * .06);
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, mat(0xffffff, { map: TEX.bacon, roughness: .55, side: THREE.DoubleSide })); m.position.set(0, .05, z); m.rotation.y = rot; g.add(m);
    });
    return g;
  },
  chilli() {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(wobble(roundedDisc(1.2, .12, .05), .06), mat('#6e2814', { roughness: .8 })));
    const bits = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.07, 0), mat('#4b1d0e'), 60); const d = new THREE.Object3D();
    scatter(60, 1.1).forEach(([x, z], i) => { d.position.set(x, .13, z); d.rotation.set(rnd() * 3, rnd() * 3, 0); d.updateMatrix(); bits.setMatrixAt(i, d.matrix); });
    g.add(bits); return g;
  },
  slaw() {
    const n = 140, inst = new THREE.InstancedMesh(new THREE.BoxGeometry(.42, .025, .03), mat(0xffffff, { roughness: .5 }), n); const d = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 1.15; d.position.set(Math.cos(a) * r, rnd() * .14, Math.sin(a) * r); d.rotation.set(rnd() * .4, rnd() * 3.14, rnd() * .4); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); inst.setColorAt(i, c.set(['#e8f0d0', '#f4f1e4', '#cfe3a8', '#b99ad0'][i % 4])); }
    return inst;
  },
  mustard() { return tubeZigzag('#e8b400', .02, .05, 1.0, 6); },
  mayo() { return tubeZigzag('#fff4d6', .02, .05, 1.0, 5); },
};

/* ---------------- scene ---------------- */
export function init(root) {
  const stage = root.querySelector('.bld__stage');
  const optsEl = root.querySelector('.bld__opts');
  const ticket = root.querySelector('.ticket');
  const tabs = root.querySelector('.bld__tabs');
  // add salad tab
  if (!tabs.querySelector('[data-mode="salad"]')) tabs.insertAdjacentHTML('beforeend', `<button class="bld__tab" role="tab" aria-selected="false" data-mode="salad"><img src="assets/img/cut-tacos.webp" alt="">Salad</button>`);

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { root.classList.add('no-webgl'); stage.querySelector('.bld__loading')?.remove(); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.6 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .92;
  stage.prepend(renderer.domElement);
  stage.querySelector('.bld__loading')?.remove();

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  scene.add(new THREE.HemisphereLight(0xfff3dc, 0x1b4d33, .6));
  const key = new THREE.DirectionalLight(0xffe6bf, 1.6); key.position.set(3, 6, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfe0c8, .7); rim.position.set(-4, 3, -4); scene.add(rim);

  const camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
  const pivot = new THREE.Group(); scene.add(pivot);
  makeTextures();

  // board + soft contact shadow
  const board = new THREE.Mesh(roundedDisc(2.75, .16, .06), mat('#9c6536', { roughness: .85 }));
  board.position.y = -.16; pivot.add(board);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5), new THREE.MeshBasicMaterial({ map: TEX.shadow, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.17; scene.add(shadow);

  /* ----- spring-driven layer system ----- */
  const live = new Map(); // key -> {obj, y, v, ty, s, vs, ts, dying}
  function place(keyName, build, ty, { delay = 0, from = 4.5 } = {}) {
    let L = live.get(keyName);
    if (L && !L.dying) { L.ty = ty; return L; }
    if (L && L.dying) { pivot.remove(L.obj); live.delete(keyName); }
    const obj = build(); pivot.add(obj);
    L = { obj, y: reduce ? ty : ty + from, v: 0, ty, s: reduce ? 1 : .001, vs: 0, ts: 1, wait: reduce ? 0 : delay, dying: false };
    obj.position.y = L.y; obj.scale.setScalar(L.s);
    live.set(keyName, L); return L;
  }
  function sweep(keep) { live.forEach((L, k) => { if (!keep.has(k) && !L.dying) { L.dying = true; L.ts = 0; L.ty = L.ty + .6; } }); }
  function stepLayers(dt) {
    live.forEach((L, k) => {
      if (L.wait > 0) { L.wait -= dt; return; }
      const st = 120, dm = 13;
      L.v += ((L.ty - L.y) * st - L.v * dm) * dt; L.y += L.v * dt;
      L.vs += ((L.ts - L.s) * 160 - L.vs * 16) * dt; L.s += L.vs * dt;
      L.obj.position.y = L.y; L.obj.scale.setScalar(Math.max(.001, L.s));
      if (L.dying && L.s < .03) { pivot.remove(L.obj); L.obj.traverse(o => { o.geometry?.dispose(); }); live.delete(k); }
    });
  }

  /* ----- state ----- */
  const state = {};
  Object.entries(MODES).forEach(([m, cfg]) => { state[m] = {}; cfg.groups.forEach(g => state[m][g.id] = Array.isArray(g.def) ? [...g.def] : g.def); });
  let mode = 'burger';

  /* ----- compose each mode ----- */
  function composeBurger() {
    const s = state.burger, keep = new Set(); let y = 0, i = 0;
    const put = (k, fn, h) => { keep.add(k); place(k, fn, y, { delay: i++ * .07 }); y += h; };
    put('b:bunB', B.bunBottom, .38);
    if (s.tops.includes('mayo')) put('b:mayo', B.mayo, .06);
    if (s.tops.includes('lettuce')) put('b:lettuce', B.lettuce, .1);
    put('b:patty1', B.patty, .36);
    if (s.base === 'cheese' || s.base === 'bacon') put('b:cheese1', B.cheese, .04);
    if (s.base === 'double') { put('b:patty2', B.patty, .36); }
    if (s.base === 'bacon' || s.extra === 'xbacon') put('b:bacon', B.bacon, .12);
    if (s.extra === 'chilli') put('b:chilli', B.chilli, .2);
    if (s.extra === 'slaw') put('b:slaw', B.slaw, .18);
    if (s.tops.includes('onion')) put('b:onion', B.onion, .08);
    if (s.tops.includes('mustard')) put('b:mustard', B.mustard, .08);
    put('b:bunT', B.bunTop, 1);
    sweep(keep);
    return y;
  }

  function pizzaBase(thin, dbl) {
    const g = new THREE.Group(), R = 2.35, t = thin ? .07 : .13;
    g.add(new THREE.Mesh(roundedDisc(R, t, t * .45), mat('#e0ae68', { roughness: .7 })));
    const rimT = thin ? .07 : .15; const rimM = new THREE.Mesh(new THREE.TorusGeometry(R - rimT * .9, rimT, 14, 90), mat('#c98a45', { roughness: .65 }));
    rimM.rotation.x = Math.PI / 2; rimM.position.y = t; g.add(rimM);
    const sauce = new THREE.Mesh(new THREE.CylinderGeometry(R - rimT * 1.6, R - rimT * 1.6, .02, 72), mat('#b23a20', { roughness: .5 })); sauce.position.y = t + .01; g.add(sauce);
    const cg = new THREE.CircleGeometry(R - rimT * 1.9, 72, 0); cg.rotateX(-Math.PI / 2);
    const cheese = new THREE.Mesh(cg, mat(0xffffff, { map: TEX.cheese, roughness: .45, color: dbl ? '#ffd36a' : '#ffffff' }));
    cheese.position.y = t + (dbl ? .05 : .03); g.add(cheese);
    if (dbl) { const goo = new THREE.InstancedMesh(new THREE.SphereGeometry(.16, 10, 8), mat('#f7cf5e', { roughness: .4 }), 50); const d = new THREE.Object3D(); reseed(11); scatter(50, 1.9).forEach(([x, z], i) => { d.position.set(x, t + .04, z); d.scale.set(1.4, .25, 1.2); d.updateMatrix(); goo.setMatrixAt(i, d.matrix); }); g.add(goo); }
    g.userData.top = t + (dbl ? .08 : .05);
    return g;
  }
  const TOP = {
    pepperoni: () => ({ geo: new THREE.CylinderGeometry(.24, .24, .035, 20), m: mat('#a8321f', { roughness: .5 }), n: 14, gap: .42, s: [1, 1, 1] }),
    sausage: () => ({ geo: new THREE.IcosahedronGeometry(.1, 1), m: mat('#7d4a2c', { roughness: .85 }), n: 18, s: [1.2, .7, 1] }),
    beef: () => ({ geo: new THREE.IcosahedronGeometry(.07, 0), m: mat('#5b3a26', { roughness: .9 }), n: 34, s: [1, .7, 1.3] }),
    bacon: () => ({ geo: new THREE.BoxGeometry(.16, .045, .08), m: mat('#b5452c', { roughness: .6 }), n: 24, s: [1, 1, 1] }),
    banana: () => ({ geo: new THREE.TorusGeometry(.12, .035, 8, 18), m: mat('#e9d34a', { roughness: .4 }), n: 14, flat: true, s: [1, 1, 1] }),
    mushroom: () => ({ geo: new THREE.CylinderGeometry(.15, .15, .03, 16, 1, false, 0, Math.PI), m: mat('#a98463', { roughness: .7 }), n: 14, s: [1, 1, 1] }),
    jalapeno: () => ({ geo: new THREE.TorusGeometry(.1, .036, 8, 18), m: mat('#4e8f2f', { roughness: .4 }), n: 14, flat: true, s: [1, 1, 1] }),
    bell: () => ({ geo: new THREE.TorusGeometry(.2, .03, 8, 24, Math.PI * .7), m: mat('#3f9b3a', { roughness: .4 }), n: 12, flat: true, s: [1, 1, 1] }),
    olive: () => ({ geo: new THREE.TorusGeometry(.075, .04, 8, 16), m: mat('#26221f', { roughness: .3 }), n: 16, flat: true, s: [1, 1, 1] }),
    onion: () => ({ geo: new THREE.TorusGeometry(.22, .02, 6, 24, Math.PI), m: mat('#cfa6d6', { roughness: .35 }), n: 12, flat: true, s: [1, 1, 1] }),
  };
  function toppingMesh(id, y) {
    const T = TOP[id](), inst = new THREE.InstancedMesh(T.geo, T.m, T.n), d = new THREE.Object3D();
    reseed(id.length * 97 + id.charCodeAt(0));
    scatter(T.n, 1.75, T.gap || .12).forEach(([x, z, r], i) => { d.position.set(x, y + .02, z); d.rotation.set(T.flat ? Math.PI / 2 : 0, r * 6.28, 0); if (T.flat) d.rotation.z = r * 6.28; d.scale.set(...T.s); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); });
    return inst;
  }
  function composePizza() {
    const s = state.pizza, keep = new Set(), thin = s.crust === 'thin', dbl = s.cheese.includes('double');
    const bk = `p:base:${s.crust}:${dbl}`; keep.add(bk);
    const L = place(bk, () => pizzaBase(thin, dbl), 0, { from: 2 });
    const top = L.obj.userData.top;
    s.tops.forEach((id, i) => { const k = `p:t:${id}:${s.crust}:${dbl}`; keep.add(k); place(k, () => toppingMesh(id, top), 0, { delay: .05 * i, from: 3 }); });
    sweep(keep); return .5;
  }

  function ramekin(color) {
    const g = new THREE.Group();
    const prof = [[0, 0], [.5, 0], [.56, .04], [.6, .42], [.64, .46], [.6, .48], [.52, .44], [.48, .08], [0, .08]];
    g.add(new THREE.Mesh(lathe(prof, 48), mat('#fbf7ee', { roughness: .25 })));
    const sauce = new THREE.Mesh(new THREE.CylinderGeometry(.5, .49, .02, 40), mat(color, { roughness: .25 })); sauce.position.y = .36; g.add(sauce);
    const swirl = new THREE.Mesh(new THREE.TorusGeometry(.22, .035, 8, 40, Math.PI * 1.6), mat(color, { roughness: .2 })); swirl.rotation.x = Math.PI / 2; swirl.position.y = .38; g.add(swirl);
    return g;
  }
  const golden = () => mat('#d0893a', { roughness: .8 });
  const APP = {
    mozz: () => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(.17, 1.1, 6, 14), golden()); m.rotation.z = Math.PI / 2; m.rotation.y = -.5 + i * .25; m.position.set(-.5 + (i % 2) * .15, .18 + Math.floor(i / 3) * .3, -.6 + i * .32); g.add(m); } return g; },
    pickles: () => { const g = new THREE.Group(); reseed(5); scatter(10, 1.1, .38).forEach(([x, z, r]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .07, 18), golden()); m.position.set(x - .4, .05 + r * .1, z); m.rotation.set(r * .5, 0, r * .4); g.add(m); }); return g; },
    fries: () => { const g = new THREE.Group(); reseed(9); for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.11, .11, .95), mat('#e5a94e', { roughness: .75 })); m.position.set(-.5 + (rnd() - .5) * 1.2, .08 + rnd() * .25, (rnd() - .5) * 1.4); m.rotation.set(rnd() * .3, rnd() * 3, rnd() * .3); g.add(m); } const ch = new THREE.Mesh(wobble(roundedDisc(.7, .12, .05), .1), mat('#6e2814')); ch.position.set(-.5, .32, 0); g.add(ch); const cz = tubeZigzag('#f2a72a', .46, .045, .6, 5); cz.position.x = -.5; g.add(cz); return g; },
    poppers: () => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(.2, .45, 6, 14), mat('#b8772f', { roughness: .85 })); m.rotation.z = Math.PI / 2; m.rotation.y = i * 1.25; m.position.set(-.5 + Math.cos(i * 1.25) * .55, .2, Math.sin(i * 1.25) * .55); g.add(m); } return g; },
    nuggets: () => { const g = new THREE.Group(); reseed(3); scatter(5, .8, .5).forEach(([x, z, r]) => { const m = new THREE.Mesh(wobble(new THREE.SphereGeometry(.3, 18, 12), .12), golden()); m.scale.set(1.2, .55, .9); m.position.set(x - .5, .16, z); m.rotation.y = r * 6; g.add(m); }); return g; },
    tenders: () => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(.22, 1.05, 6, 14), golden()); m.scale.set(1, .6, 1); m.rotation.z = Math.PI / 2; m.rotation.y = -.35 + i * .3; m.position.set(-.55, .14 + i * .05, -.45 + i * .45); g.add(m); } return g; },
  };
  function composeDips() {
    const s = state.dips, keep = new Set();
    const ak = `d:app:${s.app}`; keep.add(ak); place(ak, APP[s.app], 0, { from: 3 });
    const rk = `d:ram:${s.sauce}`; keep.add(rk); const L = place(rk, () => ramekin(SAUCE[s.sauce]), 0, { from: 2.5, delay: .12 }); L.obj.position.x = 1.25;
    sweep(keep); return .5;
  }

  function bowl() {
    const prof = []; for (let i = 0; i <= 20; i++) { const t = i / 20; prof.push([.6 + 1.5 * Math.sin(t * Math.PI / 2), .9 * (1 - Math.cos(t * Math.PI / 2))]); }
    prof.push([2.14, .92], [2.05, .9]); for (let i = 20; i >= 0; i--) { const t = i / 20; prof.push([.55 + 1.42 * Math.sin(t * Math.PI / 2), .08 + .82 * (1 - Math.cos(t * Math.PI / 2))]); }
    prof.unshift([0, 0]); prof.push([0, .08]);
    return new THREE.Mesh(lathe(prof, 64), mat('#1d5a3a', { roughness: .3 }));
  }
  function greens(y) {
    const g = new THREE.Group(); reseed(21);
    for (let i = 0; i < 9; i++) { const l = B.lettuce(); l.scale.setScalar(.45 + rnd() * .2); l.position.set((rnd() - .5) * 1.8, y + rnd() * .2, (rnd() - .5) * 1.8); l.rotation.set((rnd() - .5) * .8, rnd() * 6, (rnd() - .5) * .8); g.add(l); }
    return g;
  }
  function bits(geo, color, n, y, r = 1.3, s = [1, 1, 1], sd = 1) {
    const inst = new THREE.InstancedMesh(geo, mat(color, { roughness: .55 }), n), d = new THREE.Object3D(); reseed(sd);
    scatter(n, r, .1).forEach(([x, z, q], i) => { d.position.set(x, y + q * .15, z); d.rotation.set(q * 3, q * 7, q * 2); d.scale.set(...s); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); }); return inst;
  }
  function composeSalad() {
    const s = state.salad, keep = new Set(), add = (k, fn, delay = 0) => { keep.add(k); place(k, fn, 0, { delay, from: 3 }); };
    add('s:bowl', bowl);
    add('s:greens', () => greens(.6), .05);
    if (s.base !== 'taco') add('s:cuke', () => bits(new THREE.CylinderGeometry(.17, .17, .045, 16), '#a9d18e', 12, .85, 1.2, [1, 1, 1], 4), .1);
    add('s:tom', () => bits(new THREE.BoxGeometry(.16, .16, .16), '#d8412c', 16, .85, 1.25, [1, 1, 1], 6), .14);
    if (s.base !== 'side') add('s:cheese', () => bits(new THREE.BoxGeometry(.32, .025, .03), '#f2b632', 50, .95, 1.2, [1, 1, 1], 8), .18);
    if (s.base === 'chef') {
      if (s.protein === 'grilled') add('s:p:grilled', () => bits(new THREE.BoxGeometry(.5, .1, .16), '#c98a45', 9, 1.0, 1.0, [1, 1, 1], 12), .22);
      if (s.protein === 'hamturkey') add('s:p:ht', () => { const g = new THREE.Group(); g.add(bits(new THREE.BoxGeometry(.2, .2, .2), '#e9a3a0', 9, 1.0, 1.0, [1, 1, 1], 13)); g.add(bits(new THREE.BoxGeometry(.2, .2, .2), '#efe0c4', 9, 1.0, 1.0, [1, 1, 1], 14)); return g; }, .22);
      if (s.protein === 'popcorn') add('s:p:pop', () => bits(new THREE.IcosahedronGeometry(.13, 1), '#d9952f', 16, 1.0, 1.0, [1, .8, 1], 15), .22);
    }
    if (s.base === 'taco') { add('s:chips', () => bits(new THREE.CylinderGeometry(.32, .32, .03, 3), '#e6b04e', 12, .95, 1.4, [1, 1, 1], 16), .2); add('s:meat', () => bits(new THREE.IcosahedronGeometry(.08, 0), '#6b3b22', 40, 1.0, 1.0, [1, .7, 1], 17), .24); }
    if (s.base === 'cold') { add('s:cottage', () => bits(new THREE.IcosahedronGeometry(.11, 1), '#fbf7ec', 28, 1.0, .7, [1, .8, 1], 18), .2); add('s:chsalad', () => { const m = new THREE.Mesh(wobble(new THREE.SphereGeometry(.45, 20, 14), .1), mat('#e7d3a2', { roughness: .8 })); m.scale.set(1, .6, 1); m.position.set(.5, 1.05, -.2); return m; }, .24); }
    const dk = `s:dress:${s.dressing}`; add(dk, () => tubeZigzag(MODES.salad.groups[2].opts.find(o => o.id === s.dressing).sw, 1.25, .055, .95, 6), .3);
    sweep(keep); return 1;
  }

  const COMPOSE = { burger: composeBurger, pizza: composePizza, dips: composeDips, salad: composeSalad };
  const CAM = { burger: [0, 3.4, 7.6, 1.1], pizza: [0, 6.2, 5.2, 0], dips: [0, 3.8, 6.2, .3], salad: [0, 4.6, 5.8, .6] };
  let camT = CAM.burger.slice(), camC = CAM.burger.slice();

  /* ----- UI ----- */
  function renderOptions() {
    const cfg = MODES[mode], s = state[mode];
    optsEl.innerHTML = cfg.groups.filter(g => !g.when || g.when(s)).map(g => `
      <div class="opt-group" role="group" aria-label="${g.label}">
        <h3>${g.label}${g.note ? `<small>${g.note}</small>` : ''}</h3>
        <div class="opts" ${g.type === 'one' ? 'role="radiogroup"' : ''}>
          ${g.opts.map(o => {
            const on = g.type === 'one' ? s[g.id] === o.id : s[g.id].includes(o.id);
            const extra = o.x || (o.price && g.id !== 'base' && g.id !== 'app' ? '+' + money(o.price) : (o.price ? money(o.price) : ''));
            return `<button type="button" class="opt" data-g="${g.id}" data-o="${o.id}" ${g.type === 'one' ? `role="radio" aria-checked="${on}"` : `aria-pressed="${on}"`}>${o.sw ? `<span class="sw" style="background:${o.sw}"></span>` : ''}${o.name}${extra ? ` <span class="x">${extra}</span>` : ''}</button>`;
          }).join('')}
        </div>
      </div>`).join('');
  }
  function summary() {
    const s = state[mode], lines = []; let total = 0, name = '';
    if (mode === 'burger') {
      const base = MODES.burger.groups[0].opts.find(o => o.id === s.base), ex = MODES.burger.groups[2].opts.find(o => o.id === s.extra);
      name = base.name; total = base.price + (ex.price || 0);
      lines.push([base.name, money(base.price)]);
      lines.push([s.tops.length ? s.tops.map(t => t[0].toUpperCase() + t.slice(1)).join(', ') : 'Plain', 'free']);
      if (s.extra !== 'none') lines.push([ex.name, ex.price ? '+' + money(ex.price) : 'free']);
    } else if (mode === 'pizza') {
      const n = +s.qty, dbl = s.cheese.includes('double'), thin = s.crust === 'thin';
      total = 11.99 + (n - 1) * 10.99 + (dbl ? 2.19 * n : 0);
      name = `${n} × 12" ${thin ? 'thin' : 'original'} crust`;
      lines.push(['First pizza', '$11.99']); if (n > 1) lines.push([`${n - 1} more × $10.99`, money((n - 1) * 10.99)]);
      if (dbl) lines.push([`Double cheese × ${n}`, money(2.19 * n)]);
      const tops = MODES.pizza.groups[1].opts.filter(o => s.tops.includes(o.id));
      lines.push([tops.length ? tops.map(t => t.name).join(', ') : 'Cheese only', 'free']);
      const cal = (thin ? 90 : 230) + tops.reduce((a, t) => a + t.cal[thin ? 1 : 0], 0);
      lines.push(['About per slice', cal + ' cal']);
    } else if (mode === 'dips') {
      const app = MODES.dips.groups[0].opts.find(o => o.id === s.app), sc = MODES.dips.groups[1].opts.find(o => o.id === s.sauce);
      name = app.name; total = app.price; lines.push([app.name, money(app.price)], [`with ${sc.name}`, 'included']);
    } else {
      const b = MODES.salad.groups[0].opts.find(o => o.id === s.base), d = MODES.salad.groups[2].opts.find(o => o.id === s.dressing);
      name = b.name; total = b.price; lines.push([b.name, money(b.price)]);
      if (s.base === 'chef') lines.push([MODES.salad.groups[1].opts.find(o => o.id === s.protein).name, 'included']);
      lines.push([`${d.name} dressing`, 'included']);
    }
    ticket.querySelector('.ticket__total').textContent = money(total);
    ticket.querySelector('.ticket__name').textContent = name;
    ticket.querySelector('.ticket__lines').innerHTML = lines.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('');
    ticket.dataset.text = `${name} — ${lines.map(l => l[0]).slice(1).join('; ')} — ${money(total)}`;
  }
  function update() { renderOptions(); summary(); COMPOSE[mode](); }

  optsEl.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    const g = MODES[mode].groups.find(x => x.id === b.dataset.g), s = state[mode];
    if (g.type === 'one') s[g.id] = b.dataset.o;
    else { const a = s[g.id], i = a.indexOf(b.dataset.o); i < 0 ? a.push(b.dataset.o) : a.splice(i, 1); }
    update(); nudge();
  });
  tabs.addEventListener('click', e => {
    const t = e.target.closest('.bld__tab'); if (!t || t.dataset.mode === mode) return;
    tabs.querySelectorAll('.bld__tab').forEach(x => x.setAttribute('aria-selected', x === t));
    live.forEach(L => { L.dying = true; L.ts = 0; });
    mode = t.dataset.mode; camT = CAM[mode].slice(); update(); nudge();
  });
  ticket.querySelector('[data-copy]')?.addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(ticket.dataset.text); e.target.textContent = 'Copied'; setTimeout(() => e.target.textContent = 'Copy order', 1600); } catch { }
  });

  /* ----- drag to spin ----- */
  let rotY = -.5, velY = 0, dragging = false, lastX = 0, idle = 0;
  const hint = stage.querySelector('.bld__hint');
  const cv = renderer.domElement;
  cv.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; idle = 0; cv.setPointerCapture(e.pointerId); if (hint) hint.style.opacity = 0; });
  cv.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; velY = dx * .012; rotY += velY; });
  const up = () => dragging = false; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  function nudge() { velY += .05; idle = 0; }

  /* ----- sizing & loop ----- */
  function resize() { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(stage); resize();
  let visible = true;
  new IntersectionObserver(es => es.forEach(e => visible = e.isIntersecting), { rootMargin: '100px' }).observe(stage);
  const clock = new THREE.Clock();
  function loop() {
    requestAnimationFrame(loop);
    if (!visible || document.hidden) { clock.getDelta(); return; }
    const real = Math.min(clock.getDelta(), .25), dt = Math.min(real, 1 / 30);
    idle += dt;
    if (!dragging) { velY *= .94; rotY += velY; if (!reduce && idle > 1.2) rotY += dt * .25; }
    pivot.rotation.y = rotY;
    for (let i = 0; i < 4; i++) camC[i] += (camT[i] - camC[i]) * Math.min(1, dt * 4);
    const R = { burger: 2.6, pizza: 2.75, dips: 2.6, salad: 2.4 }[mode] * 1.12;
    const vf = THREE.MathUtils.degToRad(camera.fov) / 2, hf = Math.atan(Math.tan(vf) * camera.aspect);
    const want = R / Math.sin(Math.min(vf, hf)), len = Math.hypot(camC[0], camC[1] - camC[3], camC[2]);
    const k = want / len;
    camera.position.set(camC[0] * k, camC[3] + (camC[1] - camC[3]) * k, camC[2] * k);
    camera.lookAt(0, camC[3], 0);
    for (let t = real; t > 0; t -= 1 / 60) stepLayers(Math.min(1 / 60, t));
    renderer.render(scene, camera);
  }
  update(); loop();
}
