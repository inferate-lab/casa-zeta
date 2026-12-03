/* ============ Casa Zeta — tienda, carrito y WhatsApp ============ */

/* ----------------------------------------------------------
 * CONFIGURACIÓN — edita aquí
 * ---------------------------------------------------------- */
export const CONFIG = {
  // Número con indicativo (ej. "573001234567") o enlace https://wa.me/...
  WHATSAPP: "573134123449",
  CURRENCY: "COP",
  LOCALE: "es-CO",
  // Mensajes de la barra superior (puedes cambiarlos o agregar más)
  PROMO: ["Pide fácil por WhatsApp", "Asesoría personalizada en cada compra", "Empaque discreto y sellado"],
  // Envío gratis desde este valor (0 = no mostrar la barra de envío gratis)
  FREE_SHIPPING_FROM: 0,
};

/* Fotos reales: propias, Wikimedia Commons y Unsplash (licencias libres, con crédito) */
const OWN = (src) => ({ src, credit: "Foto Casa Zeta", own: true });
const WM = (file, author, lic) => {
  const base = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replace(/ /g, "_"))}`;
  return { src: `${base}?width=1400`, thumb: `${base}?width=800`, credit: `Foto: ${author} · ${lic} · Wikimedia Commons` };
};
const US = (id, author) => ({ src: `https://images.unsplash.com/${id}?fm=jpg&q=75&w=1400&auto=format&fit=crop`, thumb: `https://images.unsplash.com/${id}?fm=jpg&q=72&w=800&h=800&auto=format&fit=crop`, credit: `Foto: ${author} · Unsplash` });
const REN = (src) => ({ src, thumb: src, credit: "Render 3D Casa Zeta", render: true });
const AI = (src) => ({ src, thumb: src, credit: "Imagen ilustrativa de producto", ai: true });
const PH = {
  frascos: OWN("assets/products/cultivo-frascos.jpg"),
  albino: OWN("assets/products/albino-real.jpg"),
  gt1: WM("Golden teacher kookoskuidussa.jpg", "Mädi", "CC BY-SA 3.0"),
  gt2: WM("Golden teacher kookoskuidussa 3.jpg", "Mädi", "CC BY-SA 3.0"),
  gtPins: WM("Golden teacher pinnejä.jpg", "Mädi", "CC BY-SA 3.0"),
  portrait: WM("Pcubensis portrait.jpg", "CostaPPPR / Natr", "CC BY-SA 3.0"),
  growbox: WM("Growbox-cubensis.jpg", "LordToran", "Dominio público"),
  thai: WM("Psilocybe Cubensis Thai.jpg", "Dr. Brainfish", "CC BY-SA 2.0"),
  indoor: WM("Psilocybe cubensis-indoor.jpg", "Ilkka S. Itäheima", "Atribución"),
  cluster: WM("Golden teacher kookoskuidussa888.jpg", "Commons", "CC BY-SA 2.5"),
  mane2: WM("Hericium_erinaceus_111154015.jpg", "mfeaver", "CC BY 4.0"),
  oyster: WM("Pleurotus_ostreatus_109117645.jpg", "Ken Kneidel", "CC0"),
  aiMicro: AI("https://cdn.gamma.app/baz1lm6sots7hpo/design-anything/PiJ4PspNup0TRvXsI3SXI/mhAWcWq0eP9d7lvTgxK-f.jpg"),
  aiMane: AI("https://cdn.gamma.app/baz1lm6sots7hpo/design-anything/x722X6Wi8vq8zQPqY5tvi/D3msLuRCGSTLYWcII5AEw.jpg"),
  powder: US("photo-1538717207780-8fe1a3ca2516", "Graham Holtshausen"),
  bottle: US("photo-1763668177859-0ed5669a795e", "NutraSeller Manufacturing"),
  choco: US("photo-1622484212850-eb596d769edc", "Nature Zen"),
  honey: US("photo-1573697610008-4c72b4e9508f", "Alexander Mils"),
  syringe: US("photo-1746017090180-ebb14a589639", "Mina Rad"),
  arvi: WM("Bosque Parque Arví.JPG", "Paco Godoy", "CC BY-SA 3.0"),
  quitasolCamino: WM("Camino piedra Quitasol.jpg", "Elizabeth Cadavid Murcia", "CC BY-SA 4.0"),
  quitasol: WM("Cerro Quitasol-Bello.JPG", "SajoR", "CC BY-SA 2.5"),
  trip1: US("photo-1546638725-a6252449c6cb", "Andres F. Uran"),
};
export { PH };

