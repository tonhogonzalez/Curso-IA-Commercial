---
name: folio-multiagent-run
description: Lanza el flujo completo multi-agente de 4 especialistas (folio-orchestrator -> folio-data-architect -> folio-ui-builder -> folio-critic) en VS Code local sobre cualquier proyecto y dataset, validando con scripts/verify-folio.mjs.
argument-hint: "[objetivo ejecutivo] [carpeta o archivos de datos] [archivo HTML destino, ej. informe-folio.html]"
agent: folio-orchestrator
---

# Misión: Flujo Completo Multi-Agente «Folio Completo» en VS Code Local

Coordina al equipo completo de 4 agentes para transformar los datos de este proyecto en un informe HTML interactivo autocontenido **100 % SVG nativo** listo para Dirección.

## Entradas del Proyecto
- **Objetivo y audiencia:** `${input:objective:Describe brevemente el objetivo del informe y la audiencia (ej. Comité comercial Q3, seguimiento operativo, tablero financiero)}`
- **Carpeta o archivos de datos:** `${input:dataSource:Indica ruta(s) a tus CSV, JSON, extractos Excel, notas o escribe 'carpeta actual'}`
- **Archivo HTML destino:** `${input:targetFile:Nombre del archivo HTML a generar (ej. informe-folio.html)}`
- **¿Se compartirá fuera del equipo interno?:** `${input:shareExternal:Escribe 'no' (uso interno) o 'si' (anonimizar datos sensibles antes de construir)}`

## Orquestación Obligatoria en 4 Etapas

### Etapa 1 — Encuadre y Selección Editorial (`folio-orchestrator`)
1. Lee `DESIGN.md` y explora los archivos indicados en `${input:dataSource}`.
2. Selecciona únicamente el subconjunto óptimo de figuras del catálogo **`FIG. 01`–`FIG. 14B`** que responda el objetivo sin inflar ruido visual (guía práctica: **3–6 figuras** para un informe ejecutivo ágil; hasta **14 capítulos / 21 figuras** si el dataset es un observatorio completo).

### Etapa 2 — Ingesta, Conciliación Matemática y `folio-spec.json` (`folio-data-architect`)
1. Delega en el subagente **`folio-data-architect`** (o guía el handoff #1 si el usuario prefiere avanzar paso a paso).
2. Exige aplicación estricta de la skill **`folio-data-reconciliation`**:
   - Tolerancia `0` en sumatorios, promedios ponderados, cuotas 100 % y deltas (`KPIs === gráficos === tablas`).
   - Anonimización coherente si `${input:shareExternal}` es `si`.
   - Entrega de **`folio-spec.json`** en la raíz del proyecto.

### Etapa 3 — Construcción HTML 100 % SVG Nativo y QA Automático (`folio-ui-builder`)
1. Delega en el subagente **`folio-ui-builder`** con `folio-spec.json`, `DESIGN.md`, `tokens.css` y las skills **`folio-design-system`**, **`folio-svg-charts`** y **`folio-qa-and-export`**.
2. Construye `${input:targetFile}` completo (cero CDN de gráficos, 7 temas WCAG 2.2 AA, `.spread--spined`, retícula `G`, paginador `J`/`K`, `Ver tabla de datos ↓` bajo cada figura, `@media print`, `tabular-nums`, 0 emojis).
3. Ejecuta obligatoriamente:
   ```bash
   node scripts/verify-folio.mjs ${input:targetFile}
   ```
   No avances a la Etapa 4 hasta obtener **`0 FAIL (exit code 0)`**.

### Etapa 4 — Auditoría Independiente Solo Lectura (`folio-critic`) y Cierre
1. Delega en el subagente **`folio-critic`** (solo lectura) para evaluar el **Scorecard Anti-Slop de 25 puntos**, contraste en los 7 temas, cuadre matemático con `folio-spec.json`, responsive/print y revisión de privacidad.
2. Si `folio-critic` emite **`RECHAZADO`** (`< 22/25` o cualquier fallo `[C]`), envía el dictamen a `folio-ui-builder` para aplicar parches quirúrgicos y re-ejecuta `node scripts/verify-folio.mjs ${input:targetFile}` + verificación final de `folio-critic`.
3. Entrega al usuario:
   - Ruta de `${input:targetFile}` y de `folio-spec.json`.
   - Resultado de `verify-folio.mjs` (`PASS / WARN / FAIL`, exit code `0`) y nota del Scorecard (`/25`).
   - Recomendación de ejecutar **`/folio-share-pack`** si va a distribuir el archivo por correo, Teams, SharePoint o PDF.
