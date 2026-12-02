/* ============ Casa Zeta — tienda, carrito y WhatsApp ============ */

/* ----------------------------------------------------------
 * CONFIGURACIÓN — edita aquí
 * ---------------------------------------------------------- */
export const CONFIG = {
  // Número con indicativo (ej. "573001234567") o enlace https://wa.me/...
  WHATSAPP: "",
  CURRENCY: "COP",
  LOCALE: "es-CO",
  // Mensajes de la barra superior (puedes cambiarlos o agregar más)
  PROMO: ["Pide fácil por WhatsApp", "Asesoría personalizada en cada compra", "Empaque discreto y sellado"],
  // Envío gratis desde este valor (0 = no mostrar la barra de envío gratis)
  FREE_SHIPPING_FROM: 0,
};

/* Líneas de marca: cada una con su propia identidad visual */
export const LINES = {
  mistica: { name: "Línea Mística", tagline: "Cepas, microdosis y chocolates", theme: "magic" },
  bienestar: { name: "Línea Bienestar", tagline: "Hongos medicinales y funcionales", theme: "medicinal" },
  gourmet: { name: "Línea Gourmet", tagline: "Hongos comestibles frescos", theme: "gourmet" },
  cultivo: { name: "Línea Cultivo", tagline: "Kits para cosechar en casa", theme: "cultivo" },
};

export const CATEGORIES = {
  cepas: { name: "Cepas", line: "mistica", sub: "Psilocybe cubensis deshidratados, empacados al vacío. Venta solo para mayores de edad." },
  microdosis: { name: "Microdosis", line: "mistica", sub: "Cápsulas y chocolates para tu ritual." },
  medicinales: { name: "Medicinales", line: "bienestar", sub: "Hongos funcionales para tu bienestar diario." },
  comestibles: { name: "Comestibles", line: "gourmet", sub: "Gourmet, frescos y llenos de sabor." },
  kits: { name: "Kits de autocultivo", line: "cultivo", sub: "Todo lo necesario para cosechar en casa." },
};

/*
 * Catálogo. Para usar FOTOS REALES de tus productos, guarda la imagen en
 * assets/products/ y escribe la ruta en `img` (ej. img: "assets/products/golden-teacher.jpg").
 * Si `img` está vacío, la web genera un render 3D realista del producto.
 */
