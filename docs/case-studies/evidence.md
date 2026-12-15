# Segunda iteración de los casos · Pruebas y límites

15 de diciembre de 2026 · Windows NT 10.0.26300 · Node 24.16.0 · Cargo 1.96 · .NET SDK 10.0.405 · Python 3.12.1 · Jest 30.4.1.

Se usaron revisiones concretas y datos de prueba. Para reproducir, extraer cada revisión con git archive en una carpeta temporal y usar las dependencias de desarrollo del proyecto. En esta revisión se reutilizaron el entorno Python de Lazy Lands y node_modules de Gachas. Sin llamadas a modelos, escrituras de producción ni pruebas de carga. El número de pruebas sirve para delimitar lo revisado. No mide la calidad del producto.

## DTFetris

[Prueba real del flujo MCP](https://github.com/danilopgon/DTFetris/pull/17) · [validación](https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/src-tauri/src/commands/export.rs#L118-L156) · [prueba del SVG](https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/src-tauri/src/commands/export.rs#L511) · [verificador](https://github.com/danilopgon/DTFetris/blob/ee916281a8e2311d08973531c2768a85fc135d9a/.agents/skills/dtf-encargo/scripts/verify-layout.mjs).

En src-tauri de ee91628, ejecutar cargo test --offline --locked --lib -- mcp::tests commands::export::tests. Rust informó 41 correctas, 0 fallidas, 80 fuera del filtro. El envoltorio PowerShell con redirección de stderr devolvió 1. Repetí sin redirección el filtro rejects_invalid_layouts_and_metadata_before_writing y Cargo devolvió 0. La tolerancia de un píxel corresponde al SVG de prueba con relleno transparente. El pedido real de 44 piezas procede del relato y de la PR. No lo reproduje con archivos privados. Ni el aprovechamiento relativo ni el ahorro tienen una comparación manual válida.

## Holy Seitan

[Motivo de la integración](https://github.com/danilopgon/holy-seitan/issues/9) · [pruebas locales anteriores](https://github.com/danilopgon/holy-seitan/pull/14) · [casos unitarios](https://github.com/danilopgon/holy-seitan/blob/698f88230b96a1737f82a6e5655f94b7578eb379/supabase/functions/mcp/tools/recipe-edits.test.ts).

En 698f882, dentro de supabase/functions/mcp/tools, copiar recipe-edits.test.ts como test.mts. Solo en la copia, sustituir la primera importación por estas líneas y ejecutar node --test test.mts.

    import { ok as assert, deepStrictEqual as assertEquals, notDeepStrictEqual as assertNotEquals } from 'node:assert/strict'
    import { test } from 'node:test'
    const Deno = { test }

Pasaron los 10 casos con el módulo original y una receta sintética. Incluyen rechazo de coincidencias ambiguas, conservación del original, alta y vinculación de identificador a receta, versión, cambios y resumen. El adaptador sustituye Deno y sus aserciones. No se repitió el flujo completo de autenticación, permisos ni edición concurrente contra Supabase. El identificador protege la integridad de la propuesta, sin acreditar aprobación humana. Los pasos de una conversación cambian según la receta y las correcciones. No atribuir ahorro de tiempo.

## Día de Gachas

[Investigación inicial](https://github.com/danilopgon/dia-gachas/issues/22) · [incidente posterior](https://github.com/danilopgon/dia-gachas/pull/37) · [reglas de consulta](https://github.com/danilopgon/dia-gachas/blob/7bb78ceb9aa28696f7e92ce1b80ded3667f8a6c7/backend/src/modules/weather/domain/lookup.ts).

En backend de 7bb78ce, ejecutar node node_modules/jest/bin/jest.js --runInBand "lookup.spec|build-snapshot.spec". Pasaron 38 pruebas en dos suites sobre previsiones sintéticas, cobertura y antigüedad. La PR documenta los fallos de validación a las 00:10, 03:16 y 06:16 UTC. No se reprodujo el incidente en vivo. Diferenciar el umbral del 99 % del catálogo de la disponibilidad. El aviso empieza a las 30 horas y por antigüedad se devuelve 503 al superar 48 horas desde la elaboración. No generalizar el coste de octubre.

## Lorekeeper

[Notas y mediciones](https://github.com/danilopgon/lorekeeper/tree/ceedff645713c616971bb66c192072f3cce55ab0/tests/evals) · [aislamiento por identificador](https://github.com/danilopgon/lorekeeper/blob/ceedff645713c616971bb66c192072f3cce55ab0/services/api/tests/Integration/Evals/RetrievalEval.cs#L70-L81) · [límites de autonomía](https://github.com/danilopgon/lorekeeper/blob/ceedff645713c616971bb66c192072f3cce55ab0/docs/conventions/autonomous-delivery.md).

En ceedff6, ejecutar dotnet test services/api/tests/Unit --filter FullyQualifiedName~AnswerStreamTests. Pasaron 57 pruebas unitarias. Por separado, para cada JSON lexical, vector y fused en tests/evals/baselines, contar cases.filter(x => x.reciprocalRank === 1).length. Entre las 13 preguntas ficticias de dos campañas, una fuente esperada aparece primera en 9, 10 y 13 respectivamente. Las tres estrategias usan K=10. En la pregunta de la posada se esperan dos fuentes. Encontrar una en primer lugar no demuestra que aparezcan ambas ni que la respuesta sea correcta. El código de integración rechaza cualquier identificador de otra campaña. Ese control se inspeccionó, sin ejecutar de nuevo la integración con base de datos. No se midieron latencia, coste ni precisión en campañas reales.

## Lazy Lands

[Recuperación](https://github.com/danilopgon/lazy-lands/blob/587da4d0a7e447f8ea9ded99802d040202ea3ea0/services/api/tests/sessions/test_recover_memory_suggestions.py).

En services/api de 587da4d ejecutar python -m pytest -q tests/sessions/test_recover_memory_suggestions.py. Pasaron 14 casos con dobles de prueba. Cubren fallos del proveedor, lista vacía válida, sesión ajena, reintento sin escritura y presupuesto agotado. El resultado se limita al comando de recuperación. No acredita la calidad de las sugerencias generadas.

## Hotel Sur

[Composición de portada](https://github.com/danilopgon/hotel-sur-2025/blob/39cf622b8424ccf9fd30a5c8326e31eb5469df2b/src/components/sections/Hero.tsx#L21-L131).

Inspección de código en 39cf622. Revisar la salida anticipada por movimiento reducido, la escala inicial según dispositivo y los desplazamientos de cada capa. Evitar la afirmación de que el fondo está inmóvil. No se hizo una auditoría de accesibilidad del sitio de la banda ni se midió rendimiento en dispositivos reales.
