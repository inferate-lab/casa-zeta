/* ============ Casa Zeta — lógica de tienda ============ */

/* ----------------------------------------------------------
 * CONFIGURACIÓN — edita aquí
 * WHATSAPP: número con indicativo de país, solo dígitos (ej. "573001234567")
 *           o un enlace completo de WhatsApp (https://wa.me/... o https://api.whatsapp.com/...).
 * ---------------------------------------------------------- */
const CONFIG = {
  WHATSAPP: "", // ← pega aquí el número o enlace de WhatsApp
  CURRENCY: "COP",
  LOCALE: "es-CO",
};

/* Catálogo: edita nombres, descripciones y precios libremente */
const CATEGORIES = {
  kits: { name: "Kits de autocultivo", sub: "Todo lo necesario para cosechar en casa." },
  cepas: { name: "Cepas mágicas", sub: "Psilocybe cubensis deshidratados, empacados al vacío." },
  microdosis: { name: "Microdosis", sub: "Formatos prácticos para tu ritual." },
  medicinales: { name: "Medicinales", sub: "Hongos funcionales para el bienestar." },
  comestibles: { name: "Comestibles", sub: "Gourmet, frescos y llenos de sabor." },
};

const PRODUCTS = [
  // Kits
  { id: "kit-s", cat: "kits", name: "Kit Pequeño", tag: "Inicio", price: 120000, art: "kit", hue: [280, 190],
    desc: "Ideal para tu primera experiencia de cultivo. Compacto y fácil.",
    specs: ["1 bloque de sustrato", "Bolsa de fructificación", "Guía paso a paso"] },
  { id: "kit-m", cat: "kits", name: "Kit Mediano", tag: "Popular", price: 190000, art: "kit", hue: [310, 170],
    desc: "Más sustrato, más cosechas. El equilibrio perfecto.",
    specs: ["2 bloques de sustrato", "Cámara de humedad", "Atomizador", "Asesoría por WhatsApp"] },
  { id: "kit-l", cat: "kits", name: "Kit Grande", tag: "Pro", price: 280000, art: "kit", hue: [330, 150],
    desc: "Para cultivadores que van en serio. Varias oleadas de cosecha.",
    specs: ["4 bloques de sustrato", "Monotub ventilado", "Higrómetro", "Asesoría prioritaria"] },

  // Cepas deshidratadas
  { id: "hillbilly", cat: "cepas", name: "Hillbilly", tag: "Cepa", price: 60000, art: "cap", hue: [35, 20],
    desc: "Cepa robusta y resistente, de crecimiento rápido y sombreros dorados.",
    specs: ["P. cubensis", "Deshidratado", "Empaque al vacío"] },
  { id: "enigma", cat: "cepas", name: "Enigma", tag: "Rara", price: 75000, art: "enigma", hue: [200, 260],
    desc: "Mutación única que crece en formas de coral cerebral. Una pieza de colección.",
    specs: ["P. cubensis", "Mutación sin velo", "Deshidratado"] },
  { id: "albino", cat: "cepas", name: "Albino", tag: "Cepa", price: 70000, art: "cap", hue: [190, 210], pale: true,
    desc: "De tonos blancos casi translúcidos. Elegante, poco común y muy buscada.",
    specs: ["P. cubensis", "Leucístico", "Deshidratado"] },
  { id: "blue-vuitton", cat: "cepas", name: "Blue Vuitton", tag: "Premium", price: 80000, art: "cap", hue: [210, 250],
    desc: "Cepa de colección con destellos azulados y una presencia inconfundible.",
    specs: ["P. cubensis", "Edición premium", "Deshidratado"] },
  { id: "nutcracker", cat: "cepas", name: "Nutcracker", tag: "Cepa", price: 65000, art: "cap", hue: [20, 0],
    desc: "Sombreros grandes y carnosos de tono caramelo. Gran rendimiento.",
    specs: ["P. cubensis", "Fructificación densa", "Deshidratado"] },
  { id: "golden-teacher", cat: "cepas", name: "Golden Teacher", tag: "Clásico", price: 60000, art: "cap", hue: [45, 30],
    desc: "La leyenda: sombreros dorados y una reputación de maestra sabia.",
    specs: ["P. cubensis", "Cepa clásica", "Deshidratado"] },

  // Microdosis
  { id: "caps-micro", cat: "microdosis", name: "Cápsulas de microdosis", tag: "Ritual", price: 85000, art: "caps", hue: [280, 320],
    desc: "Cápsulas vegetales de dosificación uniforme, prácticas y discretas.",
    specs: ["Cápsula vegetal", "Frasco sellado", "Lote trazable"] },
  { id: "choco", cat: "microdosis", name: "Chocolates de hongos", tag: "Gourmet", price: 45000, art: "choco", hue: [20, 330],
    desc: "Cacao colombiano con hongos, porcionado en onzas. Sabor y ritual en uno.",
    specs: ["Cacao 70%", "Barra porcionada", "Empaque térmico"] },

  // Medicinales
  { id: "melena-polvo", cat: "medicinales", name: "Melena de León pulverizada", tag: "Funcional", price: 70000, art: "lion", hue: [50, 40], pale: true,
    desc: "Polvo fino de Hericium erinaceus para café, batidos o comidas. Aliado de la concentración.",
    specs: ["Hericium erinaceus", "Polvo fino", "100 g"] },
  { id: "melena-fruto", cat: "medicinales", name: "Melena de León fruto entero", tag: "Funcional", price: 55000, art: "lion", hue: [45, 30], pale: true,
    desc: "El cuerpo fructífero completo, deshidratado. Para infusiones o cocina.",
    specs: ["Hericium erinaceus", "Fruto entero", "Deshidratado"] },
  { id: "melena-caps", cat: "medicinales", name: "Cápsulas de Melena de León", tag: "Diario", price: 80000, art: "caps", hue: [45, 180],
    desc: "Extracto en cápsulas para un consumo práctico todos los días.",
    specs: ["Cápsula vegetal", "60 unidades", "Sin aditivos"] },

  // Comestibles
  { id: "orellanas", cat: "comestibles", name: "Orellanas", tag: "Fresco", price: 25000, art: "oyster", hue: [180, 210], pale: true,
    desc: "Pleurotus ostreatus frescas, de textura suave y sabor delicado. Cultivo propio.",
    specs: ["Pleurotus ostreatus", "500 g", "Cosecha de la semana"] },
];

