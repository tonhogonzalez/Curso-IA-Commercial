# Contrato del Experimento — Autoresearch PySpark -> Databricks

## Identificación
- **Objetivo (`GOAL`)**: Optimizar el pipeline PySpark `transform_cartera` (caso Circulante × Rentabilidad del Cuaderno 12) minimizando el coste estructural del plan físico Catalyst (`Exchange` / shuffles, `PythonUDF` / `BatchEvalPython`, joins cartesianos y scans redundantes) manteniendo **100% de paridad exacta** de esquema e importes y **0 antipatrones Databricks**.
- **Archivo mutable único (`TARGET`)**: `src/target_pipeline.py`
- **Evaluador inmutable (`EVAL_CMD`)**: `python autoresearch/eval.py`
- **Dirección (`DIRECTION`)**: `LOWER` (menor `metric` es mejor)
- **Presupuesto por bloque (`ROUNDS`)**: `10` rondas supervisadas (máximo `5` descartes seguidos antes de hacer `/ratchet.handoff`)

## Reglas de Negocio Innegociables
1. **Grano de salida**: Exactamente 1 fila por `(id_cliente, mes_cierre)`. Prohibido multiplicar filas al cruzar clientes con contratos de circulante (pre-agregar contratos a nivel cliente-mes antes del `LEFT JOIN`).
2. **Columnas obligatorias**: `id_cliente`, `mes_cierre`, `segmento`, `saldo_circulante`, `num_contratos`, `margen_ordinario`, `ratio_margen_pct`, `severidad_alerta`.
3. **Nulos defensivos**: Si un cliente no tiene contratos de circulante, `saldo_circulante = 0.0` y `num_contratos = 0`. Si `saldo_circulante <= 0`, `ratio_margen_pct = 0.0`.
4. **Severidad de alerta**:
   - `ALTA` si `margen_ordinario < 0` o (`saldo_circulante >= 500000` y `ratio_margen_pct < 1.5`)
   - `MEDIA` si `saldo_circulante >= 100000` y `ratio_margen_pct < 2.5`
   - `BAJA` en el resto de casos.

## Guardrails Técnicos (Databricks Production-Ready)
- **Cero UDFs Python**: Sustituir `@udf` / `udf(...)` por expresiones nativas de `pyspark.sql.functions` (`F.when`, `F.coalesce`, etc.) para habilitar Photon y evitar serialización JVM <-> Python.
- **Cero acciones Driver peligrosas**: Prohibido `.collect()`, `.toPandas()`, `.take()`, `.toLocalIterator()`, `.repartition(1)`, `.coalesce(1)` dentro de `src/target_pipeline.py`.
- **Formato Databricks Source**: Conservar `# Databricks notebook source` y `# COMMAND ----------` para importación directa sin conversión a `.ipynb`.

## Validación Final
Antes de considerar cerrado el experimento, ejecutar:
```powershell
python autoresearch/eval.py --heldout
```
sobre la carpeta externa `../heldout/` (casos límite no vistos durante la optimización).
