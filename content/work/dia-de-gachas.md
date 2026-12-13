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
  es: 'Si falla AEMET, ¿hasta cuándo sirve la última previsión?'
  en: 'How long can you rely on the last forecast if the weather service goes down?'
summary:
  es: 'Elige un pueblo y el paisaje manchego cambia con la previsión de AEMET. Unas pocas reglas deciden si hoy toca sacar el perol.'
  en: 'Pick a town and the skies over La Mancha change with the forecast from Spain’s weather agency, AEMET. A few rules decide whether to get the cooking pot out.'
role:
  es: 'Desarrollo del buscador, la vista de resultados y la API meteorológica'
  en: 'Development of town search, the results page and the weather API'
status:
  es: 'Railway · coste medido en octubre de 2026'
  en: 'Railway · usage measured in October 2026'
caption:
  es: 'Vista de la aplicación Día de Gachas'
  en: 'Día de Gachas app preview'
---

# es

## Seis puntos y un perol

En mayo de 2025, la primera descripción de Día de Gachas ya proponía consultar el tiempo antes de ir a por harina de almortas. Las gachas manchegas son de esos platos de cuchara que apetecen cuando hace rasca. ¿Cuánta rasca hace falta?

Pongamos que en tu pueblo se esperan 10 °C a las doce y 14 °C a las seis de la tarde. Para estimar la temperatura a la hora de comer uso la media de esas dos previsiones. Los 12 °C suman dos puntos. Un 60 % de probabilidad de lluvia suma otros dos y el cielo cubierto aporta dos más. Con cinco ya se alcanza el nivel más alto de los cuatro. Con esos seis te puede salir «¡Día de gachas confirmado! Saca el perol».

Con el mismo frío, un cielo despejado y sin lluvia, la cuenta se queda en un punto. Ahí la aplicación ya se permite opinar sobre tus motivos. «Si las haces es por vicio, no por clima».

## El tiempo se ve en el paisaje

Al escribir la tercera letra del pueblo, el navegador descarga una sola vez el catálogo de 8.122 municipios. Puedes buscar sin tildes y distinguir dos pueblos con el mismo nombre por la provincia. El catálogo ocupa 79 KB comprimido. Con la búsqueda resuelta en Angular pude retirar la consulta a la API y, con ella, la última razón para mantener MariaDB.

En la pantalla de resultados cambié el icono del tiempo por el propio cielo de la ilustración. La temperatura tiñe el paisaje y el estado del cielo decide si llueve o nieva. La probabilidad de precipitación regula la intensidad. Así, un 60 % de probabilidad por sí solo suma puntos para las gachas, pero no dibuja una gota.

«Parar el cielo» deja la escena quieta y recuerda tu elección. Si ya has pedido menos movimiento en el dispositivo, la tormenta aparece sin animación ni relámpagos.

## Tres descargas iguales y tres fallos de madrugada

La primera API consultaba a AEMET cada vez que alguien pedía el tiempo de un pueblo. Para que la comida no dependiera de que AEMET contestase justo entonces, separé la descarga de la consulta. Cada tres horas, una tarea en Railway busca un fichero con la previsión de todos los municipios. La API de NestJS lee la última copia válida.

El problema apareció de madrugada. Tres ejecuciones seguidas recibieron el mismo fichero de la tarde. Al cruzar la medianoche, el tercer día del fichero pasó a ser mañana y le faltaban temperaturas por horas. Al intentar reconstruir la copia, las tres ejecuciones fallaron. La copia anterior aún contenía la previsión del día y la API siguió sirviéndola.

AEMET suele renovar ese fichero una vez al día, por la tarde. Con el aviso a las seis horas, por la mañana la web ya advertía de que los datos tenían 16 horas aunque fueran los últimos disponibles. Y con el corte a las 24 horas bastaba que la siguiente previsión se retrasase un poco para quedarse sin servicio.

## Qué pasa si hoy no llega el parte

Ahora comparo la hora de elaboración de AEMET con la de la copia publicada. Si el fichero se repite, la tarea termina sin reconstruirlo ni poner el contador a cero. Si es nuevo, solo sustituye al anterior cuando cubre al menos el 99 % de los municipios previstos.

