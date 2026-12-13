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
  es: 'Lorekeeper nace de Lazy Lands y de mis partidas de Dungeons & Dragons con amigos. Estoy construyendo un buscador para consultar las notas de una campaña y comprobar en qué sesión cambió un dato.'
  en: 'Lorekeeper grew out of Lazy Lands and the Dungeons & Dragons games I play with friends. I’m building a search tool for campaign notes so I can trace a change back to the session where it happened.'
role:
  es: Diseño del producto, desarrollo web y evaluación de la búsqueda
  en: Product design, web development and retrieval evaluation
status:
  es: En desarrollo · Ya puedes buscar en las notas. Estoy trabajando en el chat web y evaluando qué modelo usar.
  en: Work in progress · You can already search the notes. I’m building the web chat and evaluating which model to use.
caption:
  es: 'Resultados de la búsqueda de Mirela en Fuentes. Las notas son ficticias y las respuestas de la API están simuladas.'
  en: 'Search results for Mirela in Sources, with fictional notes and simulated API responses.'
sources:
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

En la campaña ficticia que uso para probar Lorekeeper, Mirela cobra tres monedas por noche en la primera sesión y cinco en la tercera. Si el buscador solo encuentra la primera nota, el chat puede citarla correctamente y equivocarse de precio.

Las notas también mezclan escenas preparadas con otras que ya se jugaron. Por eso puedo etiquetar cada fuente y asociarla a una sesión de su campaña.

## Poder buscar aunque falle el modelo

Empecé por la búsqueda de texto en PostgreSQL. Puedo pegar una nota o importar un archivo de texto o Markdown, buscar sin tildes y abrir el resultado con las líneas marcadas.

Guardo la nota y su tarea de procesamiento en una misma transacción. Si reinicio la API, PostgreSQL conserva los trabajos pendientes.

La generación de vectores va después. Si falla, la nota sigue disponible para buscar por texto. El chat tiene un límite distinto. Si no puede convertir la pregunta en un vector, señala el fallo en lugar de devolver una respuesta con una búsqueda incompleta.

## La diferencia entre buscar por palabras y por significado

En una prueba pregunté «¿Cuánto cuesta dormir en la taberna?». Las notas decían «posada» y la búsqueda literal no encontró nada. Para el chat combino esa búsqueda con otra por significado y doy cabida a los pasajes de la sesión indicada en la pregunta.

Con Reciprocal Rank Fusion combino las listas según la posición de cada fragmento. Así evito comparar directamente una puntuación de texto con una distancia entre vectores.

Probé las tres variantes con 13 preguntas ficticias. La búsqueda literal falló en las tres paráfrasis. Tanto la vectorial como la combinada encontraron todas las fuentes esperadas entre los diez primeros resultados. Solo la combinada acertó en el primer puesto las 13 veces.

Todas las notas cabían en el contexto del modelo. Aún tengo que probarlo con campañas que obliguen a descartar fragmentos.

## Qué pasa si cambio una nota después de citarla

Antes de mostrar cada frase, el servidor descarta las citas a fragmentos que el modelo nunca recibió. Si la frase se queda sin citas, la retira, salvo cuando indica que las notas no contienen la respuesta. Comprobar si el pasaje respalda lo que dice el chat sigue requiriendo leerlo.

Al abrir una cita, la API indica si la nota cambió o se eliminó desde que el chat la usó.

# en

## Two prices for the same room

In my test campaign, Mirela charges three coins a night in session one and five in session three. If search only finds the first note, the chat can quote it accurately and still give the wrong price.

Notes often mix planned scenes with events that actually happened. I can label each source and tie it to a session in its campaign.

## Keeping search available when the model fails

I started with PostgreSQL text search. I can paste a note or import a text or Markdown file, search without accents and open the highlighted passage.

I save the note and its processing job in one transaction. PostgreSQL keeps pending jobs through an API restart.

Embedding generation comes later. If it fails, the note is still searchable by keyword. Chat has a different boundary. If the service can’t embed the question, it reports the failure instead of silently answering from a partial search.

## Searching for a tavern when the notes say inn

In one Spanish test I asked about a tavern. The notes used the word for inn. Keyword search returned nothing. For chat I combine keyword and semantic search with passages from any session named in the question.

Reciprocal Rank Fusion combines the lists by position, so I don’t have to compare a text score directly with a vector distance.

I tested all three approaches on 13 fictional questions. Keyword search missed all three paraphrases. Vector and hybrid search both found every expected source in the top ten. Only hybrid search put a relevant source first all 13 times.

All the notes fit in the model’s context. I still need to test campaigns large enough to force passages out.

## What happens when I edit a cited note?

Before showing a sentence, the server drops citations to passages the model never received. It removes sentences left without citations unless they say the notes don’t contain the answer. You still need to read the passage to check the claim.

Opening a citation shows whether the source has changed or been deleted since the chat used it.
