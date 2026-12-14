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
  - url: https://github.com/danilopgon/dia-gachas/issues/22
    es: Diagnóstico de las consultas sin caché
    en: Investigating uncached requests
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
  - url: https://github.com/danilopgon/dia-gachas/blob/e5ae81edbd1653e2094e98a7ef5d97e2fd92c1d9/README.md
    es: 'La idea en mayo de 2025'
    en: 'The idea in May 2025'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/backend/src/modules/weather/domain/forecast.ts
    es: 'Cómo puntúa el tiempo'
    en: 'Weather scoring rules'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/frontend/src/app/core/constants/gachas-messages.constant.ts
    es: 'Los cuatro veredictos'
    en: 'Messages for each level'
  - url: https://github.com/danilopgon/dia-gachas/pull/28
    es: 'Buscador y tamaño del catálogo'
    en: 'Search and catalogue size'
  - url: https://github.com/danilopgon/dia-gachas/pull/29
    es: 'Retirada de MariaDB'
    en: 'Removing MariaDB'
  - url: https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/frontend/src/app/core/utils/weather-scene.util.ts
    es: 'Del pronóstico al paisaje'
    en: 'From forecast to landscape'
  - url: https://github.com/danilopgon/dia-gachas/pull/45
    es: 'Movimiento y controles del cielo'
    en: 'Sky animation and controls'
  - url: https://github.com/danilopgon/dia-gachas/pull/35
    es: 'Lectura de la última copia'
    en: 'Reading the latest snapshot'
  - url: https://github.com/danilopgon/dia-gachas/issues/41
    es: 'Ilustraciones previstas'
    en: 'Planned illustrations'
title:
  es: '¿Hace día de gachas en tu pueblo?'
  en: 'Is it gachas weather in your town?'
teaser:
  es: 'Elige un pueblo y te digo si hace día de gachas según el parte de AEMET.'
  en: 'Pick a town in Spain and get a verdict on whether it’s a good day for gachas.'
summary:
  es: 'Elige un pueblo y el paisaje manchego cambia con la previsión de AEMET. Unas pocas reglas deciden si hoy toca sacar el perol.'
  en: 'Pick a town and the skies over La Mancha change with the forecast from Spain’s weather agency, AEMET. A few rules decide whether to get the cooking pot out.'
role:
  es: 'Desarrollo del buscador, la vista de resultados y la API meteorológica'
  en: 'Development of town search, the results page and the weather API'
status:
  es: 'Publicada · Previsiones de AEMET'
  en: 'Live · Forecasts from AEMET'
caption:
  es: 'Vista de la aplicación Día de Gachas'
  en: 'Día de Gachas app preview'
---

# es

## Seis puntos y un perol

Las gachas manchegas se hacen con harina de almortas y apetecen cuando hace frío. Con Día de Gachas puedes consultar el parte antes de ir a por harina.

Para calcular la temperatura a la hora de comer hago la media entre las doce y las seis de la tarde. Con 12 °C sumas dos puntos, con un 60 % de probabilidad de lluvia otros dos y con el cielo cubierto dos más. A partir de cinco ya puede salir «¡Día de gachas confirmado! Saca el perol».

A esos mismos 12 °C, si está despejado y no va a llover, te quedas con un punto y la web te suelta un «Si las haces es por vicio, no por clima».

## El tiempo se ve en el paisaje

Al escribir la tercera letra, el navegador descarga los 8.122 municipios en 79 KB comprimidos. Con la búsqueda en Angular pude retirar la última consulta a MariaDB y prescindir de la base de datos.

En vez de poner un icono del tiempo, hice que cambiara el paisaje. La temperatura determina el color. El estado del cielo decide si llueve o nieva y la probabilidad de precipitación regula la intensidad.

«Parar el cielo» deja la escena quieta y recuerda tu elección. Si ya has pedido menos movimiento en el dispositivo, la tormenta aparece sin animación ni relámpagos.

## En Madrid sí funcionaba

El 21 de septiembre de 2026 investigué lo que parecía un problema de CORS. Madrid devolvía un 200. Al buscar otros municipios recibía un 502 en unos 200 milisegundos.

