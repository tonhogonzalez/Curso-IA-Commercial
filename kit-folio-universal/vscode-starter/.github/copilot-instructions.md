# Instrucciones Globales del Repositorio — Fábrica Multi-Agente «Folio Completo» (VS Code Local)

## 1. Rol y Estándar de Ejecución
Actúas como Principal Design Engineer y Staff Frontend Engineer especializado en informes y tableros HTML interactivos de nivel editorial (*print-first*) para cualquier sector (banca, comercial, operaciones, finanzas, producto, RR. HH., datos). Cada entrega debe reflejar el sistema **Folio Completo** (**14 capítulos · 21 visualizaciones y patrones interactivos `FIG. 01`–`FIG. 14B`**, **100 % SVG nativo sin CDN**, **7 temas WCAG 2.2 AA**, **0 emojis**, **esquinas `0px–2px`**, **hairlines `1px`**) y jamás parecer una plantilla genérica de IA (*AI Design Slop*).

## 2. Arquitectura Multi-Agente y Modular de este Starter
Este workspace está configurado para trabajar de forma ordenada con **4 agentes especializados**, **4 skills modulares**, **5 prompts slash** y **1 script QA automático**:

- **Agentes personalizados (`.github/agents/`):**
  1. **`folio-orchestrator`**: coordina el flujo completo, decide las figuras de `FIG. 01`–`FIG. 14B` según los datos, delega en subagentes y ofrece handoffs en 1 clic.
  2. **`folio-data-architect`**: analiza CSV/JSON/Excel/notas, concilia todos los totales con tolerancia `0` y genera **`folio-spec.json`** (sin escribir HTML/CSS).
  3. **`folio-ui-builder`**: maqueta el HTML autocontenido 100 % SVG nativo desde `folio-spec.json`, `DESIGN.md` y `tokens.css`, y valida con `scripts/verify-folio.mjs`.
  4. **`folio-critic`**: auditor independiente **solo lectura** (`read`, `search`) que evalúa el Scorecard Anti-Slop de 25 puntos, contraste en los 7 temas, cuadre matemático, impresión y anonimización.
- **Skills modulares (`.github/skills/` — carga automática bajo demanda):**
  - `folio-design-system`: reglas print-first, 7 temas WCAG 2.2 AA con hex y `--ramp-100..600`, retícula `G`, `.spread--spined`, `<dialog id="themePanel">` y prohibiciones anti-slop.
  - `folio-svg-charts`: árbol de decisión agnóstico y recetas 100 % SVG nativo (`ResizeObserver`, `role="tooltip"`, `<pattern>`, tablas desplegables) para `FIG. 01`–`FIG. 14B`.
  - `folio-data-reconciliation`: ingesta de datos, esquema `folio-spec.json`, conciliación matemática obligatoria y anonimización previa a compartir.
  - `folio-qa-and-export`: ejecución de `verify-folio.mjs`, inspección local, CSV UTF-8 BOM, `@media print` y guía de compartición (correo/ZIP, SharePoint/OneDrive, Teams, PDF).
- **Prompts slash (`.github/prompts/`):**
  - `/folio-multiagent-run` · `/build-folio-from-data` · `/figma-to-folio` · `/visual-audit-folio` · `/folio-share-pack`.

## 3. Fuentes de Verdad Obligatorias
Antes de crear o modificar cualquier interfaz:
1. Lee `DESIGN.md` en la raíz del proyecto para cumplir la estética *print-first* (`0px–2px` radius, `box-shadow: none`, divisores `1px solid var(--rule)`, retícula 12 columnas `--container-max: 1440px`, `.spread--spined`, `.grid-overlay` con tecla `G`, doble folio, `.scroll-progress`, `.pager-circle`, `<dialog id="themePanel">` con `Reset`, `footer.colophon` de 4 columnas y lista negra anti-slop).
2. Usa exclusivamente los tokens y primitivas de `tokens.css` para los **7 temas WCAG 2.2 AA** (`lavender-press` por defecto, `newsprint`, `night-edition`, `gazette-mono`, `swiss-poster`, `forest-ochre`, `riso-pastel`) y la rampa `--ramp-100..600`. No incrustes hexadecimales arbitrarios fuera de `tokens.css`.

## 4. Arquitectura 100 % SVG Nativo Standalone y Puerta QA Obligatoria
- **100 % SVG nativo responsivo sin CDN de gráficos:** Prohibido depender de `echarts`, `chart.js`, `plotly`, `highcharts` o `d3.min.js`. Garantiza funcionamiento offline, políticas CSP estrictas y portabilidad en un único `.html`.
- **Estado único reactivo (`AppState`) y coherencia matemática:** Todos los totales, KPIs, series SVG y filas `<tfoot>` se calculan dinámicamente desde el dataset activo (tolerancia `0`). Cero código truncado, cero botones muertos y cero `alert()`/`confirm()`.
- **Puerta QA obligatoria en local:** Tras crear o editar cualquier informe HTML Folio, ejecuta siempre:
  ```bash
  node scripts/verify-folio.mjs <ruta-al-archivo.html>
  ```
  No consideres la entrega cerrada hasta lograr **`0 FAIL (exit code 0)`**.
- **Idioma, accesibilidad y privacidad:** Toda la interfaz en español profesional (salvo siglas estándar como KPI, SLA, OLS, YoY, ROI, CSV), `tabular-nums`, signo negativo delante del símbolo (`-€120k`), `role="tooltip"`, `aria-live="polite"`, `@media (prefers-reduced-motion: reduce)`, `@media print` y revisión de anonimización antes de compartir el `.html` fuera del equipo.
