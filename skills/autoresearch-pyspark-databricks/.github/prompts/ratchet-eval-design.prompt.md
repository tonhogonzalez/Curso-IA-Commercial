---
agent: agent
description: Diseña o adapta autoresearch/eval.py y datos sintéticos para un nuevo pipeline PySpark evitando la trampa del wall_time_ms local.
---

# Ratchet Eval Design — Diseño de Evaluadores Inmutables para PySpark -> Databricks

Ayuda al usuario a construir un `autoresearch/eval.py` **riguroso, determinista e imposible de engañar** para un nuevo caso de uso PySpark.

## Regla de Oro (Anti-Trampa Local vs. Databricks)
- **NUNCA** uses `wall_time_ms` de un portátil Windows (`local[*]`) como métrica principal: en local no hay red ni shuffle distribuido, y un LLM puede "acelerar" metiendo `.toPandas()` o `.collect()` que luego provocan `OutOfMemoryError` en el Driver de Databricks.
- **SIEMPRE** exige **datos 100% sintéticos** (RGPD-safe) generados en `fixtures/` y `../heldout/` fuera del repositorio Git.

## Pregunta al usuario qué modo necesita
1. **Modo A — Optimización Plan Físico Catalyst (Refactoring PySpark)**:
   - Guardrail: 100% paridad de esquema y datos (`assertDataFrameEqual`) + AST sin `.collect()`/`.toPandas()`/`repartition(1)`.
   - Métrica (LOWER): suma ponderada de nodos `Exchange` + `BatchEvalPython`/`PythonUDF` + `BroadcastNestedLoopJoin` + scans duplicados + `LOC * 0.05`.
2. **Modo B — Migración Legacy (SQL monolítico / Pandas / SAS -> PySpark Unity Catalog)**:
   - Guardrail: AST sin APIs Pandas/rutas `dbfs:/` hardcodeadas + esquema Unity Catalog (`catalog.schema.table`).
   - Métrica (HIGHER o LOWER compuesta): `% casos de paridad superados` primero, luego penalización por shuffles y complejidad.
3. **Modo C — Calibración de Reglas / Scoring / Matching de Entidades**:
   - Guardrail: tasa de falsos positivos <= umbral máximo + recall mínimo en casos críticos + esquema fijo.
   - Métrica (HIGHER): `F1` o `Precision@K` sobre dataset sintético etiquetado + validación final obligatoria en `../heldout/`.

## Entregables a generar
1. `autoresearch/generate_synthetic_data.py` con casos normales y casos borde en `../heldout/`.
2. `autoresearch/eval.py` con las 4 capas (Anti-Cheat SHA-256 + `git diff`, AST Guardrail, Paridad Funcional, Métrica Determinista) imprimiendo exactamente:
   - `metric: <float>`
   - `secondary: <resumen_sin_espacios_raros>`
3. `autoresearch/program.md` actualizado con la dirección (`HIGHER` o `LOWER`) y restricciones de negocio.
4. Ejecución de `python autoresearch/lock_eval.py` al finalizar la validación con el usuario.
