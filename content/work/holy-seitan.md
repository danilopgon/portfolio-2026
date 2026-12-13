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
  es: '¿Qué va a cambiar el agente en la receta?'
  en: 'What will the agent change in the recipe?'
teaser:
  es: 'Cómo revisar los cambios que propone la IA antes de guardar una receta.'
  en: 'How to review AI edits before saving a recipe.'
summary:
  es: 'Un recetario vegano donde puedes revisar los cambios del agente antes de guardar y recuperar versiones anteriores.'
  en: 'A vegan cookbook where you can review an agent’s edits before saving and restore earlier versions.'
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

## Una propuesta para la próxima vez

Cuando María llegó al límite del plan gratuito de Notion, montamos Holy Seitan para guardar nuestras recetas veganas. Lo pensamos para leer desde la encimera. Buscas la receta por nombre o etiqueta, dejas los ingredientes a la vista junto a la preparación y puedes mantener la pantalla encendida mientras cocinas.

Si hoy somos el doble a comer, basta con pulsar ×2. Cambian las cantidades y las raciones en pantalla. La próxima vez que abras la receta encontrarás las medidas de siempre. Pero si decides que el crumble de pera queda mejor con menos azúcar, quizá quieras conservar ese cambio.

Además del panel de edición, preparé una forma de hacer esa corrección desde una conversación con Claude o ChatGPT. Conecté el recetario a través de MCP para que el agente pueda leer la receta y proponer un cambio sin guardarlo todavía. Para una receta nueva, la propuesta incluye una vista previa y la dirección que tendrá en la web.

## Qué más ha tocado el agente

«Baja el azúcar del crumble de 20 a 15 gramos» parece una instrucción sencilla hasta que hay azúcar en dos partes de la receta. Para revisar el resultado, el servidor muestra qué ingredientes se añaden, se quitan, cambian de sitio o de cantidad. Si el agente también toca la preparación, puedo leer las líneas afectadas antes y después.

Limité las correcciones de texto a fragmentos que aparezcan una sola vez. Si el agente intenta sustituir «añade el azúcar» y la frase se repite en dos pasos, tiene que incluir más contexto. Así puedo distinguir una corrección en el relleno de otra en la cobertura.

El agente debe esperar mi aprobación. Al guardar, el servidor comprueba que los cambios coinciden con el identificador de la propuesta. Si cambia la cantidad otra vez, hace falta una propuesta nueva. Esa comprobación protege el contenido que revisé. La confirmación humana sigue dependiendo de que el agente respete la conversación.

## Dos personas editando la misma receta

Mientras yo reviso el azúcar, María podría corregir la temperatura del horno desde el panel. Si guardara la copia que leyó el agente al principio, perderíamos su corrección. Por eso tanto el panel como el agente tienen que indicar de qué versión parten. Si ya hay otra más reciente, el guardado se detiene y toca revisar el cambio sobre la receta actual.

Puse el historial en PostgreSQL para cubrir los dos caminos de edición. La base de datos conserva la versión anterior con cada cambio. Si después de probar el crumble preferimos las cantidades originales, podemos recuperar una versión completa. Esa restauración crea otra versión y deja intactas las intermedias.

## Los 20 gramos del paso tres

Para que funcionara el botón ×2 tuve que resolver antes un problema en las recetas originales. En el crumble de pera, el paso tres repetía los 20 g de azúcar moreno. Si duplicábamos solo la lista de ingredientes, la lista diría 40 g y el paso seguiría diciendo 20.

Separé los ingredientes del texto en Markdown y dejé «el azúcar moreno» en la preparación. En la sopa de tomate pasaba lo contrario. Los 250 ml de agua y el bote de nata vegetal aparecían únicamente en el paso cinco. Hubo que incorporarlos a la lista para que también cambiaran con las raciones.

De las 27 recetas de la migración de octubre de 2026, 16 se pudieron separar automáticamente y 11 necesitaron revisión. Después se comprobaron las 27. Esa misma estructura permite ahora que el agente señale un ingrediente concreto y cambie su cantidad sin reescribir la receta entera.

## Quién puede guardar una receta

El agente trabaja con la cuenta de quien lo conecta. Las reglas de acceso de Supabase se aplican también a las peticiones que llegan desde el chat. Tener una cuenta permite identificarse, pero solo quien tiene permiso de edición puede guardar.

Primero probé la edición, los conflictos y la restauración con Supabase en local. Al añadir la creación, las pruebas cubrieron también guardar un borrador oculto, resolver un título repetido sin ocupar la misma dirección y rechazar una escritura sin permisos. La última ejecución local completó las 29 comprobaciones de principio a fin. Queda por verificar el recorrido en el servidor desplegado.

# en

## A change for next time

When María hit the limit on Notion’s free plan, we built Holy Seitan to keep our vegan recipes together. We designed it to be read from the kitchen counter. You can find a recipe by name or tag, keep the ingredients in view alongside the instructions and leave the screen awake while you cook.

If twice as many people are coming to dinner, tap ×2. Quantities and servings change on screen. Next time you open the recipe, the original amounts will be there. But if you decide the pear crumble tastes better with less sugar, you might want that change to stick.

Alongside the admin editor, I added a way to make that correction in a conversation with Claude or ChatGPT. I connected the cookbook through MCP so the agent can read a recipe and propose an edit before saving anything. For a new recipe, the proposal includes a preview and the web address it will use.

## What else did the agent touch?

“Cut the sugar in the crumble from 20 to 15 grams” sounds straightforward until two parts of the recipe call for sugar. The server shows which ingredients the agent would add, remove, move or adjust. If it also edits the instructions, I can read the affected lines side by side with the originals.

I limited text edits to passages that appear exactly once. If the agent tries to replace “add the sugar” and that phrase appears in two steps, it has to supply more context. That lets me tell a change to the filling from one to the topping.

The agent is instructed to wait for my approval. On save, the server checks the edits against the proposal identifier. If the quantity changes again, the agent needs a fresh proposal. That check protects the content I reviewed. Human confirmation still depends on the agent following the instructions in the conversation.

## Two cooks editing the same recipe

While I’m reviewing the sugar, María might correct the oven temperature in the admin editor. Saving the copy the agent first read could wipe out her correction. Both the editor and the agent have to supply the version they started from. If a newer one exists, the save stops so we can review the edit against the current recipe.

I put the history in PostgreSQL to cover both ways of editing. The database keeps the previous version on every update. If we try the crumble and prefer the original quantities, we can restore an entire earlier recipe. Restoring it creates a new version and keeps everything in between.

## The 20 grams in step three

Before the ×2 button could work, I had to deal with how the original recipes were written. Step three of the pear crumble repeated the 20 g of brown sugar from the ingredient list. Double the list alone and it would say 40 g while the instructions still said 20.

I moved the ingredients out of the Markdown and left “the brown sugar” in the instructions. The tomato soup had the opposite problem. The 250 ml of water and the carton of plant-based cream appeared only in step five. Both had to go on the list so they would scale with the servings.

Of the 27 recipes in the October 2026 migration, 16 could be split automatically and 11 needed review. All 27 were checked afterwards. The same structure now lets the agent target one ingredient and change its quantity without rewriting the whole recipe.

## Who can save a recipe?

The agent works under the account of the person who connects it. Supabase applies the same access rules to requests from the chat. Signing in establishes who you are, but saving still requires editing rights.

I first tested edits, conflicts and restoration with a local Supabase instance. When I added recipe creation, the tests also covered saving a hidden draft, giving a repeated title a distinct URL and blocking a write without permission. The latest documented local run passed all 29 end-to-end checks. The workflow still needs verification on the deployed server.
