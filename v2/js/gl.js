/* Corner × Stillgrove — WebGL (Three.js)
   1. Hero + CTA: the two Corner cups as bent image planes, a 3D printed
      tape that weaves in front of one cup and behind the other, a glossy
      coffee swirl and floating beans/droplets. Pointer + scroll driven.
   2. "Layer by layer": a procedural jumbo burger that pulls apart on scroll. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const IMG = '../assets/img/';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const DPR = Math.min(devicePixelRatio || 1, 2);

function makeRenderer(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(DPR);
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.NeutralToneMapping;
  r.toneMappingExposure = 1.05;
  return r;
}
function envFor(renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); return t;
}
const loadTex = src => new Promise((res, rej) => new THREE.TextureLoader().load(src, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; res(t); }, undefined, rej));

/* run a render loop only while the stage is on screen */
function loop(stage, tick) {
  let on = false, raf = 0, last = performance.now();
  const frame = now => { const dt = Math.min((now - last) / 1000, .05); last = now; tick(dt, now / 1000); if (on) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf); }
  }, { rootMargin: '120px' }).observe(stage);
  return () => { if (!on) tick(0, performance.now() / 1000); };
}
const scrollProgress = el => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))); };

/* ------------------------------------------------------------------ */
/* Printed tape texture (Anton on sage, like the template's ribbon)    */
/* ------------------------------------------------------------------ */
async function tapeTexture(text) {
  try { await document.fonts.load('80px Anton'); } catch (e) {}
  const c = document.createElement('canvas'), x = c.getContext('2d');
  x.font = '80px Anton'; const w = Math.ceil(x.measureText(text).width);
  c.width = w; c.height = 112;
  x.fillStyle = '#d3deab'; x.fillRect(0, 0, c.width, c.height);
  x.font = '80px Anton'; x.fillStyle = '#133d2b'; x.textBaseline = 'middle';
  x.fillText(text, 0, 60);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8;
  return { tex: t, aspect: c.width / c.height };
}

function ribbon(tex, aspect, opts, shadow = false) {
  const LEN = 44, W = opts.width, SEG = 900;
  const geo = new THREE.PlaneGeometry(LEN, 1, SEG, 1);
  const uniforms = {
    uMap: { value: tex }, uTime: { value: 0 }, uOffset: { value: 0 },
    uRepeat: { value: LEN / (W * aspect) }, uW: { value: W },
    uSlope: { value: opts.slope }, uShadow: { value: shadow ? 1 : 0 }, uY0: { value: opts.y0 }, uZAmp: { value: opts.zAmp }, uPhase: { value: opts.phase }, uLen: { value: LEN },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, side: THREE.DoubleSide, transparent: shadow, depthWrite: !shadow,
    vertexShader: /* glsl */`
      uniform float uTime, uW, uSlope, uY0, uZAmp, uPhase, uLen;
      varying vec2 vUv; varying float vShade;
      vec3 centre(float x){
        float y = uY0 + uSlope * x + .16 * sin(x * .55 + uTime * .6);
        float z = uZAmp * sin(-x * .62 + uPhase) + .1 * sin(x * 1.3 + uTime * .8);
        return vec3(x, y, z);
      }
      void main(){
        vUv = uv;
        float x = position.x;
        vec3 c = centre(x);
        vec3 T = normalize(centre(x + .01) - c);
        float roll = .5 * sin(x * .45 + uPhase * .7 + uTime * .35);
        vec3 up = vec3(0., cos(roll), sin(roll));
        vec3 N = normalize(up - T * dot(up, T));
        vec3 p = c + N * (uv.y - .5) * uW;
        vec3 face = normalize(cross(T, N));
        vShade = .78 + .22 * abs(face.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uMap; uniform float uOffset, uRepeat, uShadow;
      varying vec2 vUv; varying float vShade;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        if(uShadow > .5){
          float e = smoothstep(0., .45, vUv.y) * smoothstep(1., .55, vUv.y);
          gl_FragColor = vec4(.08, .12, .08, .16 * e); return;
        }
        vec2 uv = vec2(vUv.x * uRepeat + uOffset, mix(.06, .94, vUv.y));
        if(!gl_FrontFacing) uv.x = -uv.x;
        vec3 col = texture2D(uMap, uv).rgb;
        if(!gl_FrontFacing) col = mix(col, vec3(.78,.83,.62), .65);
        float grain = .955 + .045 * h(floor(vec2(vUv.x * 2400., vUv.y * 60.)));
        float edge = .86 + .14 * smoothstep(0., .14, vUv.y) * smoothstep(1., .86, vUv.y);
        gl_FragColor = vec4(col * vShade * grain * edge, 1.);
        #include <colorspace_fragment>
      }`,
  });
  mat.toneMapped = false;
  const m = new THREE.Mesh(geo, mat); m.renderOrder = 1;
  return m;
}

