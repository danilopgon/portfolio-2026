---
slug: lorekeeper
order: 6
name: Lorekeeper
featured: false
wip: true
public: true
verified: '2026-12-15'
chapterIds: [isolation, retrieval, ingestion, citations]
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
description:
  es: 'Lorekeeper permite consultar notas de campañas de rol con un chat que cita las sesiones. Comparé tres formas de buscar en esas notas.'
  en: 'Lorekeeper lets you search tabletop RPG notes and trace chat answers back to specific sessions. I compared three ways to find the right notes.'
summary:
  es: 'En [Lazy Lands](case:lazy-lands) trabajé en cómo preparar la próxima partida de rol. Con Lorekeeper quiero poder preguntar en el chat cuándo cambió un acuerdo y abrir la sesión en la que ocurrió.'
  en: 'I built [Lazy Lands](case:lazy-lands) to help me prep my next game. With Lorekeeper I want to ask my campaign notes when a deal changed and go straight to the session where it happened.'
role:
  es: Diseño del producto, desarrollo web y evaluación de la búsqueda
  en: Product design, web development and retrieval evaluation
status:
  es: 'En desarrollo · La búsqueda y el chat con citas ya funcionan en local.'
  en: 'Work in progress · Search and chat with citations work locally.'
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
  - url: https://github.com/danilopgon/lorekeeper/blob/ceedff645713c616971bb66c192072f3cce55ab0/docs/10-roadmap.md
    es: Hoja de ruta
    en: Roadmap
  - url: https://github.com/danilopgon/lorekeeper/blob/ceedff645713c616971bb66c192072f3cce55ab0/services/api/tests/Integration/Evals/RetrievalEval.cs#L70-L81
    es: Aislamiento por identificador de fuente
    en: Campaign isolation by source ID
  - url: https://github.com/danilopgon/lorekeeper/tree/ceedff645713c616971bb66c192072f3cce55ab0/tests/evals
    es: Notas, preguntas y resultados
    en: Notes, questions and results
---

# es

## Dos campañas y dos Mirelas

Para probar Lorekeeper inventé dos campañas. En una, Mirela es capitana de un barco. En la otra, regenta una posada. Si pregunto cuánto paga la capitana a su tripulación, solo deberían aparecer notas de su campaña.

Así planteo el trabajo a los agentes de desarrollo. Defino un requisito que se pueda comprobar y les encargo la implementación y las pruebas. Aquí, [la prueba de aislamiento](source:12) comprueba el identificador de cada fuente y falla en cuanto aparece una de otra campaña.

Los agentes pueden ajustar la búsqueda si documentan los resultados. Me reservo las decisiones sobre qué hace el producto, su arquitectura y los proveedores que uso.

## Dos precios para la misma habitación

En la primera sesión, la posadera cobra tres monedas por noche. En la tercera sube el precio a cinco. Si el chat solo encuentra la primera nota, puede citarla al pie de la letra y darme un precio desfasado.

Comparé tres formas de buscar con [13 preguntas sobre las dos campañas ficticias](source:13). La búsqueda léxica se guía por las palabras de la pregunta. La vectorial busca pasajes de significado parecido, algo útil cuando pregunto por la taberna y en mis notas pone posada. Con Reciprocal Rank Fusion combino ambas listas según la posición de cada pasaje. Si menciono una sesión, recupero también fragmentos de esa partida.

Conté cuántas veces aparecía en primer lugar una de las fuentes que esperaba. La híbrida acertó en las 13 preguntas. Para la posada, cualquiera de las dos sesiones sumaba un acierto. Aún quedaba por comprobar si el chat había encontrado los dos precios y sabía cuál seguía vigente.

Todas las notas de la prueba cabían en el contexto del modelo. Me queda probar qué pasa cuando una campaña es tan larga que tengo que dejar pasajes fuera.

## Si falla la búsqueda por significado

Guardo cada versión de la nota y su tarea de procesamiento en una misma transacción. Si reinicio la API, PostgreSQL conserva los trabajos pendientes.

La generación de vectores va después. Si falla, la nota sigue disponible para buscar por texto. El chat tiene un límite distinto. Si no puede convertir la pregunta en un vector, señala el fallo en lugar de devolver una respuesta con una búsqueda incompleta.

## Qué pasa si cambio una nota después de citarla

Antes de mostrar cada frase, el servidor descarta las citas a fragmentos que el modelo nunca recibió. Si la frase se queda sin citas, la retira, salvo cuando indica que las notas no contienen la respuesta. Comprobar si el pasaje respalda lo que dice el chat sigue requiriendo leerlo.

Al abrir una cita, la API indica si la nota cambió o se eliminó desde que el chat la usó.

# en

## Two campaigns, two Mirelas

I made up two campaigns to test Lorekeeper. In one, Mirela captains a ship. In the other, she runs an inn. If I ask how much the captain pays her crew, I should only get notes from her campaign.

That’s how I scope work for coding agents. I give them a requirement they can verify and leave the implementation and tests to them. Here, [the isolation test](source:12) checks every source ID and fails as soon as it finds one from another campaign.

Agents can tune search if they document the results. I decide what the product does, how it’s structured and which providers to use. I require passing tests and an independent review before merging.

## Two prices for the same room

In the first session, the innkeeper charges three coins a night. In the third, she raises the price to five. If the chat only finds the first note, it can quote her perfectly and give me an out-of-date price.

I compared three ways to search using [13 questions about the two fictional campaigns](source:13). Lexical search matches words in the question. Vector search looks for similar meanings, which helps when I ask about a tavern and my notes say inn. I use Reciprocal Rank Fusion to combine both lists by rank. If I name a session, I also pull in passages from that game.

I counted how often an expected source came first. Hybrid search got all 13 right. For the inn, either session counted as a hit. I’d still need to check whether the chat found both prices and knew which one applied.

All the test notes fit in the model’s context window. I still need to try a campaign long enough to force me to leave passages out.

## When semantic search fails

I save each version of a note and its processing job in one transaction. PostgreSQL keeps pending jobs through an API restart.

Embedding generation comes later. If it fails, the note is still searchable by keyword. Chat has a different boundary. If the service can’t embed the question, it reports the failure instead of silently answering from a partial search.

## What happens when I edit a cited note?

Before showing a sentence, the server drops citations to passages the model never received. It removes sentences left without citations unless they say the notes don’t contain the answer. You still need to read the passage to check the claim.

Opening a citation shows whether the source has changed or been deleted since the chat used it.
