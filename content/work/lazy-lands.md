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
    'es': '¿Quién decide qué ocurrió en la partida?',
    'en': 'Who decides what happened in the game?',
  }
teaser:
  es: 'La IA propone recuerdos. Quien dirige la partida decide cuáles pasan a la historia.'
  en: 'AI suggests memories. The Dungeon Master decides which ones become part of the story.'
summary:
  {
    'es': 'En Lazy Lands, quien dirige una campaña de Dungeons & Dragons puede volver a una promesa de hace cuatro partidas al preparar la próxima sesión.',
    'en': 'Lazy Lands helps Dungeon Masters bring a promise made four games ago into the next Dungeons & Dragons session.',
  }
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

Imagina que en la tercera sesión el grupo promete sacar de la cárcel a la hermana de una contrabandista. A cambio, ella les consigue un barco. Cuatro sesiones después vuelven al puerto. ¿Qué hará la contrabandista al verlos?

Al preparar la partida, a quien la dirige le sirve de poco un resumen que diga «el grupo consiguió un barco». Falta la deuda. Y si había preparado una fuga de la cárcel pero los jugadores se fueron por mar, también importa distinguir lo que tenía previsto de lo que ocurrió en la mesa.

## Qué merece una segunda lectura

En Lazy Lands guardo un resumen acumulado de la campaña. Cada vez que se condensa la historia puede perderse un detalle como el precio del viaje. Consideré buscar por significado en las notas y construir un grafo de relaciones entre personajes. Para la primera versión, ambas opciones añadían trabajo y dejaban abierta la misma pregunta. ¿Qué parte del trato sigue en pie?

Añadí una pantalla al cierre de la partida. La IA propone recuerdos a partir de la sesión registrada. Quien dirige puede aceptar, editar o descartar cada uno. Si la propuesta dice «liberaron a la hermana», puede corregirla a «prometieron liberarla». Esa frase queda guardada como hecho activo de la campaña. La revisión lleva tiempo, pero permite conservar el compromiso pendiente con las palabras de quien dirige.

## De la promesa a la siguiente escena

Al preparar otra sesión, Lazy Lands usa los recuerdos activos para proponer una escena inicial, encuentros y reacciones de las facciones. La contrabandista podría estar esperando en el muelle. Es una posibilidad para jugar. Solo al registrar la partida se podrá extraer de ahí un nuevo recuerdo.

El borrador puede indicar qué recuerdos inspiran sus propuestas. Si cita un identificador ajeno a los recuerdos activos que recibió, la API rechaza esa referencia. Comprobar que la promesa existe sigue dejando en manos de quien dirige el juicio sobre cómo reaccionaría la contrabandista.

## Volver a una partida ya guardada

La sesión podía guardarse aunque fallara la generación de recuerdos. En la pantalla de revisión, un fallo y una partida sin nada que destacar podían dejar la misma lista vacía.

Añadí la opción de volver a pedir sugerencias sobre la sesión guardada. Ahora, al reintentar, la pantalla distingue un error de una lista vacía. Las pruebas cubren dos intentos seguidos sin modificar la partida y el rechazo de un borrador que aún no se ha jugado.

Lazy Lands está en beta abierta. Queda por medir cuánto tiempo cuesta revisar las propuestas frente a releer las notas. Con Lorekeeper estoy explorando otra parte de la preparación de una partida. Cuando dos notas se contradicen, ¿cómo encuentro la sesión en la que cambió algo?

# en

## A debt at the docks

Imagine that in session three the party promises to break a smuggler’s sister out of jail. In return, the smuggler finds them a ship. Four sessions later they sail back into port. How will she greet them?

A recap that says “the party found a ship” leaves out the debt. And if the Dungeon Master had a jailbreak ready to run but the players sailed away, it matters which version of events makes it into the campaign notes.

## What deserves a second look?

Lazy Lands keeps a running summary of the campaign. Each time the story gets compressed, a detail like the price of passage can disappear. I considered searching the notes by meaning and building a graph of character relationships. Both would have taken time to build for the first release and still left the DM with a question. Which parts of the deal still stand?

I added a review screen at the end of each session. AI suggests memories from the session record. The DM can accept, edit or dismiss each one. If a suggestion says “they freed her sister”, the DM can change it to “they promised to free her”. That sentence becomes an active fact in the campaign. Review takes time, but the DM gets to keep the promise on record in their own words.

## From a promise to an opening scene

When the DM prepares another session, Lazy Lands draws on active memories to suggest an opening scene, encounters and faction reactions. The smuggler might be waiting on the dock. That’s an idea to play with. The session has to be played and recorded before it can yield a new memory.

The draft can cite the memories behind its suggestions. The API rejects references to IDs outside the active memories supplied to the model. Checking that the promise exists still leaves the DM to judge how the smuggler would react.

## Returning to a saved session

A session could be saved even if memory generation failed. On the review screen, a failure and a session with nothing worth remembering could leave the same empty list.

I added a way to request fresh suggestions from the saved session. On retry, the screen now distinguishes an error from an empty result. Tests cover two consecutive retries without changing the session and rule out recovering memories from an unplayed draft.

Lazy Lands is in open beta. I haven’t measured how long review takes compared with rereading the notes. With Lorekeeper I’m exploring another part of session prep. When two notes disagree, how do I find the session where something changed?
