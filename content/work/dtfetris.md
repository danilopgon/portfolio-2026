---
slug: dtfetris
order: 1
name: DTFetris
featured: true
public: true
verified: '2026-12-15'
chapterIds: [order, packing, mcp, png-check, workshop]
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
  - url: https://github.com/danilopgon/DTFetris/pull/17
    es: 'Preparación y verificación del pedido de 44 piezas'
    en: 'Preparing and verifying the 44-piece order'
title:
  es: 'El pedido de 44 piezas por el que retomé DTFetris'
  en: 'The 44-piece order that got me back to building DTFetris'
teaser:
  es: 'Una aplicación de escritorio que distribuye los diseños de un pedido en planchas de impresión textil.'
  en: 'A desktop app that arranges artwork on sheets of transfer film for textile printing.'
summary:
  es: 'Al preparar un pedido de 44 piezas para la tienda de mi madre, vi que varios diseños se solapaban. Retomé DTFetris, encajé todo en una plancha desde el chat y comprobé el PNG con un script independiente.'
  en: 'Several pieces overlapped when I laid out a 44-piece order for my mum’s shop. I picked up DTFetris again, laid everything out on one sheet through chat and checked the PNG with an independent script.'
description:
  es: 'Cómo preparé 44 piezas para impresión DTF con Rust y un servidor MCP local y verifiqué el PNG a 300 ppp.'
  en: 'How I used Rust and a local MCP server to lay out 44 pieces for DTF printing and verify the 300 dpi PNG.'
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

En El Rincón del Trabajador, la tienda de ropa laboral de mi madre, preparábamos las planchas en Photopea. El 25 de octubre de 2026 me tocó colocar 44 piezas de ocho diseños en dos colores, desde pequeños detalles hasta estampados para la espalda.

Al revisar la plancha vi que varias piezas se pisaban. Había dejado DTFetris a medias y acababa de encontrar el pedido con el que quería terminarlo.

## Antes de abrir otra plancha

Para cada diseño indico cuánto puede medir en la prenda, cuántas copias necesito y si puedo girarlo. Adapté [MaxRects en Rust](source:5) para colocar primero las piezas grandes y buscar huecos en todas las planchas antes de abrir otra. Si una pieza ni siquiera cabe en una plancha vacía, puedo ver cuál es y conservar el resto del trabajo.

## Preparar el pedido desde una conversación

Conecté el motor a un servidor MCP local para preparar [el pedido de 44 piezas](source:14) desde el chat. Lo guardé en JSON, lo volví a abrir y probé varias medidas de plancha.

Con 3 mm entre piezas me cabía todo en 60 × 86 cm. Al ver la distribución me pareció que iba a costar meter las tijeras. Al ampliar el hueco a 10 mm necesité nueve centímetros más de plancha.

## Del archivo a la impresión

La aplicación bloquea la exportación si hay solapes o si alguna pieza invade el margen o la separación que he pedido. Con un script independiente comprobé en el PNG que la tinta quedaba dentro de los huecos previstos para las 44 piezas y que el archivo conservaba la separación y la resolución de 300 ppp.

Para comprobar el tamaño del dibujo usé un SVG de prueba con espacio transparente alrededor. Ahora mido la parte visible a mayor resolución al importarlo. En el PNG de esa prueba, cada borde quedó a un píxel o menos de donde debía estar.

## Cuando cambió el ancho de la plancha

Cuando el proveedor redujo el ancho útil de 60 a 58 cm, tuve que cambiar el formato de las planchas. En otro encargo, unas piezas finas quedaron demasiado cerca del borde. Desde entonces puedo ajustar por separado el margen y la distancia entre piezas. Los pedidos antiguos se abren con sus medidas originales.

En un futuro piloto web quiero probar la vista previa con un taller y ver qué errores de tamaño, cantidad o giro detectan al revisar pedidos preparados por distintos modelos.

# en

## Laying out the artwork by hand

At El Rincón del Trabajador, my mum’s workwear shop, we used Photopea to lay out transfer sheets. On 25 October 2026 I had 44 pieces to fit on a sheet. The order covered eight designs in two colours, from tiny details to full back prints.

When I checked the layout, several pieces overlapped. I’d left DTFetris half-built. Now I had the order I wanted to finish it with.

## Before opening another sheet

For each design I set the maximum print size on the garment, the number of copies and whether I can rotate it. I adapted [MaxRects in Rust](source:5) to place the largest pieces first and check every open sheet for space before starting another. If a piece won’t fit even on an empty sheet, I can see which one it is and keep the rest of the layout.

## Preparing an order in conversation

I connected the engine to a local MCP server so I could prepare [the 44-piece order](source:14) in chat. I saved the job as JSON, reopened it and tried a few sheet sizes.

With 3 mm between pieces, everything fitted on a 60 × 86 cm sheet. Looking at the layout, I could barely see room to get the scissors in. Widening the gap to 10 mm took another nine centimetres of film.

## From file to print

The app blocks export if pieces overlap, cross a margin or sit too close together. I used an independent script to check that the ink stayed within the 44 planned rectangles and that the file preserved the spacing and 300 dpi resolution.

To check the print size, I used a test SVG with transparent padding. I now measure the visible artwork at a higher resolution on import. In that test, each edge of the artwork landed within one pixel of its target in the PNG.

## When the sheet width changed

When the supplier cut the usable width from 60 to 58 cm, I had to change the sheet format. Some narrow pieces also ended up too close to the edge on one order. I made the margins and gaps adjustable independently. Older jobs still open with their original dimensions.

In a future web pilot I want to try the preview with a print shop and see which errors in size, quantity or rotation the team spots when reviewing orders prepared by different models.