/* Líneas de marca: cada una con su propia identidad visual */
export const LINES = {
  mistica: { name: "Línea Mística", tagline: "Cepas, microdosis y chocolates", theme: "magic" },
  bienestar: { name: "Línea Bienestar", tagline: "Hongos medicinales y funcionales", theme: "medicinal" },
  gourmet: { name: "Línea Gourmet", tagline: "Hongos comestibles frescos", theme: "gourmet" },
  cultivo: { name: "Línea Cultivo", tagline: "Kits para cosechar en casa", theme: "cultivo" },
  experiencias: { name: "Salidas Zeta", tagline: "Salidas agroecológicas cerca de Medellín", theme: "nature" },
};

export const CATEGORIES = {
  cepas: { name: "Cepas", line: "mistica", sub: "Psilocybe cubensis deshidratados, empacados al vacío. Venta solo para mayores de edad." },
  microdosis: { name: "Microdosis", line: "mistica", sub: "Cápsulas y chocolates para tu ritual." },
  medicinales: { name: "Medicinales", line: "bienestar", sub: "Hongos funcionales para tu bienestar diario." },
  comestibles: { name: "Comestibles", line: "gourmet", sub: "Gourmet, frescos y llenos de sabor." },
  kits: { name: "Kits de autocultivo", line: "cultivo", sub: "Todo lo necesario para cosechar en casa." },
  experiencias: { name: "Salidas agroecológicas", line: "experiencias", sub: "Cada mes, un recorrido nuevo en la naturaleza." },
};

/*
 * Catálogo. Para usar FOTOS REALES de tus productos, guarda la imagen en
 * assets/products/ y escribe la ruta en `img` (ej. img: "assets/products/golden-teacher.jpg").
 * Si `img` está vacío, la web genera un render 3D realista del producto.
 */