/* ---------------- Ilustraciones SVG generativas ---------------- */
const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;

function bgFor(p) {
  const [a, b] = p.hue;
  return `radial-gradient(circle at 30% 25%, ${hsl(a, 90, 55)}55, transparent 60%), radial-gradient(circle at 75% 80%, ${hsl(b, 95, 55)}55, transparent 55%), linear-gradient(160deg, #1a0e33, #0b0518)`;
}

function art(p) {
  const [a, b] = p.hue;
  const id = "g" + p.id.replace(/[^a-z0-9]/gi, "");
  const capA = p.pale ? hsl(a, 60, 88) : hsl(a, 85, 58);
  const capB = p.pale ? hsl(b, 70, 72) : hsl(b, 90, 45);
  const defs = `<defs>
    <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${capA}"/><stop offset="1" stop-color="${capB}"/></linearGradient>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf7ff"/><stop offset="1" stop-color="${hsl(b, 60, 78)}"/></linearGradient>
    <radialGradient id="${id}g"><stop offset="0" stop-color="${hsl(a, 100, 70)}" stop-opacity=".7"/><stop offset="1" stop-color="${hsl(a, 100, 70)}" stop-opacity="0"/></radialGradient>
  </defs>`;
  const glow = `<circle cx="100" cy="100" r="92" fill="url(#${id}g)"/>`;
  let body = "";

  switch (p.art) {
    case "cap":
      body = `
        <path d="M84 104c-2 26-6 46-12 64h56c-6-18-10-38-12-64" fill="url(#${id}s)"/>
        <path d="M84 120c8 3 24 3 32 0" stroke="${hsl(b, 40, 65)}" stroke-width="2" fill="none" opacity=".6"/>
        <path d="M28 104c0-38 32-66 72-66s72 28 72 66c0 5-4 8-9 7-20-3-41-4-63-4s-43 1-63 4c-5 1-9-2-9-7Z" fill="url(#${id}c)"/>
        <ellipse cx="78" cy="62" rx="18" ry="8" fill="#fff" opacity=".28" transform="rotate(-20 78 62)"/>
        <circle cx="62" cy="80" r="5" fill="#fff" opacity=".55"/><circle cx="122" cy="64" r="4" fill="#fff" opacity=".5"/><circle cx="144" cy="88" r="3" fill="#fff" opacity=".45"/>`;
      break;
    case "enigma":
      body = `
        <path d="M86 120c-2 20-5 34-10 48h48c-5-14-8-28-10-48" fill="url(#${id}s)"/>
        ${[[70,92,26],[104,74,30],[136,96,24],[92,108,22],[122,112,20],[58,114,16],[148,118,14]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}c)"/><path d="M${x-r*.6} ${y} q${r*.3} -${r*.5} ${r*.6} 0 t${r*.6} 0" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>`).join("")}`;
      break;
    case "lion":
      body = `
        <ellipse cx="100" cy="104" rx="62" ry="54" fill="url(#${id}c)"/>
        ${Array.from({ length: 22 }, (_, i) => { const x = 46 + i * 5; const len = 26 + ((i * 37) % 22); return `<path d="M${x} ${128} q${(i % 2 ? 3 : -3)} ${len / 2} ${(i % 3) - 1} ${len}" stroke="${capA}" stroke-width="4" stroke-linecap="round" fill="none"/>`; }).join("")}
        <ellipse cx="82" cy="80" rx="20" ry="9" fill="#fff" opacity=".35"/>`;
      break;
    case "oyster":
      body = `
        ${[[100,90,1],[70,112,.8],[132,116,.75]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 10c0-30 22-48 50-48s50 18 50 48c0 6-10 6-20 2-10 6-50 6-60 0-10 4-20 4-20-2Z" fill="url(#${id}c)"/>${[-30,-15,0,15,30].map(o=>`<path d="M0 6 L${o} -32" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/>`).join("")}<path d="M-6 8 q6 30 0 44 h12 q-6 -14 0 -44" fill="url(#${id}s)"/></g>`).join("")}`;
      break;
    case "kit":
      body = `
        <path d="M44 92 L100 120 L156 92 L156 158 L100 186 L44 158Z" fill="${hsl(a, 50, 22)}" stroke="${hsl(a, 90, 65)}" stroke-width="2"/>
        <path d="M44 92 L100 64 L156 92 L100 120Z" fill="${hsl(a, 60, 32)}" stroke="${hsl(a, 90, 65)}" stroke-width="2"/>
        <path d="M100 120 V186" stroke="${hsl(a, 90, 65)}" stroke-width="2"/>
        <path d="M58 138 L86 152" stroke="${hsl(b, 90, 65)}" stroke-width="3" stroke-linecap="round"/>
        ${[[78,74,.55],[104,60,.7],[128,76,.5]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0c-1 14-3 24-6 34h24c-3-10-5-20-6-34" fill="url(#${id}s)"/><path d="M-30 2c0-20 14-34 30-34s30 14 30 34c0 3-2 4-4 4-8-2-17-2-26-2s-18 0-26 2c-2 0-4-1-4-4Z" fill="url(#${id}c)"/></g>`).join("")}`;
      break;
    case "caps":
      body = `
        <rect x="62" y="56" width="76" height="118" rx="18" fill="${hsl(a, 40, 18)}" stroke="${hsl(a, 90, 65)}" stroke-width="2"/>
        <rect x="58" y="44" width="84" height="22" rx="8" fill="url(#${id}c)"/>
        <rect x="74" y="96" width="52" height="40" rx="8" fill="#fff" opacity=".1"/>
        ${[[86,150,-30],[112,154,20],[98,134,60]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-16" y="-7" width="32" height="14" rx="7" fill="url(#${id}s)"/><rect x="-16" y="-7" width="16" height="14" rx="7" fill="url(#${id}c)"/></g>`).join("")}`;
      break;
    case "choco":
      body = `
        <g transform="rotate(-12 100 110)">
          <rect x="44" y="60" width="112" height="100" rx="10" fill="#3b1d12"/>
          ${[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${52+c*26}" y="${68+r*30}" width="22" height="26" rx="4" fill="#5a2d1b" stroke="#7a4128" stroke-width="1"/>`).join("")).join("")}
          <path d="M44 120 L156 120 L156 160 L44 160Z" fill="url(#${id}c)" opacity=".95"/>
          <text x="100" y="146" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="16" fill="#0b0418">ZETA</text>
        </g>`;
      break;
  }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${glow}${body}</svg>`;
}

