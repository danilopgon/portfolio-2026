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

## Del editor web al chat

Cuando María llegó al límite del plan gratuito de Notion, montamos nuestro propio recetario vegano. Hice la web y el editor con Next.js. Guardo las recetas en PostgreSQL y uso Supabase para gestionar el acceso.

Si le preguntaba a ChatGPT cómo mejorar un paso y me convencía la respuesta, aún tenía que abrir el editor, buscar la receta y copiar el cambio. Quería poder terminar esa tarea en la misma conversación.

Para eso monté un servidor MCP en una Edge Function de Supabase. Es la conexión que permite a ChatGPT buscar una receta, leer la versión que tenemos guardada y proponer una modificación con los permisos de mi cuenta.

## Revisar antes de guardar

El 12 de diciembre de 2026 le pedí a ChatGPT que simplificara nuestro plato de kebab. Quería añadir el seitán a la freidora de aire en los últimos minutos de las patatas y usar la olla solo para el arroz.

Al revisar los pasos vi que había dado por hecho que las patatas eran frescas. En casa usamos las congeladas de bolsa. Lo aclaré, mantuve los 18 minutos a 190 °C y pedí que guardara la corrección.

Separé la edición en dos operaciones. La primera devuelve los cambios y un identificador de propuesta. La segunda comprueba ese identificador antes de escribir. Si se altera un paso, hace falta otra propuesta. El servidor puede comprobar que el contenido coincide, pero sigo dependiendo del agente para que espere mi aprobación.

## Al final eran los tropezones

Al día siguiente, después de hacer gachas, pedí ajustar la harina y el agua. Luego reconsideré las raciones. Durante la conversación caí en que había echado demasiados tropezones a la sartén.

Desde el chat volví a poner las cantidades originales y cambié los pasos para servir los tropezones aparte. También puedo recuperar una versión anterior desde el historial sin perder las intermedias.

La web y el chat editan la misma receta. Si María guarda un cambio mientras reviso una propuesta, la versión que leyó ChatGPT ya está desfasada. El servidor rechaza la edición y tengo que pedir otra propuesta sobre la última versión.

## Los vasos de agua que no cambiaban

Al revisar las gachas el día anterior había visto que, al cambiar las raciones, los vasos de agua escritos en los pasos seguían siendo los mismos. El multiplicador solo recalcula las cantidades de la lista de ingredientes.

Ya me había pasado al separar los ingredientes del texto de las recetas. Al pulsar ×2, el crumble pasaba a llevar 40 g de azúcar moreno, pero el tercer paso seguía pidiendo 20 g. Dejé la cantidad solo en la lista. En la sopa de tomate tuve que añadir los 250 ml de agua y el bote de nata vegetal que solo aparecían en el paso cinco.

De las 27 recetas que migré en octubre de 2026, pude separar los ingredientes de 16 automáticamente. Revisé las otras 11 a mano.

## Permisos de edición

Solo las cuentas con permiso de edición pueden guardar cambios. Desde el panel puedo revocar el acceso de ChatGPT.

Uso la edición desde ChatGPT con nuestras recetas. Las 29 comprobaciones automatizadas pasaron en local. Aún no he verificado todos los flujos en producción.

# en

## From the web editor to chat

When María hit the limit on Notion’s free plan, we built our own vegan cookbook. I built the site and editor in Next.js, stored the recipes in PostgreSQL and used Supabase to manage access.

If I asked ChatGPT how to improve a step and liked the answer, I still had to open the editor, find the recipe and copy the change across. I wanted to finish the job in the same conversation.

I set up an MCP server as a Supabase Edge Function. It lets ChatGPT look up a recipe, read our saved version and propose an edit using my account’s permissions.

## Reviewing an edit before saving

On 12 December 2026 I asked ChatGPT to simplify our seitan kebab plate. I wanted to add the seitan to the air fryer for the last few minutes of cooking the chips. That would leave just the rice to cook on the hob.

Reading the revised steps, I spotted an assumption. ChatGPT had started with fresh potatoes. We use frozen chips straight from the bag. I clarified that, kept the cooking time at 18 minutes at 190 °C and asked it to save the correction.

I split editing into two operations. The first returns the proposed changes and a proposal ID. The second checks that ID before writing. Changing a step requires a new proposal. The server can verify that the content matches, but I still rely on the agent to wait for my approval.

## It was the toppings

The next day, after making gachas, I asked to adjust the flour and water. Then I reconsidered the serving count. As we went back and forth, I realised I’d mixed too many toppings into the pan.

I asked ChatGPT to put the original quantities back and change the instructions to serve the toppings on the side. I can also restore a previous version from the history without losing the edits in between.

The web editor and chat share the same recipe. If María saves a change while I’m reviewing a proposal, the version ChatGPT read is out of date. The server rejects the edit and I need a new proposal based on the latest version.

## The glasses of water stayed the same

The day before, I’d noticed that changing the servings for gachas left the number of glasses of water in the instructions untouched. The multiplier only scales quantities in the ingredient list.

I’d run into this when I separated ingredients from the recipe text. Tapping ×2 doubled the brown sugar in the crumble to 40 g, but step three still called for 20 g. I kept the quantity in the list alone. For tomato soup, I had to add the 250 ml of water and the carton of plant-based cream that appeared only in step five.

I migrated 27 recipes in October 2026. I could extract ingredients automatically for 16 and reviewed the other 11 by hand.

## Editing permissions

Only accounts with editing rights can save changes. I can revoke ChatGPT’s access from the admin panel.

I use ChatGPT to edit our own recipes. All 29 automated checks passed locally. I haven’t verified every workflow in production yet.
