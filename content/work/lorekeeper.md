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
  es: ¿Cuánto cobra Mirela por una noche en la posada?
  en: How much does Mirela charge for a night at the inn?
teaser:
  es: Cómo consultar las notas de una campaña de rol y comprobar de qué sesión sale cada respuesta.
  en: How to search a tabletop campaign and trace an answer back to the session notes.
summary:
  es: 'La habitación costaba tres monedas en la primera sesión y cinco en la tercera. Con Lorekeeper, un experimento de Lazy Lands, estoy probando cómo consultar las notas de una campaña de rol sin perder la pista de cuándo cambió cada dato.'
  en: 'The room cost three coins in the first session and five in the third. With Lorekeeper, a Lazy Lands experiment, I’m exploring how to search a tabletop campaign’s notes while keeping track of when the facts changed.'
role:
  es: Diseño del producto, desarrollo web y evaluación de la búsqueda
  en: Product design, web development and retrieval evaluation
status:
  es: En desarrollo · búsqueda implementada y chat en construcción
  en: Work in progress · search implemented, chat under development
caption:
  es: 'Búsqueda de «Mirela» en la interfaz de Fuentes. Datos ficticios del corpus de pruebas con respuestas de la API simuladas.'
  en: 'Searching for “Mirela” in the Sources interface. Fictional notes from the test corpus with simulated API responses.'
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

Mirela es la posadera de una campaña ficticia que uso para probar el buscador. En la sesión tres sube el precio porque ha subido el grano. Si el buscador solo recupera la primera nota, el modelo puede dar una respuesta perfectamente documentada y cobrar dos monedas de menos.

En Lazy Lands, quien dirige la partida decide qué recuerdos acepta. Aquí parto de las notas que ya ha escrito. Pueden incluir lo que pasó, lo que tenía preparado y lo que los jugadores todavía no han averiguado. Por eso cada fuente pertenece a una campaña y puede llevar el número de sesión y una etiqueta que distingue, por ejemplo, una escena preparada de otra que ya se jugó.

## Poder buscar aunque falle el modelo

La primera versión útil permite importar archivos Markdown o de texto, pegar una nota y encontrar el fragmento original por palabras. PostgreSQL resuelve la búsqueda en español incluso si faltan tildes. Desde el resultado se puede abrir la fuente con las líneas marcadas.

Guardé cada versión y su tarea de procesamiento en la misma transacción de PostgreSQL. Una cola en memoria habría perdido los trabajos pendientes al reiniciar la API. A cambio, me toca controlar cuánto tiempo puede reservar una tarea cada proceso y cuándo se puede reintentar.

La generación de vectores va después. Si falla, la nota sigue disponible para buscar por texto. El chat tiene un límite distinto. Si no puede convertir la pregunta en un vector, señala el fallo en lugar de devolver una respuesta con una búsqueda incompleta.

## Buscar «taberna» cuando escribí «posada»

«¿Cuánto cuesta dormir en la taberna?» pide el mismo dato sin usar las palabras de las notas. La búsqueda literal no encontró ningún resultado en esa prueba. Para el chat combino las coincidencias por palabras con las de significado y, si la pregunta menciona una sesión concreta, con sus fragmentos.

Cada lista ordena los resultados a su manera. Con Reciprocal Rank Fusion sumo puntos según el puesto de cada fragmento en cada lista. Así puedo combinar las señales sin tener que decidir cuánto vale una coincidencia de texto frente a una distancia entre vectores.

El 12 de diciembre de 2026 comparé las tres variantes con 13 preguntas ficticias y vectores de bge-m3 guardados para repetir la prueba. La búsqueda por palabras falló en las tres paráfrasis. Tanto los vectores como la mezcla recuperaron todas las fuentes esperadas entre los diez primeros resultados. La diferencia estaba en el orden. Solo la mezcla situó una fuente pertinente en primer lugar en las 13 preguntas.

El corpus entero de cada campaña cabía en el contexto del modelo. La prueba mide qué notas se recuperan y en qué orden. Queda por ver qué información se pierde cuando hay que dejar fragmentos fuera.

## Qué pasa si cambio una nota después de citarla

El servidor espera a que el modelo termine cada frase antes de mostrarla. Descarta las referencias a fragmentos que no recibió y retira las frases que se quedan sin cita, con una excepción para «Las notas no lo dicen». Una cita válida permite comprobar la frase. Aún hay que leerla para saber si la respalda.

Al volver a abrir una cita, la API distingue si la fuente sigue igual, ha cambiado o se ha retirado. Así una corrección de la tarifa de Mirela no convierte la versión nueva en la supuesta prueba de una respuesta antigua.

La búsqueda ya tiene interfaz. El servidor del chat puede transmitir respuestas y reintentar turnos. Sigo trabajando en la conversación completa en la web y en cómo evaluar el modelo antes de ponerlo en producción.

# en

## Two prices for the same room

Mirela runs the inn in a fictional campaign I use to test retrieval. In session three she raises her rate because grain has become more expensive. If the search only finds the first note, the model can give a well-sourced answer and still undercharge by two coins.

In Lazy Lands, the Game Master decides which memories to accept. Here I start with notes they’ve already written. Those notes can mix events at the table, plans for future sessions and secrets the players haven’t uncovered. Each source belongs to one campaign and can carry a session number and a label distinguishing a planned scene from one that actually happened.

## Keeping search available when the model fails

The first useful version lets me import Markdown or text files, paste a note and search for the original passage by keyword. PostgreSQL handles Spanish word forms and missing accents. Opening a result highlights the matching lines in the source.

I store each version and its processing job in the same PostgreSQL transaction. An in-memory queue would lose pending work on an API restart. The trade-off is having to manage how long a worker can hold a job and when another worker can retry it.

Embedding generation comes later. If it fails, the note is still searchable by keyword. Chat has a different boundary. If the service can’t embed the question, it reports the failure instead of silently answering from a partial search.

## Searching for a tavern when the notes say inn

“How much does it cost to sleep at the tavern?” asks for the same information in different words. In the Spanish test, keyword search returned nothing. For chat, I combine keyword matches with semantic matches and, when the question names a session, passages from that session.

Each list ranks results on its own scale. Reciprocal Rank Fusion awards points based on a passage’s position in each list. That lets me combine signals without having to decide how much a keyword match is worth relative to the distance between two vectors.

On 12 December 2026 I compared the three approaches on 13 synthetic questions with frozen bge-m3 vectors. Keyword search missed all three paraphrases. Vector search and fusion both retrieved every expected source in the top ten. The difference was the order. Only fusion put a relevant source first for all 13 questions.

Each campaign’s entire test corpus fit within the model’s context budget. This measures which notes come back and in what order. I still need to see what gets lost when some passages have to be left out.

## What happens when I edit a cited note?

The server waits for each sentence to finish before showing it. It strips references to passages the model never received and removes sentences left without a citation. The opening phrase “The notes don’t say” is an exception. A valid citation gives the reader a way to check a claim. It takes a look at the passage to tell whether it actually supports the claim.

When a reader reopens a citation, the API reports whether the source is unchanged, updated or removed. Correcting Mirela’s rate later shouldn’t make the new version look like the evidence behind an old answer.

Search already has a web interface. The chat backend can stream answers and retry turns. I’m still working on the full conversation flow in the browser and on evaluating a model for production.