Tenía la previsión de Madrid en caché. Cuando faltaba la de un pueblo, mi API hacía dos peticiones seguidas a AEMET. Eso me llevó a investigar sus límites de uso. Dejé el diagnóstico en la issue #22.

Separé la consulta del parte de su actualización. Ahora una tarea de Railway descarga cada tres horas la previsión de toda España. Cuando buscas tu pueblo, la API lee la última copia válida.

## El parte de ayer a las seis de la mañana

Una madrugada fallaron tres actualizaciones seguidas. AEMET seguía entregando el fichero de la tarde anterior. Al pasar la medianoche, la previsión para mañana estaba en el tercer día del fichero, que ya no incluía temperaturas por horas. Mi validador lo rechazaba, aunque la copia anterior todavía servía para consultar el tiempo de hoy.

Ahora compruebo primero cuándo elaboró AEMET el parte. Si se repite, conservo la copia y su fecha. Para sustituirla exijo previsiones válidas de hoy y mañana para al menos el 99 % de los municipios del catálogo.

AEMET suele publicar por la tarde. Con el aviso a las seis horas, por la mañana ya marcaba como antiguo el último parte disponible. Ahora aviso a partir de las 30 horas. Si supera las 48 o falta la previsión de hoy para tu pueblo, la API devuelve un 503.

## El próximo cambio de paisaje

Sigo usando la ilustración original. Para la siguiente quiero combinar tintas de risografía y trazos de cera. Las pruebas que hice con el plan gratuito de Recraft solo me sirven de referencia porque la licencia impide publicarlas en la web.

# en

## Six points and a cooking pot

Gachas manchegas is a hearty dish from La Mancha made with grass pea flour. It’s cold-weather food, so I built a forecast you can check before going out for flour.

I estimate the lunchtime temperature by averaging the noon and 6 pm forecasts. At 12 °C you get two points. A 60% chance of rain adds two more, as does an overcast sky. Five points is enough for the top verdict, roughly “Definitely a gachas day! Get the pot out.”

At the same 12 °C under clear, dry skies, you get one point. Loosely translated, the verdict is “You just fancy gachas. You can’t blame the weather.”

## Reading the weather in the landscape

After you type three letters, the browser downloads all 8,122 municipalities in 79 KB of compressed data. Moving search into Angular let me retire the last query to MariaDB and drop the database.

I used the landscape itself as the weather icon. Temperature sets the colours. Sky conditions determine whether it rains or snows, and the chance of precipitation controls the intensity.

The “Parar el cielo” control freezes the sky and remembers your choice. If your device is set to reduce motion, even a thunderstorm appears as a still scene with no lightning flashes.

## Madrid worked

On 21 September 2026 I investigated what looked like a CORS issue. Madrid returned HTTP 200. Other towns gave me a 502 in about 200 milliseconds.

I had Madrid’s forecast in the cache. On a cache miss, my API made two consecutive requests to AEMET. That led me to look into the agency’s rate limits. I wrote up the diagnosis in issue #22.

I moved updates out of the request path. A scheduled job on Railway now downloads a nationwide forecast every three hours. When you look up your town, the API reads the last valid copy.

## Yesterday’s forecast at six in the morning

Three updates failed in a row one night. AEMET kept sending the previous afternoon’s file. After midnight the third day in that file was now tomorrow, and it lacked hourly temperatures. My validator rejected the file. The previous copy still covered today.

I now check when AEMET issued the forecast. If it’s a repeat, I keep the existing copy and its timestamp. A replacement needs valid forecasts for today and tomorrow for at least 99% of the towns in the catalogue.

AEMET usually publishes in the afternoon. My six-hour warning meant the latest forecast looked stale every morning. I now warn at 30 hours. If the forecast is more than 48 hours old or today’s data for your town is missing, the API returns HTTP 503.

## A new look for the landscape

I’m keeping the original illustration for now. I’d like to combine risograph inks and wax crayon in the next version. The licence for Recraft’s free plan limits my samples to references, so I still need to make the final artwork.
