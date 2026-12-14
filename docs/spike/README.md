# #21 · Engineering in print · 13 de diciembre de 2026

Decisión previa a #22 sobre a780e99. [Matriz de destacados](featured.md) y [contraste de secundarios](secondary.md). La selección revisada incluye DTFetris, Holy Seitan, Gachas, Lazy Lands, Hotel Sur y Lorekeeper como trabajo en curso. La guía multiviaje queda como borrador hasta que evolucione. Por decisión posterior del titular, El Rincón se reserva al estudio. Descartada la promesa de actualización trihoraria de AEMET y corregido el límite estricto de 48 horas.

## Selección final · mosaico B

[Escritorio](mosaic-1440.webp) · [Tablet](mosaic-768.webp) · [Móvil](mosaic-390.webp)

Tras comparar dos variantes bento, Dani eligió la B. Las seis tarjetas muestran el producto. DTFetris ocupa la mitad de la primera fila en escritorio y abre el mosaico a ancho completo en móvil. Cada ficha tiene una frase breve en español e inglés. La sección sigue después de Cómo trabajo. Comprobamos enlaces por teclado y desbordamiento de texto en Chrome a 320, 360, 375, 390, 681, 768, 981, 1280 y 1440 px. Las mediciones de la propuesta inicial que siguen corresponden a otra composición.

En el primer build del mosaico, antes de sustituir la guía por Lorekeeper, la misma prueba local de carga a 1440 y 390 px registró respectivamente 688 y 184 ms de LCP. En ambos tamaños el CLS fue 0, con 249 515 bytes de scripts y 1 123 840 de imágenes. Una muestra por tamaño, sin extrapolar a producción.

## Prueba en Chrome local, alto 800

| Ancho | Actual                     | Rejilla                | Portada                  | Detalle                  |
| ----- | -------------------------- | ---------------------- | ------------------------ | ------------------------ |
| 360   | [before](before-360.webp)  | [grid](grid-360.webp)  | [print](print-360.webp)  | [story](story-360.webp)  |
| 375   | [before](before-375.webp)  | [grid](grid-375.webp)  | [print](print-375.webp)  | [story](story-375.webp)  |
| 390   | [before](before-390.webp)  | [grid](grid-390.webp)  | [print](print-390.webp)  | [story](story-390.webp)  |
| 768   | [before](before-768.webp)  | [grid](grid-768.webp)  | [print](print-768.webp)  | [story](story-768.webp)  |
| 1280  | [before](before-1280.webp) | [grid](grid-1280.webp) | [print](print-1280.webp) | [story](story-1280.webp) |
| 1440  | [before](before-1440.webp) | [grid](grid-1440.webp) | [print](print-1440.webp) | [story](story-1440.webp) |

La sección actual empieza a 2590 px en escritorio y 3945 px a 390. Tras saltar desde el hero se ven dos imágenes sin problema ni rol. El control de dos columnas adelanta el título, pero cuatro piezas de igual peso compiten por la atención. La portada asimétrica permite leer qué se resuelve en la primera pantalla, incluso a 360. En tablet las tres historias caben a la vista. Elegimos esa portada tras el hero, seguida de dos casos y un índice de texto. El CTA ya existe, basta precisar el destino. Criterio de lectura en 30 segundos por inspección editorial, sin estudio con usuarios.

Prototipos sobre el DOM de producción con fuentes reales y captura E2E de Windows. Tab llega al primer enlace, sin exceso de ancho. Movimiento reducido excepto a 1440. Flip 3.15.0 funcionó al redimensionar en el mismo documento, pero pasar entre layouts raíz lo destruye. Descartado. Repetir capturas en el detalle móvil oculta el avance. Usar figuras de proceso distintas junto a cada capítulo, una sola captura legible y pasos discretos en escritorio. Mantener el texto y las figuras sin JS.

## Referencias y coste

