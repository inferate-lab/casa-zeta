# Casa Zeta 🍄

Tienda web de Casa Zeta: kits de autocultivo, cepas deshidratadas, microdosis, chocolates, Melena de León y orellanas. Los pedidos se envían por WhatsApp.

Es un sitio estático (HTML + CSS + JS, sin dependencias), listo para GitHub Pages.

## Funciones
- Catálogo por categorías con filtro y ficha de cada producto
- Carrito con cantidades, total y memoria en el navegador
- Botón **Solicitar por WhatsApp** que abre el chat con el pedido ya escrito
- Pantalla de verificación de edad (+18)
- Diseño adaptable a celular, con respeto a la preferencia de movimiento reducido

## Configurar el WhatsApp
En `app.js`, al inicio:

```js
const CONFIG = {
  WHATSAPP: "573001234567", // número con indicativo, o un enlace https://wa.me/...
  ...
};
```

## Editar productos y precios
Todo el catálogo está en el arreglo `PRODUCTS` de `app.js`: nombre, descripción, precio (COP), etiqueta y características.

## Publicar en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
