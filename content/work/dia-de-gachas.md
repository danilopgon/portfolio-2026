---
slug: dia-de-gachas
order: 3
name: Día de Gachas
featured: true
public: true
verified: '2026-12-13'
stack: [Angular, NestJS, Railway]
width: 1420
height: 794
image: /images/projects/dia-de-gachas-screen.webp
repo: https://github.com/danilopgon/dia-gachas
demo: https://diadegachas.danilopgon.com/
sources:
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/README.md
    es: 'Frecuencia de actualización'
    en: 'Update schedule'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/backend/src/modules/ingest/snapshot/build-snapshot.ts#L19
    es: 'Cobertura municipal'
    en: 'Municipal coverage'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/backend/src/modules/snapshots/snapshot-store.ts#L116
    es: 'Publicación de previsiones'
    en: 'Publishing forecasts'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/backend/src/modules/weather/domain/lookup.ts#L30-L70
    es: 'Caducidad del dato'
    en: 'Forecast expiry'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/backend/src/modules/weather/controllers/weather.controller.ts#L53-L57
    es: 'Respuesta HTTP 503'
    en: 'HTTP 503 response'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/backend/src/modules/weather/domain/lookup.spec.ts
    es: 'Pruebas de caducidad'
    en: 'Expiry tests'
  - url: https://github.com/danilopgon/dia-gachas/pull/37
    es: 'Previsiones sin cambios'
    en: 'Unchanged forecasts'
  - url: https://github.com/danilopgon/dia-gachas/pull/44
    es: 'Coste en octubre de 2026'
    en: 'October 2026 cost'
title:
  es: '¿Hasta cuándo sirve la última previsión de AEMET?'
  en: 'How long can we trust the last forecast from AEMET?'
teaser:
  es: 'Si falla AEMET, ¿hasta cuándo sirve la última previsión?'
  en: 'How long can you rely on the last forecast if the weather service goes down?'
summary:
  es: 'Si falla una actualización, la API conserva la última previsión válida y avisa cuando cumple 30 horas.'
  en: 'If an update fails, the API keeps the last valid forecast and flags it once it reaches 30 hours.'
role:
  es: 'Desarrollo de la API y del proceso de actualización'
  en: 'API and forecast update development'
status:
  es: 'Despliegue documentado en Railway'
  en: 'Documented Railway deployment'
caption:
  es: 'Vista de la aplicación Día de Gachas'
  en: 'Día de Gachas app preview'
---

# es

## Consultar el tiempo sin esperar a AEMET

Cada consulta de un municipio dependía de que AEMET respondiera en ese momento. Saqué la descarga de la ruta de consulta. Ahora un proceso programado busca datos cada tres horas y la API lee la última copia válida.

La previsión se agrupa por días. Dos descargas consecutivas pueden traer exactamente los mismos datos, así que para calcular su antigüedad uso la hora a la que AEMET elaboró la previsión.

## Cuándo sustituir la copia anterior

Una descarga puede terminar y aun así dejar fuera a demasiados municipios. Antes de publicar la nueva copia, el proceso exige que cubra al menos el 99 % de los municipios previstos. Si falla la descarga o falta cobertura, la API sigue leyendo la copia anterior.

Ese umbral deja un caso por resolver. Aunque el conjunto pase la comprobación, puede faltar justo la previsión que alguien busca. En ese caso la API devuelve un error HTTP 503.

## El límite de las 48 horas

A partir de las 30 horas, la API avisa de que la previsión está desactualizada. A las 48 horas exactas todavía puede servirla con el aviso. En cuanto supera ese límite, devuelve HTTP 503. Una interrupción larga acaba dejando la consulta sin respuesta útil, pero evita presentar como vigente una previsión de hace días.

## Lo que costó aquel mes

En octubre de 2026, el coste documentado en Railway fue inferior a un dólar estadounidense. La comprobación pública del 13 de diciembre devolvió HTTP 429. Quedaron sin confirmar el funcionamiento del servicio y el coste de ese mes.

# en

## Looking up the weather without waiting for AEMET

Every town lookup used to depend on Spain’s weather agency, AEMET, responding at that moment. I moved downloads out of the request path. A scheduled job now checks for data every three hours, and the API reads the last valid snapshot.

The forecast groups data by day. Two consecutive downloads can contain exactly the same data, so I measure the age of a forecast from the time AEMET issued it.

## When to replace the previous snapshot

A download can finish and still leave out too many towns. Before publishing a snapshot, the job requires coverage of at least 99% of the expected municipalities. If the download fails or coverage falls short, the API keeps reading the previous snapshot.

That threshold leaves one case to handle. A snapshot can pass the check and still lack the very forecast someone wants. The API returns HTTP 503 in that case.

## The 48-hour limit

At 30 hours, the API flags the forecast as stale. At exactly 48 hours, it can still serve the forecast with that warning. Once the forecast is older than 48 hours, the API returns HTTP 503. A long outage eventually leaves people without a forecast, but it keeps days-old information from passing as current.

## What it cost that month

The documented Railway cost for October 2026 was less than one US dollar. A public check on 13 December returned HTTP 429. Service availability and December’s cost remained unconfirmed.
