# Cardón Estudio — web y plantillas

Web de la agencia Cardón Estudio (diseño web para negocios locales de Canarias) y 6 modelos de ejemplo por sector para el portfolio.

## Estructura
- `index.html` — web de Cardón Estudio (rediseño del 09/12/2026): todo el CSS y JS van dentro del propio archivo. Portada verde monte con entrada animada del logo, vista previa que cambia entre barbería, cafetería y taller, precios, Caja diaria, "Cómo trabajamos" con un cardón que crece y formulario de presupuesto. `assets/cardon.css` ya no lo usa la portada (se conserva para referencia).
- Las plantillas de `plantillas/` siguen publicadas, pero la portada ya no las enlaza (decisión del dueño).
- `assets/favicon.svg` — icono de la pestaña.
- `plantillas/` — barberia, cafeteria, estetica, taller, fisio y tienda-cintas (tienda online con carrito de ejemplo).
- `trino/` — Trino, app para aprender a cantar (27/12/2026). Proyecto propio, aparte de la agencia: no usa la marca Cardón ni está enlazada desde la portada. Instructor: Pío, un canario. Sin build ni dependencias.
  - `logica.js` (detector de tono, puntuación, consejos y rachas, sin pantalla), `lecciones.js` (temario y canciones), `dibujos.js` (Pío, boca, iconos), `sonido.js` (notas y micrófono), `app.js` (estado y pestañas), `clase.js` (ejercicios), `sw.js` (sin conexión).
  - Notas en semitonos sobre la nota cómoda de cada persona. Las canciones incluidas (`repertorio.js`, portadas en `portadas.js`) son originales de Trino o de dominio público; las demás las importa cada persona (`canciones.js`: MIDI/.kar, tarareo o audio de una voz) y viven en `localStorage` (`trino.canciones`), nunca en el repositorio. El progreso vive en `localStorage` (`trino.v1`): no cambiar claves ni ids de lección. El audio nunca sale del dispositivo.
  - Prueba de voz: `FRASES` (`lecciones.js`) + `Logica.analizarVoz`; el orden de las frases importa. Pío habla con la voz del dispositivo (`Sonido.decir`), solo si hay una en español.
  - Al cambiar archivos, subir el número de `COPIA` en `sw.js`.
- HTML estático, sin dependencias ni build. Fuentes de Google Fonts. Las plantillas llevan estilos en línea y un poco de JavaScript al final (scroll suave y, en la tienda, el carrito). La web principal usa el CSS de `assets/` con variables de marca: mantenlo así.

## Marca Cardón Estudio
- Portada actual: verde monte #0C2A1C, verde cardón #16402C / #22603F, amarillo flor #F5B83D, arena #EDE5D5 y blanco. Tipografías Inter Tight (titulares) e Inter (textos).
- Paleta original (plantillas): Lava #1E1B18 · Cardón #4A6B4F · Jable #E9DFCC · Almagre #B5532F · Cal #F7F4EE; Fraunces + DM Sans.
- Lema: "Webs que echan raíces." Tono cercano, de tú, sin tecnicismos.

## Reglas de trabajo
- Cada plantilla tiene su propia personalidad (tipografía, color y recurso de firma propios). No igualarlas.
- Los datos que faltan van entre corchetes: [TU PRECIO], [TELÉFONO], [DIRECCIÓN]. No inventar reseñas, testimonios ni cifras.
- Los precios de las plantillas son de ejemplo.
- Diseñar pensando primero en el móvil (390 px). Botones de al menos 44 px. Contraste legible.
- No publicar, subir ni enviar nada a clientes sin la aprobación del dueño.

## Pendiente
- Páginas de Aviso legal y Privacidad (obligatorias en España).
- Pasar las plantillas al mismo sistema de CSS por archivos.
- Precios (09/12/2026, decididos por el dueño): Escaparate 50 € pago único, Reservas 90-100 € pago único, Mantenimiento 20 €/mes sin permanencia. Sin IGIC. Plazo: unas dos semanas. (Sustituyen a los packs Raíz/Cardón con 10 €/mes del 19/11/2026.)
- Contacto (09/12/2026): Instagram @cardon.estudio como principal y también WhatsApp 689 888 761.
- Sustituir las ilustraciones por fotos reales cuando un cliente las aporte.
- Elegir hosting y dominio (cardonestudio.com aparecía libre el 18/11/2026; comprobarlo antes de comprar).