A medianoche la API busca la fecha de hoy según la hora peninsular. Si falta tu pueblo o su previsión de hoy, devuelve HTTP 503 aunque el conjunto haya pasado el filtro. Si hay previsión, la web indica su antigüedad desde las 30 horas. A las 48 horas exactas aún puedes verla con el aviso. Pasado ese límite, la API devuelve 503.

En la corrección pasaron 159 pruebas de la API y 15 de extremo a extremo. En octubre de 2026, el consumo de Railway quedó por debajo de un dólar estadounidense, dentro de lo incluido en el plan.

## El próximo cambio de paisaje

El paisaje original sobrevivió al rediseño. Una prueba con SVG y ruido para darle textura no mejoró la ilustración. La propuesta elegida como referencia mezcla bandas de color plano, tintas de risografía y trazos de cera. Las muestras se generaron con el plan gratuito de Recraft y su licencia impide publicarlas en la aplicación. Queda pendiente producir la versión para la web.

# en

## Six points and a cooking pot

Back in May 2025, the project’s README suggested checking the weather before heading out to buy grass pea flour. It’s the main ingredient in gachas manchegas, a thick, savoury dish from La Mancha that hits the spot on a cold day. How cold does it have to be?

Say your town expects 10°C at noon and 14°C at 6 pm. I average the two forecasts to estimate the lunchtime temperature. That gives us 12°C, worth two points. A 60% chance of rain adds two more, and an overcast sky brings the total to six. Five is enough to reach the highest of four levels. One possible verdict translates as “Definitely a gachas day! Get the pot out.”

Keep the temperature the same, clear the skies and take away the chance of rain. That leaves one point, and the app starts questioning your motives. “If you make them today, it’s for the love of gachas. You can’t blame the weather.”

## Reading the weather in the landscape

Type the third letter of a town’s name and the browser downloads a catalogue of 8,122 municipalities once. You can skip the accents and use the province to tell places with the same name apart. The catalogue takes up 79 KB compressed. Moving search into Angular meant I could drop the API call and retire the last feature that needed MariaDB.

On the results page I replaced the weather icon with the sky itself. Temperature gives the landscape a warm or cool tint. The sky forecast determines whether to draw rain or snow, and the probability of precipitation controls its intensity. A 60% chance of rain alone earns two points for gachas without putting a single drop on screen.

The “Parar el cielo” control freezes the sky and remembers your choice. If your device is set to reduce motion, even a thunderstorm appears as a still scene with no lightning flashes.

## Three identical downloads, three overnight failures

The first API asked AEMET for a forecast every time someone looked up a town. I wanted people to be able to plan lunch even when AEMET was slow to respond. I moved downloads into a scheduled job on Railway. Every three hours it checks for a single file covering all municipalities. The NestJS API reads the last valid copy.

Three consecutive overnight runs exposed a problem. Each received the same file from the previous afternoon. At midnight the third day in that file had become tomorrow, and it lacked hourly temperatures. All three attempts to rebuild the snapshot failed. The previous snapshot still had a valid forecast for the day, so lookups kept working.

AEMET usually updates the file once a day, in the afternoon. I’d set the warning threshold at six hours. By breakfast the site was warning people about a 16-hour-old forecast even when it was the latest one available. With a 24-hour cutoff, a slightly late update the next afternoon could take the service down.

## What if today’s forecast never arrives?

I now compare AEMET’s issue time with the one on the published snapshot. A repeat download finishes successfully without rebuilding the snapshot or resetting its age. A new file has to cover at least 99% of the expected municipalities before it can replace the previous one.

At midnight the API looks for today’s date in mainland Spain. If your town or its forecast for today is missing, the API returns HTTP 503 even if the file passed the coverage check. Otherwise, the site shows the forecast’s age once it reaches 30 hours. At exactly 48 hours you can still see it with the warning. Beyond that point the API returns 503.

The fix passed 159 API tests and 15 end-to-end tests. In October 2026, Railway usage came to less than US$1, covered by the plan’s allowance.

## A new look for the landscape

The original landscape survived the redesign. An SVG experiment using noise for texture fell short of the existing illustration. The chosen reference combines flat bands of colour, overlapping risograph inks and wax crayon strokes. The samples came from Recraft’s free plan, whose licence rules out publishing them in the app. Producing the final artwork is still ahead.
