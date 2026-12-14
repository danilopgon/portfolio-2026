---
slug: lorekeeper
order: 6
name: Lorekeeper
featured: false
wip: true
public: true
verified: '2026-12-13'
stack: [Angular, .NET 10, PostgreSQL, pgvector]
width: 1440
height: 850
image: /images/projects/lorekeeper.webp
repo: https://github.com/danilopgon/lorekeeper
title:
  es: Buscar en las notas de una campaña de rol
  en: Searching a tabletop campaign’s notes
teaser:
  es: Un buscador para volver a la sesión en la que cambió un precio, una pista o un acuerdo.
  en: Trace a change in a price, a clue or a deal back to the session where it happened.
summary:
  es: 'En Lazy Lands exploré cómo preparar partidas de Dungeons & Dragons con IA. En Lorekeeper investigo cómo consultar las notas de una campaña cuando los hechos cambian y cómo saber si el buscador encuentra las pruebas adecuadas.'
  en: 'In Lazy Lands I explored how AI could help me plan Dungeons & Dragons sessions. With Lorekeeper I’m exploring how to search campaign notes as the story changes and how to tell whether the search found the right evidence.'
role:
  es: Diseño del producto, desarrollo web y evaluación de la búsqueda
  en: Product design, web development and retrieval evaluation
status:
  es: 'En desarrollo · La búsqueda ya funciona en local. Estoy construyendo el chat web y evaluando qué modelo usar.'
  en: 'Work in progress · Search works locally. I’m building the web chat and evaluating which model to use.'
caption:
  es: 'Resultados de la búsqueda de Mirela en Fuentes. Las notas son ficticias y las respuestas de la API están simuladas.'
  en: 'Search results for Mirela in Sources, with fictional notes and simulated API responses.'
sources:
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/docs/02-requirements-and-acceptance.md#L95-L117
    es: Criterios de aceptación
    en: Acceptance criteria
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/docs/conventions/autonomous-delivery.md
    es: Límites del trabajo autónomo
    en: Limits on agent autonomy
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/PRODUCT.md
    es: Alcance del experimento
    en: Experiment scope
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/tests/evals/fixtures/cases.yaml
    es: Preguntas de prueba
    en: Test questions
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/docs/decisions/ADR-009-postgresql-ingestion-job-queue.md
    es: Cola en PostgreSQL
    en: PostgreSQL queue
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/apps/web/e2e/sources.spec.ts
    es: Búsqueda sin IA
    en: Search without AI
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/services/api/src/Api/Modules/Sources/Application/RetrieveEvidence/RetrieveEvidenceHandler.cs
    es: Fusión de resultados
    en: Rank fusion
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/docs/05-ai-system.md#fusion-06
    es: Comparativa de las 13 preguntas
    en: 13-question comparison
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/services/api/src/Api/Modules/Chat/Application/Answering/AnswerStream.cs
    es: Filtro de citas
    en: Citation filter
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/services/api/src/Api/Modules/Chat/Application/GetChatCitation/GetChatCitationHandler.cs
    es: Versiones de la fuente
    en: Source versions
  - url: https://github.com/danilopgon/lorekeeper/blob/a187557cf7f6c923362f7f9ad6c3bd80002b8539/docs/10-roadmap.md
    es: Hoja de ruta
    en: Roadmap
---

# es

## Dos precios para la misma habitación

Mis partidas con amigos me dan un problema concreto con el que aprender a diseñar y evaluar sistemas de IA. Puedo empezar por una pregunta tan sencilla como cuánto cuesta pasar la noche en una posada.

En la campaña ficticia que uso para probar Lorekeeper, Mirela cobra tres monedas por noche en la primera sesión y cinco en la tercera. Si el buscador solo encuentra la primera nota, el chat puede citarla correctamente y equivocarse de precio.

Las notas también mezclan escenas preparadas con otras que ya se jugaron. Por eso puedo etiquetar cada fuente y asociarla a una sesión de su campaña.

## Poder buscar aunque falle el modelo

Empecé por la búsqueda de texto en PostgreSQL. Puedo pegar una nota o importar un archivo de texto o Markdown, buscar sin tildes y abrir el resultado con las líneas marcadas.

Guardo cada versión de la nota y su tarea de procesamiento en una misma transacción. Si reinicio la API, PostgreSQL conserva los trabajos pendientes.

