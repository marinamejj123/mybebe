# mybebe

Web de mybebe, tienda de ropa y regalos para bebé. Es un sitio estático: no necesita instalación ni compilación. Para verlo, abre `index.html`.

## Dónde cambiar cada cosa

- **Número de WhatsApp:** `js/app.js` (constante `WHATSAPP`) y los enlaces `wa.me` de `index.html`.
- **Productos y textos:** `index.html`. Cada producto es un bloque `<article class="tarjeta">`; el mensaje que llega por WhatsApp está en `data-mensaje`.
- **Fotos y dibujos:** carpeta `img/`.
- **Colores:** variables al inicio de `css/estilos.css`.

## Publicación

GitHub Pages, desde la rama `main`: https://marinamejj123.github.io/mybebe/

Las fuentes Fredoka y Nunito tienen licencia SIL Open Font License (ver `fuentes/`).
