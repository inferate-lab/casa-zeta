import Lenis from "lenis";
import { createExperience, webglAvailable } from "./scene.js";
import { createStudio } from "./real.js";
import { initStore, PRODUCTS, LINES, CONFIG, PH, byId, refreshThumbs, setCat, whatsappURL, toast } from "./store.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------------- Scroll suave ---------------- */
const lenis = reduced ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
const scrollTo = (target) => {
  const el = typeof target === "string" ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
};
const lock = () => { document.body.classList.add("locked"); lenis?.stop(); };
const unlock = () => { document.body.classList.remove("locked"); lenis?.start(); };

/* ---------------- Texto dividido ---------------- */
function splitChars(el) {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.innerHTML = [...text].map((c, i) => c === " " ? `<span class="sp"> </span>` : `<span class="ch" aria-hidden="true"><span style="--d:${i}">${c}</span></span>`).join("");
}
function splitWords(el) { el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" "); }
$$("[data-split]").forEach(splitChars);
$$("[data-words]").forEach(splitWords);

/* ---------------- Barra de anuncios ---------------- */
const promo = $("#promoText");
let promoI = 0;
if (CONFIG.PROMO?.length) {
  promo.textContent = CONFIG.PROMO[0];
  if (CONFIG.PROMO.length > 1) setInterval(() => {
    promo.classList.add("out");
    setTimeout(() => { promoI = (promoI + 1) % CONFIG.PROMO.length; promo.textContent = CONFIG.PROMO[promoI]; promo.classList.remove("out"); }, 300);
  }, 3800);
} else $("#promo").remove();

/* ---------------- Experiencia 3D de portada ---------------- */
let exp = null;
const gl = webglAvailable();
if (gl) {
  try { exp = createExperience($("#gl"), { onHover(on) { document.body.classList.toggle("on-shroom", on); } }); }
  catch (err) { console.warn("[Casa Zeta] WebGL no disponible", err); document.body.classList.add("no-gl"); }
} else document.body.classList.add("no-gl");

/* ---------------- Tienda ---------------- */
let studio = null;
initStore({
  lock, unlock, scrollTo,
  live: gl ? (p, container) => { try { studio = studio || createStudio(560); return studio.live(p, container); } catch (e) { console.warn(e); return () => {}; } } : null,
});

// líneas de marca
const lineTarget = { mistica: "cepas", bienestar: "medicinales", gourmet: "comestibles", cultivo: "kits" };
const lineImg = { mistica: PH.gt1.thumb, bienestar: PH.aiMane.src, gourmet: PH.oyster.thumb, cultivo: PH.frascos.src };
$("#lines").innerHTML = Object.entries(LINES).filter(([k]) => k !== "experiencias").map(([k, l], i) => `
  <a href="#tienda" class="line-card theme-${l.theme} reveal" data-goto="${lineTarget[k]}" style="transition-delay:${i * 70}ms">
    <div class="line-media"><img alt="" src="${lineImg[k]}" loading="lazy" referrerpolicy="no-referrer" /></div>
    <div class="line-copy">
      <span class="line-num">0${i + 1}</span>
      <h3>${l.name}</h3>
      <p>${l.tagline}</p>
      <span class="line-cta">Ver productos →</span>
    </div>
  </a>`).join("");

/* ---------------- Preloader ---------------- */
const pre = $("#preloader");
const preNum = $("#preNum");
let shown = 0, target = 0;
(function tickPre() {
  shown += (target - shown) * 0.12;
  preNum.textContent = String(Math.round(shown * 100)).padStart(2, "0");
  if (shown < 0.995) requestAnimationFrame(tickPre); else preNum.textContent = "100";
})();
const minTime = new Promise((r) => setTimeout(r, reduced ? 200 : 1300));
const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
target = 0.2;
fonts.then(() => { target = Math.max(target, 0.35); });
const thumbsDone = fonts.then(() => { target = 0.9; });

Promise.all([minTime, thumbsDone]).then(() => {
  target = 1;
  setTimeout(() => {
    pre.classList.add("out");
    document.body.classList.add("ready");
    setTimeout(() => document.body.classList.add("settled"), 1800);
    setTimeout(() => pre.remove(), 1200);
  }, 300);
});