- [Locomotive](https://locomotive.ca/en/work) alterna índice y proyectos con rutas propias. [Basement](https://basement.studio/) separa destacados con breve argumento de su archivo. Adoptar la jerarquía, conservar la retícula, el coral y la lupa propios.
- [Awwwards](https://www.awwwards.com/websites/portfolio/) para contrastar densidad visual, [Brittany Chiang](https://brittanychiang.com/) para lectura por teclado y archivo compacto. [Josh Comeau](https://www.joshwcomeau.com/) inspira explicar una decisión con un ejemplo al lado.
- Inventario local de Hallmark, Impeccable, Playwright, DevTools y Toolbox. SVG, CSS e IntersectionObserver son nativos y no necesitan licencia adicional. Reutilizar WebGL del sitio en portada con imagen base. [GSAP](https://gsap.com/standard-license/) ya instalado, sin necesidad de ScrollTrigger para pasos discretos. [Canvas UI](https://github.com/DavidHDev/canvas-ui) añadiría trabajo de GPU y otra vía de fallback. [React Bits](https://reactbits.dev/) y [Design Spells](https://designspells.com/) solo como referencias, [OpenScreen](https://github.com/getopenscreen/openscreen) y Remotion innecesarios para imágenes estáticas. Sin incorporar código ni assets externos de estas referencias, sin nuevas dependencias.
- Presupuesto orientativo al entrar en home, 250 KB de scripts y 2,59 MB de imágenes según Resource Timing. Evitar cargar cuerpos de casos o capturas de secundarios, sin animación que condicione LCP. Una muestra por tamaño, caché de servidor variable, sin throttling. Los prototipos inyectados comparten la carga inicial, no son builds comparables.

## Rutas y edición

Next 16.4.1 según lock y guías instaladas de layout, dynamic routes, generateStaticParams y generateMetadata. Separar layout actual del de lectura ES y EN para fijar lang en HTML. Generar rutas estáticas por slug publicado y alternates recíprocos. Mantener la home y su selector, indicar idioma al volver. Markdown restringido a capítulos y párrafos, frontmatter validado con Zod y gray-matter. Una fuente para resúmenes, fuentes y cuerpos. No duplicar con otra exportación Markdown por caso mientras career.md y llms.txt enlacen el HTML estático.

## Validación de #22

Las mediciones y capturas siguientes corresponden al ensayo con Trabajo seleccionado justo después del hero. Tras la revisión se recuperó el orden original de la home y el menú. Sobre mí ocupa el 01, Cómo trabajo el 02 y Trabajo seleccionado el 03. El botón del hero sigue llevando directamente a los casos.

Una navegación por tamaño en Chrome instalado con Playwright, build de producción local, alto 800, idioma es-ES. Se leyó la última entrada LCP y se sumaron desplazamientos sin interacción antes de saltar a Trabajo. Se sumó transferSize por iniciador script e img. El servidor de imágenes y la actividad de la máquina afectan a los tiempos. A 1440 hubo otras comprobaciones simultáneas. El aumento de 64 ms en esa muestra merece seguimiento en campo. La reducción de transferencia sí coincide con dejar de descargar el PNG de Hotel Sur desde la portada.

| Ancho | LCP ms antes → después | CLS antes → después | Índice                 | DTFetris                       | Holy Seitan                       |
| ----- | ---------------------- | ------------------- | ---------------------- | ------------------------------ | --------------------------------- |
| 360   | 188 → 152              | 0 → 0               | [ver](after-360.webp)  | [ver](dtfetris-case-360.webp)  | [ver](holy-seitan-case-360.webp)  |
| 375   | 192 → 160              | 0,008 → 0           | [ver](after-375.webp)  | [ver](dtfetris-case-375.webp)  | [ver](holy-seitan-case-375.webp)  |
| 390   | 224 → 172              | 0 → 0               | [ver](after-390.webp)  | [ver](dtfetris-case-390.webp)  | [ver](holy-seitan-case-390.webp)  |
| 768   | 196 → 216              | 0 → 0               | [ver](after-768.webp)  | [ver](dtfetris-case-768.webp)  | [ver](holy-seitan-case-768.webp)  |
| 1280  | 268 → 184              | 0,024 → 0           | [ver](after-1280.webp) | [ver](dtfetris-case-1280.webp) | [ver](holy-seitan-case-1280.webp) |
| 1440  | 912 → 976              | 0 → 0               | [ver](after-1440.webp) | [ver](dtfetris-case-1440.webp) | [ver](holy-seitan-case-1440.webp) |

Scripts de 250 281 a 249 762 bytes. Imágenes de 2 592 686 a 731 975–758 113 bytes. La selección empieza a 800 px en todas las muestras. El cliente recibe las fichas resumidas sin los capítulos. La prueba con Tab y Enter abrió el primer caso, cambió al inglés y volvió al índice inglés. Se comprobaron doce respuestas 200 con lang, canonical y alternates, ausencia de enlaces anidados y ancho de 360 px, dos 404 y las tres figuras visibles en Holy Seitan sin JS. Los dos pilotos avanzaron por los tres pasos al desplazar la página en escritorio. El modo reducido y la vista estrecha intercalan las figuras. Sin prueba de lector de pantalla ni dispositivo físico.

[Distribución simulada](step-dtfetris.webp) · [Diferencias simuladas](step-holy-seitan.webp)

Marco común aplicado a capturas sin fondo añadido. [DTFetris](plate-dtfetris.webp) · [Holy Seitan](plate-holy-seitan.webp) · [Gachas](plate-dia-de-gachas.webp) · [Lazy Lands](plate-lazy-lands.webp) · [Hotel Sur](plate-hotel-sur.webp) · [Lorekeeper](plate-lorekeeper.webp).

Para una futura issue independiente del estudio, partir de la captura y el encargo documentado de DTFetris. Plantear allí el relato comercial, el diseño y la publicación.
