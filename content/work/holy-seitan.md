---
slug: holy-seitan
order: 2
name: Holy Seitan
featured: true
public: true
verified: '2026-12-13'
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
  es: 'Nuestro recetario vegano después de Notion'
  en: 'Moving our vegan cookbook out of Notion'
teaser:
  es: 'María y yo guardamos aquí las recetas que cocinamos y los cambios que queremos repetir.'
  en: 'María and I keep our recipes here, along with the changes we want to make again.'
summary:
  es: 'Si hoy comemos cuatro en vez de dos, necesito el doble de ingredientes. Si el crumble queda mejor con menos azúcar, quiero acordarme la próxima vez. En Holy Seitan puedo hacer las dos cosas sin perder la receta original.'
  en: 'Cooking for four instead of two means doubling the ingredients for one meal. If the crumble tastes better with less sugar, I want to remember that next time. Holy Seitan lets us do both and keep the original recipe.'
role:
  es: 'Desarrollo del recetario y la integración MCP'
  en: 'Cookbook development and MCP integration'
status:
  es: 'Creación y edición probadas en local'
  en: 'Creation and editing tested locally'
caption:
  es: 'Portada del recetario.'
  en: 'Cookbook homepage.'
---

# es

## Cocinar con la receta a la vista

Cuando María llegó al límite del plan gratuito de Notion, montamos Holy Seitan para guardar nuestras recetas veganas. En la cocina podemos dejar la pantalla encendida con los ingredientes a la vista mientras seguimos los pasos.

El botón ×2 recalcula las cantidades solo para esa comida. Para cambiar el azúcar del crumble de pera de 20 a 15 g, edito la receta.

Además del editor de la web, conecté el recetario por MCP a Claude y ChatGPT. Desde el chat puedo revisar una propuesta antes de guardarla.

## El azúcar del relleno y el de la cobertura

La vista previa me enseña qué ingredientes cambian y cómo quedan los pasos afectados.

Si «añade el azúcar» aparece dos veces, el agente tiene que indicar más texto para distinguir el relleno de la cobertura.

El servidor solo guarda los cambios de la propuesta que revisé. Si varía la cantidad, exige una propuesta nueva. Que el agente espere mi aprobación sigue dependiendo de que respete las instrucciones.

## Dos personas editando la misma receta

Si María corrige la temperatura del horno mientras reviso el azúcar, mi propuesta queda desfasada. El servidor bloquea el guardado hasta que revise el cambio sobre la última versión.

PostgreSQL guarda el historial de ambos editores. Volver a los 20 g crea una versión nueva y conserva las intermedias.

## Los 20 gramos del paso tres

El tercer paso del crumble repetía los 20 g de azúcar moreno de la lista de ingredientes. Si duplicábamos solo la lista de ingredientes, la lista diría 40 g y el paso seguiría diciendo 20.

Separé los ingredientes del texto en Markdown y dejé «el azúcar moreno» en la preparación. En la sopa de tomate pasaba lo contrario. Los 250 ml de agua y el bote de nata vegetal aparecían únicamente en el paso cinco. Hubo que incorporarlos a la lista para que también cambiaran con las raciones.

En octubre de 2026 migré 27 recetas. Pude separar los ingredientes de 16 automáticamente y tuve que revisar las otras 11.

## Quién puede guardar una receta

Supabase aplica los mismos permisos en el chat y en la web. El agente solo puede guardar si la cuenta conectada tiene permiso de edición.

Las 29 pruebas de extremo a extremo pasaron en local. Falta comprobar el flujo en el servidor desplegado.

# en

## Keeping the recipe in view

When María hit the limit on Notion’s free plan, we built Holy Seitan for our vegan recipes. In the kitchen we can keep the screen awake and see the ingredients alongside the instructions.

Tapping ×2 scales the quantities for one meal. To cut the sugar in the pear crumble from 20 to 15 g permanently, I edit the recipe.

I also connected the cookbook to Claude and ChatGPT via MCP. I can now review a proposed edit in chat before saving it.

## Sugar in the filling and the topping

The preview shows which ingredients change and the revised instructions alongside the originals.

If “add the sugar” appears twice, the agent has to supply enough context to distinguish the filling from the topping.

The server checks the edit against the proposal. Changing the quantity requires a new proposal. I still rely on the agent to wait for my approval.

## Two cooks editing the same recipe

If María corrects the oven temperature while I’m reviewing the sugar, my proposal is out of date. The server blocks the save until I review the change against the latest version.

PostgreSQL keeps a history of edits from both sources. Restoring the 20 g version creates a new entry and preserves the intervening edits.

## The 20 grams in step three

Step three of the pear crumble repeated the 20 g of brown sugar from the ingredient list. Double the list alone and it would say 40 g while the instructions still said 20.

I moved the ingredients out of the Markdown and left “the brown sugar” in the instructions. The tomato soup had the opposite problem. The 250 ml of water and the carton of plant-based cream appeared only in step five. Both had to go on the list so they would scale with the servings.

In October 2026 I migrated 27 recipes. I could extract ingredients automatically for 16. The other 11 needed review.

## Who can save a recipe?

Supabase enforces the same permissions in chat and on the web. The agent can only save changes if the connected account has editing rights.

All 29 end-to-end tests passed locally. I still need to verify the workflow on the deployed server.
