---
slug: holy-seitan
order: 2
name: Holy Seitan
featured: true
public: true
verified: '2026-12-15'
chapterIds: [editor, recipe-version, toppings, portions, permissions]
stack: [Next.js, Supabase, PostgreSQL, MCP]
width: 1418
height: 796
image: /images/projects/holy-seitan-screen.webp
repo: https://github.com/danilopgon/holy-seitan
demo: https://holy-seitan.danilopgon.com/
sources:
  - url: https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/README.md
    es: 'El recetario en la cocina'
    en: 'Using the cookbook in the kitchen'
  - url: https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/supabase/migrations/20261028115729_recipe_versions_and_history.sql
    es: 'Historial y restauración en PostgreSQL'
    en: 'History and restoration in PostgreSQL'
  - url: https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/scripts/mcp-smoke.ts
    es: 'Pruebas del flujo completo'
    en: 'End-to-end tests'
  - url: https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/docs/mcp.md
    es: 'Permisos del agente'
    en: 'Agent permissions'
  - url: https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/supabase/functions/mcp/tools/recipe-edits.ts
    es: 'Comparación de cambios'
    en: 'Comparing edits'
  - url: https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/supabase/functions/mcp/tools/recipes.ts
    es: 'Propuestas y versiones'
    en: 'Proposals and versions'
  - url: https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/docs/ingredients-migration.md
    es: 'Migración de ingredientes'
    en: 'Ingredient migration'
  - url: https://github.com/danilopgon/holy-seitan/issues/9
    es: 'Edición de recetas'
    en: 'Recipe editing'
  - url: https://github.com/danilopgon/holy-seitan/pull/13
    es: 'Pruebas de edición'
    en: 'Editing tests'
  - url: https://github.com/danilopgon/holy-seitan/pull/14
    es: 'Pruebas de creación'
    en: 'Creation tests'
title:
  es: 'Editar nuestro recetario desde el chat'
  en: 'Editing our cookbook in chat'
teaser:
  es: 'Nuestro recetario vegano. Lo consultamos en la cocina y lo editamos desde ChatGPT.'
  en: 'Our vegan cookbook. We use it in the kitchen and edit it through ChatGPT.'
summary:
  es: 'María y yo llevábamos más de un año cocinando con Holy Seitan. Lo más pesado era pasar cada receta a Markdown. Conecté el recetario a ChatGPT para crear y revisar recetas en la misma conversación.'
  en: 'María and I had been cooking with Holy Seitan for over a year. Rewriting recipes in Markdown was still a chore. I connected our cookbook to ChatGPT so we could draft and review recipes in one conversation.'
description:
  es: 'Cómo conecté nuestro recetario vegano a ChatGPT con MCP y Supabase para revisar cada receta antes de guardarla.'
  en: 'How I connected our vegan cookbook to ChatGPT with MCP and Supabase so we can review new recipes and edits before saving.'
role:
  es: 'Desarrollo del recetario y la integración MCP'
  en: 'Cookbook development and MCP integration'
status:
  es: 'En uso en casa'
  en: 'In daily use'
caption:
  es: 'Portada del recetario.'
  en: 'Cookbook homepage.'
---

# es

## Del editor web al chat

Cuando María llegó al límite del plan gratuito de Notion, hice nuestro propio recetario vegano con Next.js y Supabase. Lo usábamos a diario, pero [crear y editar recetas](source:8) llevaba tiempo.

Cada receta que encontraba en internet venía en un formato distinto. Tenía que separar los ingredientes, pasar los pasos a Markdown y llevarlo todo al editor. Si le preguntaba a ChatGPT cómo mejorar un paso, también tenía que buscar la receta y copiar la respuesta a mano.

## Revisar antes de guardar

Monté un servidor MCP en una Edge Function de Supabase. Desde el chat puedo pedir una vista previa de una receta nueva o ver qué cambiaría en una que ya tenemos.

