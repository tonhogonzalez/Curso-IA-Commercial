---
name: visual-audit-folio
description: Ejecuta la 2.ª pasada implacable de auditoría sobre el Scorecard Anti-Slop de 25 puntos combinando scripts/verify-folio.mjs, revisión independiente (folio-critic) e inspección en navegador local/Playwright MCP, aplicando correcciones quirúrgicas si falla algún criterio.
argument-hint: "[archivo HTML a auditar, ej. index.html] [puerto local opcional, ej. 4173]"
agent: agent
---

# Misión: Auditoría Visual y Técnica «Folio Completo» (Scorecard de 25 Puntos)

Audita el prototipo `${input:htmlFile:Archivo HTML a auditar (ej. index.html)}` (puerto local opcional para inspección en navegador: `${input:port:Puerto local si usas servidor/Playwright, ej. 4173}`).

> **Separación recomendada:** Para máxima objetividad, puedes ejecutar primero al agente **`folio-critic`** (solo lectura) para emitir el dictamen y después pasar sus hallazgos mediante handoff a **`folio-ui-builder`**.

## Fase 1 — Integridad Técnica Automática (`verify-folio.mjs`)
1. Ejecuta inmediatamente el validador QA local:
   ```bash
   node scripts/verify-folio.mjs ${input:htmlFile}
   ```
2. Revisa todos los resultados (`Estructura HTML5`, `0 CDN de gráficos`, `0 emojis`, `sintaxis JS con node:vm`, `balance CSS`, `7 temas WCAG 2.2 AA + reduced-motion`, `IDs DOM`, `SVG`, `role="tooltip"` / `aria-live`, `<table>` y `@media print` / `tabular-nums`). Todo `FAIL` es bloqueante `P0`.

## Fase 2 — Inspección Real en Navegador (Playwright MCP si está disponible o Revisión Estática + Local)
- **Si tienes Playwright MCP activo:** sirve la carpeta en `http://127.0.0.1:${input:port}`, abre `1440x900`, `1280x800` y `390x844`, comprueba `0` errores de consola, valida los 7 temas en `<dialog id="themePanel">` + botón `Reset`, tecla `G`, `J`/`K`, `⌘F`/`/`, `Ver tabla de datos ↓`, exportación CSV y guarda evidencia en `audit-shots/`.
- **Si trabajas sin Playwright MCP:** realiza una inspección exhaustiva del HTML/CSS/JS y de `folio-spec.json` (si existe) verificando `viewBox` y márgenes SVG, contraste en los 7 temas, `min-width: 0`, `@media print`, cuadre aritmético y privacidad del JSON embebido, e indica al usuario el chequeo de 60 segundos en Edge/Chrome de la skill **`folio-qa-and-export`**.

## Fase 3 — Evaluación Estricta sobre el Scorecard Anti-Slop de 25 Puntos
Califica cada bloque (`0` o `1` punto por criterio; umbral de aprobación **`>= 22/25`** y **`0` fallos en ítems Críticos `[C]`**):

- **A. Estética Editorial Print-First y 7 Temas (5 pts):**
  - `A1 [C]` 100 % SVG nativo sin CDN de gráficos; cero gradientes violeta-cian genéricos, cero sombras pesadas (incl. `.bulk-bar` y `.saved-views-popover`), cero emojis en UI.
  - `A2 [C]` Esquinas `0px–2px`, hairlines `1px solid var(--rule)`, `.spread--spined` y retícula 12 cols (`.grid-overlay` con tecla `G`).
  - `A3` `<dialog id="themePanel">` con los **7 temas WCAG 2.2 AA** (`lavender-press` defecto, `newsprint`, `night-edition`, `gazette-mono`, `swiss-poster`, `forest-ochre`, `riso-pastel`), rampa 6 pasos `--ramp-100..600` y `Reset`.
  - `A4` Disciplina cromática 90/8/2 y contraste WCAG 2.2 AA en los 7 temas.
  - `A5` Cabecera fija `header.band` (`40px`) con doble folio, `.scroll-progress` y `.pager-circle` sin recortes a `1280px` y `1440px`.
