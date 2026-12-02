/* ============ Casa Zeta — tienda, carrito y WhatsApp ============ */

/* ----------------------------------------------------------
 * CONFIGURACIÓN — edita aquí
 * WHATSAPP: número con indicativo de país, solo dígitos (ej. "573001234567")
 *           o un enlace completo (https://wa.me/... o https://api.whatsapp.com/...).
 * ---------------------------------------------------------- */
export const CONFIG = {
  WHATSAPP: "", // ← pega aquí el número o enlace de WhatsApp
  CURRENCY: "COP",
  LOCALE: "es-CO",
};

export const CATEGORIES = {
  kits: { name: "Kits de autocultivo", short: "Kits", sub: "Todo lo necesario para cosechar en casa." },
  cepas: { name: "Cepas mágicas", short: "Cepas", sub: "Psilocybe cubensis deshidratados, empacados al vacío." },
  microdosis: { name: "Microdosis", short: "Microdosis", sub: "Cápsulas y chocolates para tu ritual." },
  medicinales: { name: "Medicinales", short: "Medicinales", sub: "Hongos funcionales para el bienestar." },
  comestibles: { name: "Comestibles", short: "Comestibles", sub: "Gourmet, frescos y llenos de sabor." },
};

/* thumb: cómo se dibuja la miniatura 3D (hue = tono de la paleta psicodélica) */
export const PRODUCTS = [
  { id: "kit-s", cat: "kits", name: "Kit Pequeño", tag: "Inicio", price: 120000, art: "kit", thumb: { hue: 0.55, seed: 1 },
    desc: "Ideal para tu primera experiencia de cultivo. Compacto y fácil.",
    specs: ["1 bloque de sustrato", "Bolsa de fructificación", "Guía paso a paso"] },
  { id: "kit-m", cat: "kits", name: "Kit Mediano", tag: "Popular", price: 190000, art: "kit", thumb: { hue: 0.75, seed: 2 },
    desc: "Más sustrato, más cosechas. El equilibrio perfecto.",
    specs: ["2 bloques de sustrato", "Cámara de humedad", "Atomizador", "Asesoría por WhatsApp"] },
  { id: "kit-l", cat: "kits", name: "Kit Grande", tag: "Pro", price: 280000, art: "kit", thumb: { hue: 0.95, seed: 3 },
    desc: "Para cultivadores que van en serio. Varias oleadas de cosecha.",
    specs: ["4 bloques de sustrato", "Monotub ventilado", "Higrómetro", "Asesoría prioritaria"] },

  { id: "hillbilly", cat: "cepas", name: "Hillbilly", tag: "Cepa", price: 60000, thumb: { shroom: true, hue: 0.9, seed: 4, shape: { capR: 1.0, capH: 0.62, stemH: 1.35 } },
    desc: "Cepa robusta y resistente, de crecimiento rápido y sombreros dorados.", specs: ["P. cubensis", "Deshidratado", "Empaque al vacío"] },
  { id: "enigma", cat: "cepas", name: "Enigma", tag: "Rara", price: 75000, thumb: { shroom: true, hue: 0.17, seed: 5, shape: { capR: 1.15, capH: 0.95, stemH: 0.9, flare: 0.3 } },
    desc: "Mutación única que crece en formas de coral cerebral. Una pieza de colección.", specs: ["P. cubensis", "Mutación sin velo", "Deshidratado"] },
  { id: "albino", cat: "cepas", name: "Albino", tag: "Cepa", price: 70000, thumb: { shroom: true, hue: 0.45, pale: 0.75, seed: 6, shape: { capR: 0.95, capH: 0.7, stemH: 1.5 } },
    desc: "De tonos blancos casi translúcidos. Elegante, poco común y muy buscada.", specs: ["P. cubensis", "Leucístico", "Deshidratado"] },
  { id: "blue-vuitton", cat: "cepas", name: "Blue Vuitton", tag: "Premium", price: 80000, thumb: { shroom: true, hue: 0.33, seed: 7, shape: { capR: 1.05, capH: 0.8, stemH: 1.2 } },
    desc: "Cepa de colección con destellos azulados y una presencia inconfundible.", specs: ["P. cubensis", "Edición premium", "Deshidratado"] },
  { id: "nutcracker", cat: "cepas", name: "Nutcracker", tag: "Cepa", price: 65000, thumb: { shroom: true, hue: 0.95, seed: 8, shape: { capR: 1.2, capH: 0.7, stemH: 1.1, stemR: 0.3 } },
    desc: "Sombreros grandes y carnosos de tono caramelo. Gran rendimiento.", specs: ["P. cubensis", "Fructificación densa", "Deshidratado"] },
  { id: "golden-teacher", cat: "cepas", name: "Golden Teacher", tag: "Clásico", price: 60000, thumb: { shroom: true, hue: 0.84, seed: 9, shape: { capR: 1.0, capH: 0.75, stemH: 1.4 } },
    desc: "La leyenda: sombreros dorados y una reputación de maestra sabia.", specs: ["P. cubensis", "Cepa clásica", "Deshidratado"] },

  { id: "caps-micro", cat: "microdosis", name: "Cápsulas de microdosis", tag: "Ritual", price: 85000, art: "caps", thumb: { hue: 0.8, seed: 10 },
    desc: "Cápsulas vegetales de dosificación uniforme, prácticas y discretas.", specs: ["Cápsula vegetal", "Frasco sellado", "Lote trazable"] },
  { id: "choco", cat: "microdosis", name: "Chocolates de hongos", tag: "Gourmet", price: 45000, art: "choco", thumb: { hue: 0.05, seed: 11 },
    desc: "Cacao colombiano con hongos, porcionado en onzas. Sabor y ritual en uno.", specs: ["Cacao 70%", "Barra porcionada", "Empaque térmico"] },

  { id: "melena-polvo", cat: "medicinales", name: "Melena de León pulverizada", tag: "Funcional", price: 70000, art: "lion", thumb: { hue: 0.16, seed: 12 },
    desc: "Polvo fino de Hericium erinaceus para café, batidos o comidas. Aliado de la concentración.", specs: ["Hericium erinaceus", "Polvo fino", "100 g"] },
  { id: "melena-fruto", cat: "medicinales", name: "Melena de León fruto entero", tag: "Funcional", price: 55000, art: "lion", thumb: { hue: 0.3, seed: 13 },
    desc: "El cuerpo fructífero completo, deshidratado. Para infusiones o cocina.", specs: ["Hericium erinaceus", "Fruto entero", "Deshidratado"] },
  { id: "melena-caps", cat: "medicinales", name: "Cápsulas de Melena de León", tag: "Diario", price: 80000, art: "caps", thumb: { hue: 0.42, seed: 14 },
    desc: "Extracto en cápsulas para un consumo práctico todos los días.", specs: ["Cápsula vegetal", "60 unidades", "Sin aditivos"] },

  { id: "orellanas", cat: "comestibles", name: "Orellanas", tag: "Fresco", price: 25000, art: "oyster", thumb: { hue: 0.35, seed: 15 },
    desc: "Pleurotus ostreatus frescas, de textura suave y sabor delicado. Cultivo propio.", specs: ["Pleurotus ostreatus", "500 g", "Cosecha de la semana"] },
];