/* ---------------- Utilidades ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (n) => new Intl.NumberFormat(CONFIG.LOCALE, { style: "currency", currency: CONFIG.CURRENCY, maximumFractionDigits: 0 }).format(n);
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 2200);
}

/* ---------------- Render de catálogo ---------------- */
let currentCat = "todos";

function cardHTML(p) {
  return `<article class="card" data-id="${p.id}">
    <span class="tag">${p.tag}</span>
    <div class="card-art" style="background:${bgFor(p)}" data-open="${p.id}" role="button" tabindex="0" aria-label="Ver detalle de ${p.name}">${art(p)}</div>
    <h4>${p.name}</h4>
    <p class="desc">${p.desc}</p>
    <div class="card-foot">
      <span class="price">${money(p.price)}</span>
      <button class="add" data-add="${p.id}" aria-label="Agregar ${p.name} a la bolsa">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>Agregar</span>
      </button>
    </div>
  </article>`;
}

function renderGrid() {
  const grid = $("#grid");
  const cats = currentCat === "todos" ? Object.keys(CATEGORIES) : [currentCat];
  grid.innerHTML = cats.map((c) => {
    const items = PRODUCTS.filter((p) => p.cat === c);
    return `<div class="group-title"><h3>${CATEGORIES[c].name}</h3><p>${CATEGORIES[c].sub}</p></div>` + items.map(cardHTML).join("");
  }).join("");
  // Entrada escalonada (stagger no uniforme, sin bloquear interacción)
  const cards = $$(".card", grid);
  requestAnimationFrame(() => cards.forEach((el, i) => setTimeout(() => el.classList.add("in"), Math.min(i, 10) * 45 + (i % 3) * 10)));
}