- **B. Tipografía y Precisión Numérica (5 pts):**
  - `B1 [C]` `Geist` (`300..700`, `ss01 0`) + `Geist Mono` (`400;500`) con fallbacks offline y escala fluida (`--t-numeral`, `--t-display`, `--t-h2`, `--t-kpi`).
  - `B2 [C]` `lining-nums tabular-nums` en todas las cifras, `Δ Rank`, cuotas, ejes, tooltips y tablas.
  - `B3` Alineación derecha en columnas numéricas, decimales homogéneos y signos estrictos (`-€120k`, nunca `€-120k`).
  - `B4` Etiquetas `FIG. XX` + `Fuente:` presentes en cada figura y `footer.colophon` de 4 cols al cierre.
  - `B5` Titulares con tesis editorial real (cero *Lorem ipsum* ni nombres genéricos).
- **C. Ritmo Espacial, Responsive e Impresión (5 pts):**
  - `C1 [C]` Supera el *Border Audit* de Tufte (banda KPI sin tarjetas pesadas, agrupación por proximidad y reglas finas).
  - `C2` Composición editorial asimétrica / `.spread--spined` con foco visual dominante.
  - `C3` Densidad dual (`Comfortable` / `Compact`) y `.pager-mobile` (`< 900px`) operativos.
  - `C4` Bloque `@media print` listo para exportar a PDF (`Ctrl+P`) sin cortes bruscos.
  - `C5` Cero desbordamiento horizontal ni texto cortado en `1440px`, `1280px` y `390px`.
- **D. Visualización 100 % SVG y Coherencia Aritmética (5 pts):**
  - `D1 [C]` Gráficos 100 % SVG nativo (`FIG. 01`–`FIG. 14B`) con `ResizeObserver`, ejes legibles y cero clipping en `viewBox`.
  - `D2` Patrones `<pattern>` daltónicos y capas analíticas (OLS, P10–P90, umbral Heatmap, guardrail 95 %, hatch en estimaciones) operativas según aplique.
  - `D3` Tooltip global `role="tooltip"` y región viva `#liveRegion[aria-live="polite"]`.
  - `D4` Botón **`Ver tabla de datos ↓`** funcional bajo cada figura + tablas completas.
  - `D5 [C]` Coherencia matemática exacta: KPIs === visualizaciones SVG === sumatorios `<tfoot>` (tolerancia `0`).
- **E. Interactividad, Accesibilidad y Privacidad (5 pts):**
  - `E1 [C]` Estado único `AppState`, filtros/interacciones prometidas reales, cero botones muertos y cero `alert()`/`confirm()`.
  - `E2` View Transitions + fallback `theme-fading`, transiciones secas (`140–240ms`), cero `scale(0)` y soporte `@media (prefers-reduced-motion: reduce)`.
  - `E3` Teclado completo (`J`/`K`, `G`, `⌘F`/`/`, `T`, `Esc`, flechas `Arrow*`) y `:focus-visible`.
  - `E4` Exportación CSV UTF-8 BOM (`\uFEFF`) y controles operativos activos.
  - `E5` Revisión de privacidad/anonimización del JSON embebido antes de compartir fuera del equipo.

## Fase 4 — Corrección Quirúrgica y Cierre
- Si `verify-folio.mjs` falla o la puntuación es `< 22/25` o falla cualquier criterio `[C]`:
  1. Emite la tabla de puntuación (A–E) y enumera los fallos `P0`/`P1` con línea, selector CSS o función JS exacta.
  2. Aplica **correcciones quirúrgicas** (refina lo existente; nunca añadas decoración gratuita).
  3. Re-ejecuta **`node scripts/verify-folio.mjs ${input:htmlFile}`** hasta confirmar **`0 FAIL (exit code 0)`** y emite el dictamen final `APROBADO`.
- Si el archivo se va a distribuir, sugiere ejecutar **`/folio-share-pack`**.
