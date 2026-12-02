import * as THREE from "three";
import { bgVert, bgFrag, shroomVert, shroomFrag, sporeVert, sporeFrag } from "./shaders.js";

const TOUCHES = 6;
const isMobile = matchMedia("(max-width: 760px)").matches || matchMedia("(pointer: coarse)").matches;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Geometría procedural del hongo ---------------- */
function lathe(points, parts, segments) {
  const g = new THREE.LatheGeometry(points, segments);
  const count = g.attributes.position.count;
  const part = new Float32Array(count);
  for (let i = 0; i < count; i++) part[i] = parts[i % points.length];
  g.setAttribute("aPart", new THREE.BufferAttribute(part, 1));
  return g;
}

function merge(geos) {
  let total = 0, idxTotal = 0;
  geos.forEach((g) => { total += g.attributes.position.count; idxTotal += g.index.count; });
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), part = new Float32Array(total);
  const idx = new Uint32Array(idxTotal);
  let vo = 0, io = 0;
  geos.forEach((g) => {
    pos.set(g.attributes.position.array, vo * 3);
    nor.set(g.attributes.normal.array, vo * 3);
    part.set(g.attributes.aPart.array, vo);
    const src = g.index.array;
    for (let i = 0; i < src.length; i++) idx[io + i] = src[i] + vo;
    vo += g.attributes.position.count; io += src.length;
    g.dispose();
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  out.setAttribute("aPart", new THREE.BufferAttribute(part, 1));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  return out;
}

/**
 * opts: capR, capH, stemH, stemR, flare (curvatura del borde), segments
 */
export function mushroomGeometry(o = {}) {
  const capR = o.capR ?? 1, capH = o.capH ?? 0.72, stemH = o.stemH ?? 1.25, stemR = o.stemR ?? 0.24;
  const flare = o.flare ?? 0.12;
  const seg = o.segments ?? (isMobile ? 72 : 128);
  const res = isMobile ? 40 : 70;

  // sombrero: arriba (curva) + borde + parte inferior
  const cap = [], capParts = [];
  for (let i = 0; i <= res; i++) {
    const t = i / res;
    const th = t * Math.PI * 0.5;
    const x = capR * Math.sin(th) * (1 + flare * Math.pow(t, 6));
    const y = capH * Math.pow(Math.cos(th), 0.9) - flare * 0.5 * Math.pow(t, 8);
    cap.push(new THREE.Vector2(Math.max(x, 0.0001), y));
    capParts.push(1);
  }
  // borde que se enrolla hacia adentro
  const rimX = cap[cap.length - 1].x, rimY = cap[cap.length - 1].y;
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    cap.push(new THREE.Vector2(rimX - t * 0.06, rimY - Math.sin(t * Math.PI) * 0.04 - t * 0.02));
    capParts.push(0.5);
  }
  // parte inferior (laminillas) hasta el tallo
  const under = Math.round(res * 0.5);
  for (let i = 1; i <= under; i++) {
    const t = i / under;
    const x = (rimX - 0.06) * (1 - t) + stemR * 0.9 * t;
    const y = rimY - 0.02 + Math.sin(t * Math.PI) * 0.06 + t * 0.1;
    cap.push(new THREE.Vector2(x, y));
    capParts.push(0.5);
  }
  const capGeo = lathe(cap.reverse(), capParts.reverse(), seg);
  capGeo.translate(0, stemH - 0.08, 0);

  // tallo: base con bulbo, se adelgaza hacia arriba
  const stem = [], stemParts = [];
  const sRes = isMobile ? 26 : 44;
  for (let i = 0; i <= sRes; i++) {
    const t = i / sRes;
    const bulb = Math.exp(-Math.pow((t - 0.08) / 0.12, 2)) * 0.1;
    const r = stemR * (1.18 - 0.28 * t) + bulb + 0.015 * Math.sin(t * 9);
    stem.push(new THREE.Vector2(i === 0 ? 0.0001 : r, t * stemH));
    stemParts.push(0);
  }
  const stemGeo = lathe(stem, stemParts, seg);

  return merge([stemGeo, capGeo]);
}

