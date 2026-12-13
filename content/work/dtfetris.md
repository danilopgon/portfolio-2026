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
  - url: https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/docs/agent-integration.md
    es: Preparar un trabajo con el agente local
    en: Preparing a job with the local agent
  - url: https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/docs/testing-strategy.md
    es: 'Medición de los bordes del SVG'
    en: 'Measuring SVG edges'
  - url: https://github.com/danilopgon/DTFetris/pull/28
    es: 'Precisión de las medidas'
    en: 'Sizing precision'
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
  es: 'El pedido de 44 piezas por el que retomé DTFetris'
  en: 'The 44-piece order that got me back to building DTFetris'
teaser:
  es: 'Una aplicación de escritorio que distribuye los diseños de un pedido en planchas de impresión textil.'
  en: 'A desktop app that arranges artwork on sheets of transfer film for textile printing.'
summary:
  es: 'Dejé DTFetris a medias para dar prioridad a otros proyectos personales. Cuando me tocó preparar un pedido con ocho referencias y dos colores, volví a encontrarme con el problema que quería resolver.'
  en: 'I’d put DTFetris aside to work on other personal projects. Then I had to lay out an order with eight product codes in two colours, and there was the problem I’d been trying to solve.'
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

## Colocar los diseños a mano

En El Rincón del Trabajador distribuíamos los diseños a mano sobre las planchas de impresión textil. Hice DTFetris para que bastara con indicar cuántas copias quería de cada diseño, el tamaño máximo y si podía girarlo.

Al principio, si pedía un logotipo de hasta 20 × 20 cm, la aplicación reservaba todo el cuadrado. Un logo el doble de ancho que de alto dejaba la mitad vacía. Ahora calculo lo que ocupa el dibujo y puedo colocar otra pieza en los 20 × 10 cm que sobran.

El proveedor redujo el ancho útil de 60 a 58 cm. En un pedido, varias piezas finas quedaron pegadas al borde. Hice configurables tanto el margen como la separación entre piezas. Los trabajos nuevos parten de 10 y 3 mm respectivamente. Los antiguos conservan su margen original, incluso si era cero.

## Antes de abrir otra plancha

En una plancha de 58 × 100 cm, el margen de 10 mm deja 56 × 98 cm útiles. Una pieza de 57 × 20 cm solo cabe si puede girar. Si el diseño lo impide, abrir otra plancha idéntica no resuelve nada. La aplicación señala qué copia se ha quedado fuera y conserva la distribución de las demás.

Descarté rectangle-pack porque tenía que decidir de antemano cuántas planchas usar y, si el pedido no cabía, la biblioteca no me decía qué pieza sobraba.

Adapté MaxRects en Rust para empezar por las piezas más grandes. Para cada copia, el motor busca el hueco más ajustado por su lado corto entre todas las planchas abiertas. Si no encuentra ninguno, abre otra.

El resultado se puede reproducir aunque cambie el orden de entrada. Una pieza bien ajustada puede dejar un hueco inútil más adelante, así que el motor no garantiza el mínimo de planchas.

## Medir el PNG que llega a imprenta

Al exportar, la aplicación comprueba de nuevo que ninguna pieza invade el margen y genera un PNG por plancha a 300 ppp. Para un encargo real se configuraron 20 mm de margen y 13 mm entre piezas. Al medir los tres PNG, el borde libre más estrecho era de 20 mm.

Al ampliar un SVG, el espacio transparente alrededor del dibujo podía falsear la medida. Ahora mido los SVG nuevos a un mínimo de 4700 píxeles en el lado largo. Para actualizar los antiguos hay que volver a importarlos.

En la prueba con un dibujo de 17 cm, el error máximo fue de un píxel por borde en el PNG. Falta medir la impresión sobre el film.

## Preparar el pedido desde una conversación

Conecté el motor a un servidor MCP local. Ahora puedo pedirle a un agente de IA veinte copias de un logo de hasta 10 × 8 cm. Si solo le paso la imagen, tiene que preguntarme las medidas de impresión.

El agente guarda el pedido en JSON. Puedo abrirlo en la aplicación de escritorio y revisar las planchas antes de exportarlas.

## Revisar el pedido en el taller

Quiero probar con un taller si la vista previa ayuda a detectar errores de tamaño, cantidad o giro en los pedidos preparados por distintos modelos. Para revisarlos en el navegador, primero tengo que separar el motor de Rust de la aplicación de escritorio.

# en

## Laying out the artwork by hand

At El Rincón del Trabajador we laid out designs on transfer film by hand. I built DTFetris so I could just enter the quantity and maximum size of each design and say whether it could rotate.

The first version reserved a full 20 × 20 cm square for a logo that could be up to that size. A logo twice as wide as it is tall left half the square empty. Measuring the artwork itself freed up another 20 × 10 cm.

The supplier cut the usable width from 60 to 58 cm. On one order, several narrow pieces ended up right against the edge. I made the margins and gaps adjustable. New jobs start with a 10 mm margin and 3 mm gaps. Older jobs keep their original margins, including zero.

## Before opening another sheet

A 10 mm margin on a 58 × 100 cm sheet leaves 56 × 98 cm for artwork. A 57 × 20 cm piece only fits if it can turn sideways. If the design rules that out, another identical sheet won’t help. The app flags the individual copy that didn’t fit and keeps the rest of the layout.

I ruled out rectangle-pack because it needed a sheet count up front and couldn’t tell me which piece failed to fit.

I adapted MaxRects in Rust to place the largest pieces first. For each copy the engine looks across all open sheets for the tightest fit along the short side. It opens another sheet only when it runs out of options.

Changing the input order produces the same layout. A snug fit now can leave an awkward gap later, so the engine can’t guarantee the fewest possible sheets.

## Measuring the file that goes to print

On export, the app checks again that every piece clears the margin and writes one PNG per sheet at 300 dpi. One order called for a 20 mm margin and 13 mm between pieces. Across the three exported PNGs, the narrowest clear border measured 20 mm.

Transparent padding could throw off the measurements when scaling an SVG. I now measure new imports at a minimum of 4,700 pixels on the long side. Older files need reimporting.

In a test with a 17 cm design, each edge of the PNG was within one pixel of its target. I still need to measure the print on film.

## Preparing an order in conversation

I connected the engine to a local MCP server. I can now ask an AI agent for twenty copies of a logo up to 10 × 8 cm. If I supply just the image, the agent needs to ask for the print dimensions.

The agent can save the order as JSON so I can check the sheets in the desktop app before exporting.

## Reviewing the order at the print shop

I want to work with a print shop to see whether a preview helps catch errors in size, quantity or rotation across orders prepared by different models. To make that review work in a browser, I first need to separate the Rust engine from the desktop app.