/* ---------------- Ilustraciones vectoriales (productos que no son un hongo entero) ---------------- */
function svgArt(kind) {
  const W = "#fff8ff";
  const body = {
    kit: `<path d="M44 92 L100 120 L156 92 L156 158 L100 186 L44 158Z" fill="rgba(10,0,20,.55)" stroke="${W}" stroke-width="3"/>
      <path d="M44 92 L100 64 L156 92 L100 120Z" fill="rgba(10,0,20,.35)" stroke="${W}" stroke-width="3"/>
      <path d="M100 120 V186" stroke="${W}" stroke-width="3"/>
      ${[[78, 72, .55], [104, 58, .7], [128, 74, .5]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0c-1 14-3 24-6 34h24c-3-10-5-20-6-34" fill="${W}"/><path d="M-30 2c0-20 14-34 30-34s30 14 30 34c0 3-2 4-4 4-8-2-17-2-26-2s-18 0-26 2c-2 0-4-1-4-4Z" fill="${W}"/></g>`).join("")}`,
    caps: `<rect x="62" y="56" width="76" height="118" rx="18" fill="rgba(10,0,20,.5)" stroke="${W}" stroke-width="3"/>
      <rect x="58" y="44" width="84" height="22" rx="8" fill="${W}"/>
      ${[[86, 150, -30], [112, 154, 20], [98, 132, 60]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-16" y="-7" width="32" height="14" rx="7" fill="${W}"/><rect x="-16" y="-7" width="16" height="14" rx="7" fill="rgba(10,0,20,.6)"/></g>`).join("")}`,
    choco: `<g transform="rotate(-12 100 110)"><rect x="44" y="60" width="112" height="100" rx="10" fill="#2a120a" stroke="${W}" stroke-width="3"/>
      ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${52 + c * 26}" y="${68 + r * 30}" width="22" height="26" rx="4" fill="#4a2414"/>`).join("")).join("")}
      <text x="100" y="146" text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="800" font-size="15" fill="${W}">ZETA</text></g>`,
    lion: `<ellipse cx="100" cy="98" rx="58" ry="48" fill="${W}"/>
      ${Array.from({ length: 22 }, (_, i) => { const x = 48 + i * 5; const len = 26 + ((i * 37) % 22); return `<path d="M${x} 122 q${i % 2 ? 3 : -3} ${len / 2} ${(i % 3) - 1} ${len}" stroke="${W}" stroke-width="4" stroke-linecap="round" fill="none"/>`; }).join("")}`,
    oyster: [[100, 90, 1], [70, 114, .8], [132, 118, .75]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 10c0-30 22-48 50-48s50 18 50 48c0 6-10 6-20 2-10 6-50 6-60 0-10 4-20 4-20-2Z" fill="${W}"/><path d="M-6 8 q6 30 0 44 h12 q-6 -14 0 -44" fill="${W}"/></g>`).join(""),
  }[kind] || "";
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="filter:drop-shadow(0 10px 24px rgba(0,0,0,.5))">${body}</svg>`;
}

/* ---------------- Utilidades ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const money = (n) => new Intl.NumberFormat(CONFIG.LOCALE, { style: "currency", currency: CONFIG.CURRENCY, maximumFractionDigits: 0 }).format(n);
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
export const thumbs = {}; // id -> dataURL
const fallbackBg = (p) => { const h = Math.round((p.thumb.hue || 0) * 360); return `conic-gradient(from ${h}deg at 40% 40%, hsl(${h} 100% 55%), hsl(${h + 70} 100% 55%), hsl(${h + 150} 100% 50%), hsl(${h + 230} 100% 55%), hsl(${h} 100% 55%))`; };

function artHTML(p) {
  const img = thumbs[p.id] ? `<img src="${thumbs[p.id]}" alt="" loading="lazy" decoding="async"/>` : "";
  const style = thumbs[p.id] ? "" : `style="background:${fallbackBg(p)}"`;
  const svg = p.art ? svgArt(p.art) : (thumbs[p.id] ? "" : svgArt("oyster"));
  return `<div class="art" ${style}>${img}${svg ? `<div class="art-svg">${svg}</div>` : ""}</div>`;
}

let toastTimer;
export function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 2200);
}

/* ---------------- Catálogo ---------------- */
let currentCat = "todos";
let hooks = { lock() {}, unlock() {}, scrollTo() {} };

function cardHTML(p, i) {
  return `<article class="card" data-id="${p.id}" style="--i:${i}">
    <button class="card-art" data-open="${p.id}" aria-label="Ver detalle de ${p.name}">
      <span class="tag">${p.tag}</span>
      ${artHTML(p)}
    </button>
    <div class="card-body">
      <h4>${p.name}</h4>
      <p class="desc">${p.desc}</p>
      <div class="card-foot">
        <span class="price">${money(p.price)}</span>
        <button class="add" data-add="${p.id}" aria-label="Agregar ${p.name} a la bolsa">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>Agregar</span>
        </button>
      </div>
    </div>
  </article>`;
}

export function renderGrid() {
  const grid = $("#grid");
  const cats = currentCat === "todos" ? Object.keys(CATEGORIES) : [currentCat];
  let i = 0;
  grid.innerHTML = cats.map((c) => {
    const items = PRODUCTS.filter((p) => p.cat === c);
    return `<div class="group-title"><h3>${CATEGORIES[c].name}</h3><p>${CATEGORIES[c].sub}</p></div>` + items.map((p) => cardHTML(p, i++ % 8)).join("");
  }).join("");
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  $$(".card, .group-title", grid).forEach((el) => io.observe(el));
}

export function refreshThumbs() {
  $$(".card").forEach((card) => {
    const p = byId[card.dataset.id];
    const art = card.querySelector(".art");
    if (art && thumbs[p.id] && !art.querySelector("img")) art.outerHTML = artHTML(p);
  });
}

function moveIndicator() {
  const active = $('.chip[aria-selected="true"]');
  const ind = $("#chipIndicator");
  if (!active || !ind) return;
  ind.style.width = active.offsetWidth + "px";
  ind.style.transform = `translateX(${active.offsetLeft}px)`;
}

export function setCat(cat, scroll) {
  currentCat = cat;
  $$(".chip").forEach((c) => c.setAttribute("aria-selected", String(c.dataset.cat === cat)));
  moveIndicator();
  renderGrid();
  if (scroll) hooks.scrollTo("#tienda");
}

/* ---------------- Carrito ---------------- */
let cart = store.get("cz-cart", {});
Object.keys(cart).forEach((id) => { if (!byId[id]) delete cart[id]; });
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(cart).reduce((s, [id, q]) => s + byId[id].price * q, 0);
function saveCart() { store.set("cz-cart", cart); renderCart(); }

function addToCart(id, btn) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  toast(`${byId[id].name} agregado a la bolsa`);
  if (btn) {
    const label = btn.querySelector("span");
    btn.classList.add("done");
    if (label) label.textContent = "Listo";
    setTimeout(() => { btn.classList.remove("done"); if (label) label.textContent = "Agregar"; }, 1300);
  }
}
function setQty(id, q) { if (q <= 0) delete cart[id]; else cart[id] = q; saveCart(); }

function renderCart() {
  const n = cartCount();
  const badge = $("#cartCount");
  badge.textContent = n;
  badge.classList.toggle("on", n > 0);
  $("#cartTotal").textContent = money(cartTotal());
  const box = $("#cartItems");
  const entries = Object.entries(cart);
  box.innerHTML = entries.length ? entries.map(([id, q]) => {
    const p = byId[id];
    return `<div class="cart-line">
      <div class="line-art">${artHTML(p)}</div>
      <div>
        <h5>${p.name}</h5><small>${money(p.price)}</small>
        <div class="qty"><button data-dec="${id}" aria-label="Quitar uno">−</button><span>${q}</span><button data-inc="${id}" aria-label="Agregar uno">+</button></div>
      </div>
      <span class="line-total">${money(p.price * q)}</span>
    </div>`;
  }).join("") : `<div class="empty"><img src="assets/logo.svg" alt="" width="84"/><p>Tu bolsa está vacía.</p><small>Explora la tienda y encuentra tu hongo.</small></div>`;
  $("#checkout").disabled = !entries.length;
}

function openCart() {
  $("#overlay").hidden = false;
  requestAnimationFrame(() => { $("#overlay").classList.add("on"); $("#drawer").classList.add("on"); });
  $("#drawer").setAttribute("aria-hidden", "false");
  hooks.lock();
  setTimeout(() => $("#cartClose").focus({ preventScroll: true }), 60);
}
function closeCart() {
  $("#overlay").classList.remove("on");
  $("#drawer").classList.remove("on");
  $("#drawer").setAttribute("aria-hidden", "true");
  hooks.unlock();
  setTimeout(() => { if (!$("#overlay").classList.contains("on")) $("#overlay").hidden = true; }, 300);
}

export function whatsappURL(text) {
  const raw = (CONFIG.WHATSAPP || "").trim();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) { const u = new URL(raw); u.searchParams.set("text", text); return u.toString(); }
  return `https://wa.me/${raw.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