/* ---------------- Hongo con material derretible ---------------- */
export class Mushroom {
  constructor(opts = {}) {
    const geo = mushroomGeometry(opts);
    const stemH = opts.stemH ?? 1.25, capH = opts.capH ?? 0.72;
    this.uniforms = {
      uTime: { value: 0 },
      uTouch: { value: Array.from({ length: TOUCHES }, () => new THREE.Vector3(0, -99, 0)) },
      uAmt: { value: new Array(TOUCHES).fill(0) },
      uMelt: { value: 0 },
      uFloor: { value: 0 },
      uHeight: { value: stemH + capH },
      uCap: { value: new THREE.Color(opts.cap ?? 0xff5a00) },
      uStem: { value: new THREE.Color(opts.stem ?? 0x8a00ff) },
      uGill: { value: new THREE.Color(opts.gill ?? 0xffe600) },
      uDot: { value: new THREE.Color(opts.dot ?? 0x05030a) },
      uAlpha: { value: 1 },
      uSeed: { value: opts.seed ?? Math.random() * 10 },
    };
    this.material = new THREE.ShaderMaterial({
      vertexShader: shroomVert,
      fragmentShader: shroomFrag,
      uniforms: this.uniforms,
      side: THREE.DoubleSide,
      transparent: true,
    });
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.userData.shroom = this;
    this.group = new THREE.Group();
    this.group.add(this.mesh);
    this.mesh.position.y = -(stemH + capH) * 0.5;

    this.targets = new Array(TOUCHES).fill(0);
    this.slot = 0;
    this.last = new THREE.Vector3(0, -99, 0);
    this.melt = { v: 0, target: 0, hold: 0 };
    this.spin = (Math.random() - 0.5) * 0.25;
    this.phase = Math.random() * 10;
    this.base = new THREE.Vector3();
    this.baseRot = new THREE.Euler();
  }

  // punto en coordenadas locales del mesh
  touch(local, strength = 1) {
    if (local.distanceTo(this.last) > 0.14) {
      this.slot = (this.slot + 1) % TOUCHES;
      this.uniforms.uTouch.value[this.slot].copy(local);
      this.last.copy(local);
    }
    this.targets[this.slot] = Math.min(1.25, this.targets[this.slot] + 0.22 * strength);
  }

  burst() {
    this.melt.target = 1;
    this.melt.hold = 1.1;
  }

  update(dt, t) {
    const u = this.uniforms;
    u.uTime.value = t;
    for (let i = 0; i < TOUCHES; i++) {
      // sube rápido cuando se toca, se recompone lento
      u.uAmt.value[i] += (this.targets[i] - u.uAmt.value[i]) * Math.min(1, dt * 9);
      this.targets[i] *= Math.pow(0.32, dt);
    }
    const m = this.melt;
    if (m.target > 0) {
      m.v += (1 - m.v) * Math.min(1, dt * 2.6);
      m.hold -= dt;
      if (m.hold <= 0) m.target = 0;
    } else {
      // se rearma con un poco de rebote
      m.v += (0 - m.v) * Math.min(1, dt * 1.4);
    }
    u.uMelt.value = m.v;
  }
}

