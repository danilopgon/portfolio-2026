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

## Primero, una propuesta

Si le pido a un agente que adapte una receta para cuatro personas, quiero ver qué cantidades ha calculado antes de cambiar la receta que compartimos en casa. Preparé dos caminos en el servidor MCP de Holy Seitan. El agente puede proponer una receta nueva o partir de una que ya tenemos guardada.

En ambos casos, la propuesta tiene un identificador ligado a su contenido. Si el agente cambia de idea sobre la cantidad de harina, tiene que presentar otra propuesta.

## Leer solo lo que cambia

Para una receta existente, la comparación muestra qué partes se modificarían. Así puedo comprobar si, además de ajustar la harina, el agente ha tocado el tiempo de horno.

El flujo pide al agente que espere mi aprobación. El servidor comprueba que el contenido coincide con la propuesta, pero por sí solo no puede demostrar que una persona la haya aprobado.

## Si alguien se adelanta

Entre la propuesta y el guardado, otra persona puede corregir la receta. Al guardar, el servidor comprueba la versión de partida y detecta el conflicto antes de sobrescribir esa corrección. El historial permite recuperar una versión anterior.

El agente actúa con la cuenta de quien inicia sesión. Las políticas de acceso por fila de Supabase limitan qué recetas puede leer y modificar. La PR #13 documenta pruebas locales de edición y permisos. La #14 amplía la cobertura a la creación de recetas. Queda por verificar el flujo en el servidor desplegado.

## La harina tenía que salir del Markdown

Para ajustar las raciones, separé las cantidades del texto de preparación. En la migración del 28 de octubre de 2026 se pudieron extraer los ingredientes de 16 recetas de forma automática. Las otras 11 necesitaron revisión. Después se comprobaron las 27.

# en

## Start with a proposal

If I ask an agent to scale a recipe to serve four, I want to check its arithmetic before changing the recipe we share at home. I built two paths into the Holy Seitan MCP server. The agent can propose a new recipe or start from one we already have.

Either way, the proposal has an identifier tied to its contents. If the agent changes its mind about how much flour to use, it needs to submit a fresh proposal.

## Read just the changes

For an existing recipe, the comparison highlights the parts that would change. I can check whether the agent also adjusted the baking time when I only asked it to change the flour.

The workflow instructs the agent to wait for my approval. The server checks that the content matches the proposal, but it cannot independently verify that a person approved it.

## When someone else saves first

Someone might correct the recipe while I review the proposal. On save, the server checks the original version and catches the conflict before the edit overwrites their correction. The history also lets me restore an earlier version.

The agent acts as the signed-in user. Supabase row-level security limits which recipes it can read and change. PR #13 documents local tests for edits and permissions. PR #14 extends coverage to recipe creation. The deployed server still needs verification.

## Getting the flour out of Markdown

To scale servings, I separated ingredient quantities from the cooking instructions. During the migration on 28 October 2026, automatic extraction worked for 16 recipes. The other 11 needed review. All 27 were checked afterwards.