function checkout() {
  const entries = Object.entries(cart);
  if (!entries.length) return toast("Tu bolsa está vacía");
  const name = $("#custName").value.trim();
  const city = $("#custCity").value.trim();
  const msg = [
    "¡Hola Casa Zeta! 🍄 Quiero hacer este pedido:", "",
    ...entries.map(([id, q]) => `• ${q} × ${byId[id].name} — ${money(byId[id].price * q)}`), "",
    `*Total: ${money(cartTotal())}*`,
    name ? `Nombre: ${name}` : null,
    city ? `Ciudad: ${city}` : null,
  ].filter((l) => l !== null).join("\n");
  const url = whatsappURL(msg);
  if (!url) { toast("Falta configurar el WhatsApp de la tienda"); console.warn("[Casa Zeta] Define CONFIG.WHATSAPP en src/store.js"); return; }
  window.open(url, "_blank", "noopener");
}

/* ---------------- Modal ---------------- */
let modalId = null, lastFocus = null;
function openModal(id) {
  const p = byId[id];
  modalId = id; lastFocus = document.activeElement;
  $("#mArt").innerHTML = artHTML(p);
  $("#mCat").textContent = CATEGORIES[p.cat].name;
  $("#mTitle").textContent = p.name;
  $("#mDesc").textContent = p.desc;
  $("#mSpecs").innerHTML = p.specs.map((s) => `<li>${s}</li>`).join("");
  $("#mPrice").textContent = money(p.price);
  $("#modal").hidden = false;
  requestAnimationFrame(() => $("#modal").classList.add("on"));
  hooks.lock();
  $("#modalClose").focus({ preventScroll: true });
}
function closeModal() {
  $("#modal").classList.remove("on");
  hooks.unlock();
  setTimeout(() => { if (!$("#modal").classList.contains("on")) $("#modal").hidden = true; }, 220);
  lastFocus?.focus?.({ preventScroll: true });
}