/* ---------------- Fondo ---------------- */
function makeBackground() {
  const uniforms = {
    uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uScroll: { value: 0 }, uDim: { value: 0 }, uHue: { value: 0 }, uBand: { value: 1 }, uSeed: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({ vertexShader: bgVert, fragmentShader: bgFrag, uniforms, depthWrite: false, depthTest: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

/* ---------------- Escena principal ---------------- */
export function createExperience(canvas, { onHover } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: false, powerPreference: "high-performance" });
  const PR = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75);
  renderer.setPixelRatio(PR);
  renderer.setClearColor(0x0b0c24, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  const bg = makeBackground();
  scene.add(bg.mesh);

  // hongo protagonista
  const hero = new Mushroom({ capR: 1.05, capH: 0.78, stemH: 1.35, stemR: 0.26, cap: 0xff5a00, stem: 0x8a00ff, gill: 0xffe600, seed: 1.7 });
  hero.group.scale.setScalar(isMobile ? 0.82 : 1.3);
  hero.base.set(isMobile ? 0.35 : 1.7, isMobile ? 1.55 : -0.35, 0);
  hero.group.position.copy(hero.base);
  scene.add(hero.group);

  // hongos secundarios a lo largo del recorrido
  const layout = isMobile
    ? [[-1.3, 1.4, -2, 0.45, 0.3], [1.4, -2.4, -1.5, 0.5, 0.55], [-1.2, -5.5, -1, 0.6, 0.15], [1.2, -8.6, -1.2, 0.55, 0.75], [-1.1, -11.5, -1.5, 0.5, 0.45]]
    : [[-4.6, 2.4, -3, 0.55, 0.3], [-2.1, -1.9, -1.2, 0.42, 0.55], [3.7, -3.2, -2, 0.6, 0.15], [-3.4, -5.6, -1.5, 0.7, 0.75], [3.2, -7.8, -1, 0.55, 0.45], [-3.1, -10.4, -1.8, 0.65, 0.9], [3.4, -12.6, -1.4, 0.5, 0.62]];
  const POP = [
    { cap: 0xff1a8c, stem: 0x00d5ff, gill: 0xffe600 },
    { cap: 0xffe600, stem: 0x2ee04a, gill: 0xff1a8c },
    { cap: 0x00d5ff, stem: 0xff1a8c, gill: 0x8a00ff },
    { cap: 0xe4030c, stem: 0xf3f0ff, gill: 0xffe600 },
    { cap: 0x2ee04a, stem: 0xffe600, gill: 0x00d5ff },
    { cap: 0x8a00ff, stem: 0xff6a00, gill: 0x2ee04a },
    { cap: 0xff6a00, stem: 0x00d5ff, gill: 0xe4030c },
  ];
  const shrooms = [hero];
  layout.forEach(([x, y, z, s, hue], i) => {
    const m = new Mushroom({
      capR: 0.85 + Math.random() * 0.35, capH: 0.55 + Math.random() * 0.35, stemH: 0.9 + Math.random() * 0.7,
      stemR: 0.18 + Math.random() * 0.08, flare: 0.05 + Math.random() * 0.2, ...POP[i % POP.length], seed: i * 3.1 + hue,
      segments: isMobile ? 56 : 96,
    });
    m.group.scale.setScalar(s);
    m.base.set(x, y, z);
    m.baseRot.set((Math.random() - 0.5) * 0.6, Math.random() * Math.PI, (Math.random() - 0.5) * 0.7);
    m.group.position.copy(m.base);
    scene.add(m.group);
    shrooms.push(m);
  });

  // esporas
  const N = isMobile ? 260 : 600;
  const sp = new Float32Array(N * 3), rnd = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    sp[i * 3] = (Math.random() - 0.5) * 16;
    sp[i * 3 + 1] = 4 - Math.random() * 54;
    sp[i * 3 + 2] = -6 + Math.random() * 8;
    rnd[i] = Math.random();
  }
  const sporeGeo = new THREE.BufferGeometry();
  sporeGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  sporeGeo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));
  const sporeUni = { uTime: { value: 0 }, uPR: { value: PR * 60 } };
  const spores = new THREE.Points(sporeGeo, new THREE.ShaderMaterial({
    vertexShader: sporeVert, fragmentShader: sporeFrag, uniforms: sporeUni,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(spores);

  /* ---- interacción ---- */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2(-9, -9);
  const mouse = { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5 };
  let hovering = null;
  let pointerActive = false;
  const meshes = shrooms.map((s) => s.mesh);
  const tmp = new THREE.Vector3();

  function pick(clientX, clientY) {
    ndc.set((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(meshes, false)[0];
    return hit || null;
  }

  function onMove(e) {
    mouse.x = e.clientX / innerWidth;
    mouse.y = 1 - e.clientY / innerHeight;
    pointerActive = true;
    const overUI = e.target.closest?.(".card,.chips,.drawer,.modal,.pillar,.age,.nav,.btn,.grid,[data-calm],.promo,.wa-float");
    const hit = overUI ? null : pick(e.clientX, e.clientY);
    const s = hit ? hit.object.userData.shroom : null;
    if (s) {
      tmp.copy(hit.point);
      hit.object.worldToLocal(tmp);
      s.touch(tmp, e.pointerType === "touch" ? 1.6 : 1);
    }
    if (s !== hovering) { hovering = s; onHover?.(!!s); }
  }

  function onDown(e) {
    if (e.target.closest("a,button,input,label,summary,.card,.drawer,.modal,.chips,[data-calm],.wa-float")) return;
    const hit = pick(e.clientX, e.clientY);
    if (hit) {
      const s = hit.object.userData.shroom;
      s.burst();
      tmp.copy(hit.point); hit.object.worldToLocal(tmp);
      for (let i = 0; i < 3; i++) s.touch(tmp, 2);
    }
  }
  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("pointerdown", onDown, { passive: true });

  /* ---- tamaño ---- */
  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    bg.uniforms.uRes.value.set(w, h);
  }
  addEventListener("resize", resize);
  resize();

  /* ---- bucle ---- */
  const state = { scroll: 0, dim: 0, hue: 0 };
  const clock = new THREE.Timer();
  let t = 0, running = true;
  const camY = { v: 0 };

  function frame() {
    if (!running) return;
    clock.update();
    const dt = Math.min(clock.getDelta(), 0.05);
    t += reduced ? dt * 0.3 : dt;

    mouse.sx += (mouse.x - mouse.sx) * Math.min(1, dt * 4);
    mouse.sy += (mouse.y - mouse.sy) * Math.min(1, dt * 4);

    // scroll → cámara viaja hacia abajo por la escena
    const vh = state.scroll; // en alturas de ventana
    camY.v += (-vh * 3.0 - camY.v) * Math.min(1, dt * 8);
    camera.position.x = (mouse.sx - 0.5) * 0.6;
    camera.position.y = camY.v + (mouse.sy - 0.5) * 0.4;
    camera.lookAt(camera.position.x * 0.3, camY.v, 0);

    // hongos: flotan, giran, reaccionan
    shrooms.forEach((s, i) => {
      const g = s.group;
      if (s === hero) {
        const p = Math.min(vh, 1.2);
        g.position.x = s.base.x - p * (isMobile ? 0 : 3.2);
        g.position.y = s.base.y + Math.sin(t * 0.8) * 0.08 - p * 0.6;
        g.rotation.y = t * 0.18 + (mouse.sx - 0.5) * 0.8;
        g.rotation.z = Math.sin(t * 0.5) * 0.06 - (mouse.sx - 0.5) * 0.15;
        g.rotation.x = 0.12 + (mouse.sy - 0.5) * 0.3;
      } else {
        g.position.y = s.base.y + Math.sin(t * 0.7 + s.phase) * 0.15;
        g.rotation.x = s.baseRot.x + Math.sin(t * 0.4 + s.phase) * 0.12;
        g.rotation.y = s.baseRot.y + t * s.spin;
        g.rotation.z = s.baseRot.z + Math.cos(t * 0.5 + s.phase) * 0.1;
      }
      s.update(dt, t);
      s.uniforms.uAlpha.value = 1 - bg.uniforms.uDim.value * 0.85;
      g.visible = s.uniforms.uAlpha.value > 0.05;
    });

    bg.uniforms.uTime.value = t;
    bg.uniforms.uScroll.value = vh;
    bg.uniforms.uMouse.value.set(mouse.sx, mouse.sy);
    bg.uniforms.uDim.value += (state.dim - bg.uniforms.uDim.value) * Math.min(1, dt * 4);
    sporeUni.uTime.value = t;

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) running = false;
    else if (!running) { running = true; clock.update(); requestAnimationFrame(frame); }
  });

  // primer cuadro para compilar shaders antes de mostrar
  renderer.compile(scene, camera);
  requestAnimationFrame(frame);

  return {
    setScroll(v) { state.scroll = v; },
    setDim(v) { state.dim = v; },
    meltHero() { hero.burst(); },
  };
}

/* ---------------- Miniaturas 3D para la tienda ---------------- */
export function createThumbnailer(size = 480) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  r.setPixelRatio(1);
  r.setSize(size, size, false);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  cam.position.set(0, 0.35, 6.2);
  cam.lookAt(0, -0.1, 0);
  const bg = makeBackground();
  bg.uniforms.uRes.value.set(size, size);
  bg.uniforms.uDim.value = 0.25;
  scene.add(bg.mesh);
  let current = null;

  return {
    render({ hue = 0, seed = 0, shroom = true, shape = {}, band = 0.85, colors = {} }) {
      bg.uniforms.uHue.value = hue;
      bg.uniforms.uSeed.value = seed * 2.3;
      bg.uniforms.uBand.value = band;
      bg.uniforms.uTime.value = seed * 4;
      if (current) { scene.remove(current.group); current.mesh.geometry.dispose(); current.material.dispose(); current = null; }
      if (shroom) {
        current = new Mushroom({ seed, segments: 96, ...colors, ...shape });
        current.group.rotation.set(0.18, seed, -0.12);
        current.update(0, seed * 3);
        scene.add(current.group);
      }
      r.render(scene, cam);
      return canvas.toDataURL("image/webp", 0.86);
    },
    dispose() { r.dispose(); r.forceContextLoss(); },
  };
}

export function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}
