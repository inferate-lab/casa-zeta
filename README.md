# Casa Zeta 🍄

Tienda web inmersiva en 3D de Casa Zeta: kits de autocultivo, cepas deshidratadas, microdosis, chocolates, Melena de León y orellanas. Los pedidos se cierran por WhatsApp.

## Experiencia
- Fondo líquido psicodélico en WebGL (mármol arcoíris en movimiento) que se tuerce con el cursor
- Hongos 3D procedurales que **se derriten donde los tocas** y se convierten en charco al hacer clic, luego se recomponen
- La cámara viaja por la escena al hacer scroll (scroll suave con Lenis), con textos que se revelan letra a letra y palabra a palabra
- Miniaturas 3D de cada producto generadas en el navegador
- Carrito con cantidades, total y memoria; botón **Solicitar por WhatsApp** con el pedido ya escrito
- Verificación de edad (+18), versión móvil, respeto a "movimiento reducido" y respaldo sin WebGL

## Cuatro líneas, una marca
- **Línea Mística** (cepas, microdosis, chocolates): fondo violeta con luces neón
- **Línea Bienestar** (Melena de León): crema y verde salvia, natural y limpio
- **Línea Gourmet** (orellanas): tonos tierra cálidos
- **Línea Cultivo** (kits): menta fresca

La portada es psicodélica (hongos pop con lunares que se derriten); los productos se muestran con renders 3D realistas de cada especie, y en el detalle se pueden girar con el dedo o el mouse.

## Configurar
Edita `src/store.js`:
- `CONFIG.WHATSAPP`: número con indicativo (ej. `"573001234567"`) o enlace `https://wa.me/...`
- `CONFIG.PROMO`: mensajes de la barra superior
- `CONFIG.FREE_SHIPPING_FROM`: valor para envío gratis (0 = desactivado)
- `PRODUCTS`: nombres, descripciones, precios (COP), etiquetas y `featured: true` para destacados

## Fotos reales de producto
Guarda las fotos en `assets/products/` y escribe la ruta en el campo `img` del producto
(ej. `img: "assets/products/golden-teacher.jpg"`). Si `img` está vacío se usa el render 3D.

Después vuelve a generar el paquete:

```bash
npm install
npm run build   # genera js/app.min.js
```

## Estructura
- `index.html`, `styles.css` — página y estilos
- `src/shaders.js` — shaders GLSL (líquido psicodélico, hongo derretible, esporas)
- `src/scene.js` — escena de portada, física del derretido
- `src/real.js` — renders realistas por especie (PBR) y vista 3D del detalle
- `src/store.js` — catálogo, carrito y WhatsApp
- `src/main.js` — preloader, scroll, revelados, cursor
- `js/app.min.js` — paquete final (lo que carga la página)

## Publicar en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
