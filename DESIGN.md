---
name: "Team Celular"
description: "Teatro negro: canvas negro, tipografía grande y el azul Team como única nota de acción."
colors:
  canvas: "#000000"
  charcoal: "#1D1D1F"
  smoke: "#333336"
  graphite: "#383B40"
  ash: "#ECE7DD"
  silk: "#F5F5F7"
  action: "#1547a0"
  action-hover: "#103676"
  link: "#b5d2ff"
  link-on-light: "#073f87"
  brand-indigo: "#292974"
typography:
  family: "Big Shoulders Semibold para títulos y Hanken Grotesk para lectura, ambas locales"
  display: { size: "clamp(2.5rem, 7vw, 5rem)", weight: 600, lineHeight: 1.05, tracking: "-0.015em" }
  heading: { size: "clamp(2rem, 4.5vw, 3.5rem)", weight: 600, lineHeight: 1.07, tracking: "-0.005em" }
  subheading: { size: "clamp(1.3rem, 2.4vw, 1.75rem)", weight: 600, lineHeight: 1.14, tracking: "0.007em" }
  body: { size: "17px", weight: 400, lineHeight: 1.47, tracking: "-0.022em" }
  nav: { size: "12px", weight: 400 }
rounded:
  card: "28px"
  glass: "36px"
  button: "9999px"
spacing:
  section: "80px"
  card-padding: "28px"
  container: "1200px"
---

# Design System: Team Celular — "Teatro negro"

Estándar visual para **todas las páginas**. Referencia: página de producto de Apple, adaptada a la marca Team Celular (índigo del imagotipo, iconos Bootstrap Icons de `react-icons/bs`).

## Principios