export const PRODUCTS = [
  { id: "kit-s", cat: "kits", name: "Kit Pequeño", tag: "Inicio", price: 65000, img: "", photos: [OWN("assets/products/z-enigma-tarro.webp"), OWN("assets/products/z-tarro-bolsa.webp")], thumb: { seed: 1, rot: 0.5 },
    sci: "Psilocybe cubensis", desc: "Kit de autocultivo pequeño con sustrato colonizado de Psilocybe cubensis, conocido como la forma más sencilla de ver crecer tu primer hongo en casa.",
    specs: ["1 bloque de sustrato", "Bolsa de fructificación", "Guía paso a paso"] },
  { id: "kit-m", cat: "kits", name: "Kit Mediano", tag: "Destacado", featured: true, price: 120000, img: "", photos: [OWN("assets/products/z-bolsa-sustrato.webp")], thumb: { seed: 2, rot: 0.45 },
    sci: "Psilocybe cubensis", desc: "Kit de autocultivo mediano de Psilocybe cubensis, conocido por dar varias oleadas de cosecha con el equilibrio justo entre espacio y rendimiento.",
    specs: ["2 bloques de sustrato", "Cámara de humedad", "Atomizador", "Asesoría por WhatsApp"] },
  { id: "kit-l", cat: "kits", name: "Kit Grande", tag: "Pro", price: 250000, img: "", photos: [OWN("assets/products/z-bolsa-grano.webp"), PH.growbox], thumb: { seed: 3, rot: 0.4 },
    sci: "Psilocybe cubensis", desc: "Kit de autocultivo grande de Psilocybe cubensis, pensado para cultivadores con experiencia que buscan cosechas abundantes y continuas.",
    specs: ["4 bloques de sustrato", "Monotub ventilado", "Higrómetro", "Asesoría prioritaria"] },
  { id: "kit-esporas", cat: "kits", name: "Kit de esporas para autocultivo", tag: "Nuevo", price: 55000, img: "", photos: [OWN("assets/products/z-jeringa.webp"), OWN("assets/products/z-agar.webp")], thumb: { seed: 16, rot: 0.2, zoom: 1.4, lift: 0.6 },
    sci: "Psilocybe cubensis", desc: "Kit de esporas de Psilocybe cubensis, conocido por ser el punto de partida del cultivo desde cero: incluye jeringa de 10 ml con esporas en solución estéril, placa de Petri con agar nutritivo para germinar y verificar la pureza, y toallitas con alcohol para trabajar en condiciones asépticas.",
    specs: ["Jeringa con esporas", "Aguja estéril", "Toallitas con alcohol", "Guía de inoculación"] },

  { id: "golden-teacher", cat: "cepas", name: "Golden Teacher", tag: "Destacado", featured: true, price: 13000, unit: "g seco", img: "", photos: [OWN("assets/products/z-cosecha-guante.webp"), PH.gt1, PH.gt2], thumb: { seed: 9, rot: 0.3 },
    sci: "Psilocybe cubensis", desc: "Cepa Golden Teacher, conocida por sus sombreros de tono dorado a caramelo y por ser una de las variedades más populares y estables. Circula al menos desde los años 80 y su origen exacto se desconoce. Científicamente se le conoce como Psilocybe cubensis, variedad Golden Teacher.", specs: ["P. cubensis", "Cepa clásica", "Deshidratado"] },
  { id: "hillbilly", cat: "cepas", name: "Hillbilly", tag: "Cepa", price: 14000, unit: "g seco", img: "", photos: [OWN("assets/products/z-cosecha-bandeja.webp"), PH.portrait, PH.growbox], thumb: { seed: 4, rot: 0.8 },
    sci: "Psilocybe cubensis", desc: "Cepa Hillbilly, recolectada en Arkansas (EE. UU.) a finales de los 90, conocida por su resistencia a la contaminación, su colonización rápida y sus sombreros grandes sobre tallos cortos y gruesos. Científicamente se le conoce como Psilocybe cubensis, variedad Hillbilly.", specs: ["P. cubensis", "Deshidratado", "Empaque al vacío"] },
  { id: "enigma", cat: "cepas", name: "Enigma", tag: "Rara", price: 25000, unit: "g seco", img: "", photos: [OWN("assets/products/z-enigma.webp"), OWN("assets/products/z-enigma-tarro.webp")], thumb: { seed: 5, rot: 0.2, zoom: 1.08 },
    sci: "Psilocybe cubensis", desc: "Cepa Enigma, conocida por ser una mutación de Tidal Wave (Penis Envy × B+) que no forma sombrero ni velo: crece en masas densas parecidas a un coral o un cerebro y casi no produce esporas, por lo que se propaga por clonación. Científicamente, Psilocybe cubensis, variedad Enigma.", specs: ["P. cubensis", "Mutación sin sombrero", "Deshidratado"] },
  { id: "albino", cat: "cepas", name: "Albino Blue Moon", tag: "Cepa", price: 15000, unit: "g seco", img: "", photos: [OWN("assets/products/z-cosecha-guante.webp"), PH.albino], thumb: { seed: 6, rot: 0.6 },
    sci: "Psilocybe cubensis", desc: "Cepa Albino Blue Moon, conocida por su color blanco casi translúcido. En realidad la mayoría de estas cepas son leucísticas (pierden pigmento, pero no del todo), no albinas verdaderas. Científicamente se le conoce como Psilocybe cubensis, variedad albina.", specs: ["P. cubensis", "Leucístico", "Deshidratado"] },
  { id: "blue-vuitton", cat: "cepas", name: "Bluey Vuitton", tag: "Premium", price: 16000, unit: "g seco", img: "", photos: [OWN("assets/products/z-cosecha-bandeja.webp"), PH.indoor, PH.portrait], thumb: { seed: 7, rot: 0.5 },
    sci: "Psilocybe cubensis", desc: "Cepa Bluey Vuitton, desarrollada por el cultivador Silly Cybin, conocida por su intenso azulado al manipularla y por sus tallos gruesos. Científicamente, Psilocybe cubensis, variedad Bluey Vuitton.", specs: ["P. cubensis", "Edición premium", "Deshidratado"] },
  { id: "nutcracker", cat: "cepas", name: "Nutcracker", tag: "Cepa", price: 15000, unit: "g seco", img: "", photos: [PH.thai, PH.gt2], thumb: { seed: 8, rot: 0.9 },
    sci: "Psilocybe cubensis", desc: "Cepa Nutcracker, una variedad relativamente nueva, conocida por sus sombreros con grietas y fisuras (de ahí su nombre, «cascanueces») y sus cuerpos fructíferos densos. Científicamente, Psilocybe cubensis, variedad Nutcracker.", specs: ["P. cubensis", "Fructificación densa", "Deshidratado"] },

  { id: "caps-micro", cat: "microdosis", name: "Cápsulas de microdosis", tag: "Ritual", price: 85000, img: "", photos: [PH.aiMicro, PH.bottle], thumb: { seed: 10, rot: 0.15 },
    sci: "Psilocybe cubensis", desc: "Cápsulas vegetales con hongo deshidratado y pulverizado, conocidas por ser la forma más práctica y discreta del ritual de microdosis. La psilocibina, el compuesto del hongo, se investiga hoy en ensayos clínicos para la depresión y otros tratamientos de salud mental.", specs: ["Cápsula vegetal", "Frasco sellado", "Lote trazable"],
    uses: ["Apoyo al estado de ánimo: la psilocibina se estudia en ensayos clínicos para la depresión resistente al tratamiento, con resultados positivos en fase 3", "También se investiga en ansiedad, adicciones y otros procesos terapéuticos", "Quienes hacen microdosis buscan sobre todo ánimo, enfoque y creatividad en el día a día", "La evidencia sobre microdosis específicamente aún es limitada: no reemplaza un tratamiento médico. Si tomas antidepresivos u otros medicamentos, consulta antes a un profesional"] },
  { id: "choco", cat: "microdosis", name: "Trufa de chocolate con hongos", tag: "Destacado", featured: true, price: 45000, img: "", photos: [REN("assets/products/render-choco.webp")], thumb: { seed: 11, rot: -0.45, zoom: 1.45, lift: 0.75 },
    sci: "Psilocybe cubensis + Theobroma cacao", desc: "Chocolate de cacao colombiano con hongo, conocido por unir sabor y ritual en una trufa individual. Elaborado con Psilocybe cubensis y cacao (Theobroma cacao).", specs: ["Cacao 70%", "Trufa individual", "Empaque térmico"] },
  { id: "choco-barra", cat: "microdosis", name: "Barra de chocolate con hongos", tag: "Para compartir", price: 80000, img: "", photos: [REN("assets/products/render-choco.webp")], thumb: { seed: 18, rot: -0.45, zoom: 1.45, lift: 0.75 },
    sci: "Psilocybe cubensis + Theobroma cacao", desc: "Barra de chocolate de cacao colombiano con hongo, conocida por ser la presentación porcionada para dosificar por onzas o compartir. Elaborada con Psilocybe cubensis y cacao (Theobroma cacao).", specs: ["Cacao 70%", "Barra porcionada", "Empaque térmico"] },
  { id: "miel", cat: "microdosis", name: "Miel de abeja con hongos", tag: "Nuevo", price: 50000, img: "", photos: [PH.honey], thumb: { seed: 17, rot: 0.25 },
    sci: "Psilocybe cubensis + miel de Apis mellifera", desc: "Miel de abeja pura infusionada con hongo, conocida por ser una forma suave y natural de llevar el ritual a tu día: en una cucharadita, sola, en infusiones o con frutas.",
    specs: ["Potencia: 2 g de hongo", "Miel 100% de abeja", "Frasco de vidrio"] },

  { id: "melena-polvo", cat: "medicinales", name: "Melena de León pulverizada", tag: "Destacado", featured: true, price: 70000, img: "", photos: [PH.aiMane, PH.powder], thumb: { seed: 12, rot: 0.1 },
    sci: "Hericium erinaceus", desc: "Melena de León pulverizada, conocida por su forma de cascada de espinas blancas y usada como apoyo para la memoria, la concentración y el sistema nervioso. Se estudia por sus erinacinas y hericenonas. Científicamente, Hericium erinaceus.", specs: ["Hericium erinaceus", "Polvo fino", "100 g"],
    uses: ["Memoria y concentración: estudios en adultos con deterioro cognitivo leve observaron mejoras en la función cognitiva", "Estado de ánimo: investigaciones pequeñas sugieren apoyo en ansiedad y depresión leves", "Sistema nervioso: sus erinacinas y hericenonas se estudian por estimular el factor de crecimiento nervioso (NGF)", "Salud digestiva: se asocia con una microbiota más rica en bacterias beneficiosas", "La evidencia es prometedora pero preliminar; algunas personas reportan molestias estomacales. No reemplaza el consejo de un profesional de la salud"] },
  { id: "melena-fruto", cat: "medicinales", name: "Melena de León fruto entero", tag: "Natural", price: 55000, img: "", photos: [OWN("assets/products/z-melena-seca.webp"), PH.mane2], thumb: { seed: 13, rot: 0.4 },
    sci: "Hericium erinaceus", desc: "Melena de León en fruto entero deshidratado, conocida en la tradición asiática como alimento y tónico para la mente y la digestión, ideal para infusiones o cocina. Científicamente se le conoce como Hericium erinaceus.", specs: ["Hericium erinaceus", "Fruto entero", "Deshidratado"],
    uses: ["Memoria y concentración: estudios en adultos con deterioro cognitivo leve observaron mejoras en la función cognitiva", "Estado de ánimo: investigaciones pequeñas sugieren apoyo en ansiedad y depresión leves", "Sistema nervioso: sus erinacinas y hericenonas se estudian por estimular el factor de crecimiento nervioso (NGF)", "Salud digestiva: se asocia con una microbiota más rica en bacterias beneficiosas", "La evidencia es prometedora pero preliminar; algunas personas reportan molestias estomacales. No reemplaza el consejo de un profesional de la salud"] },
  { id: "melena-caps", cat: "medicinales", name: "Microdosis de Melena de León", tag: "Diario", price: 50000, img: "", photos: [PH.bottle, PH.aiMane], thumb: { seed: 14, rot: 0.15 },
    sci: "Hericium erinaceus", desc: "Cápsulas de Melena de León, la forma más cómoda de incluir en tu rutina este hongo funcional, usado como apoyo para el enfoque, el ánimo y el sistema nervioso. Científicamente, Hericium erinaceus.", specs: ["Cápsula vegetal", "60 unidades", "Sin aditivos"],
    uses: ["Memoria y concentración: estudios en adultos con deterioro cognitivo leve observaron mejoras en la función cognitiva", "Estado de ánimo: investigaciones pequeñas sugieren apoyo en ansiedad y depresión leves", "Sistema nervioso: sus erinacinas y hericenonas se estudian por estimular el factor de crecimiento nervioso (NGF)", "Salud digestiva: se asocia con una microbiota más rica en bacterias beneficiosas", "La evidencia es prometedora pero preliminar; algunas personas reportan molestias estomacales. No reemplaza el consejo de un profesional de la salud"] },

  { id: "orellanas", cat: "comestibles", name: "Orellanas (1 kg)", tag: "Fresco", price: 26000, img: "", photos: [PH.oyster], thumb: { seed: 15, rot: 0.6 },
    sci: "Pleurotus ostreatus", desc: "Orellana u hongo ostra, conocida por su forma de abanico, su textura suave y su sabor delicado en la cocina. Científicamente se le conoce como Pleurotus ostreatus.", specs: ["Pleurotus ostreatus", "1 kg", "Cosecha de la semana"] },

  { id: "salida", cat: "experiencias", name: "Salida recreativa agroecológica", tag: "Cada mes", price: 30000,
    img: "", photos: [PH.arvi, PH.quitasolCamino, PH.quitasol, PH.trip1],
    sci: "Recorrido mensual · Cerca de Medellín", desc: "Un día para conectar con la naturaleza y conocer nuevas personas. Cada mes seleccionamos un recorrido distinto cerca de Medellín.",
    includes: ["🍄 Kit de microdosis", "🧭 Guía", "🔥 Círculo de la palabra", "🤝 Integración", "🥪 Refrigerio"],
    specs: ["1 salida al mes", "Santa Elena · Parque Arví · Cerro Quitasol", "Cupos limitados"],
    howTitle: "Cómo funciona",
    uses: ["Reservas tu cupo y te confirmamos por WhatsApp el destino, la fecha y el punto de encuentro del mes", "Caminamos con un guía por un lugar natural seleccionado para esa salida", "Compartimos un círculo de la palabra, un momento de integración y un refrigerio", "Cupos para mayores de edad"] },
];
PRODUCTS.forEach((p) => { p.line = CATEGORIES[p.cat].line; p.theme = LINES[p.line].theme; });

