---
agent: agent
description: Valida el ganador sobre ../heldout/ (casos no vistos), genera informe final con resultados y prepara src/target_pipeline.py para importar en Databricks.
---

# Ratchet Deliver — Validación Held-Out e Importación a Databricks

Ejecuta el cierre formal del experimento antes de llevar el código a Databricks:

## 1. Validación ciega sobre `../heldout/`
Ejecuta el evaluador en modo `--heldout` redirigido a log:
```powershell
python autoresearch/eval.py --heldout *> run_heldout.log
python -c "print(open('run_heldout.log', encoding='utf-8', errors='replace').read())"
```
- **Regla estricta**: Si falla cualquier caso de `../heldout/` o salta `AST_VIOLATION` / `EVAL_LOCK_VIOLATION`, **NO des por bueno el pipeline**; diagnostica qué caso borde falló antes de entregar.

## 2. Verificar compatibilidad Databricks Source (`.py`)
Inspecciona `src/target_pipeline.py` y confirma:
1. Empieza exactamente por `# Databricks notebook source` y separa celdas con `# COMMAND ----------`.
2. Las funciones puras están desacopladas de la celda de ejecución en Databricks (protegidas o en bloque separado para que `eval.py` pueda importarlas sin disparar lecturas de Unity Catalog en local).
3. No contiene `.collect()`, `.toPandas()`, `.repartition(1)` ni rutas `dbfs:/` hardcodeadas.

## 3. Resumen ejecutivo de entrega
Imprime un reporte conciso con:
- **Baseline vs. Final**: `metric` y `secondary` (en `fixtures/` y en `../heldout/`).
- **`git diff <commit_baseline>..HEAD --stat`** y resumen de cambios clave.
- **Tabla completa de `results.tsv`** y **Top 3 mejoras**.
- **Pasos exactos para importar en Databricks**:
  1. Subir `src/target_pipeline.py` a Databricks Workspace (`Workspace -> Import -> File`) o sincronizar vía Databricks Git Folders / Asset Bundles.
  2. Ejecutar en clúster real con Photon/AQE habilitados y validar el Spark UI una única vez sobre volumen productivo.