La generación de vectores va después. Si falla, la nota sigue disponible para buscar por texto. El chat tiene un límite distinto. Si no puede convertir la pregunta en un vector, señala el fallo en lugar de devolver una respuesta con una búsqueda incompleta.

## La diferencia entre buscar por palabras y por significado

En una prueba pregunté "¿Cuánto cuesta dormir en la taberna?". En las notas había escrito "posada" y la búsqueda literal no encontró nada. Para el chat combino la búsqueda por palabras con otra por significado. Si la pregunta menciona una sesión, recupero también pasajes de esa partida.

Con Reciprocal Rank Fusion combino las listas según la posición de cada fragmento. Así evito comparar directamente una puntuación de texto con una distancia entre vectores.

Probé 13 preguntas ficticias. La búsqueda literal falló en las tres paráfrasis. La vectorial y la híbrida recuperaron todas las fuentes esperadas entre los diez primeros resultados.

Solo la híbrida colocó una fuente pertinente en primer lugar las 13 veces. Eso mide la calidad de la búsqueda. El chat aún puede equivocarse al responder.

Todas las notas cabían en el contexto del modelo. Aún tengo que probarlo con campañas que obliguen a descartar fragmentos.

## Qué pasa si cambio una nota después de citarla

Antes de mostrar cada frase, el servidor descarta las citas a fragmentos que el modelo nunca recibió. Si la frase se queda sin citas, la retira, salvo cuando indica que las notas no contienen la respuesta. Comprobar si el pasaje respalda lo que dice el chat sigue requiriendo leerlo.

Al abrir una cita, la API indica si la nota cambió o se eliminó desde que el chat la usó.

## Qué delego en un agente de desarrollo

También uso Lorekeeper para probar cuánto trabajo puedo delegar con una especificación. Uno de mis criterios de aceptación es que, aunque haya una Mirela en dos campañas distintas, al buscarla solo aparezcan notas de la campaña abierta.

El agente puede implementar el cambio y añadir pruebas. Para integrar su trabajo exijo que pasen las comprobaciones automáticas y que haya una revisión independiente.

Yo decido el alcance del producto y la arquitectura. En un registro de decisión (ADR) expliqué, por ejemplo, por qué guardo la cola de trabajo en PostgreSQL.

# en

## Two prices for the same room

Playing with friends gives me a practical way to explore how to design and evaluate AI systems. I can start with a question as simple as how much a night at an inn costs.

In my test campaign, Mirela charges three coins a night in session one and five in session three. If search only finds the first note, the chat can quote it accurately and still give the wrong price.

Notes often mix planned scenes with events that actually happened. I can label each source and tie it to a session in its campaign.

## Keeping search available when the model fails

I started with PostgreSQL text search. I can paste a note or import a text or Markdown file, search without accents and open the highlighted passage.

I save each version of a note and its processing job in one transaction. PostgreSQL keeps pending jobs through an API restart.

Embedding generation comes later. If it fails, the note is still searchable by keyword. Chat has a different boundary. If the service can’t embed the question, it reports the failure instead of silently answering from a partial search.

## Searching for a tavern when the notes say inn

In one test I asked about a tavern ("taberna" in Spanish). The notes called it an inn ("posada"). Keyword search returned nothing. For chat I combine keyword and semantic search with passages from any session named in the question.

Reciprocal Rank Fusion combines the lists by position, so I don’t have to compare a text score directly with a vector distance.

I tested all three approaches on 13 fictional questions. Keyword search missed all three paraphrases. Vector and hybrid search both found every expected source in the top ten.

Only hybrid search put a relevant source first all 13 times. The chat can still give a wrong answer even when retrieval succeeds.

All the notes fit in the model’s context. I still need to test campaigns large enough to force passages out.

## What happens when I edit a cited note?

Before showing a sentence, the server drops citations to passages the model never received. It removes sentences left without citations unless they say the notes don’t contain the answer. You still need to read the passage to check the claim.

Opening a citation shows whether the source has changed or been deleted since the chat used it.

## What I delegate to a coding agent

I’m also using Lorekeeper to test how far a coding agent can get with a written specification. One acceptance criterion covers a name like Mirela appearing in two campaigns. A search must only return notes from the campaign I have open.

The agent can implement the change and add tests. I require automated checks to pass and an independent review before merging.

I decide what belongs in the product and how to structure it. One of my architecture decision records (ADRs), for instance, explains why I keep the job queue in PostgreSQL.