/* ---------------- Utilidades ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const per = (p) => (p.unit ? ` / ${p.unit}` : "");
export const money = (n) => new Intl.NumberFormat(CONFIG.LOCALE, { style: "currency", currency: CONFIG.CURRENCY, maximumFractionDigits: 0 }).format(n);
export const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
export const thumbs = {}; // id -> dataURL del render
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const imgFor = (p) => p.img || p.photos?.[0]?.thumb || p.photos?.[0]?.src || thumbs[p.id] || "";

function artHTML(p) {
  const src = imgFor(p);
  return `<div class="art">${src ? `<img src="${src}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=&quot;img-fallback&quot;></div>'"/>` : `<span class="art-ph"></span>`}</div>`;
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
      <span class="view3d">${p.cat === "experiencias" ? "Ver detalle" : "Fotos + vista 3D"}</span>
      ${artHTML(p)}
    </button>
    <div class="card-body">
      <p class="line-name">${LINES[p.line].name}</p>
      <h4>${p.name}</h4>
      <p class="sci">${p.sci}</p>
      <p class="desc">${p.desc}</p>
      ${p.includes ? `<div class="card-badges">${p.includes.map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
      <div class="card-foot">
        <span class="price">${money(p.price)}<small class="unit">${per(p)}</small></span>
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
        <h5>${p.name}</h5><small>${money(p.price)}${per(p)}</small>
        ${p.includes ? `<div class="line-badges">${p.includes.map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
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
    ...entries.map(([id, q]) => `• ${q}${byId[id].unit ? " g" : " ×"} ${byId[id].name} — ${money(byId[id].price * q)}` + (byId[id].includes ? `\n   Incluye: ${byId[id].includes.map((x) => x.replace(/^\S+\s/, "")).join(", ")}` : "")), "",
    `*Total: ${money(cartTotal())}*`,
    name ? `Nombre: ${name}` : null,
    city ? `Ciudad: ${city}` : null,
  ].filter((l) => l !== null).join("\n");
  const url = whatsappURL(msg);
  if (!url) { toast("Falta configurar el WhatsApp de la tienda"); console.warn("[Casa Zeta] Define CONFIG.WHATSAPP en src/store.js"); return; }
  window.open(url, "_blank", "noopener");
}

/* ---------------- Modal: foto real + vista 3D ---------------- */
let modalId = null, lastFocus = null, stopLive = null;
const photosOf = (p) => (p.photos && p.photos.length ? p.photos : p.img ? [{ src: p.img, credit: "" }] : []);
function showStage(p, mode, idx = 0) {
  const art = $("#mArt"), stage = art.querySelector(".stage");
  stopLive?.(); stopLive = null;
  stage.innerHTML = "";
  $$(".view-tabs button", art).forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
  const thumbsBar = art.querySelector(".photo-thumbs");
  if (thumbsBar) thumbsBar.hidden = mode === "3d";
  if (mode === "3d" && hooks.live) {
    stopLive = hooks.live(p, stage);
    stage.insertAdjacentHTML("beforeend", `<span class="drag-hint">Arrastra para girar</span>`);
    return;
  }
  const list = photosOf(p), ph = list[idx] || list[0];
  if (!ph) return;
  stage.innerHTML = `<img class="real-photo" src="${ph.src}" alt="" referrerpolicy="no-referrer"/>
    <span class="photo-badge">${ph.own ? "Foto real Casa Zeta" : ph.render ? "Representación 3D" : ph.ai ? "Imagen ilustrativa" : p.cat === "experiencias" ? "Destino cercano" : "Foto de referencia"}</span>
    ${ph.credit && !ph.own && !ph.ai ? `<span class="photo-credit">${esc(ph.credit)}</span>` : ""}`;
  stage.style.setProperty("--bgimg", `url("${ph.src}")`);
  $$(".photo-thumbs button", art).forEach((b, i) => b.classList.toggle("on", i === idx));
  stage.querySelector("img").addEventListener("error", () => {
    if (idx + 1 < list.length) showStage(p, "photo", idx + 1);
    else if (hooks.live && !p.img) showStage(p, "3d");
    else stage.innerHTML = `<div class="img-fallback"></div>`;
  }, { once: true });
}
function openModal(id) {
  const p = byId[id];
  modalId = id; lastFocus = document.activeElement;
  const art = $("#mArt");
  art.className = `modal-art theme-${p.theme}`;
  $("#modal .modal").className = `modal theme-${p.theme}`;
  const list = photosOf(p);
  const hasPhoto = list.length > 0;
  const can3d = !!hooks.live && !p.img;
  art.innerHTML = `<div class="stage"></div>`
    + (hasPhoto && can3d ? `<div class="view-tabs"><button data-mode="photo" type="button">Fotos</button><button data-mode="3d" type="button">Ver en 3D</button></div>` : "")
    + (list.length > 1 ? `<div class="photo-thumbs">${list.map((ph, i) => `<button type="button" aria-label="Foto ${i + 1}"><img src="${ph.src}" alt="" referrerpolicy="no-referrer"/></button>`).join("")}</div>` : "");
  $$(".view-tabs button", art).forEach((b) => b.addEventListener("click", () => showStage(p, b.dataset.mode)));
  $$(".photo-thumbs button", art).forEach((b, i) => b.addEventListener("click", () => showStage(p, "photo", i)));
  const inc = $("#mIncludes");
  inc.hidden = !p.includes;
  inc.querySelector("div").innerHTML = (p.includes || []).map((x) => `<span>${esc(x)}</span>`).join("");
  $("#mLine").textContent = `${LINES[p.line].name} · ${CATEGORIES[p.cat].name}`;
  $("#mTitle").textContent = p.name;
  $("#mSci").textContent = p.sci;
  $("#mDesc").textContent = p.desc;
  $("#mSpecs").innerHTML = p.specs.map((s) => `<li>${esc(s)}</li>`).join("");
  const uses = $("#mUses");
  uses.hidden = !p.uses;
  uses.querySelector("h4").textContent = p.howTitle || "Para qué se usa";
  uses.querySelector("ul").innerHTML = (p.uses || []).map((u) => `<li>${esc(u)}</li>`).join("");
  $("#mPrice").textContent = money(p.price) + per(p);
  $("#modal").hidden = false;
  requestAnimationFrame(() => {
    $("#modal").classList.add("on");
    showStage(p, hasPhoto || !can3d ? "photo" : "3d");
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