/* bent image plane — a photo cutout lit like a curved object:
   cylinder falloff, a specular streak that follows the light, and a
   blurred-alpha drop shadow drawn behind it. */
function cupPlane(tex, h, bend) {
  const a = tex.image.width / tex.image.height, w = h * a;
  const g = new THREE.PlaneGeometry(w, h, 32, 1), p = g.attributes.position;
  /* kept flat on purpose: these are 2D photos */
  g.computeVertexNormals();
  tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const uniforms = { uMap: { value: tex }, uLight: { value: -.35 }, uShadow: { value: 0 } };
  const vs = `varying vec2 vUv; varying float vX; void main(){ vUv = uv; vX = uv.x * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vs, transparent: false,
    fragmentShader: `uniform sampler2D uMap; uniform float uLight; varying vec2 vUv; varying float vX;
      void main(){
        vec4 c = texture2D(uMap, vUv);
        if(c.a < .5) discard;
        gl_FragColor = vec4(c.rgb, 1.);
        #include <colorspace_fragment>
      }` });
  mat.toneMapped = false;
  const m = new THREE.Mesh(g, mat); m.renderOrder = 2;
  const sh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uMap: { value: tex } }, vertexShader: vs, transparent: true, depthWrite: false,
    fragmentShader: `uniform sampler2D uMap; varying vec2 vUv; void main(){ float a = texture2D(uMap, vUv, 4.5).a; gl_FragColor = vec4(.06, .1, .07, a * .2); }` }));
  sh.position.set(.16, -.12, -.5); sh.scale.setScalar(1.02); sh.renderOrder = 0; m.add(sh);
  m.userData.mat = mat;
  return m;
}

/* glossy coffee splash — a crescent sheet: wide in the arc's plane, thin in depth,
   swelling and tapering along its length, espresso to caramel, with a ripple that
   travels along the stream so it reads as liquid in motion. */
function swirl(env, pts, wMax, colors, o = {}) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', .5);
  const TS = o.ts || 320, RS = 28, th0 = o.th ?? .06;
  const geo = new THREE.TubeGeometry(curve, TS, 1, RS, false), pos = geo.attributes.position;
  const fr = curve.computeFrenetFrames(TS, false);
  const col = new Float32Array(pos.count * 3), uu = new Float32Array(pos.count);
  const cA = new THREE.Color(colors[0]), cB = new THREE.Color(colors[1]), cC = new THREE.Color(colors[2] || '#f3d2a2'), cc = new THREE.Color();
  for (let i = 0; i <= TS; i++) {
    const u = i / TS, c = curve.getPointAt(u), N = fr.normals[i], Bn = fr.binormals[i];
    const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const env1 = .05 + .95 * Math.pow(sm(0, o.tail ?? .3, u) * sm(1, 1 - (o.tail ?? .3), u), 1.25);  // long thin tails
    const w = wMax * env1 * (.62 + .38 * Math.sin(u * (o.lobes || 13) + .6) ** 2), th = (th0 + .05 * env1) * (.35 + .65 * env1);
    for (let j = 0; j <= RS; j++) {
      const a = j / RS * Math.PI * 2, k = i * (RS + 1) + j;
      const wav = 1 + .12 * Math.sin(a * 3 + u * 40);
      const off = N.clone().multiplyScalar(Math.cos(a) * w * wav).add(Bn.clone().multiplyScalar(Math.sin(a) * th));
      pos.setXYZ(k, c.x + off.x, c.y + off.y, c.z + off.z);
      // espresso core, caramel body, a creamy crest along the outer lip
      cc.copy(cA).lerp(cB, .5 + .5 * Math.sin(u * 9 + Math.cos(a) * 1.6));
      cc.lerp(cC, Math.max(0, Math.cos(a)) ** 8 * .32);
      col.set([cc.r, cc.g, cc.b], k * 3); uu[k] = u;
    }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aU', new THREE.BufferAttribute(uu, 1));
  geo.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .1, metalness: 0, clearcoat: 1, clearcoatRoughness: .04, envMap: env, envMapIntensity: 1.6, sheen: .35, sheenColor: new THREE.Color('#ffe2b8'), ior: 1.35 });
  const time = { value: 0 }, speed = o.speed || 1;
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = time;
    sh.vertexShader = 'uniform float uTime;\nattribute float aU;\n' + sh.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       float flow = sin(aU * 26.0 - uTime * ${(3.2 * speed).toFixed(2)}) * .045 + sin(aU * 61.0 - uTime * ${(5.1 * speed).toFixed(2)}) * .018;
       float wob = sin(position.y * 3.1 + uTime * 1.7 + position.x * 2.3) * .02;
       transformed += normal * (flow * sin(3.14159 * aU) + wob) * (0.25 + 0.75 * sin(3.14159 * aU));`);
  };
  return { mesh: new THREE.Mesh(geo, mat), curve, time };
}

