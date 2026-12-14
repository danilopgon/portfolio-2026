---
slug: lazy-lands
order: 4
name: Lazy Lands
featured: false
public: true
verified: '2026-12-13'
stack: [Next.js, FastAPI, Supabase]
width: 1433
height: 624
image: /images/projects/lazy-lands-screen.webp
repo: https://github.com/danilopgon/lazy-lands
demo: https://lazy-lands.com
title:
  {
    'es': 'Preparar la próxima partida de Dungeons & Dragons',
    'en': 'Prepping the next Dungeons & Dragons session',
  }
teaser:
  es: 'La IA propone recuerdos. Quien dirige la partida decide cuáles pasan a la historia.'
  en: 'AI suggests memories. The Dungeon Master decides which ones become part of the story.'
summary:
  es: 'Juego a Dungeons & Dragons y también dirijo partidas. Empecé Lazy Lands para generar aventuras de una sola sesión. Al pasar a campañas de varios meses, necesitaba recordar qué había hecho el grupo y qué seguía pendiente.'
  en: 'I play Dungeons & Dragons and run games too. I started Lazy Lands as a one-shot generator. Once I expanded it to campaigns lasting months, I needed a way to track what the party had done and what they still owed people.'
role: { 'es': 'Desarrollo de producto y API', 'en': 'Product and API development' }
status: { 'es': 'Beta abierta', 'en': 'Open beta' }
caption: { 'es': 'Vista de campaña en Lazy Lands', 'en': 'Campaign view in Lazy Lands' }
sources:
  - {
      'url': 'https://github.com/danilopgon/lazy-lands/blob/587da4d0a7e447f8ea9ded99802d040202ea3ea0/docs/adrs/ADR-08-memory-layer-suggestions-to-facts.md',
      'es': 'Decisión sobre memoria',
      'en': 'Memory decision',
    }
  - {
      'url': 'https://github.com/danilopgon/lazy-lands/blob/587da4d0a7e447f8ea9ded99802d040202ea3ea0/services/api/app/modules/sessions/application/commands/recover_memory_suggestions.py',
      'es': 'Recuperar sugerencias',
      'en': 'Recovering suggestions',
    }
  - {
      'url': 'https://github.com/danilopgon/lazy-lands/pull/94',
      'es': 'Fallo parcial',
      'en': 'Partial failure',
    }
  - {
      'url': 'https://github.com/danilopgon/lazy-lands/blob/587da4d0a7e447f8ea9ded99802d040202ea3ea0/services/api/app/modules/memory/application/commands/create_memory_fact.py',
      'es': 'Guardar un recuerdo',
      'en': 'Saving a memory',
    }
  - {
      'url': 'https://github.com/danilopgon/lazy-lands/blob/587da4d0a7e447f8ea9ded99802d040202ea3ea0/services/api/app/modules/generation/application/generate_session.py',
      'es': 'Preparar la siguiente sesión',
      'en': 'Preparing the next session',
    }
  - {
      'url': 'https://github.com/danilopgon/lazy-lands/blob/587da4d0a7e447f8ea9ded99802d040202ea3ea0/services/api/tests/sessions/test_recover_memory_suggestions.py',
      'es': 'Pruebas de recuperación',
      'en': 'Recovery tests',
    }
---

# es

## De una aventura a una campaña

En octubre de 2025 preparaba una partida de Sombras sobre Phandalin. Estaba ajustando los encuentros para seis personajes de nivel tres con las reglas de 2024. Al mes siguiente ya exploraba cómo generar aventuras autoconclusivas.

En junio de 2026 trabajaba en la gestión de campañas, personajes y cronologías. Para preparar la siguiente partida, a veces importaba más una promesa de hacía cuatro sesiones que el resumen de la última.

En una campaña ficticia, una contrabandista consigue un barco para el grupo a cambio de que liberen a su hermana. Cuatro partidas después vuelven al puerto y la hermana sigue en la cárcel.

Si el resumen solo dice que consiguieron un barco, se pierde la deuda.

## La revisión al terminar la partida

Para la primera versión descarté la búsqueda semántica y un grafo de relaciones entre personajes por el trabajo que suponían. En ambos casos alguien tendría que distinguir la fuga que había preparado de lo que ocurrió en la mesa.

Al terminar la sesión, la IA propone qué guardar. Quien dirige puede aceptar, descartar o corregir cada propuesta. En este ejemplo, si la IA da a la hermana por libre, puedo aclarar que el grupo solo prometió liberarla.

## De la promesa a la siguiente escena

Con la promesa guardada, Lazy Lands puede sugerir que la contrabandista espere en el muelle. Esa escena solo podrá convertirse en un recuerdo cuando se registre la partida.

El borrador puede enlazar las propuestas con los recuerdos que las inspiraron. La API rechaza las referencias que no figuran entre los recuerdos activos de esa partida.

## Volver a una partida ya guardada

La sesión podía guardarse aunque fallara la generación de recuerdos. En la pantalla de revisión, un fallo y una partida sin nada que destacar podían dejar la misma lista vacía.

Ahora la pantalla distingue los dos casos y permite volver a pedir sugerencias sin tocar la sesión guardada.

Lazy Lands está en beta abierta. Todavía no sé si revisar las sugerencias lleva menos tiempo que releer las notas. Con Lorekeeper estoy investigando cómo rastrear cuándo cambió un dato entre partidas.

# en

## From one-shots to campaigns

In October 2025 I was preparing a game of Sombras sobre Phandalin, balancing encounters for six third-level characters under the 2024 rules. By November I was exploring how to generate one-shots.

By June 2026 I was working on campaign management, characters and timelines. A promise made four sessions ago could matter more for planning the next game than a recap of the last session.

In a fictional campaign, a smuggler gets the party a ship in exchange for her sister’s freedom. Four sessions later they return to port. Her sister is still in jail.

A recap that only mentions the ship leaves out the debt.

## Reviewing the session notes

I ruled out semantic search and a character relationship graph for the first release because of the work involved. Either way, someone still had to distinguish the planned jailbreak from what happened at the table.

At the end of each session, the DM can accept, dismiss or edit each AI suggestion. If the AI says the sister is free, I can correct the record. The party only promised to free her.

## From a promise to an opening scene

With the promise on record, Lazy Lands might suggest opening with the smuggler waiting on the docks. The scene can only become a memory once the game is logged.

The draft can link a suggestion to the memories behind it. The API rejects references outside the active set it supplied.

## Returning to a saved session

A session could be saved even if memory generation failed. On the review screen, a failure and a session with nothing worth remembering could leave the same empty list.

The screen now distinguishes the two outcomes and lets the DM retry without changing the saved session.

Lazy Lands is in open beta. I still don’t know whether reviewing suggestions takes less time than rereading the notes. In Lorekeeper I’m exploring how to trace a change back to the session where it happened.
