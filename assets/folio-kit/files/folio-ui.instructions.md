---
applyTo: "**/*.{html,css,js}"
---

# Reglas de Oficio Visual «Folio Completo» (Aplicadas Automáticamente a HTML/CSS/JS)

> Consulta las skills modulares en `.github/skills/` (`folio-design-system`, `folio-svg-charts`, `folio-data-reconciliation`, `folio-qa-and-export`) cuando necesites el detalle de tokens hex, recetas SVG, esquema `folio-spec.json` o empaquetado para compartir.

## 1. Geometría Editorial Print-First, `.spread--spined` y Chrome Global
- Usa `border-radius: 0px` en paneles, contenedores de gráficos, tablas, popovers (`.saved-views-popover`) y barra en lote (`.bulk-bar`), y `2px` máximo en botones, filtros o inputs. **Cero sombras difusas (`box-shadow: none`)** en superficies base y barras flotantes.
- Estructura la página en retícula de 12 columnas (`--container-max: 1440px`, `.folio-grid-12`), divisores *hairline* `1px solid var(--rule)` y pliegos enfrentados **`.spread--spined`** (lomo vertical central `left: 50%` en `>= 1024px` separando `.page-left` cols 1/7 y `.page-right` cols 7/13).
- Incluye **`.grid-overlay`** de 12 columnas no interactivo (`pointer-events: none`) activable con la tecla **`G`** (`body.show-grid`).
- Garantiza `min-width: 0` en todos los hijos de CSS Grid y Flexbox para impedir desbordamientos horizontales a `1440px`, `1280px` y `390px`.
- En la cabecera fija **`header.band` (`40px`, fondo `var(--band)`)**: doble folio (`#bandFolioLeft` / `#bandFolioRight`), título vivo, barra **`.scroll-progress`** (`2px`, `scaleX`), paginador `nav.pager-nav` con indicador deslizante **`.pager-circle`** (y `.pager-mobile` `< 900px`), botón **`Temas`** (`<dialog id="themePanel">` con los **7 temas WCAG 2.2 AA**, rampa 6 pasos y botón **`Restablecer defecto`**) y botón **`AI Copilot`** cuando aplique.
- Cierra con **`footer.colophon`** de 4 columnas y barra inferior con botón **`Volver arriba ↑`**.

## 2. Temas (7 WCAG 2.2 AA), Tipografía, Impresión y Disciplina Numérica
- Usa los **7 temas** de `tokens.css` (`lavender-press` defecto, `newsprint`, `night-edition`, `gazette-mono`, `swiss-poster`, `forest-ochre`, `riso-pastel`) + rampa secuencial de 6 pasos (`--ramp-100..600`), script pre-paint `localStorage('folio.theme.v1')`, View Transitions (`::view-transition-old/new(root)` + fallback `html.theme-fading`) y `@media (prefers-reduced-motion: reduce)`.
- Carga `Geist` (`wght@300..700`, `font-feature-settings: "ss01" 0`) y `Geist Mono` (`400;500`) siempre con fallbacks offline de sistema y escala fluida completa (`--t-numeral`, `--t-display`, `--t-h2`, `--t-kpi`).
- Aplica `.num` (`font-variant-numeric: lining-nums tabular-nums`) a **todas** las cifras, porcentajes, deltas, `Δ Rank`, cuotas, sliders y columnas numéricas; alinea texto a la izquierda y cifras a la derecha (`text-align: right`); signos negativos estrictos (`-€120k`, jamás `€-120k`).
- Incluye un bloque **`@media print`** limpio que oculte controles flotantes/drawers y preserve legibilidad para exportación directa a PDF (`Ctrl+P`).

## 3. Iconografía Vectorial (Cero Emojis) y Accesibilidad
- Prohibido insertar emojis Unicode decorativos en navegación, botones, estados `PASA/ALERTA/BLOQUEO`, `Δ Rank`, cumplimiento `4×4` o badges. Usa solo SVG inline minimalistas (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.5"`–`"1.75"`) o flechas/símbolos tipográficos permitidos (`↑ ↓ → ← ↕ ✓ × — ·`).
- Incluye tooltip global `<div role="tooltip" id="tt">` y región viva `<div id="liveRegion" aria-live="polite" class="sr-only">` para anunciar cambios de filtro, tema, lote y sección.

## 4. Visualización 100 % SVG Nativo (Catálogo `FIG. 01`–`FIG. 14B`)
- **Cero dependencias externas de gráficos:** Construye todas las figuras en **SVG nativo responsivo** con `ResizeObserver` e `IntersectionObserver` (prohibido `<script src>` de ECharts, Chart.js, Plotly, Highcharts o D3).
- Cada visualización lleva etiqueta mono `FIG. XX`, título conciso, pie con **`Fuente:`** y botón desplegable funcional **`Ver tabla de datos ↓`** con `<table>` real.
- Respeta los arquetipos exactos de `DESIGN.md` y la skill `folio-svg-charts` (`FIG. 01` Unit Matrix, `FIG. 02A/B` Stacked + Tabla Regional, `FIG. 03` Dumbbell, `FIG. 04` Barras KPI `-90deg`, `FIG. 05` Línea Temporal `Periódico | Acumulado`, `FIG. 06` Scrollytelling Sticky, `FIG. 07` Heatmap `role="grid"`, `FIG. 08A/B` Waffle + Likert, `FIG. 09` Scatter 5 formas + OLS, `FIG. 10A/B` Simulador P10–P90 + Riesgo `0–100` + Waterfall, `FIG. 11A/B` Índice Operativo CSV + Vistas/Facetas + `.bulk-bar` + Triaje con `Deshacer`, `FIG. 12A/B/C` Scoring `Δ Rank` + Doble Eje + Embudo A/B, `FIG. 13A/B` Higiene + Enriquecimiento por cuota, `FIG. 14A/B` Playbook `{{tokens}}` + Cumplimiento `4×4`).

## 5. Interactividad Real y Puerta QA Automática
- Conecta todo a un único **`AppState`** con *cross-filtering* / *cross-highlighting* deterministas y conciliación matemática exacta (`KPIs === gráficos === <tfoot>`).
- Antes de dar por terminada cualquier edición de HTML Folio, ejecuta **`node scripts/verify-folio.mjs <ruta.html>`** y corrige cualquier `FAIL` hasta obtener **`exit code 0`**. Después recomienda auditoría independiente con **`folio-critic`** (solo lectura) o `/visual-audit-folio`.
