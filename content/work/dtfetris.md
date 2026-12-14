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
  es: 'Hice DTFetris para la tienda de ropa laboral de mi madre. Indico qué diseños hay que imprimir y la aplicación los reparte entre las planchas y comprueba que no se solapen.'
  en: 'I built DTFetris for my mother’s workwear shop. I tell it which designs to print and it lays them out on sheets of transfer film, checking for overlaps.'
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

En El Rincón del Trabajador, la tienda de mi madre, colocábamos los diseños a mano en Photopea. El 25 de octubre de 2026 me tocó repartir 44 piezas de ocho referencias y dos colores en planchas de 60 × 100 cm. Había detalles de 4 × 4 cm y diseños de espalda de 26 × 20 cm.

En mi primera distribución se solapaban varias piezas y no podía mandarla a imprimir. Ese pedido me hizo retomar DTFetris, que había dejado a medias para dedicarme a otros proyectos personales.

Separé el tamaño del archivo en píxeles de las medidas que necesitaba en la prenda. Para cada diseño indico el tamaño máximo en centímetros, el número de copias y si se puede girar.

Más adelante, el proveedor redujo el ancho útil de 60 a 58 cm. En un pedido, varias piezas finas quedaron pegadas al borde. Hice configurables tanto el margen como la separación entre piezas. Los trabajos nuevos parten de 10 y 3 mm respectivamente. Los antiguos conservan su margen original, incluso si era cero.

## Antes de abrir otra plancha

En una plancha de 58 × 100 cm, el margen de 10 mm deja 56 × 98 cm útiles. Una pieza de 57 × 20 cm solo cabe si puede girar. Si el diseño lo impide, abrir otra plancha idéntica no resuelve nada. La aplicación señala qué copia se ha quedado fuera y conserva la distribución de las demás.

Descarté rectangle-pack porque tenía que decidir de antemano cuántas planchas usar y, si el pedido no cabía, la biblioteca no me decía qué pieza sobraba.

Adapté MaxRects en Rust para empezar por las piezas más grandes. Para cada copia, el motor busca el hueco más ajustado por su lado corto entre todas las planchas abiertas. Si no encuentra ninguno, abre otra.

El resultado se puede reproducir aunque cambie el orden de entrada. Una pieza bien ajustada puede dejar un hueco inútil más adelante, así que el motor no garantiza el mínimo de planchas.

## Medir el PNG que llega a imprenta

Antes de generar un PNG por plancha a 300 ppp, compruebo por código las medidas y el giro de cada pieza. La exportación se bloquea si dos piezas se solapan, quedan demasiado juntas o invaden el margen.

En una comprobación con archivos de un encargo real se usaron 20 mm de margen y 13 mm entre piezas. Al medir los tres PNG, el borde libre más estrecho era de 20 mm.

Al ampliar un SVG, el espacio transparente alrededor del dibujo podía falsear la medida. Ahora mido los SVG nuevos a un mínimo de 4700 píxeles en el lado largo. Para actualizar los antiguos hay que volver a importarlos.

En la prueba con un dibujo de 17 cm, el error máximo fue de un píxel por borde en el PNG. Falta medir la impresión sobre el film.

## Preparar el pedido desde una conversación

Conecté el motor a un servidor MCP local. Ahora puedo pedirle a un agente de IA veinte copias de un logo de hasta 10 × 8 cm. Si solo le paso la imagen, tiene que preguntarme las medidas de impresión.

El agente puede guardar el pedido en JSON. Puedo abrirlo en la aplicación de escritorio y revisar las planchas antes de exportarlas.

## Revisar el pedido en el taller

Quiero probar una interfaz web con un taller para ver si la vista previa ayuda a detectar errores de tamaño, cantidad o giro en los pedidos preparados por distintos modelos. Para revisarlos en el navegador, primero tengo que separar el motor de Rust de la aplicación de escritorio.

# en

## Laying out the artwork by hand

At El Rincón del Trabajador, my mother’s shop, we arranged the artwork by hand in Photopea. On 25 October 2026 I had 44 pieces to fit on 60 × 100 cm sheets. The order covered eight product codes in two colours, from 4 × 4 cm details to 26 × 20 cm back prints.

Some pieces overlapped in the first layout. I couldn’t send it to print. I’d put DTFetris aside for other personal projects, and here I was doing the job I’d wanted to automate.

When I picked it up again, I separated the image size in pixels from the size I needed on the garment. For each design I specify the maximum dimensions in centimetres, the number of copies and whether it can rotate.

The supplier later cut the usable width from 60 to 58 cm. On one order, several narrow pieces ended up right against the edge. I made the margins and gaps adjustable. New jobs start with a 10 mm margin and 3 mm gaps. Older jobs keep their original margins, including zero.

## Before opening another sheet

A 10 mm margin on a 58 × 100 cm sheet leaves 56 × 98 cm for artwork. A 57 × 20 cm piece only fits if it can turn sideways. If the design rules that out, another identical sheet won’t help. The app flags the individual copy that didn’t fit and keeps the rest of the layout.

I ruled out rectangle-pack because it needed a sheet count up front and couldn’t tell me which piece failed to fit.

I adapted MaxRects in Rust to place the largest pieces first. For each copy the engine looks across all open sheets for the tightest fit along the short side. It opens another sheet only when it runs out of options.

Changing the input order produces the same layout. A snug fit now can leave an awkward gap later, so the engine can’t guarantee the fewest possible sheets.

## Measuring the file that goes to print

Before writing a 300 dpi PNG for each sheet, the exporter checks each piece’s dimensions and rotation. It stops if pieces overlap, sit too close together or cross the margin.

I checked files from an order with a 20 mm margin and 13 mm between pieces. Across the three exported PNGs, the narrowest clear border measured 20 mm.

Transparent padding could throw off the measurements when scaling an SVG. I now measure new imports at a minimum of 4,700 pixels on the long side. Older files need reimporting.

In a test with a 17 cm design, each edge of the PNG was within one pixel of its target. I still need to measure the print on film.

## Preparing an order in conversation

I connected the engine to a local MCP server. I can now ask an AI agent for twenty copies of a logo up to 10 × 8 cm. If I supply just the image, the agent needs to ask for the print dimensions.

The agent can save the order as JSON so I can check the sheets in the desktop app before exporting.

## Reviewing the order at the print shop

I’m planning a web pilot with a print shop to see whether a preview helps catch errors in size, quantity or rotation across orders prepared by different models. To make that review work in a browser, I first need to separate the Rust engine from the desktop app.
