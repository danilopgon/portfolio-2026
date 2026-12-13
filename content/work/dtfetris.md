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
  es: '¿Cómo encajar un pedido en hojas de 58 × 100 cm?'
  en: 'How do you fit an order onto 58 × 100 cm sheets?'
teaser:
  es: 'Cómo encajar los diseños de un pedido en planchas de 58 × 100 cm sin invadir el margen de impresión.'
  en: 'How to fit an order’s designs onto 58 × 100 cm sheets while keeping the print margins clear.'
summary:
  es: 'Hice DTFetris para dejar de colocar a mano cada diseño sobre las planchas de impresión textil. Ahora preparo el pedido en el escritorio, reviso cómo encajan las piezas y exporto un archivo por plancha.'
  en: 'I built DTFetris to stop arranging artwork by hand on sheets of transfer film. Now I can set up an order in the desktop app, check the layout and export one file per sheet.'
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

## El pedido que me hizo volver a DTFetris

En El Rincón del Trabajador necesitábamos aprovechar mejor cada plancha de impresión DTF. Empecé a automatizar la distribución de los diseños, pero dejé el proyecto a medias para dedicarme a otros proyectos personales.

Entonces me tocó preparar un pedido de 44 piezas, con ocho referencias y dos colores. Volvía a tener delante la tarea que quería ahorrarme. Retomé DTFetris con ese pedido sobre la mesa.

Un mismo dibujo puede ir pequeño en el pecho de una camiseta y grande en la espalda de otra. Antes de transferirlo a la tela hay que imprimir todas las copias sobre film. DTFetris reúne los diseños de un pedido en una aplicación de escritorio donde se indican las medidas máximas, la cantidad y si se permite girar cada diseño.

La primera versión reservaba la caja entera que pedía el usuario. Para un logotipo de proporción 2 a 1 con un máximo de 20 × 20 cm, eso dejaba media caja vacía. Cambié el cálculo para ajustar el dibujo visible sin deformarlo. Ahora ese logotipo ocupa 20 × 10 cm y el resto queda disponible para otra pieza.

También cambió el espacio disponible en la plancha. El proveedor pasó de 60 a 58 cm de ancho útil y, en un encargo, unas piezas finas quedaron pegadas al borde. Separé el margen exterior de la distancia entre copias. Los trabajos nuevos parten de 58 × 100 cm, con 10 mm libres por cada lado y 3 mm entre piezas. Los antiguos que se guardaron sin margen siguen abriéndose con el borde a cero.

## Antes de abrir otra plancha

Con esos márgenes quedan 56 × 98 cm para colocar los dibujos. Una pieza de 57 × 20 cm solo cabe si puede girar. Si el diseño lo impide, abrir otra plancha idéntica no resuelve nada. La aplicación señala qué copia se ha quedado fuera y conserva la distribución de las demás.

Estudié la biblioteca rectangle-pack. Había que preparar las planchas de antemano y su respuesta de éxito o fallo para el conjunto dejaba pendiente cómo identificar esas copias. También habría que adaptar el giro por diseño.

Implementé en Rust una variante de MaxRects. Empieza por las piezas de mayor superficie y prueba cada copia en los huecos de todas las planchas abiertas. Entre las posiciones posibles prefiere la que deja menos espacio sobrante en el lado más ajustado. Solo abre otra plancha cuando agota esas opciones.

Los desempates siguen un orden fijo. Puedo introducir los mismos diseños en otro orden y obtener la misma composición. La contrapartida es que una buena elección para la pieza actual puede dejar un hueco difícil de aprovechar después. El motor no garantiza el mínimo de planchas.

## Medir el PNG que llega a imprenta

Al exportar, la aplicación comprueba de nuevo que ninguna pieza invade el margen y genera un PNG por plancha a 300 ppp. Para un encargo real se configuraron 20 mm de margen y 13 mm entre piezas. Al medir los tres PNG, el borde libre más estrecho era de 20 mm.

Quedaba otra fuente de error. Al importar un SVG con espacio transparente alrededor, medir el dibujo a la resolución original podía desplazar sus bordes al ampliarlo. Ahora la aplicación mide los SVG nuevos sobre una imagen de al menos 4700 píxeles en el lado largo. Para repetir la medición en un trabajo guardado hay que volver a importar el archivo.

La prueba reproduce el problema con un SVG de 235 × 235 unidades y un dibujo de 17 cm. Al leer los píxeles del PNG exportado, cada borde quedó a un píxel o menos de su posición prevista. Falta comprobar cómo interpreta el archivo el software de impresión y medir la copia sobre el film.

