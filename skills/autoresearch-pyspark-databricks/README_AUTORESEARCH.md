# Autoresearch & Ratchet Engineering para PySpark -> Databricks

Kit operativo de **Cuaderno 13** (complementario al Cuaderno 12 *Spec-Driven Analytics*).
Adapta el patrón `karpathy/autoresearch` (MIT) a **Windows + VS Code + GitHub Copilot Agent Mode + PySpark local -> Databricks**.

## Requisitos previos
- Python 3.10+ (`pyspark` instalado en `.venv` o entorno corporativo)
- Java JDK 11 o 17 (`JAVA_HOME` configurado)
- Git + VS Code con GitHub Copilot en **Agent Mode**

## Puesta en marcha rápida (PowerShell)
1. Copia estos ficheros en la raíz de tu repositorio de proyecto PySpark.
2. En VS Code: `Ctrl+Shift+P` -> `Developer: Reload Window` (activa los comandos `/ratchet.*`).
3. En Copilot Chat (modo **Agent**), ejecuta:
   - `/ratchet.bootstrap` (crea rama, datos sintéticos en `fixtures/` y `../heldout/`, bloquea `eval.py` y mide Baseline Run 0).
   - `/ratchet.run` (ejecuta bloques de 8–10 rondas sobre `src/target_pipeline.py`).
   - `/ratchet.handoff` (cada 10 rondas genera `autoresearch/HANDOFF.md` para abrir un chat limpio).
   - `/ratchet.deliver` (valida sobre `../heldout/` y confirma que `src/target_pipeline.py` está listo para importar en Databricks).

## Importación a Databricks
1. En tu Workspace de Databricks: `Workspace -> Import -> File` y selecciona `src/target_pipeline.py`.
2. Gracias a la cabecera `# Databricks notebook source` y los separadores `# COMMAND ----------`, Databricks lo abre directamente como notebook nativo sin conversión `.ipynb`.
3. Ejecuta una única validación en clúster con Photon/AQE sobre datos productivos.