function beanGeometry() {
  const g = new THREE.SphereGeometry(1, 40, 28), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const crease = x - .12 * Math.sin(y * 2.6);                 // S-curved centre line
    if (z > 0) z -= .62 * Math.exp(-(crease * crease) / .009) * z; // the groove
    z *= 1 - .08 * y * y;                                      // flatter at the ends
    p.setXYZ(i, x * .64, y, z * .46);
  }
  g.computeVertexNormals(); return g;
}

/* ------------------------------------------------------------------ */
/* Hero / CTA stage                                                    */
/* ------------------------------------------------------------------ */
async function cupStage(stage, cfg) {
  const canvas = stage.querySelector('canvas.gl');
  const renderer = makeRenderer(canvas);
  const scene = new THREE.Scene(); const env = envFor(renderer); scene.environment = env;
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 60);
  const DIST = 2.5 / Math.tan(THREE.MathUtils.degToRad(15)); camera.position.set(0, 0, DIST);
  scene.add(new THREE.HemisphereLight(0xfff6e6, 0x2a3a2a, .5));
  const key = new THREE.DirectionalLight(0xfff1dc, 1.6); key.position.set(-3, 4, 6); scene.add(key);

  const ITEMS = cfg.items || [
    { src: 'hero-cup-coffee.webp', h: 2.95, pos: [-.92, -.66, -.25], rz: .05, bend: .22 },
    { src: 'hero-cup-oj.webp', h: 3.45, pos: [.52, -.42, .3], rz: -.06, bend: .26 },
  ];
  const texs = await Promise.all(ITEMS.map(it => loadTex(IMG + it.src)));
  const { tex, aspect } = await tapeTexture(cfg.tape);

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const world = new THREE.Group(); scene.add(world);
  const rig = new THREE.Group(); world.add(rig);

  const cards = ITEMS.map((it, i) => { const m = cupPlane(texs[i], it.h, it.bend ?? .2); m.position.set(...it.pos); m.rotation.z = it.rz || 0; m.userData.it = it; rig.add(m); return m; });

  // soft contact shadow
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sx = sc.getContext('2d');
  const gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${cfg.shadow},.42)`); gr.addColorStop(1, `rgba(${cfg.shadow},0)`); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, .7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false }));
  shadow.position.set(-.1, -2.12, -.6); shadow.material.opacity = .7; rig.add(shadow);

  const sw = swirl(env, [[-.75, -2.55, 1.05], [-1.2, -2.25, .95], [-1.6, -1.85, .8], [-2.1, -1.0, .45], [-1.95, .2, -.2], [-1.15, 1.1, -.8], [.2, 1.45, -.95], [1.45, 1.05, -.7], [2.05, .1, -.1], [1.85, -1.0, .55], [1.35, -1.7, .9], [.85, -2.2, 1.05], [1.05, -2.55, 1.1]], .38, cfg.swirl, { ts: 460, tail: .26 });
  const sw2 = swirl(env, [[-1.55, -1.75, .95], [-2.35, -.35, .3], [-1.9, .9, -.4], [-1.1, 1.55, -.7], [-.55, 1.85, -.8]], .12, cfg.swirl, { th: .035, lobes: 7, speed: 1.3, tail: .4 });
  const sw3 = swirl(env, [[.8, 1.75, -.7], [1.3, 1.5, -.6], [2.25, .75, -.1], [2.35, -.4, .4], [1.9, -1.35, .9], [1.6, -1.85, 1.0]], .1, cfg.swirl, { th: .03, lobes: 6, speed: 1.2, tail: .4 });
  rig.add(sw.mesh, sw2.mesh, sw3.mesh);

  // ---- coffee beans: wide spread across the full stage, flying in one by one like
  //      letters assembling, scattering outward as you scroll, re-forming on the way back
  const beanM = new THREE.MeshPhysicalMaterial({ roughness: .36, clearcoat: .55, clearcoatRoughness: .35, envMap: env, envMapIntensity: .9 });
  const NB = 34;
  const beans = new THREE.InstancedMesh(beanGeometry(), beanM, NB); world.add(beans);
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const roast = ['#3a1f12', '#4b2a19', '#5a321d', '#6b3b20', '#2f190e'];
  const B = Array.from({ length: NB }, (_, i) => {
    const side = i % 2 ? 1 : -1, depth = rnd();
    const z = depth < .35 ? -1.6 + rnd() * .6 : depth < .8 ? -.2 + rnd() * .9 : 1.1 + rnd() * .9;  // back / mid / front
    // spread: x across the whole width (filled in at layout), y over the lower 2/3, kept off the cup faces
    const fx = side * (.18 + rnd() * .82), fy = -1 + rnd() * 1.55;
    const sc = (z > 1 ? .13 : z < -.8 ? .07 : .095) * (.8 + rnd() * .45);
    return { fx, fy, z, sc, home: new THREE.Vector3(), from: new THREE.Vector3(), r: [rnd() * 6, rnd() * 6, rnd() * 6], spin: (rnd() - .5) * 2, sp: .3 + rnd() * .6, ph: rnd() * 6, delay: .15 + i * .045 + rnd() * .2, out: new THREE.Vector3((rnd() - .5) * 2 + side * 1.6, 1.2 + rnd() * 1.6, (rnd() - .2) * 2) };
  });
  B.forEach((b, i) => beans.setColorAt(i, new THREE.Color(roast[i % roast.length]).offsetHSL(0, 0, (rnd() - .5) * .04)));
  const placeHomes = halfW => {
    B.forEach(b => {
      let x = b.fx * halfW * (b.z > 1 ? .78 : .98), y = b.fy * 2.2 - .2;
      if (Math.abs(x) < 1.9 && y > -1.6 && b.z > -.6) x = Math.sign(x || 1) * (1.9 + Math.abs(x) * .4); // keep the cup faces clear
      b.home.set(x, y, b.z);
      b.from.set(x + Math.sign(x || 1) * (halfW * .8 + 2), y - 1.5 - rnd() * 2.5, b.z + 2);
    });
  };
  // a few juice droplets breaking off the splash ends, drifting outward and fading back in
  const dropM = new THREE.MeshPhysicalMaterial({ color: cfg.drop, roughness: .06, clearcoat: 1, envMap: env, transparent: true });
  const NDROP = 18, drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), dropM, NDROP); rig.add(drops);
  const o = new THREE.Object3D();
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  let introT = 0;
  const placeParticles = (t, sp) => {
    B.forEach((b, i) => {
      const k = reduce ? 1 : ease((introT - b.delay) / 1.1);           // fly-in, staggered
      const sct = reduce ? 0 : Math.pow(sp, 1.4);                       // scroll scatter
      o.position.lerpVectors(b.from, b.home, k).addScaledVector(b.out, sct * 2.2);
      o.position.x += ptr.x * (b.z + 1.8) * .22;
      o.position.y += Math.sin(t * b.sp + b.ph) * .08 * k - ptr.y * b.z * .12;
      o.rotation.set(b.r[0] + t * .18 * b.spin + (1 - k) * 6, b.r[1] + t * .25 * b.spin, b.r[2] + sct * 4 * b.spin);
      o.scale.setScalar(b.sc * (.4 + .6 * k)); o.updateMatrix(); beans.setMatrixAt(i, o.matrix);
    });
    for (let i = 0; i < NDROP; i++) {
      const end = i % 2 ? 1 : 0, c = sw.curve.getPointAt(end ? .995 : .005), tg = sw.curve.getTangentAt(end ? .995 : .005).multiplyScalar(end ? 1 : -1);
      const life = ((t * .35 + i * .137) % 1), j = Math.floor(i / 2);
      o.position.copy(c).addScaledVector(tg, .12 + life * (.5 + j * .05)); o.position.y -= life * life * .5;
      o.rotation.set(0, 0, 0); o.scale.setScalar((.045 - j * .003) * (1 - life * .6)); o.updateMatrix(); drops.setMatrixAt(i, o.matrix);
    }
    beans.instanceMatrix.needsUpdate = drops.instanceMatrix.needsUpdate = true;
    if (beans.instanceColor) beans.instanceColor.needsUpdate = false;
  };

  const tOpts = { width: .36, slope: .2, y0: -.25, zAmp: 1.05, phase: -.35 };  // crosses the cups, below the headline
  const tape = ribbon(tex, aspect, tOpts); world.add(tape);
  const tapeShadow = ribbon(tex, aspect, tOpts, true); tapeShadow.position.set(.05, -.13, -.18); tapeShadow.renderOrder = 0; world.add(tapeShadow);

  // layout: the template keeps cups under the headline; phones get a smaller rig lower down
  let aspectNow = 1;
  const layout = () => {
    const w = stage.clientWidth, h = stage.clientHeight; aspectNow = w / h;
    renderer.setSize(w, h, false); camera.aspect = aspectNow; camera.updateProjectionMatrix();
    const narrow = aspectNow < 1.15;
    const k = narrow ? Math.min(.92, (5 * aspectNow) / 4.6) : 1;
    rig.scale.setScalar(narrow ? k : .9); rig.position.y = narrow ? -.55 : -.62;
    tape.scale.setScalar(narrow ? .8 : 1); tape.position.y = narrow ? -.5 : 0;
    tapeShadow.scale.copy(tape.scale); tapeShadow.position.y = tape.position.y - .13;
    placeHomes(2.5 * aspectNow);
  };
  new ResizeObserver(layout).observe(stage); layout();

  // pointer + scroll
  if (fine) stage.closest('section').addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); ptr.tx = (e.clientX - r.left) / r.width - .5; ptr.ty = (e.clientY - r.top) / r.height - .5; });
  let lastY = scrollY, vel = 0, off = 0, intro = reduce ? 1 : 0;

  const tick = (dt, t) => {
    const sp = scrollProgress(stage.closest('section'));
    vel += ((scrollY - lastY) - vel) * .2; lastY = scrollY;
    intro = Math.min(1, intro + dt * .7); const e = 1 - Math.pow(1 - intro, 3);
    ptr.x += (ptr.tx - ptr.x) * .06; ptr.y += (ptr.ty - ptr.y) * .06;

    rig.rotation.set(0, 0, 0);
    world.position.y = sp * cfg.lift;
    rig.position.z = (1 - e) * -2;
    const T = reduce ? 0 : t;
    cards.forEach((m, i) => {
      const it = m.userData.it, ph = i * 1.7, dir = i % 2 ? -1 : 1;
      m.position.x = it.pos[0] + ptr.x * (.08 + it.pos[2] * .12);
      m.position.y = it.pos[1] + Math.sin(T * (.85 + i * .12) + ph) * .075 - (1 - e) * (2.4 + i * .4);
      m.rotation.z = (it.rz || 0) + Math.sin(T * .6 + ph) * .035 + dir * sp * .13;
      m.rotation.y = 0; m.rotation.x = 0;
    });
    introT += dt;
    [sw, sw2, sw3].forEach((w, i) => { w.mesh.scale.setScalar(.2 + .8 * ease((introT - .2 - i * .25) / 1.2)); w.mesh.rotation.y = Math.sin(T * .35 + i) * .07 + sp * .4; w.time.value = T; });
    placeParticles(T, sp);

    if (!reduce) off += dt * .05 + Math.abs(vel) * .0009;
    tape.material.uniforms.uOffset.value = off;
    tape.material.uniforms.uTime.value = reduce ? 0 : t;
    tape.rotation.z = sp * cfg.twist - (1 - e) * .25;
    renderer.render(scene, camera);
  };
  loop(stage, tick)();
}

/* ------------------------------------------------------------------ */
/* Burger, layer by layer                                              */
/* ------------------------------------------------------------------ */
function burgerStage(stage) {
  const canvas = stage.querySelector('canvas.gl');
  const renderer = makeRenderer(canvas);
  const scene = new THREE.Scene(); const env = envFor(renderer); scene.environment = env;
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 60);
  scene.add(new THREE.HemisphereLight(0xfff3e0, 0x6a4a30, .6));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.2); key.position.set(-4, 7, 5); scene.add(key);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.bias = -.0006;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 8, bottom: -2, near: .5, far: 20 });
  // procedural crumb / sear texture
  const nc = document.createElement('canvas'); nc.width = nc.height = 256; const nx = nc.getContext('2d'), id = nx.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) { const v = 140 + Math.random() * 115; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  nx.putImageData(id, 0, 0); nx.filter = 'blur(1.2px)'; nx.drawImage(nc, 0, 0);
  const grain = new THREE.CanvasTexture(nc); grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(3, 3);
  const rim = new THREE.DirectionalLight(0xffe2b8, 1.2); rim.position.set(5, 3, -4); scene.add(rim);

  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .6, ...o });
  const Mb = (c, o = {}) => M(c, { bumpMap: grain, bumpScale: o.bump ?? 1.2, roughnessMap: grain, ...o });
  const burger = new THREE.Group(); scene.add(burger);
  const layers = [];
  const add = (mesh, h) => { const g = new THREE.Group(); g.add(mesh); burger.add(g); layers.push({ g, h }); return g; };

  // bottom bun
  { const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; pts.push(new THREE.Vector2(1.22 + Math.sin(a) * .16, .36 - Math.cos(a) * .36 + .0)); }
    pts.unshift(new THREE.Vector2(0, 0)); pts.push(new THREE.Vector2(0, .36));
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), 72), Mb('#d48d43', { roughness: .6, bump: .8 })));
    const cut = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, .02, 72), M('#f1d7a2', { roughness: .85 })); cut.position.y = .36; g.add(cut);
    add(g, .38); }
  // patty
  { const geo = new THREE.CylinderGeometry(1.36, 1.32, .4, 80, 6), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z); if (r > .2) { const k = 1 + .035 * Math.sin(a * 7) + .025 * Math.sin(a * 13 + 1); p.setX(i, x * k); p.setZ(i, z * k); } p.setY(i, p.getY(i) + .02 * Math.sin(a * 9 + x * 3)); }
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, Mb('#4a2a19', { roughness: 1, bump: 3 })); m.position.y = .2; add(m, .42); }
  // cheese (draped square)
  { const geo = new THREE.PlaneGeometry(2.5, 2.5, 48, 48); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); const d = Math.max(0, r - 1.2); p.setY(i, -d * d * .55 - d * .12); }
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#f2a91c', roughness: .3, sheen: .6, sheenColor: new THREE.Color('#ffe08a'), side: THREE.DoubleSide })); m.position.y = .03; m.rotation.y = .4; add(m, .08); }
  // onion rings
  { const g = new THREE.Group(); [[-.45, .3], [.5, -.2], [.05, .55]].forEach(([x, z], i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(.46 - i * .06, .045, 10, 48), M('#efe1f0', { roughness: .35 })); r.rotation.x = Math.PI / 2; r.position.set(x, .04, z); g.add(r); }); add(g, .1); }
  // tomato
  { const g = new THREE.Group(); [[-.55, 0], [.58, .1]].forEach(([x, z]) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(.66, .66, .12, 48), M('#d8402b', { roughness: .3 })); t.position.set(x, .06, z); g.add(t); const c = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .125, 32), M('#f07a4f', { roughness: .35 })); c.position.set(x, .062, z); g.add(c); }); add(g, .14); }
  // lettuce
  { const geo = new THREE.RingGeometry(.05, 1.55, 160, 10); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x); const k = (r / 1.55) ** 2; p.setY(i, .1 * k * Math.sin(a * 15) + .05 * k * Math.sin(a * 31) - .22 * Math.max(0, r - 1.2)); }
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, M('#5fa43a', { roughness: .5, side: THREE.DoubleSide })); m.position.y = .08; add(m, .14); }
  // top bun + sesame
  { const g = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.4, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2), Mb('#d98d3c', { roughness: .55, envMapIntensity: 1.15, bump: .6 })); dome.scale.y = .72; g.add(dome);
    const base = new THREE.Mesh(new THREE.CircleGeometry(1.4, 72), M('#f0d39c', { roughness: .85 })); base.rotation.x = Math.PI / 2; g.add(base);
    const seeds = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), M('#f8eed6', { roughness: .5 }), 70), o = new THREE.Object3D(); let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 70; i++) { const th = Math.acos(1 - rnd() * .62), ph = rnd() * Math.PI * 2; const n = new THREE.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)); o.position.set(n.x * 1.4, n.y * 1.4 * .72 + .005, n.z * 1.4); o.lookAt(o.position.clone().add(n)); o.rotateZ(rnd() * 6); o.scale.set(.06, .035, .022); o.updateMatrix(); seeds.setMatrixAt(i, o.matrix); }
    g.add(seeds); add(g, 1.0); }

  burger.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ color: 0x6e3c14, opacity: .22 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  // contact shadow
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sx = sc.getContext('2d');
  const gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(110,60,20,.38)'); gr.addColorStop(1, 'rgba(110,60,20,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.01; scene.add(shadow);

  const layout = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  new ResizeObserver(layout).observe(stage); layout();

  const ptr = { x: 0, tx: 0 }; let drag = null, spin = 0;
  stage.addEventListener('pointerdown', e => { drag = e.clientX; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', e => { if (drag !== null) { spin += (e.clientX - drag) * .01; drag = e.clientX; } else if (fine) { const r = stage.getBoundingClientRect(); ptr.tx = (e.clientX - r.left) / r.width - .5; } });
  stage.addEventListener('pointerup', () => drag = null); stage.addEventListener('pointercancel', () => drag = null);
  stage.style.touchAction = 'pan-y';

  const section = stage.closest('section'); let ex = 0;
  const tick = (dt, t) => {
    const r = section.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const target = reduce ? .55 : Math.sin(Math.PI * Math.min(1, p * 1.15)) ** .8;
    ex += (target - ex) * .08;
    let y = 0; layers.forEach((L, i) => { L.g.position.y = y + i * ex * .5; y += L.h; });
    ptr.x += (ptr.tx - ptr.x) * .05;
    burger.rotation.y = spin + (reduce ? .6 : t * .25) + ptr.x * .6;
    const top = y + layers.length * ex * .5;
    const half = (top + .9) / 2, d = Math.max(8.2, half / Math.tan(THREE.MathUtils.degToRad(15)) * 1.18 + 1.2);
    camera.position.set(0, half + d * .3, d); camera.lookAt(0, half * .92, 0);
    renderer.render(scene, camera);
  };
  loop(stage, tick)();
}

/* ------------------------------------------------------------------ */
function boot() {
  const ok = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  const stages = [...document.querySelectorAll('[data-gl]')];
  if (!ok) { stages.forEach(s => s.classList.add('no-gl')); return; }
  stages.forEach(s => {
    const kind = s.dataset.gl;
    const run = kind === 'hero' ? cupStage(s, { tape: 'Breakfast · Burgers · Pizza · Fresh OJ ✦ ', swirl: ['#2e1408', '#7d4520', '#c08350'], drop: '#f39a1e', shadow: '90,55,25', lift: 1.6, twist: .16 })
      : kind === 'menu' ? cupStage(s, { tape: 'Breakfast · Lunch · Dinner · Sweets ✦ ', swirl: ['#2e1408', '#7d4520', '#c08350'], drop: '#f39a1e', shadow: '90,55,25', lift: 1.4, twist: .14,
          items: [ { src: 'hero-burger.webp', h: 2.5, pos: [-.95, -.95, -.2], rz: .04, bend: .12 }, { src: 'hero-cup-oj.webp', h: 3.3, pos: [.75, -.5, .3], rz: -.07, bend: .26 } ] })
      : kind === 'cta' ? cupStage(s, { tape: 'Pull over · Fill up · Eat well ✦ ', swirl: ['#33170a', '#8a4d25', '#c98d58'], drop: '#f5a524', shadow: '0,0,0', lift: .9, twist: -.12 })
      : Promise.resolve(burgerStage(s));
    Promise.resolve(run).catch(err => { console.warn('WebGL stage failed', kind, err); s.classList.add('no-gl'); });
  });
}
boot();
