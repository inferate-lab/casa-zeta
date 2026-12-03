/* ============ Casa Zeta — renders realistas de producto (PBR) ============ */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/* ---------------- Utilidades ---------------- */
let seedState = 1;
const rand = () => { seedState = (seedState * 16807) % 2147483647; return (seedState - 1) / 2147483646; };
const setSeed = (s) => { seedState = Math.floor(Math.abs(s) * 9973) % 2147483646 + 1; };
const lerp = (a, b, t) => a + (b - a) * t;

// ruido de valor 3D para deformar geometría
function hash(x, y, z) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  let r = 0;
  for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 2; dy++) for (let dz = 0; dz < 2; dz++) {
    r += hash(xi + dx, yi + dy, zi + dz) * (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w);
  }
  return r * 2 - 1;
}

function canvasTex(w, h, draw, { repeat = false, srgb = true } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/* ---------------- Texturas procedurales ---------------- */
// sombrero: v=0 centro → v=1 borde; fibras radiales a lo largo de u
function capTexture(c0, c1, c2) {
  return canvasTex(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, c0); gr.addColorStop(0.55, c1); gr.addColorStop(1, c2);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const x = rand() * w, y0 = rand() * h * 0.4, len = h * (0.3 + rand() * 0.7);
      g.strokeStyle = rand() > 0.5 ? `rgba(255,240,210,${0.05 + rand() * 0.08})` : `rgba(60,30,10,${0.04 + rand() * 0.07})`;
      g.lineWidth = 0.6 + rand() * 1.4;
      g.beginPath(); g.moveTo(x, y0); g.lineTo(x + (rand() - 0.5) * 6, y0 + len); g.stroke();
    }
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${rand() > 0.5 ? "255,255,255" : "40,20,5"},${rand() * 0.05})`; g.fillRect(rand() * w, rand() * h, 2, 2); }
  }, { repeat: true });
}
function gillTexture(c0, c1) {
  return canvasTex(1024, 64, (g, w, h) => {
    g.fillStyle = c0; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 220; i++) { const x = (i / 220) * w; g.fillStyle = c1; g.globalAlpha = 0.55 + rand() * 0.45; g.fillRect(x, 0, 1.6 + rand() * 1.5, h); }
    g.globalAlpha = 1;
  }, { repeat: true });
}
// tallo: v=0 base → v=1 arriba; moretón azul en la base (típico de P. cubensis)
function stemTexture(base, bruise, bruiseAmt = 0.5) {
  return canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    if (bruiseAmt > 0) {
      const gr = g.createLinearGradient(0, h, 0, 0);
      gr.addColorStop(0, bruise); gr.addColorStop(0.22 * bruiseAmt + 0.05, "rgba(0,0,0,0)");
      g.globalAlpha = 0.85; g.fillStyle = gr; g.fillRect(0, 0, w, h); g.globalAlpha = 1;
    }
    for (let i = 0; i < 500; i++) {
      const x = rand() * w;
      g.strokeStyle = `rgba(${rand() > 0.6 ? "120,100,80" : "255,255,255"},${0.05 + rand() * 0.08})`;
      g.lineWidth = 0.5 + rand();
      g.beginPath(); g.moveTo(x, rand() * h); g.lineTo(x + (rand() - 0.5) * 4, rand() * h); g.stroke();
    }
  }, { repeat: true });
}
function speckleTexture(base, dots, n = 4000, size = 2) {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { g.fillStyle = dots[Math.floor(rand() * dots.length)]; g.globalAlpha = 0.25 + rand() * 0.6; g.beginPath(); g.arc(rand() * w, rand() * h, rand() * size + 0.4, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }, { repeat: true });
}
function labelTexture({ bg, fg, accent, title, sub, w = 1024, h = 360, dark = true }) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (accent) { const gr = g.createLinearGradient(0, 0, w, 0); accent.forEach((c, i) => gr.addColorStop(i / (accent.length - 1), c)); g.fillStyle = gr; g.fillRect(0, h - 26, w, 26); g.fillRect(0, 0, w, 10); }
    g.fillStyle = fg; g.textAlign = "center";
    g.font = "900 34px Unbounded, 'Arial Black', sans-serif"; g.fillText("CASA ZETA", w / 2, 90);
    g.font = "700 54px Unbounded, 'Arial Black', sans-serif"; g.fillText(title, w / 2, 190);
    g.globalAlpha = 0.75; g.font = "500 30px Inter, Arial, sans-serif"; g.fillText(sub, w / 2, 260); g.globalAlpha = 1;
    if (!dark) { g.strokeStyle = fg; g.globalAlpha = 0.2; g.strokeRect(14, 22, w - 28, h - 60); g.globalAlpha = 1; }
  });
}

/* ---------------- Modelos ---------------- */
const phys = (o) => new THREE.MeshPhysicalMaterial({ roughness: 0.6, metalness: 0, ...o });

/** Psilocybe cubensis (y variedades): sombrero con umbo, laminillas, anillo y tallo fibroso */
function cubensis(o = {}) {
  const capR = o.capR ?? 0.62, capH = o.capH ?? 0.42, stemH = o.stemH ?? 1.5, stemR = o.stemR ?? 0.085;
  const umbo = o.umbo ?? 0.08, seg = 96, res = 48;
  const g = new THREE.Group();

  // sombrero (de centro a borde)
  const top = [];
  for (let i = 0; i <= res; i++) {
    const t = i / res, th = t * Math.PI * 0.5;
    const x = capR * Math.sin(th);
    const y = capH * Math.pow(Math.cos(th), 1.15) + umbo * Math.exp(-Math.pow((x / capR) * 3.2, 2)) - 0.03 * Math.pow(t, 6);
    top.push(new THREE.Vector2(Math.max(x, 1e-4), y));
  }
  const capGeo = new THREE.LatheGeometry(top, seg);
  // ondulación orgánica del borde
  const pos = capGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), r = Math.hypot(x, z) / capR;
    const n = vnoise(x * 4 + o.seed, y * 4, z * 4 + o.seed) * 0.03 * r * r;
    pos.setY(i, y + n - 0.015 * Math.sin(Math.atan2(z, x) * 7 + (o.seed || 0)) * r * r * r);
  }
  capGeo.computeVertexNormals();
  const capMat = phys({ map: capTexture(o.c0 ?? "#7a4a1e", o.c1 ?? "#b9773a", o.c2 ?? "#e6c79a"), roughness: o.capRough ?? 0.5, clearcoat: o.clearcoat ?? 0.18, clearcoatRoughness: 0.55, side: THREE.DoubleSide });
  const cap = new THREE.Mesh(capGeo, capMat);

  // laminillas (de borde a tallo)
  const under = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    under.push(new THREE.Vector2(lerp(capR * 0.985, stemR * 1.05, t), lerp(-0.025, 0.11, Math.pow(t, 0.7)) + Math.sin(t * Math.PI) * 0.035));
  }
  const gillMat = phys({ map: gillTexture(o.g0 ?? "#3d2f35", o.g1 ?? "#1d1519"), roughness: 0.85, side: THREE.DoubleSide });
  const gills = new THREE.Mesh(new THREE.LatheGeometry(under, seg), gillMat);
  const capGroup = new THREE.Group();
  capGroup.add(cap, gills);
  capGroup.position.y = stemH - 0.06;
  capGroup.rotation.set((rand() - 0.5) * 0.25, rand() * 6, (rand() - 0.5) * 0.25);
  g.add(capGroup);

  // tallo con curva natural
  const prof = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const r = stemR * (1.25 - 0.35 * t) + 0.03 * Math.exp(-Math.pow((t - 0.03) / 0.06, 2)) + 0.004 * Math.sin(t * 23);
    prof.push(new THREE.Vector2(i === 0 ? 1e-4 : r, t * stemH));
  }
  const stemGeo = new THREE.LatheGeometry(prof, 48);
  const bend = o.bend ?? (rand() - 0.5) * 0.35;
  const sp = stemGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) { const y = sp.getY(i) / stemH; sp.setX(i, sp.getX(i) + Math.sin(y * Math.PI * 0.9) * bend * 0.3); }
  stemGeo.computeVertexNormals();
  const stemMat = phys({ map: stemTexture(o.stem ?? "#eee6d6", o.bruise ?? "#3f6fa8", o.bruiseAmt ?? 0.6), roughness: 0.78, sheen: 0.25, sheenColor: new THREE.Color("#ffffff") });
  g.add(new THREE.Mesh(stemGeo, stemMat));
  capGroup.position.x += Math.sin(Math.PI * 0.9) * bend * 0.3;

  // anillo (velo parcial) teñido de esporas
  if (o.ring !== false) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(stemR * 1.08, 0.018, 8, 40), phys({ color: o.ringColor ?? "#2a1f26", roughness: 0.9 }));
    ring.rotation.x = Math.PI / 2; ring.position.set(Math.sin(0.78 * Math.PI * 0.9) * bend * 0.3, stemH * 0.78, 0);
    g.add(ring);
  }
  return g;
}

/** racimo de varios cuerpos fructíferos */
function cluster(make, n, spread = 0.95, o = {}) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const s = i === 0 ? 1 : 0.62 + rand() * 0.3;
    const m = make({ ...o, seed: (o.seed || 0) + i * 7.3, capR: (o.capR ?? 0.62) * s, capH: (o.capH ?? 0.42) * s, stemH: (o.stemH ?? 1.5) * (i === 0 ? 1 : 0.6 + rand() * 0.35), stemR: (o.stemR ?? 0.085) * (0.8 + s * 0.2) });
    const a = (i / Math.max(1, n - 1)) * Math.PI * 1.6 - 0.3 + rand() * 0.4;
    const r = i === 0 ? 0 : spread * (0.5 + rand() * 0.5);
    m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r * 0.75 - (i ? 0.15 : 0));
    m.rotation.set((rand() - 0.5) * 0.3 + Math.sin(a) * 0.12 * (i ? 1 : 0), rand() * 6, -Math.cos(a) * 0.2 * (i ? 1 : 0));
    g.add(m);
  }
  return g;
}

/** Enigma: mutación sin sombrero ni velo, masa coralina / cerebral con tonos azulados */
function enigma(o = {}) {
  const g = new THREE.Group();
  const mat = phys({ vertexColors: true, roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.45 });
  const cA = new THREE.Color("#d9ccb2"), cB = new THREE.Color("#7f97c4"), cC = new THREE.Color("#a8916d"), tmp = new THREE.Color();
  const blobs = [[0, 0.55, 0, 0.6], [0.5, 0.38, 0.12, 0.44], [-0.48, 0.42, -0.06, 0.46], [0.12, 1.02, 0.06, 0.44], [0.24, 0.22, 0.46, 0.32], [-0.26, 0.24, 0.42, 0.32], [-0.08, 1.38, 0, 0.3], [0.44, 0.84, -0.14, 0.32], [-0.42, 0.9, 0.1, 0.3], [0.05, 0.2, -0.45, 0.34]];
  blobs.forEach(([x, y, z, r], k) => {
    let geo = new THREE.IcosahedronGeometry(r, 6);
    geo.deleteAttribute("normal"); geo.deleteAttribute("uv");
    geo = mergeVertices(geo);
    const p = geo.attributes.position, v = new THREE.Vector3(), cols = [];
    for (let i = 0; i < p.count; i++) {
      v.set(p.getX(i), p.getY(i), p.getZ(i));
      const n1 = vnoise(v.x * 5 + k, v.y * 5, v.z * 5);
      // pliegues tipo cerebro: crestas a partir de ruido
      const ridge = 1 - Math.abs(vnoise(v.x * 9 + k * 3, v.y * 9, v.z * 9 + k));
      v.multiplyScalar(1 + n1 * 0.12 + ridge * ridge * 0.07);
      p.setXYZ(i, v.x, v.y, v.z);
      const blue = Math.max(0, vnoise(v.x * 3 + 7, v.y * 3 + k, v.z * 3) * 1.6 - 0.15);
      tmp.copy(cA).lerp(cC, (1 - ridge) * 0.55).lerp(cB, Math.min(0.8, blue));
      cols.push(tmp.r, tmp.g, tmp.b);
    }
    geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m);
  });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.28, 48), phys({ color: "#cdbb98", roughness: 0.7 })); base.position.y = 0.1; g.add(base);
  return g;
}

/** Melena de León (Hericium erinaceus): masa blanca con espinas colgantes */
function lionsMane(o = {}) {
  const g = new THREE.Group();
  const tint = o.dried ? "#dcc89c" : "#efe6d2";
  const mat = phys({ color: tint, roughness: 0.9, sheen: 0.35, sheenColor: new THREE.Color("#ffffff"), sheenRoughness: 0.7 });
  const core = new THREE.IcosahedronGeometry(0.75, 5);
  const p = core.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i));
    v.multiplyScalar(1 + vnoise(v.x * 3 + 2, v.y * 3, v.z * 3) * 0.12);
    v.y *= 0.78;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  core.computeVertexNormals();
  const coreMesh = new THREE.Mesh(core, mat); coreMesh.position.y = 1.0; g.add(coreMesh);

  // espinas: densas y finas, largas abajo y cortas arriba (como la melena real)
  const N = o.spines ?? 2600;
  const cone = new THREE.ConeGeometry(0.016, 1, 4, 1, true);
  cone.rotateX(Math.PI);
  cone.translate(0, -0.5, 0);
  const inst = new THREE.InstancedMesh(cone, mat, N);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), down = new THREE.Vector3(0, -1, 0), dir = new THREE.Vector3(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  for (let i = 0; i < N; i++) {
    // punto aleatorio en la superficie del núcleo
    const z = rand() * 2 - 1, th = rand() * Math.PI * 2, rr = Math.sqrt(1 - z * z);
    const nrm = new THREE.Vector3(Math.cos(th) * rr, z, Math.sin(th) * rr);
    const k = 1 + vnoise(nrm.x * 3 + 2, nrm.y * 3, nrm.z * 3) * 0.12;
    pos.set(nrm.x * 0.75 * k, nrm.y * 0.75 * k * 0.78 + 1.0, nrm.z * 0.75 * k);
    const low = (1 - z) / 2; // 0 arriba, 1 abajo
    dir.copy(nrm).lerp(down, 0.35 + low * 0.6).normalize();
    q.setFromUnitVectors(down, dir);
    const len = 0.06 + Math.pow(low, 1.6) * (0.45 + rand() * 0.35) + rand() * 0.05;
    sc.set(0.8 + rand() * 0.8, len, 0.8 + rand() * 0.8);
    m4.compose(pos.clone().addScaledVector(nrm, -0.02), q, sc);
    inst.setMatrixAt(i, m4);
  }
  g.add(inst);
  return g;
}

/** Orellana (Pleurotus ostreatus): sombreros en abanico con tallo lateral */
function oyster(o = {}) {
  const g = new THREE.Group();
  const capMat = phys({ map: capTexture("#4f4a44", "#7d776d", "#b7ae9f"), roughness: 0.6, clearcoat: 0.1, side: THREE.DoubleSide });
  const gillMat = phys({ map: gillTexture("#e7dfd0", "#bdb2a0"), roughness: 0.85, side: THREE.DoubleSide });
  const stemMat = phys({ color: "#e2dacb", roughness: 0.85 });
  const caps = [[0, 0.9, 0, 1, 0], [0.15, 0.55, 0.25, 0.75, 1.9], [-0.2, 0.35, -0.1, 0.65, -2.1], [0.05, 1.2, -0.2, 0.55, 3.0]];
  caps.forEach(([x, y, z, s, rot], k) => {
    const R = 0.75 * s, prof = [], under = [];
    for (let i = 0; i <= 30; i++) { const t = i / 30; prof.push(new THREE.Vector2(Math.max(R * t, 1e-4), 0.12 * s * (1 - t * t) - 0.08 * s * t + 0.02 * s * Math.sin(t * 3))); }
    for (let i = 0; i <= 20; i++) { const t = i / 20; under.push(new THREE.Vector2(Math.max(R * (1 - t), 1e-4), -0.08 * s * (1 - t) + 0.02 * s * Math.sin((1 - t) * 3) - 0.05 * s * t)); }
    const mk = (pts, mat) => {
      const geo = new THREE.LatheGeometry(pts, 64);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i), pz = p.getZ(i), a = Math.atan2(pz, px), r = Math.hypot(px, pz) / R;
        p.setY(i, p.getY(i) + Math.sin(a * 5 + k) * 0.05 * s * r * r);
        p.setX(i, px * (1 + 0.15 * Math.cos(a)));
        p.setZ(i, pz * 0.85);
      }
      geo.computeVertexNormals();
      return new THREE.Mesh(geo, mat);
    };
    const c = new THREE.Group();
    c.add(mk(prof, capMat), mk(under, gillMat));
    // el tallo sale del borde interior
    c.position.set(x + R * 0.45, y, z);
    c.rotation.set(0.25, rot, -0.35);
    const sg = new THREE.Group(); sg.add(c); g.add(sg);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * s, 0.1 * s, y + 0.1, 16), stemMat);
    stem.position.set(x * 0.6, (y + 0.1) / 2 - 0.05, z * 0.6); stem.rotation.z = -0.25;
    g.add(stem);
  });
  return g;
}

/** Bloque de sustrato con hongos (kit de autocultivo) */
function kit(size = "m") {
  const dims = { s: [1.2, 1.0, 0.9, 3], m: [1.6, 1.1, 1.05, 5], l: [2.1, 1.2, 1.25, 8] }[size];
  const [w, h, d, n] = dims;
  const g = new THREE.Group();
  const myc = speckleTexture("#ebe4d6", ["#d9cdb6", "#b49a74", "#ffffff", "#8c7253"], 6000, 2.2);
  const block = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, 0.12), phys({ map: myc, roughness: 0.92, sheen: 0.6, sheenColor: new THREE.Color("#ffffff") }));
  block.position.y = h / 2; g.add(block);
  // etiqueta de marca
  const lbl = labelTexture({ bg: "#141743", fg: "#ffffff", accent: ["#EF3702", "#E4030C", "#28B77F", "#D1DA77"], title: `KIT ${size.toUpperCase()}`, sub: "Autocultivo · P. cubensis" });
  const label = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.72, w * 0.72 * 0.35), phys({ map: lbl, roughness: 0.5 }));
  label.position.set(0, h * 0.42, d / 2 + 0.003); g.add(label);
  // hongos brotando
  for (let i = 0; i < n; i++) {
    const s = 0.35 + rand() * 0.25;
    const m = cubensis({ seed: i * 3.7, capR: 0.62 * s * 1.5, capH: 0.42 * s * 1.5, stemH: 1.4 * s * (0.8 + rand() * 0.6), stemR: 0.085 * s * 1.6, umbo: 0.05 * s });
    m.position.set((rand() - 0.5) * w * 0.7, h - 0.02, (rand() - 0.5) * d * 0.55);
    m.rotation.set((rand() - 0.5) * 0.35, rand() * 6, (rand() - 0.5) * 0.35);
    g.add(m);
  }
  return g;
}

/** Frasco de cápsulas */
function capsuleCapsules(colA, colB, n = 4) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const geo = new THREE.CapsuleGeometry(0.075, 0.2, 8, 16);
    const cols = []; const p = geo.attributes.position; const a = new THREE.Color(colA), b = new THREE.Color(colB);
    for (let k = 0; k < p.count; k++) { const c = p.getY(k) > 0 ? a : b; cols.push(c.r, c.g, c.b); }
    geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    const m = new THREE.Mesh(geo, phys({ vertexColors: true, roughness: 0.25, clearcoat: 0.8 }));
    m.rotation.set(Math.PI / 2, 0, rand() * 6);
    m.position.set(0.55 + (rand() - 0.2) * 0.8, 0.075, 0.45 + rand() * 0.45);
    g.add(m);
  }
  return g;
}
function bottle({ glass = "#5a2a08", capColor = "#141414", label, capsA, capsB, plastic = false }) {
  const g = new THREE.Group();
  const prof = [[0.0001, 0], [0.42, 0], [0.45, 0.05], [0.45, 1.0], [0.38, 1.13], [0.22, 1.2], [0.22, 1.3]].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), plastic
    ? phys({ color: glass, roughness: 0.35, clearcoat: 0.4 })
    : phys({ color: glass, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, ior: 1.5, specularIntensity: 1 }));
  g.add(body);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.24, 48), phys({ color: capColor, roughness: 0.45 }));
  cap.position.y = 1.36; g.add(cap);
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.455, 0.455, 0.56, 64, 1, true, -Math.PI * 0.55, Math.PI * 1.1), phys({ map: label, roughness: 0.55, side: THREE.DoubleSide }));
  lab.position.y = 0.55; lab.rotation.y = 0; g.add(lab);
  g.add(capsuleCapsules(capsA, capsB));
  return g;
}

/** Barra de chocolate premium: onzas con bisel, onza partida, migas, granos de cacao y empaque con foil */
function chocolate() {
  const g = new THREE.Group();
  const choc = phys({ color: "#2a130a", roughness: 0.26, clearcoat: 0.85, clearcoatRoughness: 0.18, sheen: 0.3, sheenColor: new THREE.Color("#7a4a30") });
  const chocMatte = phys({ color: "#2f170c", roughness: 0.85 });
  // barra base
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.12, 1.26, 3, 0.04), choc); base.position.y = 0.06; g.add(base);
  // onzas con bisel (4 x 3), la última columna fuera para la onza partida
  for (let x = 0; x < 4; x++) for (let z = 0; z < 3; z++) {
    const sq = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.1, 0.36, 4, 0.06), choc);
    sq.position.set(-0.75 + x * 0.5, 0.16, -0.4 + z * 0.4); g.add(sq);
    // pequeño logo en relieve (círculo)
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.012, 24), choc);
    dot.position.set(-0.75 + x * 0.5, 0.215, -0.4 + z * 0.4); g.add(dot);
  }
  // foil dorado arrugado bajo la barra (asoma por un lado)
  const foilGeo = new THREE.PlaneGeometry(1.4, 1.5, 40, 40);
  const fp = foilGeo.attributes.position;
  for (let i = 0; i < fp.count; i++) fp.setZ(i, vnoise(fp.getX(i) * 6, fp.getY(i) * 6, 1) * 0.03 + vnoise(fp.getX(i) * 18, fp.getY(i) * 18, 3) * 0.01);
  foilGeo.computeVertexNormals();
  const foil = new THREE.Mesh(foilGeo, phys({ color: "#d7b25a", metalness: 1, roughness: 0.28, side: THREE.DoubleSide }));
  foil.rotation.x = -Math.PI / 2; foil.position.set(1.0, 0.005, 0); foil.scale.set(0.8, 0.9, 1); g.add(foil);
  // empaque de papel con la etiqueta de la marca
  const lbl = labelTexture({ bg: "#141743", fg: "#ffffff", accent: ["#EF3702", "#ff1a8c", "#8a00ff", "#00d5ff"], title: "CHOCOLATE", sub: "Cacao colombiano 70% · con hongos", w: 1024, h: 600 });
  const paper = phys({ color: "#141743", roughness: 0.5 });
  const wrap = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.3, 1.36, 3, 0.05), [paper, paper, phys({ map: lbl, roughness: 0.45 }), paper, paper, paper]);
  wrap.position.set(1.45, 0.15, 0); g.add(wrap);
  // onza partida con borde irregular
  const brokenGeo = new RoundedBoxGeometry(0.44, 0.2, 0.36, 4, 0.05);
  const bp = brokenGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i); if (x > 0.12) { bp.setX(i, x + vnoise(bp.getY(i) * 20, bp.getZ(i) * 20, 2) * 0.05); bp.setY(i, bp.getY(i) + vnoise(bp.getZ(i) * 25, 1, 1) * 0.02); } }
  brokenGeo.computeVertexNormals();
  const broken = new THREE.Mesh(brokenGeo, [choc, chocMatte, choc, choc, choc, choc]);
  broken.position.set(-0.55, 0.1, 1.05); broken.rotation.set(0.05, 0.6, 0.12); g.add(broken);
  // migas
  for (let i = 0; i < 9; i++) {
    const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.025 + rand() * 0.03, 0), chocMatte);
    c.position.set(-0.9 + rand() * 0.9, 0.02, 0.8 + rand() * 0.6); c.rotation.set(rand() * 3, rand() * 3, rand() * 3); g.add(c);
  }
  // granos de cacao
  const bean = phys({ color: "#5b2e1a", roughness: 0.55, clearcoat: 0.3 });
  [[-1.25, 0.95, 0.4], [-1.05, 1.2, 1.9], [0.35, 1.15, 2.6], [-1.35, 0.55, 0.9]].forEach(([x, z, r]) => {
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), bean);
    b2.scale.set(1, 0.55, 0.7); b2.position.set(x, 0.065, z); b2.rotation.y = r; g.add(b2);
    const line = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.006, 6, 30, Math.PI), phys({ color: "#3a1c0f", roughness: 0.7 }));
    line.rotation.set(-Math.PI / 2, 0, r); line.position.set(x, 0.12, z); line.scale.set(1, 0.7, 1); g.add(line);
  });
  return g;
}

/** Melena en polvo: cuenco de piedra con montículo fino, cuchara de madera, polvo esparcido y fruto entero */
function powderMound(r, h, k = 0) {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push(new THREE.Vector2(Math.max(r * t, 1e-4), h * Math.pow(1 - t * t, 1.4))); }
  const geo = new THREE.LatheGeometry(pts, 96);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = p.getY(i);
    const n = vnoise(x * 9 + k, y * 9, z * 9) * 0.018 + vnoise(x * 30, y * 30 + k, z * 30) * 0.006;
    p.setY(i, y + n * (y > 0.002 ? 1 : 0));
  }
  geo.computeVertexNormals();
  return geo;
}
function powder() {
  const g = new THREE.Group();
  const powderMat = phys({ map: speckleTexture("#d9be8a", ["#c9aa72", "#e9d6ad", "#b8995f", "#f3e6c8"], 16000, 0.9), roughness: 1, sheen: 0.6, sheenColor: new THREE.Color("#fff8e8"), sheenRoughness: 1 });
  // cuenco de piedra color salvia
  const bowlProf = [[0.0001, 0], [0.38, 0], [0.56, 0.08], [0.72, 0.26], [0.78, 0.4], [0.74, 0.42], [0.68, 0.3], [0.52, 0.14], [0.0001, 0.1]].map(([x, y]) => new THREE.Vector2(x, y));
  const stone = phys({ map: speckleTexture("#8f9c86", ["#7d8a74", "#a3ae99", "#6f7b67"], 5000, 1.4), roughness: 0.75, clearcoat: 0.15 });
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlProf, 96), stone);
  g.add(bowl);
  const mound = new THREE.Mesh(powderMound(0.7, 0.58, 1), powderMat); mound.position.y = 0.16; g.add(mound);
  // cuchara de madera con polvo
  const wood = phys({ color: "#a7743f", roughness: 0.6, clearcoat: 0.2 });
  const spoon = new THREE.Group();
  const bowlS = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), phys({ color: "#a7743f", roughness: 0.6, side: THREE.DoubleSide }));
  bowlS.scale.set(1, 0.45, 1.3); spoon.add(bowlS);
  const fill = new THREE.Mesh(powderMound(0.2, 0.16, 4), powderMat); fill.scale.set(1, 1, 1.3); fill.position.y = -0.03; spoon.add(fill);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.1, 16), wood); handle.rotation.x = Math.PI / 2; handle.position.z = 0.78; spoon.add(handle);
  spoon.position.set(0.9, 0.1, 0.45); spoon.rotation.y = -1.1; spoon.rotation.x = 0.06;
  g.add(spoon);
  // polvo esparcido
  const spill = new THREE.Mesh(powderMound(0.38, 0.1, 7), powderMat); spill.scale.set(1.5, 1, 0.9); spill.position.set(0.15, 0, 1.0); g.add(spill);
  const spill2 = new THREE.Mesh(powderMound(0.16, 0.05, 9), powderMat); spill2.position.set(-0.6, 0, 0.85); g.add(spill2);
  // fruto entero detrás
  const mane = lionsMane({ dried: true, spines: 2200 });
  mane.scale.setScalar(0.7); mane.position.set(-1.25, -0.08, -0.8); mane.rotation.y = 0.6; g.add(mane);
  return g;
}

/** Frasco de miel con hongos + cuchara de madera */
function honey() {
  const g = new THREE.Group();
  const prof = [[0.0001, 0], [0.5, 0], [0.56, 0.06], [0.58, 0.9], [0.52, 1.0], [0.44, 1.04], [0.44, 1.12]].map(([x, y]) => new THREE.Vector2(x, y));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), phys({ color: "#ffffff", roughness: 0.05, transmission: 0.92, thickness: 0.4, ior: 1.5, transparent: true, opacity: 0.35, clearcoat: 1 }));
  g.add(glass);
  const honeyProf = [[0.0001, 0.02], [0.53, 0.02], [0.55, 0.08], [0.555, 0.82], [0.0001, 0.84]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(honeyProf, 64), phys({ color: "#d8860f", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, emissive: new THREE.Color("#6b3300"), emissiveIntensity: 0.25 })));
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.16, 48), phys({ color: "#c9a14a", metalness: 0.9, roughness: 0.3 }));
  lid.position.y = 1.17; g.add(lid);
  const lbl = labelTexture({ bg: "#141743", fg: "#ffffff", accent: ["#EF3702", "#ffb300", "#D1DA77"], title: "MIEL", sub: "De abeja con hongos" });
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.585, 0.585, 0.42, 64, 1, true, -Math.PI * 0.55, Math.PI * 1.1), phys({ map: lbl, roughness: 0.55, side: THREE.DoubleSide }));
  lab.position.y = 0.47; g.add(lab);
  // cuchara de miel (dipper)
  const wood = phys({ color: "#b07a45", roughness: 0.7 });
  const dip = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.2, 16), wood); handle.position.y = 0.6; dip.add(handle);
  for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.11 - Math.abs(i - 2) * 0.012, 0.03, 10, 24), wood); r.rotation.x = Math.PI / 2; r.position.y = 0.02 + i * 0.06; dip.add(r); }
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 16), wood); core.position.y = 0.14; dip.add(core);
  dip.rotation.set(0, 0, Math.PI / 2 - 0.08); dip.position.set(0.25, 0.08, 0.85); dip.rotation.y = -0.5;
  g.add(dip);
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), phys({ color: "#d8860f", roughness: 0.1, clearcoat: 1 }));
  drop.scale.set(1.6, 0.35, 1.2); drop.position.set(-0.5, 0.02, 0.85); g.add(drop);
  return g;
}

/** Kit de esporas: jeringa con solución de esporas + placa de Petri con agar y micelio */
function syringe(liquid = "#3c3346") {
  const s = new THREE.Group();
  const clear = phys({ color: "#ffffff", roughness: 0.04, transparent: true, opacity: 0.38, clearcoat: 1, side: THREE.DoubleSide });
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.1, 40, 1, true), clear); s.add(barrel);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.7, 32), phys({ color: liquid, roughness: 0.15, transparent: true, opacity: 0.82, clearcoat: 1 }));
  liq.position.y = -0.18; s.add(liq);
  // marcas de graduación
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.006, i % 2 ? 0.05 : 0.09), phys({ color: "#222", roughness: 0.6 })); m.position.set(0.101, -0.45 + i * 0.1, 0); s.add(m); }
  const rubber = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 32), phys({ color: "#1d1d1d", roughness: 0.5 })); rubber.position.y = 0.19; s.add(rubber);
  const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 12), phys({ color: "#f1f3f5", roughness: 0.35 })); plunger.position.y = 0.5; s.add(plunger);
  const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 40), phys({ color: "#f1f3f5", roughness: 0.35 })); thumb.position.y = 0.81; s.add(thumb);
  const flange = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.03, 0.16, 2, 0.01), phys({ color: "#ffffff", roughness: 0.25, transparent: true, opacity: 0.7 })); flange.position.y = 0.55; s.add(flange);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.05, 0.12, 20), clear); tip.position.y = -0.61; s.add(tip);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 20), phys({ color: "#EF3702", roughness: 0.4 })); hub.position.y = -0.7; s.add(hub);
  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.42, 8), phys({ color: "#c9ced4", metalness: 1, roughness: 0.2 })); needle.position.y = -0.95; s.add(needle);
  return s;
}
function petri() {
  const g = new THREE.Group();
  const glass = phys({ color: "#ffffff", roughness: 0.03, transparent: true, opacity: 0.3, clearcoat: 1, side: THREE.DoubleSide });
  const R = 0.62;
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.14, 64, 1, true), glass); dish.position.y = 0.07; g.add(dish);
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.012, 64), glass); bottom.position.y = 0.006; g.add(bottom);
  // agar ámbar translúcido
  const agar = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.015, R - 0.015, 0.07, 64), phys({ color: "#e6c779", roughness: 0.18, transparent: true, opacity: 0.88, clearcoat: 1, clearcoatRoughness: 0.1 }));
  agar.position.y = 0.045; g.add(agar);
  // micelio blanco creciendo desde el centro (rizomorfo)
  const myc = new THREE.Group();
  const white = phys({ color: "#fbfaf6", roughness: 0.95, sheen: 1, sheenColor: new THREE.Color("#ffffff") });
  const blob = new THREE.CylinderGeometry(0.32, 0.36, 0.03, 64, 1);
  const bp = blob.attributes.position;
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), z = bp.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z); const k = 1 + 0.25 * vnoise(Math.cos(a) * 3, Math.sin(a) * 3, 2) + 0.12 * Math.sin(a * 9); bp.setX(i, x * k); bp.setZ(i, z * k); if (bp.getY(i) > 0) bp.setY(i, bp.getY(i) + 0.012 * (1 - r / 0.4)); }
  blob.computeVertexNormals();
  const mm = new THREE.Mesh(blob, white); mm.position.set(0.05, 0.095, -0.02); myc.add(mm);
  // filamentos radiales
  for (let i = 0; i < 70; i++) {
    const a = rand() * Math.PI * 2, len = 0.08 + rand() * 0.16;
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, len, 5), white);
    const r0 = 0.3 + rand() * 0.08;
    f.position.set(0.05 + Math.cos(a) * (r0 + len / 2), 0.088, -0.02 + Math.sin(a) * (r0 + len / 2));
    f.rotation.set(Math.PI / 2, 0, -a + Math.PI / 2); myc.add(f);
  }
  g.add(myc);
  // etiqueta en la placa
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.1), phys({ map: labelTexture({ bg: "#ffffff", fg: "#141743", title: "P. cubensis", sub: "Agar · Lote 01", w: 512, h: 180, dark: false }), roughness: 0.6 }));
  tag.position.set(0, 0.075, R + 0.002); g.add(tag);
  // tapa apoyada
  const lid = new THREE.Group();
  const lidSide = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.1, 64, 1, true), glass); lidSide.position.y = 0.05; lid.add(lidSide);
  const lidTop = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.012, 64), glass); lidTop.position.y = 0.1; lid.add(lidTop);
  lid.position.set(-0.78, 0.3, -0.5); lid.rotation.set(0.2, 0.3, 1.05); g.add(lid);
  return g;
}
function sporeKit() {
  const g = new THREE.Group();
  const p = petri(); p.position.set(-0.35, 0, 0); g.add(p);
  const s1 = syringe(); s1.rotation.set(Math.PI / 2, 0, -0.35 - Math.PI / 2); s1.position.set(0.8, 0.11, 0.45); g.add(s1);
  // caja / tarjeta de marca detrás
  const card = labelTexture({ bg: "#141743", fg: "#ffffff", accent: ["#28B77F", "#D1DA77", "#EF3702"], title: "KIT DE ESPORAS", sub: "Jeringa 10 ml · Psilocybe cubensis" });
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.95, 0.12, 3, 0.03), [phys({ color: "#141743" }), phys({ color: "#141743" }), phys({ color: "#141743" }), phys({ color: "#141743" }), phys({ map: card, roughness: 0.45 }), phys({ color: "#141743" })]);
  box.position.set(0.45, 0.47, -0.72); box.rotation.set(-0.1, -0.25, 0); g.add(box);
  // toallitas con alcohol
  const pad = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.02, 0.32, 2, 0.01), phys({ map: labelTexture({ bg: "#ffffff", fg: "#1f6fbf", title: "ALCOHOL", sub: "70%", w: 512, h: 512, dark: false }), roughness: 0.5 }));
  pad.position.set(1.05, 0.012, 0.0); pad.rotation.y = 0.4; g.add(pad);
  return g;
}

/* ---------------- Fondos por línea de marca ---------------- */
const THEMES = {
  magic: { bg: ["#2b1050", "#0b0618"], rim: [0xff1a8c, 0x00d5ff], key: 1.3, ground: 0.55 },
  medicinal: { bg: ["#fbf8f1", "#dfe5d3"], rim: [0xffffff, 0xd9e7c9], key: 1.5, ground: 0.3 },
  gourmet: { bg: ["#f8ecdc", "#e2c6a2"], rim: [0xfff1dc, 0xffd7a8], key: 1.5, ground: 0.32 },
  cultivo: { bg: ["#f1f8f4", "#c9e4d8"], rim: [0xffffff, 0xc8f0de], key: 1.5, ground: 0.3 },
  nature: { bg: ["#eef4e6", "#cddcbf"], rim: [0xffffff, 0xe2f0d0], key: 1.5, ground: 0.3 },
};
function bgTexture(theme) {
  const [a, b] = THEMES[theme].bg;
  return canvasTex(512, 512, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.5, w * 0.75);
    gr.addColorStop(0, a); gr.addColorStop(1, b);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}
function shadowTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, "rgba(0,0,0,0.7)"); gr.addColorStop(0.5, "rgba(0,0,0,0.25)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, { srgb: false });
}

/* ---------------- Constructor de modelos por producto ---------------- */
const CUBENSIS = {
  "golden-teacher": { c0: "#8a5418", c1: "#c98d3c", c2: "#efd4a2", n: 3 },
  hillbilly: { c0: "#93623a", c1: "#c79a68", c2: "#ead6b8", n: 4, capR: 0.56 },
  nutcracker: { c0: "#5e3416", c1: "#9a5a28", c2: "#d6a872", n: 3, capR: 0.75, capH: 0.48, stemR: 0.11 },
  "blue-vuitton": { c0: "#6d6a78", c1: "#a7a3ad", c2: "#dfe3ea", n: 3, bruise: "#2f5fb4", bruiseAmt: 1, stem: "#e3e8f0" },
  albino: { c0: "#e9e4da", c1: "#f3efe8", c2: "#fbfaf6", n: 3, stem: "#fbf9f4", bruiseAmt: 0.25, g0: "#d9d2c6", g1: "#bfb6a8", ringColor: "#cfc7b8", capR: 0.55, stemH: 1.65 },
};

export function buildModel(p) {
  setSeed((p.thumb?.seed ?? 1) + 0.37);
  const id = p.id;
  if (CUBENSIS[id]) { const o = CUBENSIS[id]; return cluster(cubensis, o.n, 0.95, { ...o, seed: p.thumb.seed }); }
  switch (id) {
    case "enigma": return enigma();
    case "kit-s": return kit("s");
    case "kit-m": return kit("m");
    case "kit-l": return kit("l");
    case "caps-micro": return bottle({ glass: "#4a1d06", capColor: "#111", capsA: "#8a00ff", capsB: "#f3efff", label: labelTexture({ bg: "#141743", fg: "#ffffff", accent: ["#8a00ff", "#ff1a8c", "#EF3702"], title: "MICRODOSIS", sub: "Cápsulas · P. cubensis" }) });
    case "choco": case "choco-barra": return chocolate();
    case "miel": return honey();
    case "kit-esporas": return sporeKit();
    case "melena-polvo": return powder();
    case "melena-fruto": { const g = new THREE.Group(); const a = lionsMane({ dried: true }); g.add(a); const b = lionsMane({ dried: true, spines: 1400 }); b.scale.setScalar(0.55); b.position.set(1.0, 0, 0.35); g.add(b); return g; }
    case "melena-caps": return bottle({ glass: "#f6f3ec", plastic: true, capColor: "#75994B", capsA: "#e8dcc0", capsB: "#f7f3ea", label: labelTexture({ bg: "#f4f1e8", fg: "#2f4a2a", accent: ["#75994B", "#D1DA77", "#28B77F"], title: "MELENA DE LEÓN", sub: "Hericium erinaceus · 60 cápsulas", dark: false }) });
    case "orellanas": return oyster();
    default: return cubensis({ seed: 1 });
  }
}

/* ---------------- Estudio fotográfico ---------------- */
export function createStudio(size = 640) {
  const canvas = document.createElement("canvas");
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  r.setPixelRatio(1);
  r.setSize(size, size, false);
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 0.78;
  r.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(r);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

  const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(3, 5, 4); scene.add(key);
  const rimA = new THREE.DirectionalLight(0xffffff, 1.2); rimA.position.set(-4, 2, -3); scene.add(rimA);
  const rimB = new THREE.DirectionalLight(0xffffff, 0.8); rimB.position.set(4, 1, -4); scene.add(rimB);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3a3a, 0.25));

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.002; scene.add(shadow);

  const bgs = {};
  let model = null;
  const box = new THREE.Box3(), center = new THREE.Vector3(), dims = new THREE.Vector3();

  function setTheme(theme) {
    const t = THEMES[theme] || THEMES.magic;
    scene.background = bgs[theme] || (bgs[theme] = bgTexture(theme));
    key.intensity = t.key;
    rimA.color.setHex(t.rim[0]); rimB.color.setHex(t.rim[1]);
    rimA.intensity = theme === "magic" ? 2.6 : 1.0;
    rimB.intensity = theme === "magic" ? 2.2 : 0.8;
    shadow.material.opacity = t.ground;
  }

  function frame(m, aspect = 1, zoom = 1, lift = 0.42) {
    box.setFromObject(m); box.getCenter(center); box.getSize(dims);
    const radius = Math.max(dims.x, dims.y * 1.05, dims.z) * 0.62;
    const dist = radius / Math.sin((cam.fov * Math.PI / 180) / 2) * (aspect < 1 ? 1.25 / aspect : 1.05) / zoom;
    cam.aspect = aspect; cam.updateProjectionMatrix();
    cam.position.set(center.x + dist * 0.22, center.y + dist * lift, center.z + dist * 0.9);
    cam.lookAt(center.x, center.y * 0.92, center.z);
    shadow.scale.set(Math.max(dims.x, dims.z) * 1.6, Math.max(dims.x, dims.z) * 1.3, 1);
    shadow.position.set(center.x, 0.002, center.z);
  }

  function use(p) {
    if (model) { scene.remove(model); disposeTree(model); }
    model = buildModel(p);
    scene.add(model);
    setTheme(p.theme);
    return model;
  }

  return {
    canvas, renderer: r,
    snapshot(p) {
      r.setSize(size, size, false);
      use(p);
      model.rotation.y = p.thumb?.rot ?? 0.4;
      frame(model, 1, p.thumb?.zoom ?? 1, p.thumb?.lift ?? 0.42);
      r.render(scene, cam);
      return canvas.toDataURL("image/webp", 0.9);
    },
    // vista 3D en vivo (arrastrar para girar)
    live(p, container) {
      use(p);
      container.appendChild(canvas);
      const fit = () => { const w = container.clientWidth, h = container.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h, false); frame(model, w / h, p.thumb?.zoom ?? 1, p.thumb?.lift ?? 0.42); };
      fit();
      let rotY = 0.4, vel = 0.004, dragging = false, lastX = 0, alive = true;
      const down = (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); };
      const move = (e) => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * 0.008; rotY += vel; };
      const up = () => { dragging = false; };
      canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
      addEventListener("resize", fit);
      const loop = () => {
        if (!alive) return;
        if (!dragging) { vel += (0.004 - vel) * 0.04; rotY += vel; }
        model.rotation.y = rotY;
        r.render(scene, cam);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
      return () => {
        alive = false;
        canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up);
        removeEventListener("resize", fit);
        r.setPixelRatio(1);
        canvas.remove();
      };
    },
  };
}

function disposeTree(o) {
  o.traverse((c) => {
    if (c.geometry) c.geometry.dispose();
    const mats = Array.isArray(c.material) ? c.material : c.material ? [c.material] : [];
    mats.forEach((m) => { Object.values(m).forEach((v) => v && v.isTexture && v.dispose()); m.dispose(); });
  });
}
