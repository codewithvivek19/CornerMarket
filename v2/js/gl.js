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
  const LEN = 16, W = opts.width, SEG = 360;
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
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (w / 2); p.setZ(i, -bend * x * x); }
  g.computeVertexNormals();
  tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const uniforms = { uMap: { value: tex }, uLight: { value: -.35 }, uShadow: { value: 0 } };
  const vs = `varying vec2 vUv; varying float vX; void main(){ vUv = uv; vX = uv.x * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vs, transparent: false,
    fragmentShader: `uniform sampler2D uMap; uniform float uLight; varying vec2 vUv; varying float vX;
      void main(){
        vec4 c = texture2D(uMap, vUv);
        if(c.a < .5) discard;
        float cyl = 1. - .14 * pow(abs(vX), 2.4);
        float spec = .13 * exp(-pow((vX - uLight) * 5.5, 2.)) * smoothstep(.12, .7, vUv.y);
        float ao = mix(.9, 1., smoothstep(0., .14, vUv.y));
        gl_FragColor = vec4(c.rgb * cyl * ao + spec, 1.);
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
   swelling and tapering along its length, espresso to caramel */
function swirl(env, pts, wMax, colors) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', .5);
  const TS = 280, RS = 28;
  const geo = new THREE.TubeGeometry(curve, TS, 1, RS, false), pos = geo.attributes.position;
  const fr = curve.computeFrenetFrames(TS, false);
  const col = new Float32Array(pos.count * 3), cA = new THREE.Color(colors[0]), cB = new THREE.Color(colors[1]), cc = new THREE.Color();
  for (let i = 0; i <= TS; i++) {
    const u = i / TS, c = curve.getPointAt(u), N = fr.normals[i], Bn = fr.binormals[i];
    const env1 = Math.pow(Math.sin(Math.PI * u), .55);
    const w = wMax * env1 * (.62 + .38 * Math.sin(u * 13 + .6) ** 2), th = .06 + .05 * env1;
    for (let j = 0; j <= RS; j++) {
      const a = j / RS * Math.PI * 2, k = i * (RS + 1) + j;
      const wav = 1 + .12 * Math.sin(a * 3 + u * 40);
      const off = N.clone().multiplyScalar(Math.cos(a) * w * wav).add(Bn.clone().multiplyScalar(Math.sin(a) * th));
      pos.setXYZ(k, c.x + off.x, c.y + off.y, c.z + off.z);
      cc.copy(cA).lerp(cB, .5 + .5 * Math.sin(u * 9 + Math.cos(a) * 1.6)); col.set([cc.r, cc.g, cc.b], k * 3);
    }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .12, metalness: 0, clearcoat: 1, clearcoatRoughness: .05, envMap: env, envMapIntensity: 1.45, sheen: .25, sheenColor: new THREE.Color('#ffd9a8') });
  const time = { value: 0 };
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = time;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       float wob = sin(position.y * 3.1 + uTime * 1.7 + position.x * 2.3) * .03 + sin(position.x * 5.7 - uTime * 2.3) * .015;
       transformed += normal * wob;`);
  };
  return { mesh: new THREE.Mesh(geo, mat), curve, time };
}

function beanGeometry() {
  const g = new THREE.SphereGeometry(1, 28, 18), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (z > 0) z -= .55 * Math.exp(-(x * x) / .012) * z;   // the crease
    p.setXYZ(i, x * .62, y, z * .42);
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

  const sw = swirl(env, [[-1.55, -1.9, .75], [-2.05, -.75, .3], [-1.7, .45, -.45], [-.55, 1.15, -.85], [.85, 1.05, -.75], [1.75, .25, -.15], [1.8, -.85, .5]], .36, cfg.swirl);
  rig.add(sw.mesh);

  // beans + droplets
  const beanM = new THREE.MeshStandardMaterial({ color: '#4b2a19', roughness: .42, envMap: env });
  const beans = new THREE.InstancedMesh(beanGeometry(), beanM, 12); rig.add(beans);
  const dropM = new THREE.MeshPhysicalMaterial({ color: cfg.drop, roughness: .08, clearcoat: 1, envMap: env });
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), dropM, 14); rig.add(drops);
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const B = [[-2.3, -1.55, .9], [-1.95, -1.95, 1.0], [-1.6, -2.1, .7], [1.7, -1.85, .9], [2.05, -1.55, .6], [-2.5, .35, .2], [2.45, .95, -.2], [-.2, -2.15, 1.1], [.55, -2.05, 1.2], [1.25, -2.15, .9], [-2.75, -.8, .6], [2.6, -.4, .4]]
    .map(p => ({ p, r: [rnd() * 6, rnd() * 6, rnd() * 6], s: .085 + rnd() * .05, sp: .3 + rnd() * .6, ph: rnd() * 6 }));
  const D = Array.from({ length: 14 }, () => { const u = .05 + rnd() * .9, c = sw.curve.getPointAt(u); return { p: [c.x + (rnd() - .5) * .7, c.y + (rnd() - .5) * .7, c.z + (rnd() - .5) * .4], s: .025 + rnd() * .045, ph: rnd() * 6 }; });
  const o = new THREE.Object3D();
  const placeParticles = t => {
    B.forEach((b, i) => { o.position.set(b.p[0] + ptr.x * (b.p[2] + .4) * .35, b.p[1] + Math.sin(t * b.sp + b.ph) * .1 - ptr.y * b.p[2] * .2, b.p[2]); o.rotation.set(b.r[0] + t * .2 * b.sp, b.r[1] + t * .3 * b.sp, b.r[2]); o.scale.setScalar(b.s); o.updateMatrix(); beans.setMatrixAt(i, o.matrix); });
    D.forEach((d, i) => { o.position.set(d.p[0] + ptr.x * (d.p[2] + .4) * .3, d.p[1] + Math.sin(t * .9 + d.ph) * .07, d.p[2]); o.rotation.set(0, 0, 0); o.scale.setScalar(d.s); o.updateMatrix(); drops.setMatrixAt(i, o.matrix); });
    beans.instanceMatrix.needsUpdate = drops.instanceMatrix.needsUpdate = true;
  };

  const tOpts = { width: .36, slope: .225, y0: .55, zAmp: 1.05, phase: -.35 };
  const tape = ribbon(tex, aspect, tOpts); world.add(tape);
  const tapeShadow = ribbon(tex, aspect, tOpts, true); tapeShadow.position.set(.05, -.13, -.18); tapeShadow.renderOrder = 0; world.add(tapeShadow);

  // layout: the template keeps cups under the headline; phones get a smaller rig lower down
  let aspectNow = 1;
  const layout = () => {
    const w = stage.clientWidth, h = stage.clientHeight; aspectNow = w / h;
    renderer.setSize(w, h, false); camera.aspect = aspectNow; camera.updateProjectionMatrix();
    const narrow = aspectNow < 1.15;
    const k = narrow ? Math.min(.92, (5 * aspectNow) / 4.6) : 1;
    rig.scale.setScalar(k); rig.position.y = narrow ? -.46 : 0;
    tape.scale.setScalar(narrow ? .8 : 1); tape.position.y = narrow ? -.5 : 0;
    tapeShadow.scale.copy(tape.scale); tapeShadow.position.y = tape.position.y - .13;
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

    rig.rotation.y = ptr.x * .32 + Math.sin(t * .5) * .04;
    rig.rotation.x = ptr.y * .16;
    world.position.y = sp * cfg.lift;
    rig.position.z = (1 - e) * -2;
    const T = reduce ? 0 : t;
    cards.forEach((m, i) => {
      const it = m.userData.it, ph = i * 1.7, dir = i % 2 ? -1 : 1;
      m.position.x = it.pos[0] + ptr.x * (.12 + it.pos[2] * .25);
      m.position.y = it.pos[1] + Math.sin(T * (.85 + i * .12) + ph) * .075 - (1 - e) * (2.4 + i * .4);
      m.rotation.z = (it.rz || 0) + Math.sin(T * .6 + ph) * .035 + dir * sp * .13;
      m.rotation.y = Math.sin(T * .45 + ph) * .14 + ptr.x * .25;
      m.rotation.x = Math.sin(T * .5 + ph + 1) * .04;
      m.userData.mat.uniforms.uLight.value = -.4 - m.rotation.y * 1.6 + ptr.x * .6;
    });
    sw.mesh.scale.setScalar(.2 + .8 * e); sw.mesh.rotation.y = Math.sin(T * .35) * .07 + sp * .4; sw.time.value = T;
    placeParticles(T);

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
    const run = kind === 'hero' ? cupStage(s, { tape: 'Breakfast · Burgers · Pizza · Fresh OJ ✦ ', swirl: ['#4a2412', '#c58a52'], drop: '#f39a1e', shadow: '90,55,25', lift: 1.6, twist: .16 })
      : kind === 'menu' ? cupStage(s, { tape: 'Breakfast · Lunch · Dinner · Sweets ✦ ', swirl: ['#4a2412', '#c58a52'], drop: '#f39a1e', shadow: '90,55,25', lift: 1.4, twist: .14,
          items: [ { src: 'hero-burger.webp', h: 2.5, pos: [-.95, -.95, -.2], rz: .04, bend: .12 }, { src: 'hero-cup-oj.webp', h: 3.3, pos: [.75, -.5, .3], rz: -.07, bend: .26 } ] })
      : kind === 'cta' ? cupStage(s, { tape: 'Pull over · Fill up · Eat well ✦ ', swirl: ['#5a2c15', '#d49a5e'], drop: '#f5a524', shadow: '0,0,0', lift: .9, twist: -.12 })
      : Promise.resolve(burgerStage(s));
    Promise.resolve(run).catch(err => { console.warn('WebGL stage failed', kind, err); s.classList.add('no-gl'); });
  });
}
boot();