export const PRODUCTS = [
  { id: "kit-s", cat: "kits", name: "Kit Pequeño", tag: "Inicio", price: 120000, img: "", thumb: { seed: 1, rot: 0.5 },
    sci: "Psilocybe cubensis", desc: "Kit de autocultivo pequeño con sustrato colonizado de Psilocybe cubensis, conocido como la forma más sencilla de ver crecer tu primer hongo en casa.",
    specs: ["1 bloque de sustrato", "Bolsa de fructificación", "Guía paso a paso"] },
  { id: "kit-m", cat: "kits", name: "Kit Mediano", tag: "Destacado", featured: true, price: 190000, img: "", thumb: { seed: 2, rot: 0.45 },
    sci: "Psilocybe cubensis", desc: "Kit de autocultivo mediano de Psilocybe cubensis, conocido por dar varias oleadas de cosecha con el equilibrio justo entre espacio y rendimiento.",
    specs: ["2 bloques de sustrato", "Cámara de humedad", "Atomizador", "Asesoría por WhatsApp"] },
  { id: "kit-l", cat: "kits", name: "Kit Grande", tag: "Pro", price: 280000, img: "", thumb: { seed: 3, rot: 0.4 },
    sci: "Psilocybe cubensis", desc: "Kit de autocultivo grande de Psilocybe cubensis, pensado para cultivadores con experiencia que buscan cosechas abundantes y continuas.",
    specs: ["4 bloques de sustrato", "Monotub ventilado", "Higrómetro", "Asesoría prioritaria"] },

  { id: "golden-teacher", cat: "cepas", name: "Golden Teacher", tag: "Destacado", featured: true, price: 60000, img: "", thumb: { seed: 9, rot: 0.3 },
    sci: "Psilocybe cubensis", desc: "Cepa Golden Teacher, conocida por sus sombreros dorados y por ser una de las variedades más populares y estables del mundo. Científicamente se le conoce como Psilocybe cubensis, variedad Golden Teacher.", specs: ["P. cubensis", "Cepa clásica", "Deshidratado"] },
  { id: "hillbilly", cat: "cepas", name: "Hillbilly", tag: "Cepa", price: 60000, img: "", thumb: { seed: 4, rot: 0.8 },
    sci: "Psilocybe cubensis", desc: "Cepa Hillbilly, conocida por su resistencia a la contaminación y su colonización rápida. Científicamente se le conoce como Psilocybe cubensis, variedad Hillbilly.", specs: ["P. cubensis", "Deshidratado", "Empaque al vacío"] },
  { id: "enigma", cat: "cepas", name: "Enigma", tag: "Rara", price: 75000, img: "", thumb: { seed: 5, rot: 0.2 },
    sci: "Psilocybe cubensis", desc: "Cepa Enigma, conocida por ser una mutación que no forma sombrero ni velo y crece en masas parecidas a un coral o un cerebro. Científicamente, Psilocybe cubensis, variedad Enigma.", specs: ["P. cubensis", "Mutación sin velo", "Deshidratado"] },
  { id: "albino", cat: "cepas", name: "Albino", tag: "Cepa", price: 70000, img: "", thumb: { seed: 6, rot: 0.6 },
    sci: "Psilocybe cubensis", desc: "Cepa Albino, conocida por su color blanco casi translúcido, causado por la ausencia de pigmento. Científicamente se le conoce como Psilocybe cubensis, variedad albina.", specs: ["P. cubensis", "Leucístico", "Deshidratado"] },
  { id: "blue-vuitton", cat: "cepas", name: "Blue Vuitton", tag: "Premium", price: 80000, img: "", thumb: { seed: 7, rot: 0.5 },
    sci: "Psilocybe cubensis", desc: "Cepa Blue Vuitton, conocida entre coleccionistas por su presencia llamativa y los tonos azulados que toma al manipularla. Científicamente, Psilocybe cubensis, variedad Blue Vuitton.", specs: ["P. cubensis", "Edición premium", "Deshidratado"] },
  { id: "nutcracker", cat: "cepas", name: "Nutcracker", tag: "Cepa", price: 65000, img: "", thumb: { seed: 8, rot: 0.9 },
    sci: "Psilocybe cubensis", desc: "Cepa Nutcracker, conocida por sus cuerpos fructíferos grandes y densos, de sombrero carnoso color caramelo. Científicamente, Psilocybe cubensis, variedad Nutcracker.", specs: ["P. cubensis", "Fructificación densa", "Deshidratado"] },

  { id: "caps-micro", cat: "microdosis", name: "Cápsulas de microdosis", tag: "Ritual", price: 85000, img: "", thumb: { seed: 10, rot: 0.15 },
    sci: "Psilocybe cubensis", desc: "Cápsulas vegetales con hongo deshidratado y pulverizado, conocidas por ser la forma más práctica y discreta del ritual de microdosis. Elaboradas con Psilocybe cubensis.", specs: ["Cápsula vegetal", "Frasco sellado", "Lote trazable"] },
  { id: "choco", cat: "microdosis", name: "Chocolates de hongos", tag: "Destacado", featured: true, price: 45000, img: "", thumb: { seed: 11, rot: -0.5 },
    sci: "Psilocybe cubensis + Theobroma cacao", desc: "Chocolate de cacao colombiano con hongo, conocido por unir sabor y ritual en una barra porcionada. Elaborado con Psilocybe cubensis y cacao (Theobroma cacao).", specs: ["Cacao 70%", "Barra porcionada", "Empaque térmico"] },

  { id: "melena-polvo", cat: "medicinales", name: "Melena de León pulverizada", tag: "Destacado", featured: true, price: 70000, img: "", thumb: { seed: 12, rot: 0.1 },
    sci: "Hericium erinaceus", desc: "Melena de León pulverizada, conocida por su forma de cascada de espinas blancas que recuerda a la melena de un león y estudiada por compuestos como las erinacinas y hericenonas. Científicamente, Hericium erinaceus.", specs: ["Hericium erinaceus", "Polvo fino", "100 g"] },
  { id: "melena-fruto", cat: "medicinales", name: "Melena de León fruto entero", tag: "Natural", price: 55000, img: "", thumb: { seed: 13, rot: 0.4 },
    sci: "Hericium erinaceus", desc: "Melena de León en fruto entero deshidratado, conocida en la tradición asiática como alimento y tónico, ideal para infusiones o cocina. Científicamente se le conoce como Hericium erinaceus.", specs: ["Hericium erinaceus", "Fruto entero", "Deshidratado"] },
  { id: "melena-caps", cat: "medicinales", name: "Cápsulas de Melena de León", tag: "Diario", price: 80000, img: "", thumb: { seed: 14, rot: 0.15 },
    sci: "Hericium erinaceus", desc: "Cápsulas de Melena de León, conocidas por ser la forma más cómoda de incluir este hongo funcional en el día a día. Científicamente, Hericium erinaceus.", specs: ["Cápsula vegetal", "60 unidades", "Sin aditivos"] },

  { id: "orellanas", cat: "comestibles", name: "Orellanas", tag: "Fresco", price: 25000, img: "", thumb: { seed: 15, rot: 0.6 },
    sci: "Pleurotus ostreatus", desc: "Orellana u hongo ostra, conocida por su forma de abanico, su textura suave y su sabor delicado en la cocina. Científicamente se le conoce como Pleurotus ostreatus.", specs: ["Pleurotus ostreatus", "500 g", "Cosecha de la semana"] },
];
PRODUCTS.forEach((p) => { p.line = CATEGORIES[p.cat].line; p.theme = LINES[p.line].theme; });