function moveIndicator() {
  const active = $('.chip[aria-selected="true"]');
  const ind = $("#chipIndicator");
  if (!active) return;
  ind.style.width = active.offsetWidth + "px";
  ind.style.transform = `translateX(${active.offsetLeft}px)`;
}

function setCat(cat, scroll) {
  currentCat = cat;
  $$(".chip").forEach((c) => c.setAttribute("aria-selected", String(c.dataset.cat === cat)));
  moveIndicator();
  renderGrid();
  const active = $('.chip[aria-selected="true"]');
  active?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  if (scroll) $("#tienda").scrollIntoView({ behavior: "smooth" });
}

/* ---------------- Carrito ---------------- */
let cart = store.get("cz-cart", {}); // { id: qty }
Object.keys(cart).forEach((id) => { if (!byId[id]) delete cart[id]; });

const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(cart).reduce((s, [id, q]) => s + byId[id].price * q, 0);

function saveCart() {
  store.set("cz-cart", cart);
  renderCart();
}

function addToCart(id, btn) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  toast(`${byId[id].name} agregado a la bolsa`);
  if (btn) {
    const label = btn.querySelector("span");
    btn.classList.add("done");
    if (label) label.textContent = "Agregado";
    setTimeout(() => { btn.classList.remove("done"); if (label) label.textContent = "Agregar"; }, 1300);
  }
}

function setQty(id, q) {
  if (q <= 0) delete cart[id]; else cart[id] = q;
  saveCart();
}

function renderCart() {
  const n = cartCount();
  const badge = $("#cartCount");
  badge.textContent = n;
  badge.classList.toggle("on", n > 0);
  $("#cartTotal").textContent = money(cartTotal());
  const box = $("#cartItems");
  const entries = Object.entries(cart);
  if (!entries.length) {
    box.innerHTML = `<div class="empty"><img src="assets/logo.svg" alt="" width="90" style="margin:0 auto 16px;opacity:.8"/><p>Tu bolsa está vacía.</p><p style="font-size:13px;margin-top:4px">Explora la tienda y encuentra tu hongo.</p></div>`;
  } else {
    box.innerHTML = entries.map(([id, q]) => {
      const p = byId[id];
      return `<div class="line">
        <div class="line-art" style="background:${bgFor(p)}">${art(p)}</div>
        <div>
          <h5>${p.name}</h5><small>${money(p.price)}</small>
          <div class="qty">
            <button data-dec="${id}" aria-label="Quitar uno">−</button><span>${q}</span><button data-inc="${id}" aria-label="Agregar uno">+</button>
          </div>
        </div>
        <span class="line-total">${money(p.price * q)}</span>
      </div>`;
    }).join("");
  }
  $("#checkout").disabled = !entries.length;
  $("#checkout").style.opacity = entries.length ? 1 : 0.5;
}

