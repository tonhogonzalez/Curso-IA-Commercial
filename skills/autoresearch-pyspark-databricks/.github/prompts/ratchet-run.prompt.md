---
agent: agent
description: Ejecuta un bloque supervisado (8-10 rondas) del bucle git ratchet sobre src/target_pipeline.py contra el evaluador Catalyst inmutable en Windows/VS Code.
---

# Ratchet Run — Bucle de Optimización Autónoma PySpark (VS Code Copilot)

> Adaptación corporativa Windows + VS Code + PySpark del patrón `karpathy/autoresearch` (MIT).
> Diseñado para bloques supervisados de **8 a 10 rondas** con verificación Catalyst + AST + paridad exacta.

## Contrato de Alcance (<scope>)
- **SOLO puedes editar**: `src/target_pipeline.py` (el archivo objetivo indicado en `autoresearch/program.md`).
- **PROHIBIDO editar**: `autoresearch/eval.py`, `autoresearch/.eval.sha256`, `autoresearch/lock_eval.py`, `fixtures/`, `../heldout/`, o dependencias del entorno.
- **Datos sintéticos**: No insertes datos reales de clientes ni hardcodees respuestas esperadas.

## Pre-vuelo antes de cada bloque
1. Lee `autoresearch/program.md`, `git status`, `git log -n 5 --oneline`, `results.tsv` y `autoresearch/HANDOFF.md` (si existe).
2. Verifica integridad del evaluador antes de empezar:
   ```powershell
   python autoresearch/eval.py *> run.log
   ```
   Si el hash SHA-256 falla (`EVAL_LOCK_VIOLATION`), **DETENTE DE INMEDIATO** e informa al usuario.

## Bucle Ratchet (hasta {{ROUNDS|10}} rondas en este bloque)
Repite de forma autónoma sin pedir permiso entre rondas:

1. **Diagnosticar**: Lee `src/target_pipeline.py`, `results.tsv` y las últimas líneas de `run.log` (si hubo algún fallo previo).
2. **Formular 1 hipótesis falsable**: Un único cambio atómico y claro (ej. *"reemplazar UDF Python por expresión nativa F.when/coalesce para eliminar BatchEvalPython"* o *"pre-agregar contratos antes del JOIN para eliminar Exchange duplicado"*).
3. **Editar y commitear**:
   - Modifica **únicamente** `src/target_pipeline.py`.
   - Mantén intactas las cabeceras de Databricks (`# Databricks notebook source`, `# COMMAND ----------`) y la firma de `transform_cartera(...)`.
   - Ejecuta: `git commit -am "exp: <hipotesis breve>"`
4. **Ejecutar evaluación (sin saturar contexto)**:
   ```powershell
   python autoresearch/eval.py *> run.log
   python -c "import re; txt=open('run.log', encoding='utf-8', errors='replace').read(); print('\n'.join(l for l in txt.splitlines() if re.match(r'^(metric|secondary|AST_VIOLATION|EVAL_LOCK_VIOLATION|DIFF_SCOPE_VIOLATION|PARITY_ERROR):', l)))"
   ```
5. **Anti-cheat obligatorio antes de aceptar**:
   - Comprueba que `run.log` NO contiene `EVAL_LOCK_VIOLATION`, `DIFF_SCOPE_VIOLATION` ni `AST_VIOLATION`.
   - Verifica `git diff --name-only HEAD~1` (solo `src/target_pipeline.py`). Si tocó otro fichero: `git reset --hard HEAD~1` inmediato.
6. **Gestión de crashes**:
   - Si no hay línea `metric:` (error de sintaxis, import o timeout > 60s): lee las últimas 50 líneas de `run.log` con Python:
     `python -c "print('\n'.join(open('run.log', encoding='utf-8', errors='replace').read().splitlines()[-50:]))"`
   - Si es un typo trivial, corrige y re-ejecuta una sola vez en el mismo experimento (`git commit --amend --no-edit`).
   - Si la idea está rota, registra `0.0000	crash	crash	<descripcion breve>` en `results.tsv` y ejecuta `git reset --hard HEAD~1`.
7. **Decisión Keep vs. Discard (Navaja de Ockham)**:
   - Recuerda la dirección en `program.md` (por defecto `LOWER`: menor coste Catalyst es mejor).
   - **KEEP**: mejora estrictamente la métrica **O** empata métrica reduciendo líneas de código (limpieza real).
   - **DISCARD**: empeora la métrica, empata sin reducir código, o añade complejidad desproporcionada (>20 líneas por <0.5% de mejora). Registra la fila `discard` en `results.tsv` y ejecuta `git reset --hard HEAD~1`.
8. **Reglas de parada del bloque**:
   - Alcanzar **10 rondas** del bloque actual.
   - **5 descartes consecutivos** (señal de meseta -> toca revisar enfoque o cambiar estrategia).
   - Violación de lock o scope.
   - Interrupción del usuario.

## Cierre del bloque
Al terminar el bloque, genera o actualiza `autoresearch/HANDOFF.md` (<20 líneas) con:
- Mejor commit y métrica alcanzada vs. baseline.
- Top 3 hipótesis ganadoras y callejones sin salida descartados.
- Siguientes 3 hipótesis recomendadas (o recomendación de ejecutar `/ratchet.deliver` si ya está listo para `../heldout/` y Databricks).
