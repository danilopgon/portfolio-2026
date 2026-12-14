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
  es: 'Nuestro recetario vegano. Lo consultamos en la cocina y lo editamos desde ChatGPT.'
  en: 'Our vegan cookbook. We use it in the kitchen and edit it through ChatGPT.'
summary:
  es: 'María y yo usamos Holy Seitan a diario. Cuando cambiamos algo al cocinar, puedo pedírselo a ChatGPT y revisar cómo quedaría la receta antes de guardarla.'
  en: 'María and I use Holy Seitan every day. When we change something in the kitchen, I can ask ChatGPT to update the recipe and check the edit before saving it.'
role:
  es: 'Desarrollo del recetario y la integración MCP'
  en: 'Cookbook development and MCP integration'
status:
  es: 'En uso · Edición desde la web y ChatGPT'
  en: 'In use · Editing on the web and in ChatGPT'
caption:
  es: 'Portada del recetario.'
  en: 'Cookbook homepage.'
---

# es

## Cocinar con la receta a la vista

Cuando María llegó al límite del plan gratuito de Notion, montamos nuestro propio recetario vegano. En la cocina dejamos la pantalla encendida con los ingredientes a la vista mientras seguimos los pasos.

Hice la web y el panel de edición con Next.js. Guardo las recetas en PostgreSQL y uso Supabase para gestionar el acceso. Los ingredientes van separados de los pasos, así puedo recalcular las cantidades al cambiar las raciones.

El 12 de diciembre de 2026 quise simplificar nuestro plato de kebab. Suelo hacer las patatas en la freidora de aire a 190 °C durante 18 minutos. Si añadía el seitán al final, solo necesitaba la olla para el arroz.

## Las patatas eran congeladas

Le pedí a ChatGPT que actualizara la receta. Al leer la propuesta vi que daba por hecho que usábamos patatas frescas. Usamos las congeladas de bolsa. Lo aclaré, mantuve los 18 minutos y pedí que guardara el cambio.

Para editar desde el chat monté un servidor MCP en una función de Supabase. Me enseña qué ingredientes y pasos van a cambiar antes de guardar la receta.

El servidor comprueba que lo que va a guardar coincide con la propuesta. Si cambia una cantidad, exige otra propuesta. Para que el agente espere mi aprobación sigo dependiendo de que respete las instrucciones.

## Al final eran los tropezones

Al día siguiente, después de hacer gachas, pedí ajustar la harina y el agua. Luego reconsideré las raciones. Durante la conversación caí en que había echado demasiados tropezones a la sartén. Pedí volver a las cantidades originales y cambiar la preparación para servirlos aparte.

Lo hice con nuevas ediciones en el chat. También puedo recuperar una versión anterior desde el historial de PostgreSQL sin perder las intermedias. Si María guarda un cambio mientras tengo una propuesta abierta, tengo que pedir otra sobre la receta actualizada.

## Los vasos de agua que no cambiaban

Al revisar las gachas el día anterior había visto que, al cambiar las raciones, los vasos de agua escritos en los pasos seguían siendo los mismos. El multiplicador solo recalcula las cantidades de la lista de ingredientes.

Ya me había pasado al separar los ingredientes del texto de las recetas. Al pulsar ×2, el crumble pasaba a llevar 40 g de azúcar moreno, pero el tercer paso seguía pidiendo 20 g. Dejé la cantidad solo en la lista. En la sopa de tomate tuve que añadir los 250 ml de agua y el bote de nata vegetal que solo aparecían en el paso cinco.

De las 27 recetas que migré en octubre de 2026, pude separar los ingredientes de 16 automáticamente. Revisé las otras 11 a mano.

## Permisos de edición

Supabase aplica los mismos permisos en la web y en el chat. El agente solo puede guardar cambios con una cuenta que tenga permiso de edición.

Uso la edición desde ChatGPT con nuestras recetas. Las 29 comprobaciones automatizadas pasaron en local. Aún no he verificado todos los flujos en producción.

# en

## Keeping the recipe in view

When María hit the limit on Notion’s free plan, we built our own vegan cookbook. We can keep the screen awake in the kitchen and see the ingredients alongside the steps.

I built the site and recipe editor with Next.js. I store recipes in PostgreSQL and use Supabase to manage access. Keeping ingredients separate from the instructions lets me recalculate quantities when I change the serving count.

On 12 December 2026 I wanted to simplify our seitan kebab plate. I usually air-fry the chips for 18 minutes at 190 °C. If I added the seitan for the last few minutes, I’d only need a pan for the rice.

## We use frozen chips

I asked ChatGPT to update the recipe. Reading the proposed edit, I noticed it assumed we were starting with fresh potatoes. We use frozen chips straight from the bag. I corrected that, kept the 18 minutes and asked it to save the change.

To edit recipes in chat, I built an MCP server as a Supabase Edge Function. It shows me which ingredients and steps will change before I save the recipe.

The server checks that the edit matches the proposal. A change in quantity requires a new proposal. I still rely on the agent to follow instructions and wait for my approval.

## It was the toppings

The next day, after making gachas, I asked to adjust the flour and water. Then I reconsidered the serving count. As we went back and forth, I realised I’d mixed too many toppings into the pan. I asked ChatGPT to put the quantities back and change the instructions to serve the toppings on the side.

I made those edits in chat. I can also restore an earlier version from the PostgreSQL history without losing the intervening edits. If María saves a change while I have a proposal open, I need a fresh proposal based on the updated recipe.

## The glasses of water stayed the same

The day before, I’d noticed that changing the servings for gachas left the number of glasses of water in the instructions untouched. The multiplier only scales quantities in the ingredient list.

I’d run into this when I separated ingredients from the recipe text. Tapping ×2 doubled the brown sugar in the crumble to 40 g, but step three still called for 20 g. I kept the quantity in the list alone. For tomato soup, I had to add the 250 ml of water and the carton of plant-based cream that appeared only in step five.

I migrated 27 recipes in October 2026. I could extract ingredients automatically for 16 and reviewed the other 11 by hand.

## Editing permissions

Supabase applies the same permissions on the web and in chat. The agent can only save changes through an account with editing rights.

I use ChatGPT to edit our own recipes. All 29 automated checks passed locally. I haven’t verified every workflow in production yet.
