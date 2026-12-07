---
agent: agent
description: Inicializa una rama autoresearch/<tag>, genera datos sintéticos (fixtures + ../heldout), bloquea eval.py con SHA-256, ejecuta Baseline Run 0 y valida auto-revert.
---

# Ratchet Bootstrap — Inicialización Segura (Windows + VS Code + PySpark)

Actúa como **Ingeniero de Datos Senior** ejecutando el bootstrap de un bucle de optimización autónoma (*git ratchet loop*) para PySpark local con destino Databricks.

## 1. Recoger parámetros faltantes
Si el usuario no los indicó en su mensaje, pregunta SOLO por lo que falte:
- **Tag de rama** (`<tag>`, ej. `circulante-catalyst`).
- **Archivo objetivo único** (`<TARGET>`, por defecto `src/target_pipeline.py`).
- **Objetivo de negocio y métrica** (`<GOAL>`, por defecto minimizar coste estructural Catalyst con 100% paridad funcional).

## 2. Verificación previa del entorno (PowerShell)
Ejecuta un chequeo rápido de herramientas antes de tocar Git:
- `python --version` (requiere 3.10+)
- `java -version` (requiere JDK 11/17 para Spark local)
- `git status`
- Comprueba que `pyspark` responde (`python -c "import pyspark; print(pyspark.__version__)"`).

## 3. Scaffolding del repositorio (idempotente)
1. Crea y cambia a la rama aislada:
   `git checkout -b autoresearch/<tag>` (si no existe repo Git, inicializa con `git init` y crea primer commit base antes de la rama).
2. Asegura en `.gitignore` las entradas untracked del bucle:
   - `results.tsv`
   - `run.log`
   - `autoresearch/HANDOFF.md`
   - `.venv/` y `__pycache__/`
   - `fixtures/` (opcional si se regeneran en cada máquina)
3. Verifica que existen:
   - `autoresearch/program.md` (contrato de optimización)
   - `src/target_pipeline.py` (ÚNICO archivo mutable)
   - `autoresearch/eval.py` (evaluador inmutable)
   - `autoresearch/lock_eval.py` y `autoresearch/generate_synthetic_data.py`
4. Genera datos sintéticos 100% libres de datos reales (RGPD-safe) en `fixtures/` y fuera del repositorio en `../heldout/`:
   ```powershell
   python autoresearch/generate_synthetic_data.py
   ```
5. Bloquea `autoresearch/eval.py` (calcula SHA-256 en `autoresearch/.eval.sha256` y marca solo-lectura en Windows/POSIX):
   ```powershell
   python autoresearch/lock_eval.py
   ```

## 4. Baseline (Run 0) + Smoke-Test de Auto-Revert
1. Inicializa `results.tsv` (separado por **TAB**, NUNCA comas) con la cabecera:
   `commit	metric	secondary	status	description`
2. Ejecuta Run 0 redirigido a `run.log`:
   ```powershell
   python autoresearch/eval.py *> run.log
   python -c "import re; txt=open('run.log', encoding='utf-8', errors='replace').read(); print('\n'.join(l for l in txt.splitlines() if re.match(r'^(metric|secondary):', l)))"
   ```
3. Registra la fila `baseline` con el hash corto actual de `git rev-parse --short HEAD` en `results.tsv`.
4. **Smoke-test de auto-revert**: introduce un antipatrón obvio o comentario temporal en `src/target_pipeline.py` (o un cambio que empeore la métrica), haz commit temporal `exp: smoke-test revert`, ejecuta `eval.py`, verifica que falla o empeora, ejecuta `git reset --hard HEAD~1` y confirma que `results.tsv` conserva su historial intacto.

## 5. Confirmación única antes de arrancar
Muestra al usuario:
- Rama activa y commit base.
- Métrica Baseline Run 0 (`metric` y `secondary`).
- Confirmación de que `eval.py` está bloqueado (`.eval.sha256`) y `../heldout/` creado fuera del repo.
- Pregunta: *"¿Confirmas iniciar el bloque 1 de `/ratchet.run` (máximo 10 rondas)?"*