/* ---------------- Revelados ---------------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
$$(".reveal, [data-split]:not(.hero-title [data-split])").forEach((el) => io.observe(el));

const manifesto = $$(".manifesto [data-words]");
function updateWords() {
  const vh = innerHeight;
  manifesto.forEach((block) => {
    const r = block.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    const words = block.children, lit = p * words.length;
    for (let i = 0; i < words.length; i++) words[i].style.opacity = (0.14 + Math.min(1, Math.max(0, lit - i)) * 0.86).toFixed(3);
  });
}

/* ---------------- Scroll → escena ---------------- */
const nav = $("#nav");
const progress = $("#progress");
const calmEls = $$("[data-calm]");
function onScroll(y) {
  const vh = innerHeight;
  exp?.setScroll(y / vh);
  // las secciones de marca/tienda calman el fondo psicodélico
  const calm = calmEls.some((el) => { const r = el.getBoundingClientRect(); return r.top < vh * 0.6 && r.bottom > vh * 0.3; });
  exp?.setDim(calm ? 0.9 : 0);
  nav.classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - vh;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  updateWords();
}
if (lenis) {
  lenis.on("scroll", ({ scroll }) => onScroll(scroll));
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
} else addEventListener("scroll", () => onScroll(scrollY), { passive: true });
onScroll(scrollY);

$$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  if (a.dataset.goto) return;
  const id = a.getAttribute("href");
  if (id.length > 1) { e.preventDefault(); scrollTo(id); }
}));
$$("[data-nav-cat]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); setCat(a.dataset.navCat, true); }));

/* ---------------- Cursor ---------------- */
if (finePointer && !reduced) {
  const dot = $("#cursor");
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
  (function loop() { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(loop); })();
  document.addEventListener("pointerover", (e) => document.body.classList.toggle("on-link", !!e.target.closest("a,button,[data-open],summary")));
  $("#cursorLabel").textContent = "Tócame";
} else $("#cursor").remove();

/* ---------------- WhatsApp directo ---------------- */
function openWhats(e, text) {
  e.preventDefault();
  const url = whatsappURL(text);
  if (url) window.open(url, "_blank", "noopener"); else toast("Falta configurar el WhatsApp de la tienda");
}
$("#ctaWhats").addEventListener("click", (e) => openWhats(e, "¡Hola Casa Zeta! 🍄 Quiero más información."));
$("#waFloat").addEventListener("click", (e) => openWhats(e, "¡Hola Casa Zeta! 🍄 Tengo una pregunta."));
$("#tripBook").addEventListener("click", (e) => openWhats(e, "¡Hola Casa Zeta! 🌿 Quiero reservar un cupo en la próxima salida agroecológica. ¿Cuál es el destino y la fecha de este mes?"));
/* ---------------- Bienvenida (una vez por sesión) ---------------- */
(() => {
  const w = $("#welcome"); if (!w) return;
  let seen = false; try { seen = sessionStorage.getItem("cz-welcome") === "1"; } catch {}
  const close = () => { w.classList.remove("on"); setTimeout(() => (w.hidden = true), 180); try { sessionStorage.setItem("cz-welcome", "1"); } catch {} };
  const show = () => { if (seen || !w.hidden) return; w.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add("on"))); };
  if (!seen) setTimeout(show, 5000);
  $("#welcomeX").addEventListener("click", close);
  $("#welcomeWa").addEventListener("click", (e) => { close(); openWhats(e, "¡Hola Casa Zeta! 🍄 Quiero asesoría para elegir mi producto."); });
  w.querySelectorAll("[data-wcat]").forEach((b) => b.addEventListener("click", () => { close(); setCat(b.dataset.wcat, true); }));
  w.querySelectorAll("[data-wgo]").forEach((b) => b.addEventListener("click", () => { close(); document.querySelector(b.dataset.wgo)?.scrollIntoView({ behavior: "smooth" }); }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !w.hidden) close(); });
})();
$("#meltBtn")?.addEventListener("click", () => exp?.meltHero());
$("#year").textContent = new Date().getFullYear();
