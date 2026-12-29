---
name: build-folio-from-data
description: Construye una maqueta HTML interactiva completa con estética Editorial «Folio Completo» (100 % SVG nativo sin CDN, 7 temas WCAG AA, 14 capítulos / 21 visualizaciones y patrones FIG. 01–FIG. 14B, .spread--spined, tecla G, paginador J/K y Ver tabla de datos) y la valida con scripts/verify-folio.mjs.
argument-hint: "[archivo destino, ej. index.html] [ruta a tu folio-spec.json / brief / datos o 'en el chat']"
agent: folio-ui-builder
---

# Misión: Construir Prototipo Editorial «Folio Completo» desde tus Instrucciones y Datos

Vas a generar una aplicación HTML interactiva standalone **100 % SVG nativo responsivo (cero CDN externo de gráficos)** en `${input:targetFile:Archivo HTML destino (ej. index.html)}` usando el contrato/datos aportados en `${input:sourceBrief:Ruta a folio-spec.json, brief, CSV/JSON o escribe 'adjunto en el chat'}`.

> **Flujo Multi-Agente opcional:** Si tu proyecto tiene varios archivos crudos complejos o requiere conciliación previa, puedes ejecutar primero **`/folio-multiagent-run`** (o el agente **`folio-data-architect`**) para generar `folio-spec.json`.

## Paso 1 — Lectura de Contrato, Skills y Mapeo sobre `FIG. 01`–`FIG. 14B`
1. Lee `DESIGN.md`, `tokens.css` y aplica las skills **`folio-design-system`**, **`folio-svg-charts`**, **`folio-data-reconciliation`** y **`folio-qa-and-export`**.
2. Si existe `folio-spec.json` (o `${input:sourceBrief}` apunta a él), respeta exactamente sus cifras conciliadas, capítulos y notas de fuente. Si partes directamente de CSV/JSON/Markdown, calcula **exactamente** todos los totales/promedios desde las filas reales (tolerancia `0`) y selecciona el subconjunto óptimo del catálogo de **14 capítulos / 21 visualizaciones y patrones SVG nativos**:
   - **Cap. 01 · `FIG. 01` Unit Matrix SVG:** registros discretos (4 agrupaciones + cross-highlight desde `FIG. 02B`).
   - **Cap. 02 · `FIG. 02A` Stacked Bar 100 % Horizontal + `FIG. 02B` Tabla Regional Ordenable:** reparto 5 categorías + tabla con fila Total y cross-highlight a `FIG. 01`.
   - **Cap. 03 · `FIG. 03` Dumbbell Animado:** comparativa Antes vs. Después ordenable en 3 vías con delta derecho sin clipping.
   - **Cap. 04 · `FIG. 04` Barras KPI Verticales (`-90deg` + `clip-path` + *rolling*):** 3 estados (`Aumenta / Estable / Desciende`) filtrables con callout sincronizado.
   - **Cap. 05 · `FIG. 05` Línea Temporal Scroll-Scrubbed + Milestone Explorer:** evolución temporal ligada al scroll + hitos clicables (`←/→`) + **toggle `Periódico | Acumulado`**.
   - **Cap. 06 · `FIG. 06` Columnas Apiladas Scrollytelling Sticky:** 8 periodos (hatch diagonal en estimado), 3 pasos scroll/clic (+ `.scrolly-mobile-tabs`), 4 chips y modo `Absoluto | % del total`.
   - **Cap. 07 · `FIG. 07` Heatmap Full-Width `role="grid"`:** matriz 2D rampa 6 pasos (`--ramp-100..600`), ordenable, slider umbral, foco en cruz, col-1 sticky + **`Fijar ventana óptima` y tira Top-3**.
   - **Cap. 08 · `FIG. 08A` Waffle 10×10 + Numeral Gigante Rotado + `FIG. 08B` Likert Divergente + Tira Evidencia 3 cols.**
   - **Cap. 09 · `FIG. 09` Scatter Multi-Forma (5 formas `● ■ ▲ ◆ ⬟`) + Regresión OLS en vivo:** callouts `Pendiente OLS`/`R²`, toggles de categoría y **slider `Min Score`**.
   - **Cap. 10 · `FIG. 10A` Simulador Multivariable (P10–P90) + Evaluador de Reglas y Riesgo `0–100` (`.risk-gauge`) + `FIG. 10B` Waterfall (4 sliders).**
   - **Cap. 11 · `FIG. 11A` Mix Proyección 3 Barras + `FIG. 11B` Índice Operativo CSV:** `thead` y `<tfoot>` sticky, col-1 sticky, `.saved-views-popover`, `.facet-rail` (`⌘F`/`/`), `.bulk-bar`, triaje inline con `Deshacer`, sparklines SVG, **`Descargar CSV ↓`** (UTF-8 BOM), Drawer de Aprobación y Redactor IA con `[1][2][3]`.
   - **Cap. 12 · `FIG. 12A` Scoring Ponderado + `Δ Rank` + Tiers (`A/B/C/D`) · `FIG. 12B` Doble Eje (`Desglosado | Total`) · `FIG. 12C` Embudo A/B + Guardrail Estadístico 95 %.**
   - **Cap. 13 · `FIG. 13A` Higiene 100 % + Matriz Solapamiento `3×3` (`Fusionar duplicados` + `Deshacer`) · `FIG. 13B` Grid de Enriquecimiento por Celdas y Cola de Cuota.**
   - **Cap. 14 · `FIG. 14A` Playbook Multi-Paso (`.playbook-rail`) + `{{merge_tokens}}` + Vista Previa Viva · `FIG. 14B` Matriz de Cumplimiento `4×4` (`.compliance-grid`) + Inspector de Registro.**