- **Canvas negro puro** (#000). La fotografía del trabajo real aporta el color.
- **Un solo color de acción**: azul Team `#1547a0` en botones primarios (Presupuesto, Pedir presupuesto, Elegir sucursal), con hover `#103676`. El texto blanco debe superar 7:1 tanto en reposo como en hover. Nunca otro color de botón relleno.
- **Un solo color de link**: `#b5d2ff` sobre negro, `#073f87` sobre bandas claras.
- **WhatsApp** conserva su verde solo en la barra CTA mobile; en el resto va como link o botón ghost.
- **Sin sombras.** La profundidad sale del contraste tonal (#000 → #1D1D1F) y del radio 28px.
- **Títulos** en Big Shoulders Semibold, con texto corrido e interfaz en Hanken Grotesk, elegida porque su cero no lleva barra y los precios se leen limpios. Ambas familias se sirven desde el sitio.
- **Texto corrido en blanco cálido** `#ECE7DD` (17:1 sobre negro), no en gris.

## Implementación

- Tema oscuro forzado en `src/app/layout.tsx` (`forcedTheme="dark"`). Las páginas existentes con `dark:` heredan el sistema.
- `tailwind.config.ts` define las familias `display` y `sans` y la paleta `tc-*`. Usar `tc-ash` sobre superficies oscuras, `tc-graphite` sobre claras y el azul de enlace correspondiente a cada fondo.
- Clases listas en `src/app/globals.css`:

| Clase | Uso |
|---|---|
| `tc-section` | Contenedor de sección (1200px, 80px vertical) |
| `tc-eyebrow` | Línea previa al H1 |
| `tc-display` | H1 de hero |
| `tc-heading` | H2 de sección |
| `tc-subheading` | Título de card |
| `tc-body` | Párrafo blanco cálido (#ECE7DD) |
| `tc-card` | Card #1D1D1F, radio 28px, padding 28px |
| `tc-btn tc-btn-primary` | CTA índigo en píldora |
| `tc-btn tc-btn-ghost` | Acción secundaria (fondo smoke) |
| `tc-link` | Link azul claro. La flecha `BsArrowRight` va solo en filas enteras que llevan a otra página |
| `tc-glass` | Barra flotante sobre fotografía |

## Ritmo de página

1. Hero compacto: H1 → bajada breve → CTA primario + WhatsApp → imagen de apoyo. En escritorio puede dividirse en dos columnas. Evitar secuencias de scroll que demoren llegar a precios o servicios.
2. Cada sección con una forma propia según lo que muestra: lista, tabla, cita, mapa o video. No repetir título, bajada gris y grilla de tarjetas. El título dice lo que muestra la sección.
3. Una banda clara (#F5F5F7, texto #1D1D1F) por página para datos duros (precios, tablas).
4. Cierre centrado con un único CTA primario. En la home es la pantalla rota de un celular que se arma sola y se enciende desde el botón (`GlassScreen`): el texto queda fijo encima y el vidrio se oscurece detrás de él para mantener 7:1.

## Llevar la estética de la home a otra página

- **Base:** `tc-section` en cada bloque, `tc-display` en el H1, `tc-heading` en los H2, `tc-body` en los párrafos y `tc-btn tc-btn-primary` en la única acción principal. No escribir tamaños ni colores propios si ya hay una clase.
- **Entradas:** `tc-reveal`, `tc-stagger` y `tc-zoom` alcanzan para la mayoría de los bloques. `RevealOnView` ya está en el layout del sitio.
- **Isotipo animado:** `<AnimatedIsotipo />`, sin props y como mucho uno por página, junto a una cifra real del taller. El ancho lo da el contenedor, como en la home (`w-44 sm:w-56 lg:w-72`).
- **Cierre:** `<GlassScreen>` envuelve un H2 con `tc-display`, una bajada y un único botón. Va uno por página, al final. No repetir el texto de la home: cada página cierra con su propio pedido.
- **Celular de los pasos:** `RepairStoryPhone` queda solo en la home.
- **Imagen junto a texto:** en compu, las dos columnas tienen alturas parecidas y van centradas entre sí (`lg:items-center`). Si la imagen queda mucho más alta, recortarla.
- **Sin animación de marca** en tienda, carrito, checkout, formularios y páginas legales. Ahí la persona está completando algo.

## Do / Don't

- **Do** conservar intención, entidades, enlaces y hechos al simplificar una página. Reescribir repeticiones y usar desplegables nativos para detalles, manteniendo su contenido en el HTML y su correspondencia con el schema.
- **Do** usar iconos de `react-icons/bs` monocromos (#F5F5F7 o #b5d2ff).
- **Don't** gradientes en fondos de texto, sombras, bordes + sombra, ni pesos 700/800.
- **Don't** un segundo color de botón relleno.
- **Don't** radios menores a 10px en elementos interactivos.

## Lectura rápida y voz humana

El cliente necesita identificar el servicio, entender las condiciones y elegir cómo consultar. Mostrar primero modelo o falla, precio orientativo cuando exista, ubicación real y siguiente paso. El detalle técnico se puede abrir después.

- Una acción primaria por bloque. Los accesos a precios, llamada y Maps son secundarios; no competir con varios botones rellenos.
- Una idea por párrafo, con frases directas en español rioplatense. Usar palabras del cliente, como «no carga» o «pantalla con líneas», y explicar los términos técnicos cuando sean necesarios.
- Los iconos acompañan etiquetas. Reutilizar Bootstrap Icons y, para las marcas, Simple Icons ya instalado. No usar logos como avales ni como sustituto del nombre accesible.
- Responder cada pregunta frecuente a la vista, en el bloque donde surge la duda, sin acordeón. Usar `details` y `summary` para proceso y comparaciones extensas. Deben funcionar sin JavaScript, por teclado, con foco visible y objetivos de al menos 44 px.
- En compu, cada sección con imagen o animación la pone del lado contrario a la anterior (hero a la derecha, reparaciones a la izquierda, cifras a la derecha, pasos a la izquierda, video a la derecha, guías a la izquierda); el cierre va centrado. En celular van arriba o abajo del texto.
- Las tres animaciones de la home (`AnimatedIsotipo`, `RepairStoryPhone` y `GlassScreen`) comparten la corriente azul sobre negro. El isotipo va siempre en azul plano de marca, con el marco y la T del mismo tono: nada de metal ni reflejos realistas. Se anima en SVG, que se ve igual en todos los equipos; la versión WebGL se rompía en algunas placas de video. Las otras dos usan WebGL: solo dibujan mientras están en pantalla y no usan operaciones de shader sin resultado definido, como `atan(0, 0)` o `pow` de un negativo. Ninguna mueve el texto y todas tienen una versión quieta para movimiento reducido.
- Costos de revisión, garantía, disponibilidad, restricciones y fecha de precios quedan cerca de la oferta. No esconder una condición necesaria para decidir en un desplegable.
- Mantener párrafos legibles, con contraste mínimo de 7:1 y ancho aproximado de 65 caracteres. Revisar 320, 390 y 1280 px; tablas y precios no deben ensanchar toda la página.
- Las imágenes generadas son ilustraciones de componentes, con pie y texto alternativo claros. No presentarlas como fotos del local, personal, repuestos disponibles o reparaciones realizadas. Las fotos reales siguen siendo la evidencia de trabajo.
- Optimizar assets para web, reservar su proporción y priorizar solo la imagen inicial. No añadir carruseles, video o animación para reemplazar información útil.
- Conservar precios, plazos, direcciones y garantías desde sus fuentes del proyecto. Humanizar no autoriza inventar testimonios, resultados, certificaciones ni nuevas condiciones comerciales.

Las ilustraciones de pantalla y USB-C del 23/10/2026 son originales generadas para estas páginas, exportadas a WebP y reutilizadas. Sus fuentes PNG se conservan fuera del repositorio; no se retiraron marcas de agua de terceros. Las ilustraciones de la home del 20/12/2026 (laboratorio con microscopio en el hero, del 21/12/2026; cambio de batería y puerto de carga en reparaciones y diagnóstico en guías) se generaron con ChatGPT y se pasaron a luz fría: se quitó la dominante amarilla sin bajar la saturación, para que el aluminio se vea plateado y los colores sigan vivos. Por decisión del usuario van sin pie; el texto alternativo dice que son ilustraciones.

## Tienda y carrito

- **Tarjeta de producto:** `#1D1D1F`, radio 28px, foto sobre recuadro `#F5F5F7` (los productos vienen con fondo blanco), marca y categoría a 12px en gris, precio 21px semibold y botón `tc-btn-primary` a lo ancho.
- **Estados de stock:** tc-warning / tc-success / tc-danger, texto de 12px, nunca como fondo.
- **Botón flotante del carrito:** `tc-glass` con `BsBag`, por encima de la barra CTA mobile (`bottom-24`).
- **Panel del carrito y checkout:** `#1D1D1F`, radio 28px, fondo de modal negro al 60% con blur.