function openCart() {
  $("#overlay").hidden = false;
  requestAnimationFrame(() => { $("#overlay").classList.add("on"); $("#drawer").classList.add("on"); });
  $("#drawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  setTimeout(() => $("#cartClose").focus({ preventScroll: true }), 50);
}
function closeCart() {
  $("#overlay").classList.remove("on");
  $("#drawer").classList.remove("on");
  $("#drawer").setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
  setTimeout(() => { if (!$("#overlay").classList.contains("on")) $("#overlay").hidden = true; }, 300);
}

function whatsappURL(text) {
  const raw = (CONFIG.WHATSAPP || "").trim();
  if (!raw) return null;
  const enc = encodeURIComponent(text);
  if (/^https?:\/\//i.test(raw)) {
    const u = new URL(raw);
    u.searchParams.set("text", text);
    return u.toString();
  }
  return `https://wa.me/${raw.replace(/\D/g, "")}?text=${enc}`;
}

function checkout() {
  const entries = Object.entries(cart);
  if (!entries.length) return toast("Tu bolsa está vacía");
  const name = $("#custName").value.trim();
  const city = $("#custCity").value.trim();
  const lines = entries.map(([id, q]) => `• ${q} × ${byId[id].name} — ${money(byId[id].price * q)}`);
  const msg = [
    "¡Hola Casa Zeta! 🍄 Quiero hacer este pedido:",
    "",
    ...lines,
    "",
    `*Total: ${money(cartTotal())}*`,
    name ? `Nombre: ${name}` : null,
    city ? `Ciudad: ${city}` : null,
  ].filter((l) => l !== null).join("\n");
  const url = whatsappURL(msg);
  if (!url) {
    toast("Falta configurar el WhatsApp de la tienda");
    console.warn("[Casa Zeta] Define CONFIG.WHATSAPP en app.js");
    return;
  }
  window.open(url, "_blank", "noopener");
}

/* ---------------- Modal de producto ---------------- */
let modalId = null;
let lastFocus = null;
function openModal(id) {
  const p = byId[id];
  modalId = id;
  lastFocus = document.activeElement;
  $("#mArt").style.background = bgFor(p);
  $("#mArt").innerHTML = art(p);
  $("#mCat").textContent = CATEGORIES[p.cat].name;
  $("#mTitle").textContent = p.name;
  $("#mDesc").textContent = p.desc;
  $("#mSpecs").innerHTML = p.specs.map((s) => `<li>${s}</li>`).join("");
  $("#mPrice").textContent = money(p.price);
  const wrap = $("#modal");
  wrap.hidden = false;
  requestAnimationFrame(() => wrap.classList.add("on"));
  document.body.classList.add("locked");
  $("#modalClose").focus({ preventScroll: true });
}
function closeModal() {
  const wrap = $("#modal");
  wrap.classList.remove("on");
  document.body.classList.remove("locked");
  setTimeout(() => { if (!wrap.classList.contains("on")) wrap.hidden = true; }, 200);
  lastFocus?.focus?.({ preventScroll: true });
}

/* ---------------- Eventos ---------------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-open],[data-goto],[data-jump]");
  if (!t) return;
  if (t.dataset.add) addToCart(t.dataset.add, t);
  else if (t.dataset.inc) setQty(t.dataset.inc, (cart[t.dataset.inc] || 0) + 1);
  else if (t.dataset.dec) setQty(t.dataset.dec, (cart[t.dataset.dec] || 0) - 1);
  else if (t.dataset.open) openModal(t.dataset.open);
  else if (t.dataset.goto) setCat(t.dataset.goto, true);
  else if (t.dataset.jump) { e.preventDefault(); setCat(t.dataset.jump, true); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (!$("#modal").hidden) closeModal(); else if ($("#drawer").classList.contains("on")) closeCart(); }
  if ((e.key === "Enter" || e.key === " ") && e.target.dataset?.open) { e.preventDefault(); openModal(e.target.dataset.open); }
});

$$(".chip").forEach((c) => c.addEventListener("click", () => setCat(c.dataset.cat)));
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
$("#checkout").addEventListener("click", checkout);
$("#clearCart").addEventListener("click", () => { cart = {}; saveCart(); });
$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
$("#mAdd").addEventListener("click", () => { addToCart(modalId); closeModal(); });
window.addEventListener("resize", moveIndicator);

const nav = $("#nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 8), { passive: true });

/* Revelado al hacer scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 60}ms`; io.observe(el); });

/* Verificación de edad */
if (!store.get("cz-age", false)) {
  $("#age").hidden = false;
  document.body.classList.add("locked");
}
$("#ageYes").addEventListener("click", () => {
  store.set("cz-age", true);
  $("#age").hidden = true;
  document.body.classList.remove("locked");
});

/* Inicio */
$("#year").textContent = new Date().getFullYear();
renderGrid();
renderCart();
requestAnimationFrame(moveIndicator);
if (document.fonts) document.fonts.ready.then(moveIndicator);
