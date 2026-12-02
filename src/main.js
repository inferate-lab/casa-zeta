import Lenis from "lenis";
import { createExperience, createThumbnailer, webglAvailable } from "./scene.js";
import { initStore, PRODUCTS, CATEGORIES, thumbs, refreshThumbs, setCat, whatsappURL, toast } from "./store.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------------- Scroll suave ---------------- */
const lenis = reduced ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
const scrollTo = (target) => {
  const el = typeof target === "string" ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
};
const lock = () => { document.body.classList.add("locked"); lenis?.stop(); };
const unlock = () => { document.body.classList.remove("locked"); lenis?.start(); };

/* ---------------- Texto dividido en letras / palabras ---------------- */
function splitChars(el) {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.innerHTML = [...text].map((c, i) => c === " " ? `<span class="sp"> </span>` : `<span class="ch" aria-hidden="true"><span style="--d:${i}">${c}</span></span>`).join("");
}
function splitWords(el) {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
}
$$("[data-split]").forEach(splitChars);
$$("[data-words]").forEach(splitWords);

/* ---------------- Experiencia 3D ---------------- */
let exp = null;
const canvas = $("#gl");
if (webglAvailable()) {
  try {
    exp = createExperience(canvas, {
      onHover(on) { document.body.classList.toggle("on-shroom", on); },
    });
  } catch (err) {
    console.warn("[Casa Zeta] WebGL no disponible", err);
    document.body.classList.add("no-gl");
  }
} else document.body.classList.add("no-gl");

/* ---------------- Tienda ---------------- */
initStore({ lock, unlock, scrollTo });

// lista de categorías (estilo lista de proyectos)
const catList = $("#catList");
const catRep = { kits: "kit-m", cepas: "golden-teacher", microdosis: "choco", medicinales: "melena-polvo", comestibles: "orellanas" };
catList.innerHTML = Object.entries(CATEGORIES).map(([k, c], i) => `
  <a href="#tienda" class="cat-row reveal" data-goto="${k}" data-rep="${catRep[k]}">
    <span class="cat-num">0${i + 1}</span>
    <span class="cat-name">${c.name}</span>
    <span class="cat-count">${(n => n + (n === 1 ? " producto" : " productos"))(PRODUCTS.filter((p) => p.cat === k).length)}</span>
    <span class="cat-arrow" aria-hidden="true">→</span>
  </a>`).join("");

/* ---------------- Miniaturas 3D (generadas en el navegador) ---------------- */
async function buildThumbs(onProgress) {
  if (!exp) return;
  let tn;
  try { tn = createThumbnailer(innerWidth < 760 ? 360 : 460); } catch { return; }
  const list = PRODUCTS;
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    try { thumbs[p.id] = tn.render({ ...p.thumb, shroom: !!p.thumb.shroom, band: p.thumb.shroom ? 0.75 : 0.9 }); } catch {}
    onProgress?.((i + 1) / list.length);
    await new Promise((r) => setTimeout(r, 0));
  }
  tn.dispose();
  refreshThumbs();
  // vista flotante de las categorías
  $("#catPreview").innerHTML = Object.values(catRep).map((id) => `<img src="${thumbs[id] || ""}" alt="" data-for="${id}"/>`).join("");
}

/* ---------------- Preloader ---------------- */
const pre = $("#preloader");
const preNum = $("#preNum");
let shown = 0, target = 0;
function tickPre() {
  shown += (target - shown) * 0.12;
  preNum.textContent = String(Math.round(shown * 100)).padStart(2, "0");
  if (shown < 0.995) requestAnimationFrame(tickPre);
  else preNum.textContent = "100";
}
requestAnimationFrame(tickPre);

const minTime = new Promise((r) => setTimeout(r, reduced ? 200 : 1400));
const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
target = 0.25;
fonts.then(() => { target = Math.max(target, 0.45); });
const thumbsDone = buildThumbs((f) => { target = 0.45 + f * 0.55; });

