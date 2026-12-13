---
slug: dtfetris
order: 1
name: DTFetris
featured: true
public: true
verified: '2026-12-13'
stack: [Rust, Tauri, TypeScript]
width: 1280
height: 720
image: /images/projects/dtfetris.webp
repo: https://github.com/danilopgon/DTFetris
sources:
  - url: https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/src/types/domain.ts#L49-L55
    es: 'Medidas iniciales'
    en: 'Default dimensions'
  - url: https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/docs/packing-decision.md
    es: 'Elección del algoritmo'
    en: 'Algorithm selection'
  - url: https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/src-tauri/src/domain/packing.rs
    es: 'Motor en Rust'
    en: 'Rust engine'
  - url: https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/src-tauri/src/commands/export.rs
    es: 'Exportación PNG'
    en: 'PNG export'
  - url: https://github.com/danilopgon/DTFetris/pull/22
    es: 'Pruebas del encargo'
    en: 'Order export tests'
  - url: https://github.com/danilopgon/DTFetris/issues/18
    es: 'Núcleo compartido'
    en: 'Shared core'
  - url: https://github.com/danilopgon/DTFetris/issues/19
    es: 'Interfaz con agente'
    en: 'Agent interface'
  - url: https://github.com/danilopgon/DTFetris/issues/23
    es: 'Piloto en taller'
    en: 'Workshop pilot'
  - url: https://github.com/danilopgon/DTFetris/issues/24
    es: 'Comparación de modelos'
    en: 'Model comparison'
  - url: https://github.com/danilopgon/DTFetris/issues/25
    es: 'Validación de la vista'
    en: 'Preview validation'
title:
  es: '¿Cómo encajar un pedido en hojas de 58 × 100 cm?'
  en: 'How do you fit an order onto 58 × 100 cm sheets?'
teaser:
  es: 'Cómo encajar los diseños de un pedido en planchas de 58 × 100 cm sin invadir el margen de impresión.'
  en: 'How to fit an order’s designs onto 58 × 100 cm sheets while keeping the print margins clear.'
summary:
  es: 'Una herramienta de escritorio para distribuir diseños de impresión DTF y exportar cada hoja a 300 ppp.'
  en: 'A desktop tool that arranges designs for direct-to-film printing and exports each sheet at 300 dpi.'
role:
  es: 'Desarrollo del motor de composición y la exportación'
  en: 'Layout engine and export development'
status:
  es: 'MVP local funcional'
  en: 'Working desktop MVP'
caption:
  es: 'Interfaz real con datos de prueba'
  en: 'Actual interface with test data'
---

# es

## Un diseño, varias copias

En un pedido de impresión por transferencia a film, el mismo dibujo puede ir en el pecho de una camiseta y en la espalda de otra. Cada tamaño cuenta como una pieza distinta. Para preparar el pedido hay que indicar cuánto mide cada diseño, cuántas copias hacen falta y si se permite girarlas.

En DTFetris, cada trabajo nuevo parte de una hoja de 58 × 100 cm. Reservé 10 mm de margen y 3 mm entre piezas como valores iniciales que se pueden ajustar al encargo.

## Cuándo merece la pena girar una pieza

Una copia puede caber de lado en un hueco que parecía perdido. Adaptar la biblioteca rectangle-pack para permitir giros por diseño y abrir hojas sobre la marcha complicaba las dos decisiones. Implementé en Rust una variante de MaxRects que evalúa las orientaciones permitidas en los rectángulos libres.

Si dos posiciones empatan, el motor siempre elige con el mismo criterio. Así puedo reproducir una composición, aunque otra distribución podría usar menos hojas.

## Del plano al PNG

La aplicación exporta un PNG por hoja a 300 ppp. En un encargo concreto, los tres archivos exportados tenían al menos 20 mm de borde libre.

La prueba documentada en la PR #22 llega hasta los archivos. Queda por comprobar cómo los procesa el software de impresión y medir el resultado sobre el film.

## Próximo paso previsto para la web

Quiero extraer el motor de Rust para reutilizarlo desde la aplicación y un servidor MCP. El piloto web permitiría pedir una composición a un agente y revisarla antes de exportar. Quedan pendientes la comparación de modelos, la validación de la vista previa y la prueba con un taller.

# en

## One design, several copies

A print shop might use the same artwork on the chest of one T-shirt and the back of another. Each size counts as a separate piece. A direct-to-film order needs dimensions, a copy count and a decision about whether each design can rotate.

New jobs in DTFetris start with a 58 × 100 cm sheet. I set the default margin to 10 mm and the gap between pieces to 3 mm. Both can change with the order.

## When turning a piece helps

A copy turned sideways can fit into a gap that looked unusable. Adapting the rectangle-pack library would have made it harder to handle rotation per design and add sheets as needed. I implemented a MaxRects variant in Rust that checks the allowed orientations against the available rectangles.

The engine breaks ties consistently, so I can reproduce a layout. A different arrangement might still use fewer sheets.

## From layout to PNG

The app exports one PNG per sheet at 300 dpi. For one order, all three exported files had at least 20 mm of clear space around the artwork.

The test documented in PR #22 ends at the files. I still need to check how the print software interprets them and measure the result on film.

## Plans for a web pilot

I plan to extract the Rust engine so the desktop app and an MCP server can share it. The web pilot would let someone ask an agent for a layout and review it before export. Comparing models, validating the preview and testing with a print shop are still ahead.