## Paso 2 — Arquitectura Editorial «Folio Completo» Obligatoria
Estructura `${input:targetFile}` con:
1. **Cabecera fija (`header.band`, `40px`):** doble folio (`#bandFolioLeft` / `#bandFolioRight`), título vivo, barra `.scroll-progress` (`2px`), paginador `nav.pager-nav` con indicador deslizante `.pager-circle` (y `.pager-mobile` `< 900px`), atajos **`J`/`K`**, **`G`** (`.grid-overlay` 12 cols), **`⌘F`/`/`**, **`T`** y **`Esc`**, y botones **`Temas`** y **`AI Copilot`**.
2. **Control Panel `<dialog id="themePanel">` con 7 Temas WCAG 2.2 AA:** `lavender-press` *(defecto)*, `newsprint`, `night-edition`, `gazette-mono`, `swiss-poster`, `forest-ochre` y `riso-pastel`, con rampa 6 pasos (`--ramp-100..600`), mini-swatches, botón **`Restablecer defecto`**, persistencia pre-paint en `localStorage('folio.theme.v1')`, View Transitions + fallback `html.theme-fading` y `@media (prefers-reduced-motion: reduce)`.
3. **Spreads `.spread` y `.spread--spined` + Impresión:** lomo vertical central `1px` en `>= 1024px`, `ResizeObserver` en todos los SVG, tooltip global `role="tooltip"`, `#liveRegion[aria-live="polite"]`, bloque **`@media print`** limpio y `tabular-nums` en todas las cifras.
4. **Regla universal de transparencia:** Bajo CADA figura incluye pie `FIG. XX` + `Fuente:` + botón desplegable funcional **`Ver tabla de datos ↓`**.
5. **Footer Colofón (`footer.colophon`):** 4 columnas + botón **`Volver arriba ↑`**.

## Paso 3 — Entrega Completa y Validación Automática (`verify-folio.mjs`)
1. Escribe `${input:targetFile}` completo de principio a fin (cero CDN de gráficos, cero emojis, cero truncamientos, cero placeholders, cero `alert()`).
2. Ejecuta obligatoriamente el validador local:
   ```bash
   node scripts/verify-folio.mjs ${input:targetFile}
   ```
   Corrige cualquier `FAIL` hasta obtener **`0 FAIL (exit code 0)`**.
3. Entrega un resumen de las figuras `FIG. XX` construidas, las métricas cuadradas desde los datos y el resultado de `verify-folio.mjs`, y recomienda lanzar el handoff a **`folio-critic`** (`/visual-audit-folio`) y luego **`/folio-share-pack`** antes de compartirlo.