Promise.all([minTime, fonts, thumbsDone]).then(() => {
  target = 1;
  setTimeout(() => {
    pre.classList.add("out");
    document.body.classList.add("ready");
    setTimeout(() => document.body.classList.add("settled"), 1800);
    setTimeout(() => pre.remove(), 1200);
    ageGate();
  }, 350);
});

/* ---------------- Verificación de edad ---------------- */
function ageGate() {
  let ok = false;
  try { ok = localStorage.getItem("cz-age") === "1"; } catch {}
  if (ok) return;
  $("#age").hidden = false;
  lock();
  $("#ageYes").addEventListener("click", () => {
    try { localStorage.setItem("cz-age", "1"); } catch {}
    $("#age").classList.add("out");
    unlock();
    setTimeout(() => ($("#age").hidden = true), 500);
  }, { once: true });
}

/* ---------------- Revelados al hacer scroll ---------------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
$$(".reveal, [data-split]:not(.hero-title)").forEach((el) => io.observe(el));

// manifiesto: las palabras se encienden según el scroll
const manifesto = $$(".manifesto [data-words]");
function updateWords() {
  const vh = innerHeight;
  manifesto.forEach((block) => {
    const r = block.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    const words = block.children;
    const lit = p * words.length;
    for (let i = 0; i < words.length; i++) words[i].style.opacity = (0.14 + Math.min(1, Math.max(0, lit - i)) * 0.86).toFixed(3);
  });
}

/* ---------------- Scroll → escena ---------------- */
const nav = $("#nav");
const storeEl = $("#tienda");
const progress = $("#progress");
function onScroll(y) {
  const vh = innerHeight;
  exp?.setScroll(y / vh);
  // atenuar el fondo mientras se navega la tienda
  const r = storeEl.getBoundingClientRect();
  const inStore = r.top < vh * 0.55 && r.bottom > vh * 0.3;
  exp?.setDim(inStore ? 0.82 : 0);
  document.body.classList.toggle("in-store", inStore);
  nav.classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - vh;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  updateWords();
}

if (lenis) {
  lenis.on("scroll", ({ scroll }) => onScroll(scroll));
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
} else {
  addEventListener("scroll", () => onScroll(scrollY), { passive: true });
}
onScroll(scrollY);

$$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  if (a.dataset.goto) return; // lo maneja la tienda
  const id = a.getAttribute("href");
  if (id.length > 1) { e.preventDefault(); scrollTo(id); }
}));
$$("[data-nav-cat]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); setCat(a.dataset.navCat, true); }));

/* ---------------- Cursor personalizado ---------------- */
if (finePointer && !reduced) {
  const dot = $("#cursor");
  const label = $("#cursorLabel");
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
  const loop = () => {
    cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest("a,button,[data-open]");
    document.body.classList.toggle("on-link", !!t);
  });
  label.textContent = "Tócame";
} else {
  $("#cursor").remove();
}

// vista flotante al pasar por las categorías
const preview = $("#catPreview");
if (finePointer) {
  let px = 0, py = 0, tx = 0, ty = 0, active = false;
  catList.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
  catList.addEventListener("pointerover", (e) => {
    const row = e.target.closest(".cat-row");
    if (!row) return;
    active = true;
    preview.classList.add("on");
    $$("img", preview).forEach((img) => img.classList.toggle("on", img.dataset.for === row.dataset.rep));
  });
  catList.addEventListener("pointerleave", () => { active = false; preview.classList.remove("on"); });
  const loop = () => {
    px += (tx - px) * 0.12; py += (ty - py) * 0.12;
    if (active) preview.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${(tx - px) * 0.04}deg)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------------- WhatsApp directo (CTA final) ---------------- */
$("#ctaWhats").addEventListener("click", (e) => {
  e.preventDefault();
  const url = whatsappURL("¡Hola Casa Zeta! 🍄 Quiero más información.");
  if (url) window.open(url, "_blank", "noopener");
  else toast("Falta configurar el WhatsApp de la tienda");
});
$("#meltBtn")?.addEventListener("click", () => exp?.meltHero());
$("#year").textContent = new Date().getFullYear();
