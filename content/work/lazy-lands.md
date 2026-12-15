---
slug: lazy-lands
order: 4
name: Lazy Lands
featured: false
public: true
verified: '2026-12-15'
chapterIds: [port, memory, recovery]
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
description:
  es: 'Lazy Lands ayuda a preparar partidas de Dungeons & Dragons. Revisa las sugerencias de la IA y elige qué recordar para la próxima sesión.'
  en: 'Plan Dungeons & Dragons sessions with Lazy Lands. Review AI suggestions and choose what your campaign should remember for the next game.'
summary:
  es: 'Empecé Lazy Lands para generar aventuras de Dungeons & Dragons que pudiera dirigir en una tarde. Al preparar campañas de varios meses, necesitaba recordar qué había prometido el grupo y a quién. Ahora elijo qué recuerdos usará la IA al preparar la próxima sesión.'
  en: 'I started Lazy Lands to generate Dungeons & Dragons one-shots I could run in an afternoon. Once I started planning months-long campaigns, I needed to keep track of what the party had promised and to whom. I now choose which memories the AI uses to plan the next session.'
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

## Una deuda en el puerto

En octubre de 2025 preparaba una partida de Sombras sobre Phandalin. Estaba ajustando los encuentros para seis personajes de nivel tres con las reglas de 2024. Al mes siguiente ya exploraba cómo generar aventuras autoconclusivas.

Imaginemos una campaña en la que una contrabandista consigue un barco para el grupo. A cambio, los personajes prometen sacar a su hermana de la cárcel. Tengo preparada la fuga, pero los jugadores deciden zarpar esa misma noche.

Cuatro sesiones después vuelven al puerto. Si mis notas solo dicen que consiguieron un barco, es fácil que se me olvide que la hermana sigue entre rejas.

## Qué guardo al terminar la partida

Para separar mis planes de lo que ocurrió en la mesa, decidí [revisar cada recuerdo que propone la IA](source:1). Puedo aceptarlo, corregirlo o descartarlo. Si la IA da por hecha la fuga, guardo la promesa de liberarla.

Al preparar la vuelta al puerto, Lazy Lands puede usar esa promesa para sugerirme que la contrabandista espere en el muelle. Hasta que juguemos la escena, se queda en el borrador.

## Cuando la lista aparece vacía

La sesión podía guardarse aunque fallara la IA. Al volver a abrirla, veía la misma lista vacía que cuando la IA había revisado las notas y no encontraba nada que destacar.

Ahora la pantalla indica si hubo un fallo y puedo [volver a pedir sugerencias](source:2) sin sobrescribir la sesión guardada.

Lazy Lands está en beta abierta. Aún quiero averiguar si tardo menos en revisar las sugerencias que en releer mis notas. Para rastrear cómo cambió un acuerdo de una sesión a otra, estoy desarrollando [Lorekeeper](case:lorekeeper).

# en

## A debt at the docks

In October 2025 I was preparing a game of Sombras sobre Phandalin, balancing encounters for six third-level characters under the 2024 rules. By November I was exploring how to generate one-shots.

Imagine a campaign where a smuggler gets the party a ship. In return, they promise to break her sister out of jail. I’ve prepped the jailbreak, but the players decide to set sail that very night.

Four sessions later, they return to port. If my notes only mention the ship, it’s easy to forget that her sister is still behind bars.

## What I keep after a session

To keep my plans separate from what happened at the table, I decided to [review each memory the AI suggests](source:1). I can accept, edit or dismiss it. If the AI treats the jailbreak as a done deal, I edit the entry to record the promise.

When I prep the return to port, Lazy Lands can use that promise to suggest opening with the smuggler waiting on the docks. Until we play that scene, it stays in the draft.

## When the list comes back empty

I could save a session even if the AI failed. When I opened it again, I’d see the same empty list I got when the AI had read my notes and found nothing worth keeping.

Now the review screen tells me if something went wrong and lets me [request suggestions again](source:2) without overwriting the saved session.

Lazy Lands is in open beta. I still want to find out whether reviewing suggestions takes less time than rereading my notes. To trace how a deal changed from one session to the next, I’m building [Lorekeeper](case:lorekeeper).
