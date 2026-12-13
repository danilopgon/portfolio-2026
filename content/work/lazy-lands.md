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
    'es': 'La IA propone recuerdos. Quien dirige la campaña decide cuáles pasan a la historia.',
    'en': 'AI suggests memories. The Dungeon Master decides which ones become part of the story.',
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
---

# es

## Un rumor no es un hecho

En una campaña larga, un personaje puede mentir. Si el resumen de una sesión convierte esa mentira en un hecho, la siguiente partida arranca con un error difícil de rastrear. Separé las sugerencias del registro de hechos aceptados. La revisión cuesta tiempo al director, pero le permite descartar una interpretación sin corregir toda la historia.

## Recuperar solo lo que falló

Aplazar el grafo y la búsqueda semántica me permitió tratar primero un problema más inmediato. Una sesión puede quedar resumida aunque falle la extracción de recuerdos. Ahora se pueden recuperar las sugerencias pendientes desde ese resumen sin repetir el cierre de la sesión. La beta permite probar este flujo. Queda por medir cuánto trabajo de revisión ahorra.

# en

## A rumour is not a fact

A character can lie. If a session summary turns that lie into a fact, the next game starts with an error that is hard to trace. I kept suggestions separate from accepted facts. Review takes time, but the DM can reject an interpretation without rewriting the story.

## Retry only the missing step

Deferring graph storage and semantic retrieval let me tackle a more immediate problem. A summary can succeed even when memory extraction fails. Pending suggestions can now be recovered from that summary without closing the session again. The open beta exposes this workflow. Its impact on review time remains unmeasured.