El servidor asigna un identificador a cada propuesta. Al guardar, comprueba que el contenido y la versión de la receta coinciden con ese identificador. Si María ha editado la receta mientras tanto, tengo que revisar otra propuesta sobre la última versión. El servidor tampoco sabe si he dado el visto bueno. Confío en que ChatGPT espere mi aprobación.

Lo vi claro al simplificar nuestro plato de kebab. Quería echar el seitán a la freidora de aire durante los últimos minutos de las patatas y dejar la olla para el arroz. Al leer los pasos vi que ChatGPT daba por hecho que las patatas eran frescas.

En [DTFetris](case:dtfetris) puedo comprobar por código si dos piezas se solapan. Aquí me tocaba a mí saber qué patatas compramos. Le aclaré que usamos las congeladas de bolsa y mantuvimos los 18 minutos a 190 °C.

## Al final eran los tropezones

Después de hacer gachas pedí ajustar la harina y el agua. Mientras hablábamos de las raciones caí en que había echado demasiados tropezones a la sartén. Dejé las cantidades como estaban y cambié los pasos para servir los tropezones aparte.

## Los vasos de agua que no cambiaban

Al cambiar las raciones de las gachas, los vasos de agua escritos en los pasos seguían siendo los mismos. El multiplicador solo recalcula la lista de ingredientes.

Ya me había pasado con el crumble. Al pulsar ×2, la lista pedía 40 g de azúcar moreno y el tercer paso seguía pidiendo 20 g. Dejé la cantidad solo en la lista. De las 27 recetas que migré, pude separar los ingredientes de 16 automáticamente y revisé las otras 11 a mano.

## Permisos de edición

ChatGPT usa los [permisos de mi cuenta](source:4). Solo puedo guardar cambios si tengo permiso de edición y puedo revocar el acceso de ChatGPT desde el panel.

Ya edito nuestras recetas desde el chat. Aún me quedan casos que solo he probado en local.

# en

## From the web editor to chat

When María hit the limit on Notion’s free plan, I built our own vegan cookbook with Next.js and Supabase. We used it daily, but [adding and editing recipes](source:8) took time.

Every recipe I found online came in a different format. I had to separate out the ingredients, format the instructions in Markdown and copy everything into the editor. If I asked ChatGPT how to improve a step, I still had to find the recipe and copy the answer across.

## Reviewing an edit before saving

I set up an MCP server as a Supabase Edge Function. In chat I can preview a new recipe or see what would change in one we already use.

The server gives each proposal an ID. When I save, it checks the content and recipe version against that ID. If María has edited the recipe in the meantime, I need to review a fresh proposal based on the latest version. The server can’t tell whether I’ve approved the edit. I rely on ChatGPT to wait for my go-ahead.

I saw why that mattered when I asked ChatGPT to simplify our seitan kebab plate. I wanted to put the seitan in the air fryer for the last few minutes of cooking the chips, leaving just the rice to cook on the hob. Reading through the steps, I spotted that ChatGPT had assumed we’d be using fresh potatoes.

In [DTFetris](case:dtfetris) I can write a check to catch overlapping pieces. Here I had to know which chips we buy. I explained that we use frozen chips straight from the bag and kept the cooking time at 18 minutes at 190 °C.

## It was the toppings

After making gachas, I asked ChatGPT to adjust the flour and water. As we talked through the serving sizes, I realised I’d mixed too many toppings into the pan. I kept the original quantities and changed the instructions to serve the toppings on the side.

## The glasses of water stayed the same

When I changed the serving count for gachas, the number of glasses of water in the instructions stayed the same. The multiplier only scales the ingredient list.

I’d seen this with our crumble too. Tapping ×2 brought the brown sugar up to 40 g in the list while step three still called for 20 g. I kept the quantity in the list alone. Of the 27 recipes I migrated, I could extract ingredients automatically for 16 and reviewed the other 11 by hand.

## Editing permissions

ChatGPT uses [my account’s permissions](source:4). I need editing rights to save changes and can revoke ChatGPT’s access from the admin panel.

I already use chat to edit our recipes. I’ve only tested some workflows locally.