/* ---------------- Utilidades ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const money = (n) => new Intl.NumberFormat(CONFIG.LOCALE, { style: "currency", currency: CONFIG.CURRENCY, maximumFractionDigits: 0 }).format(n);
export const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
export const thumbs = {}; // id -> dataURL del render
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const imgFor = (p) => p.img || thumbs[p.id] || "";

function artHTML(p) {
  const src = imgFor(p);
  return `<div class="art">${src ? `<img src="${src}" alt="${esc(p.name)}" loading="lazy" decoding="async"/>` : `<span class="art-ph"></span>`}</div>`;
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
let query = "";
let hooks = { lock() {}, unlock() {}, scrollTo() {}, live: null };

function cardHTML(p, i) {
  return `<article class="card theme-${p.theme}" data-id="${p.id}" style="--i:${i}">
    <button class="card-art" data-open="${p.id}" aria-label="Ver detalle de ${esc(p.name)}">
      <span class="tag${p.featured ? " hot" : ""}">${p.tag}</span>
      <span class="view3d">Ver en 3D</span>
      ${artHTML(p)}
    </button>
    <div class="card-body">
      <p class="line-name">${LINES[p.line].name}</p>
      <h4>${p.name}</h4>
      <p class="sci">${p.sci}</p>
      <p class="desc">${p.desc}</p>
      <div class="card-foot">
        <span class="price">${money(p.price)}</span>
        <button class="add" data-add="${p.id}" aria-label="Agregar ${esc(p.name)} a la bolsa">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>Agregar</span>
        </button>
      </div>
    </div>
  </article>`;
}

function matches(p) {
  if (!query) return true;
  const q = query.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  return [p.name, p.sci, p.desc, CATEGORIES[p.cat].name, LINES[p.line].name].join(" ").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().includes(q);
}

export function renderGrid() {
  const grid = $("#grid");
  const cats = currentCat === "todos" ? Object.keys(CATEGORIES) : [currentCat];
  let i = 0, total = 0;
  const html = cats.map((c) => {
    const items = PRODUCTS.filter((p) => p.cat === c && matches(p));
    total += items.length;
    if (!items.length) return "";
    const line = LINES[CATEGORIES[c].line];
    return `<div class="group-title theme-${line.theme}"><div><span class="line-pill">${line.name}</span><h3>${CATEGORIES[c].name}</h3></div><p>${CATEGORIES[c].sub}</p></div>` + items.map((p) => cardHTML(p, i++ % 8)).join("");
  }).join("");
  grid.innerHTML = total ? html : `<div class="no-results"><p>No encontramos productos para “${esc(query)}”.</p><button class="btn btn-ghost" id="clearSearch" type="button">Ver todo el catálogo</button></div>`;
  $("#clearSearch")?.addEventListener("click", () => { $("#search").value = ""; query = ""; renderGrid(); });
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.08 });
  $$(".card, .group-title", grid).forEach((el) => io.observe(el));
}

export function renderFeatured() {
  const box = $("#featured");
  if (!box) return;
  box.innerHTML = PRODUCTS.filter((p) => p.featured).map((p, i) => cardHTML(p, i)).join("");
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.08 });
  $$(".card", box).forEach((el) => io.observe(el));
}

export function refreshThumbs() {
  $$(".card").forEach((card) => {
    const p = byId[card.dataset.id];
    const art = card.querySelector(".art");
    if (art && imgFor(p) && !art.querySelector("img")) art.outerHTML = artHTML(p);
  });
  $$("[data-thumb]").forEach((img) => { const p = byId[img.dataset.thumb]; if (p && imgFor(p)) img.src = imgFor(p); });
  renderCart();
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

function addToCart(id, btn, silent) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  if (!silent) toast(`${byId[id].name} agregado a la bolsa`);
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
  const total = cartTotal();
  $("#cartTotal").textContent = money(total);
  const box = $("#cartItems");
  const entries = Object.entries(cart);
  box.innerHTML = entries.length ? entries.map(([id, q]) => {
    const p = byId[id];
    return `<div class="cart-line">
      <div class="line-art theme-${p.theme}">${artHTML(p)}</div>
      <div>
        <h5>${p.name}</h5><small>${money(p.price)}</small>
        <div class="qty"><button data-dec="${id}" aria-label="Quitar uno">−</button><span>${q}</span><button data-inc="${id}" aria-label="Agregar uno">+</button></div>
      </div>
      <span class="line-total">${money(p.price * q)}</span>
    </div>`;
  }).join("") : `<div class="empty"><img src="assets/logo.svg" alt="" width="84"/><p>Tu bolsa está vacía.</p><small>Explora la tienda y encuentra tu hongo.</small></div>`;
  $("#checkout").disabled = !entries.length;

  // barra de envío gratis (opcional)
  const fs = $("#freeShip");
  const goal = CONFIG.FREE_SHIPPING_FROM;
  if (fs) {
    fs.hidden = !(goal > 0 && entries.length);
    if (goal > 0) {
      const left = Math.max(0, goal - total);
      fs.querySelector("span").textContent = left > 0 ? `Te faltan ${money(left)} para envío gratis` : "¡Tienes envío gratis!";
      fs.querySelector("i").style.transform = `scaleX(${Math.min(1, total / goal)})`;
    }
  }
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

/* ---------------- Modal con vista 3D ---------------- */
let modalId = null, lastFocus = null, stopLive = null;
function openModal(id) {
  const p = byId[id];
  modalId = id; lastFocus = document.activeElement;
  const art = $("#mArt");
  art.className = `modal-art theme-${p.theme}`;
  $("#modal .modal").className = `modal theme-${p.theme}`;
  art.innerHTML = "";
  $("#mLine").textContent = `${LINES[p.line].name} · ${CATEGORIES[p.cat].name}`;
  $("#mTitle").textContent = p.name;
  $("#mSci").textContent = p.sci;
  $("#mDesc").textContent = p.desc;
  $("#mSpecs").innerHTML = p.specs.map((s) => `<li>${esc(s)}</li>`).join("");
  $("#mPrice").textContent = money(p.price);
  $("#modal").hidden = false;
  requestAnimationFrame(() => {
    $("#modal").classList.add("on");
    // foto real si existe; si no, modelo 3D que se puede girar
    if (p.img || !hooks.live) art.innerHTML = artHTML(p) + "";
    else { stopLive = hooks.live(p, art); art.insertAdjacentHTML("beforeend", `<span class="drag-hint">Arrastra para girar</span>`); }
  });
  hooks.lock();
  $("#modalClose").focus({ preventScroll: true });
}
function closeModal() {
  $("#modal").classList.remove("on");
  hooks.unlock();
  setTimeout(() => { stopLive?.(); stopLive = null; if (!$("#modal").classList.contains("on")) $("#modal").hidden = true; }, 220);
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
  $("#mBuy").addEventListener("click", () => { addToCart(modalId, null, true); closeModal(); setTimeout(openCart, 260); });
  let t;
  $("#search").addEventListener("input", (e) => { clearTimeout(t); t = setTimeout(() => { query = e.target.value.trim(); renderGrid(); }, 140); });
  addEventListener("resize", moveIndicator);
  renderGrid();
  renderFeatured();
  renderCart();
  requestAnimationFrame(moveIndicator);
  document.fonts?.ready.then(moveIndicator);
}