/* ---------------- Inicio ---------------- */
export function initStore(h) {
  hooks = { ...hooks, ...h };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-open],[data-goto]");
    if (!t) return;
    if (t.dataset.add) addToCart(t.dataset.add, t);
    else if (t.dataset.inc) setQty(t.dataset.inc, (cart[t.dataset.inc] || 0) + 1);
    else if (t.dataset.dec) setQty(t.dataset.dec, (cart[t.dataset.dec] || 0) - 1);
    else if (t.dataset.open) openModal(t.dataset.open);
    else if (t.dataset.goto) { e.preventDefault(); setCat(t.dataset.goto, true); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#modal").hidden) closeModal(); else if ($("#drawer").classList.contains("on")) closeCart();
  });
  $$(".chip").forEach((c) => c.addEventListener("click", () => setCat(c.dataset.cat)));
  $$("[data-cart]").forEach((b) => b.addEventListener("click", openCart));
  $("#cartClose").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#checkout").addEventListener("click", checkout);
  $("#clearCart").addEventListener("click", () => { cart = {}; saveCart(); });
  $("#modalClose").addEventListener("click", closeModal);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
  $("#mAdd").addEventListener("click", () => { addToCart(modalId); closeModal(); });
  addEventListener("resize", moveIndicator);
  renderGrid();
  renderCart();
  requestAnimationFrame(moveIndicator);
  document.fonts?.ready.then(moveIndicator);
}
