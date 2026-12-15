# Infografías de los casos

Antes de dibujar, completa la frase "Al ver la figura, el lector podrá explicar…". Si solo puedes repetir el titular, usa texto. En Hotel Sur la propia portada muestra la composición. En Lazy Lands basta con seguir una promesa a lo largo de la partida.

## Elegir una forma

| Pregunta                                                       | Composición                                  | Qué debe poder leerse                                                                                                                 |
| -------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| ¿Qué diferencia hay entre las búsquedas?                       | Barras horizontales con origen común en cero | Cuántas veces aparece primero un documento esperado, con el mismo denominador en las tres filas. Mostrar que son preguntas ficticias. |
| ¿Qué pasó mientras fallaban las actualizaciones?               | Línea temporal con dos recorridos            | Hora y zona de los tres fallos arriba. Abajo, la continuidad de las consultas. No extrapolar disponibilidad mensual.                  |
| ¿Quién cambió la receta antes de que se guardara mi propuesta? | Dos actores y una secuencia de versiones     | Qué versión se leyó, qué cambió y por qué hay que volver a proponer. Marcar el conflicto como ejemplo.                                |
| ¿Qué verifica el script del PNG?                               | Dos planos con las mismas coordenadas        | El contorno de cada pieza y la tinta del archivo. Es un esquema, no una captura del pedido del cliente.                               |

## De la fuente al gráfico

1. Contrasta los datos con el código, la prueba o el incidente. Conserva la revisión, el método, la muestra, la unidad y el límite en [evidencias](evidence.md). Si solo hay una anécdota, cuéntala en primera persona. Para afirmar una mejora hace falta una comparación equivalente.
2. En el Markdown, mantén los identificadores de `chapterIds` aunque cambies los títulos. Si mueves un capítulo mueve también su identificador en la lista y conserva el mismo orden ES/EN. Usa `[el incidente](source:8)` para la octava entrada de `sources`. Añade fuentes al final para conservar el orden. Para proyectos usa `[Lorekeeper](case:lorekeeper)`. Revisa los destinos al editar la lista.
3. En [ProcessFigure](../../src/components/work/ProcessFigure.tsx), asocia el gráfico a `slug/id`. Reutiliza el lienzo 360 × 270 y sus márgenes. Mantén fondo negro, texto crema, títulos Bebas Neue y cuerpo Source Serif. Reserva el coral para la diferencia que importa. Acompáñalo de etiquetas, formas o posición. Las cifras y su equivalente accesible deben salir de los mismos datos.
4. Redacta el título con la medida precisa. Por ejemplo, "Fuente esperada en primer lugar" y "Expected source ranked first". En la alternativa del SVG incluye los valores y la muestra. Explica cerca el límite que cambia la interpretación. Una sesión acertada puede contener una tarifa antigua.
5. Comprueba los dos idiomas a 375 y 390 px, 1280 × 800 y 1440 px. Revisa los bordes del SVG, legibilidad, foco del índice, zoom, movimiento reducido y lectura sin JavaScript. Comprueba que se entiende sin color y sin ver el gráfico. Ejecuta las pruebas del catálogo y las figuras antes del build.

## Referencias

El [vocabulario visual de FT](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) ayuda a elegir según la relación que se quiere explicar. [Datawrapper](https://www.datawrapper.de/blog/10-ways-to-use-fewer-colors-in-your-data-visualizations) ilustra cómo reducir el color. [W3C](https://www.w3.org/WAI/tutorials/images/complex/) explica las alternativas para imágenes complejas.

De [Data Visualization de Anthropic](https://skills.sh/anthropics/knowledge-work-plugins/data-visualization) tomamos el criterio de escala y comparación. [Excalidraw de GitHub](https://skills.sh/github/awesome-copilot/excalidraw-diagram-generator) sirve para razonar sobre actores y flujos. [Baoyu Infographic](https://skills.sh/jimliu/baoyu-skills/baoyu-infographic) permite explorar composiciones. La implementación conserva el SVG del proyecto sin instalar esas herramientas.

## Próximas decisiones editoriales

Reconsiderar Lorekeeper como destacado cuando el relato pueda justificar una elección de arquitectura frente a una alternativa descartada con una evaluación reproducible. Mantener el estado de desarrollo separado de esa decisión.

Un caso profesional anonimizado debe poder contar una decisión compartida, la contribución de Dani y un resultado publicable sin exponer cliente, datos internos o detalles identificables. Si al anonimizar se pierde la decisión, dejar el caso fuera.