## Preparar el pedido desde una conversación

Ya puedo pedirle a un agente de IA que tome un logotipo de una carpeta, prepare veinte copias de hasta 10 × 8 cm y permita girarlas. El servidor MCP local le da acceso al motor sin tener que abrir la ventana de DTFetris. Si faltan los centímetros, el agente debe preguntarlos. El tamaño en píxeles no dice cuánto debe ocupar el logotipo en la camiseta.

Preparar y exportar son dos pasos distintos. El agente puede guardar el pedido en JSON para que abra las planchas en el escritorio y las revise antes de pedir los PNG.

## Próximo paso · piloto web en un taller

Quiero llevar esa revisión a la web. El plan es extraer el núcleo de Rust para que el escritorio, la web y el servidor MCP compartan las reglas de composición.

El piloto con un taller está pendiente. Quiero comparar cómo interpretan distintos modelos las instrucciones del encargo y comprobar si la vista previa permite detectar errores de tamaño, cantidad o giro antes de mandar el trabajo a imprimir.

# en

## The order that brought me back to DTFetris

At El Rincón del Trabajador we needed to make better use of each sheet of direct-to-film transfer material. I started automating the layout, then put the project aside halfway through to work on other personal projects.

Then I had to prepare an order for 44 pieces across eight product codes and two colours. I was back to doing the very job I’d set out to automate. That order got me working on DTFetris again.

A print shop might put a small logo on the chest of one T-shirt and a large version on the back of another. Before the artwork goes onto fabric, every copy has to fit on sheets of transfer film. DTFetris is a desktop app where you collect the artwork for an order, set maximum dimensions and copy counts, and decide which designs can rotate.

The first version reserved the entire box you specified. Give a logo twice as wide as it is tall a 20 × 20 cm box and half of it would sit empty. I changed the calculation to fit the visible artwork within those bounds while preserving its proportions. The logo now takes up 20 × 10 cm, leaving room for another piece.

The sheet itself changed too. The supplier reduced the usable width from 60 to 58 cm, and some narrow pieces in one order ended up right against the edge. I gave the outer margin its own setting, separate from the gap between copies. New jobs start with a 58 × 100 cm sheet, 10 mm clear on each side and 3 mm between pieces. Older jobs saved without a margin still open with a zero margin.

## Before opening another sheet

Those margins leave 56 × 98 cm for artwork. A 57 × 20 cm piece only fits if it can turn sideways. If the design rules that out, another identical sheet won’t help. The app flags the individual copy that didn’t fit and keeps the rest of the layout.

I looked at the rectangle-pack library. It expected a set of sheets up front and returned success or failure for the whole job. I’d still have to work out how to report individual copies and handle rotation per design.

I implemented a variant of MaxRects in Rust. It starts with the largest pieces by area and tries each copy in the free spaces on every open sheet. It prefers the position with the least room left over on the tighter side. Only when those options run out does it open another sheet.

Fixed tie-breaking rules mean I can enter the same designs in a different order and get the same layout. A snug fit now can leave an awkward gap later, so the engine can’t guarantee the fewest possible sheets.

## Measuring the file that goes to print

On export, the app checks again that every piece clears the margin and writes one PNG per sheet at 300 dpi. One order called for a 20 mm margin and 13 mm between pieces. Across the three exported PNGs, the narrowest clear border measured 20 mm.

There was another source of error. When an SVG had transparent padding, measuring the artwork at its original resolution could shift the edges as it scaled up. The app now measures newly imported SVGs on an image at least 4,700 pixels along its longest side. To update the measurements in a saved job, you need to import the file again.

A regression test uses a 235 × 235 unit SVG and a 17 cm print. Reading the exported PNG pixel by pixel put each edge within one pixel of its intended position. I still need to check how the print software interprets the file and measure the result on film.

## Preparing an order in conversation

I can already ask an external agent to pick up a logo from a folder, make twenty copies up to 10 × 8 cm each and allow rotation. A local MCP server gives the agent access to the engine without opening the DTFetris window. If the physical dimensions are missing, the agent needs to ask. Pixel counts can’t tell it how large the logo should be on a shirt.

Preparation and export are separate steps. The agent can save the job as JSON so I can check the sheets on the desktop before asking for the PNG files.

## Next step · a web pilot with a print shop

I want to bring that review step to the browser. The plan is to extract the Rust core so the desktop app, web interface and MCP server share the same layout rules.

The print shop pilot is still ahead. I want to compare how different models interpret an order and see whether the preview helps catch mistakes in size, quantity or orientation before printing.
