---
design_contract: "folio-editorial-universal-v3"
aesthetic: "print-first-editorial-anti-slop"
rendering_engine: "100-percent-native-responsive-svg-zero-cdn"
catalog_scope: "14-chapters-21-visualizations-and-patterns"
theme_default: "lavender-press"
themes_available:
  - "lavender-press"
  - "newsprint"
  - "night-edition"
  - "gazette-mono"
  - "swiss-poster"
  - "forest-ochre"
  - "riso-pastel"
accessibility: "WCAG-2.2-AA"
geometry:
  border_radius_panel_px: 0
  border_radius_control_px: 2
  box_shadow: "none"
  grid_columns: 12
  container_max_px: 1440
  rule_hairline_px: 1
  masthead_height_px: 40
style_dials:
  design_variance: "editorial-asymmetric-spined" # Spreads 12 cols + .spread--spined (lomo central 50%), cero card soup
  motion_intensity: "restrained-editorial"       # 140-240ms, View Transitions API, prefers-reduced-motion, prohibido scale(0)
  visual_density: "dual-comfortable-compact"     # Filas 40px comfortable / 30px compact
typography:
  ui_and_display: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
  ui_weights: "300..700"
  ui_features: "\"ss01\" 0"
  mono_and_data: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  numeric_features: "lining-nums tabular-nums"
chromatic_budget: "90-paper-and-ink / 8-muted-tints / 2-editorial-accent"
---

# DESIGN.md — Contrato Visual Universal «Folio Completo» (14 Capítulos · 21 Visualizaciones y Patrones)

> **Propósito:** Este contrato gobierna la dirección estética, tipográfica, espacial y de visualización de cualquier prototipo HTML interactivo, tablero ejecutivo, simulador multivariable o workbench operativo generado en este repositorio. Reúne **100 % paridad con Folio original (`interactive-data-dashboard`)**, las extensiones **Folio Pro** (simulador P10–P90, cascada Waterfall, aprobación operativa, AI Copilot Drawer) y el conjunto completo de patrones operativos y analíticos avanzados (**14 capítulos · 21 visualizaciones y patrones interactivos, `FIG. 01`–`FIG. 14B`**). Es **100 % agnóstico de dominio** y **100 % SVG nativo responsivo sin dependencias externas** (cero CDN obligatorio).

---

## 1. Tesis Estética y Arquitectura Global «Folio Completo»

- **Filosofía central:** El artefacto debe sentirse como una **publicación editorial de datos interactiva** impresa sobre papel vivo (inspirada en *Financial Times*, diseño editorial suizo y *Folio*), jamás como una plantilla genérica de IA.
- **100 % SVG nativo responsivo (Cero CDN obligatorio):** Todas las visualizaciones se renderizan con **SVG nativo + `ResizeObserver` + `IntersectionObserver`**, sin librerías externas de gráficos (ni ECharts ni Chart.js). Esto garantiza carga instantánea, inmunidad total frente a políticas CSP (Copilot Pages, intranets corporativas) y funcionamiento 100 % offline.
- **Sin cajas gratuitas (*Border Audit* de Tufte):** La jerarquía se construye con **líneas *hairline* de `1px` (`--rule`)**, **espacio negativo generoso** y **escala tipográfica monumental** (`--t-numeral` hasta `232px`). `border-radius: 0px` en paneles/tablas/popovers/barras en lote (`2px` máximo en botones/inputs) y `box-shadow: none`.
- **Editorial Spreads con Lomo Central (`.spread--spined`):**
  - Cada capítulo vive en `<section class="spread">` con hairline inferior `1px solid var(--rule)`.
  - Los pliegos enfrentados usan `.spread--spined`: en pantallas `>= 1024px`, un **lomo vertical central** (`left: 50%`, `1px solid var(--rule)`) separa `.page-left` (cols `1 / 7`) y `.page-right` (cols `7 / 13`).
- **Top Band Fija (`header.band`, `40px`):**
  - **Izquierda:** folio izquierdo (`#bandFolioLeft`: `002`..`106`), título vivo del capítulo y marca editorial (`>= 1280px`).
  - **Derecha:** paginador `nav.pager-nav` (`01`–`14`) con **indicador circular deslizante (`.pager-circle`)**; versión móvil `.pager-mobile` (`< 900px`: `←` / popover `Sección XX / 14` en grid 2 cols / `→`); **folio derecho (`#bandFolioRight`: `003`..`107`)**; botón **`Control panel` / `Temas`** y botón **`AI Copilot`**.
  - **`.scroll-progress`:** barra de progreso de `2px` en la base del band (`transform: scaleX(...)` vía `rAF`).
- **Retícula Editorial Intercambiable (`.grid-overlay`, tecla `G`):** overlay fijo no interactivo (`pointer-events: none`) de 12 columnas alineado a `--container-max: 1440px` y `--gutter`, conmutado con la tecla **`G`** (`body.show-grid`).
- **Footer Colofón 4 Columnas (`footer.colophon`):** bloque final de 4 columnas (edición, metodología/fuentes, tipografía/atajos y licencia/kit) + barra inferior con botón **`Volver arriba ↑`**.

---

## 2. Sistema de 7 Temas Editoriales WCAG 2.2 AA + Rampa de 6 Pasos

Todos los componentes HTML, tablas, patrones operativos (`.bulk-bar`, `.saved-views-popover`, `.facet-rail`, `.risk-gauge`, `.delta-rank`, `.enrichment-cell-empty`, `.playbook-rail`, `.compliance-grid`) y SVG nativos leen exclusivamente las variables de `tokens.css`. El selector vive en un **`<dialog id="themePanel" class="theme-panel">`** slide-over (`400px` desktop / `100vw` móvil) con radios, mini-swatches en vivo (3 barras de serie + rampa de 6 pasos), botón **`Restablecer defecto` (`Reset`)** y nota **`Guardado en este dispositivo`**.

| Tema (`data-theme`) | Carácter | Papel (`--paper`) | Superficie (`--paper-raised`) | Tinta (`--ink`) | Banda (`--band`) | Series (`--violet` / `--vermilion` / `--magenta`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`lavender-press`** *(Defecto)* | Editorial contemporáneo | `#E8E6EF` | `#F4F3F8` | `#121116` | `#6C50F6` | `#7C63FF` · `#E2492C` · `#C04BD9` |
| **`newsprint`** | Prensa económica cálida | `#F0EADB` | `#F8F4EA` | `#1A1714` | `#1A1714` | `#2C4F8C` · `#B23A1E` · `#8C6A1C` |
| **`night-edition`** *(Dark)* | Edición nocturna institucional | `#121318` | `#1C1E25` | `#ECEAF2` | `#F2B84B` | `#8FA2FF` · `#FF7A59` · `#E58AF0` |
| **`gazette-mono`** | Monocromo editorial puro | `#FFFFFF` | `#F4F4F4` | `#0A0A0A` | `#0A0A0A` | `#4A4A4A` · `#8C8C8C` · `#6B6B6B` |
| **`swiss-poster`** | Cartel suizo alto contraste | `#F3F1EC` | `#FBFAF7` | `#111111` | `#D7141A` | `#D7141A` · `#1E4FD6` · `#808080` |
| **`forest-ochre`** | Institucional bosque y ocre | `#EAE6D6` | `#F4F1E6` | `#18201A` | `#24432E` | `#3B7A4B` · `#8F5B06` · `#A5432A` |
| **`riso-pastel`** | Risografía editorial vibrante | `#F7F2E8` | `#FDFAF4` | `#22203A` | `#D6246E` | `#0074BE` · `#D6246E` · `#007F78` |

### Rampa Secuencial, Persistencia y Transiciones
- **Rampa de 6 pasos (`--ramp-100` a `--ramp-600`):** definida en los 7 temas junto a `--ramp-ink-dark` / `--ramp-ink-light` para garantizar contraste WCAG 2.2 AA en mapas de calor y matrices de intensidad.
- **Persistencia pre-paint:** `<script>` síncrono en `<head>` leyendo `localStorage.getItem('folio.theme.v1')` para evitar destellos (FOUC).
- **View Transitions API + Reduced Motion:** cambio de tema envuelto en `document.startViewTransition()` con fallback `html.theme-fading` (`180ms`) y desactivación limpia bajo `@media (prefers-reduced-motion: reduce)`.

---

## 3. Tipografía y Escala Fluida Completa

- **UI y Display:** `'Geist'` (`wght@300..700`, `font-feature-settings: "ss01" 0`, `font-variant-numeric: lining-nums tabular-nums`).
- **Datos, folios, etiquetas `FIG. XX`, ejes, cifras y tablas:** `'Geist Mono'` (`400;500`).
- **Escala fluida exacta:**
  - `--t-numeral`: `clamp(96px, 13vw, 232px)` *(numerales monumentales rotados y de sección)*
  - `--t-display`: `clamp(44px, 5.2vw, 84px)` *(titular Hero, tracking `-0.035em`)*
  - `--t-h2`: `clamp(32px, 3.4vw, 54px)` *(título de capítulo, tracking `-0.025em`)*
  - `--t-kpi`: `clamp(44px, 4.6vw, 76px)` *(KPI sin tarjetas, tracking `-0.03em`)*
  - `--t-h3`: `24px` · `--t-lede`: `clamp(18px, 1.5vw, 21px)` · `--t-body`: `15px–16px` · `--t-label`: `13px` · `--t-micro`: `11px`.
- **Regla tabular innegociable:** toda cifra aplica `lining-nums tabular-nums`, alineación derecha (`text-align: right`) en tablas y signo explícito (`-€120k`, **nunca** `€-120k`).

---

## 4. Catálogo Completo: 14 Capítulos / 21 Visualizaciones y Patrones (`FIG. 01` a `FIG. 14B`)

Todas las figuras se implementan en **100 % SVG nativo responsivo**, llevan pie editorial `FIG. XX` + `Fuente:` + botón desplegable **`Ver tabla de datos ↓`**, tooltip global accesible `<div role="tooltip" id="tt">` y anuncios `#liveRegion[aria-live="polite"]`.

| Cap. | Figura | Arquetipo o Patrón «Folio» | Interacción, Layout y Reglas Obligatorias |
| :-: | :--- | :--- | :--- |
| **01** | **`FIG. 01`** | **Unit Matrix SVG** *(Matriz de Unidades)* | Cuadrados `0px–2px` agrupables en **4 modos** (`Todas / Región / Nivel / Segmento`), cross-filter al clic, **cross-highlight desde `FIG. 02B`**, tira Hero KPI de 4 celdas y cue `J / K · G`. |
| **02** | **`FIG. 02A`** | **Stacked Bar 100 % Horizontal** | En `.spread--spined` (izq.): barra 100 % de 5 categorías con etiquetas inline (`>= 44px`), hover que atenúa hermanos (`0.35`), tooltip y tabla desplegable. |
| **02** | **`FIG. 02B`** | **Tabla Regional Ordenable** | En `.spread--spined` (der.): tabla siempre visible (4 cols ordenables + `<tfoot>` Total); `mouseenter`/`focus` en cada fila **resalta en cruzado los bloques de `FIG. 01`**. |
| **03** | **`FIG. 03`** | **Dumbbell Animado** *(Antes vs. Después)* | En `.spread--spined`: anillo hueco (origen) → punto sólido (actual/meta), ordenación 3 vías (`Por 2026 / Por variación / Por 2024`), colores semánticos y delta derecho sin clipping. |
| **04** | **`FIG. 04`** | **Barras KPI Verticales (`-90deg` + `clip-path`)** | En `.spread--spined`: callout gigante sincronizado + 3 barras verticales (`Aumenta / Estable / Desciende`) con doble capa de numeral rotado `-90deg` recortado con `clip-path`, animación *rolling*, filtros regionales y flechas `←/→`. |
| **05** | **`FIG. 05`** | **Línea Temporal Scroll-Scrubbed + Milestone Explorer** | En `.spread--spined`: trazado SVG revelado al scroll (`stroke-dashoffset`), marcadores cuadrados clicables (`←/→` + `.tl-mobile-list`) y **conmutador `Periódico \| Acumulado`** que alterna línea, eje Y, tooltips y tabla. |
| **06** | **`FIG. 06`** | **Columnas Apiladas Scrollytelling Sticky (8 periodos)** | En `.spread--spined`: izq. 3 pasos narrativos (`IntersectionObserver` + clic + `.scrolly-mobile-tabs`); der. gráfico sticky con trama diagonal `<pattern>` para `2026e`, 4 chips toggleables y selector **`Absoluto \| % del total`**. |
| **07** | **`FIG. 07`** | **Heatmap Full-Width Ordenable (`role="grid"`)** | Ancho completo: rampa 6 pasos (`--ramp-100..600`), cabeceras ordenables, slider umbral, foco en cruz, flechas 2D, col-1 sticky + **botón `Fijar ventana óptima` y tira Top-3 celdas (`.metrics-3`)**. |
| **08** | **`FIG. 08A`** | **Waffle 10×10 + Numeral Gigante Rotado** | En `.spread--spined`: cuadrícula 10×10 (sólido / trama `<pattern>` diagonal / contorno), numeral gigante rotado/animado (`--t-numeral`), filtros de segmento y tabla desplegable propia. |
| **08** | **`FIG. 08B`** | **Likert Divergente + Tira de Evidencia 3 cols** | Barras divergentes de 5 niveles ordenables por acuerdo + **`.evidence-strip`** (3 columnas con hairline `1.5px`, cifras clave y síntesis por segmento). |
| **09** | **`FIG. 09`** | **Scatter Multi-Forma + Regresión OLS en vivo** | En `.spread--spined`: **5 categorías / 5 formas geométricas accesibles (`● ■ ▲ ◆ ⬟`)**, callouts grandes (`Pendiente OLS` y `Ajuste R²`), toggles de categoría, checkbox recta OLS, **slider `Min Score`** y flechas `←/→`. |
| **10** | **`FIG. 10A`** | **Simulador Multivariable (P10–P90) + Evaluador de Reglas y Riesgo `0–100`** | En `.spread--spined`: 6 sliders + 3 presets + corredor SVG `P10–P50–P90` + reglas ON/OFF + **Evaluador de 7 reglas** (input + 3 chips `Caso válido / límite / Riesgo alto`, estado `PASA \| ALERTA \| BLOQUEO` con SVG `1px` y **`.risk-gauge` `0–100`**). |
| **10** | **`FIG. 10B`** | **Waterfall (Cascada) con 4 sliders** | Puente Base → adiciones/deducciones → Neto con 4 sliders de sensibilidad, conectores punteados `1px` y signos estrictos (`-€120k`). |
| **11** | **`FIG. 11A`** | **Mix de Proyección Compacto (3 Barras)** | Bloque compacto `Expandir / Mantener / Reducir` sobre el índice operativo con tooltips y tabla desplegable. |
| **11** | **`FIG. 11B`** | **Índice Operativo CSV + Vistas/Facetas + Bulk + Triaje + Redactor IA** | Sticky header/col-1, medidores, sparklines SVG, CSV UTF-8 BOM, **Vistas guardadas (`.saved-views-popover`) y Filtros facetados (`.facet-rail`, `⌘F`/`/`)**, **`<tfoot>` resumen sticky + `.bulk-bar`** (checkboxes `0px`, acciones en lote y exportar selección), **triaje inline (`Validar / Escalar / Posponer`) con `Deshacer`** en toast, Drawer de Aprobación y **Redactor IA con 3 tonos y grounding numerado `[1][2][3]`**. |
| **12** | **`FIG. 12A`** | **Scoring Ponderado + `Δ Rank` + Tiers (`A/B/C/D`)** | En `.spread--spined`: 4 presets (`Equilibrado / Margen / Crecimiento / Riesgo`) + 4 sliders normalizados al 100 % + barra SVG de Tiers clicable (sólido + `<pattern>`) + tabla reordenada en vivo con columna **`.delta-rank`** (`↑ +N / ↓ -N / — 0`). |
| **12** | **`FIG. 12B`** | **Combinado Doble Eje (`Desglosado \| Total`)** | SVG nativo con barras apiladas de volumen (`Core` + `Expansión`, `0px`) eje izquierdo + línea de ratio/margen `%` eje derecho tabular, toggle `Desglosado \| Total`, tooltips y tabla desplegable. |
| **12** | **`FIG. 12C`** | **Embudo Comparativo A vs. B + Guardrail Estadístico** | SVG nativo de barras pareadas A (sólido) vs B (hatch diagonal), tasas de caída, toggle `Volumen \| % sobre inicio`, selector de muestra y cintillo `border-left: 3px` (`--warn` si `n < 380` vs `--accent` si alcanza significación al 95 %). |
| **13** | **`FIG. 13A`** | **Higiene de Datos 100 % + Matriz de Solapamiento `3×3`** | En `.spread--spined`: barra SVG 100 % (5 estados, sólido + `<pattern>`), botón `Fusionar duplicados` con `Deshacer` en toast + matriz simétrica `3×3` con diagonal en `--paper-raised` e intersecciones clicables. |
| **13** | **`FIG. 13B`** | **Grid de Enriquecimiento por Celdas y Cola de Cuota** | Col-1 sticky + 4 columnas (`Perfil`, `Stack / Activos`, `Ingresos est.`, `Síntesis IA`) con micro-barra `3px`, coste en créditos, **`.enrichment-cell-empty`** seleccionables (`1px dashed`) y barra de cola que ejecuta in-place y descuenta del contador mono de cuota. |
| **14** | **`FIG. 14A`** | **Playbook Multi-Paso + `{{merge_tokens}}` + Vista Previa Viva** | En `.spread--spined`: **`.playbook-rail`** vertical (`1.5px`) con nodos `0px`, esperas (`+2 d`), `Añadir paso +`; editor `Variante A \| B`, chips insertables (`{{unidad}}`, `{{region}}`, etc.) y vista previa viva resaltada en `--accent-soft`. |
| **14** | **`FIG. 14B`** | **Matriz de Cumplimiento `4×4` + Inspector de Registro** | **`.compliance-grid`** clicable `4×4` (4 controles × 4 entornos) con iconos SVG redundantes (`✓ / ! / ×`) + panel Inspector (`Tipo`, `Clave/Host`, `Valor` mono, cuota, `Copiar` y `Re-verificar` en vivo). |

---

## 5. Reglas Obligatorias (DO) y Prohibiciones Absolutas (DON'T)

### DO (Obligatorio)
1. Mantener un único objeto de estado reactivo (`AppState`) que sincronice filtros globales, vistas guardadas, facetas, selección en lote, *cross-filtering* / *cross-highlighting*, sliders, tema activo (`folio.theme.v1`) y tablas.
2. Garantizar coherencia aritmética verificable: KPIs, visualizaciones y filas de totales (`<tfoot>` sticky) deben calcularse exactamente desde el dataset activo.
3. Implementar atajos de teclado completos: **`J` / `K`** (capítulos `01`–`14`), **`G`** (retícula 12 columnas `.grid-overlay`), **`T`** (`<dialog id="themePanel">`), **`⌘F` / `/`** (foco buscador), **`Esc`** (cerrar diálogos/drawers o limpiar selección en lote) y **flechas (`Arrow*`)** en barras KPI, timeline, heatmap y scatter.
4. En el **AI Copilot Drawer** y el **Redactor IA Contextual**: incluir *Context Chips* sincronizados con `AppState`, 3 tonos (`Ejecutivo | Comercial | Técnico`), **grounding numerado `[1][2][3]`** clicable hacia el dato origen, tarjetas proactivas (*zero-prompt*), trazabilidad y confirmación **Draft & Apply (*Human-in-the-Loop*)**.

### DON'T (Lista Negra Anti-AI-Slop)
1. **PROHIBIDO** depender de librerías CDN externas de gráficos (ECharts/Chart.js) para el renderizado principal: priorizar **100 % SVG nativo responsivo**.
2. **PROHIBIDO** usar degradados genéricos violeta-azul-cian, resplandores neón, texto degradado (`bg-clip-text`), *glassmorphism* o *Card Soup* (`rounded-2xl` + `shadow-xl`).
3. **PROHIBIDO** usar emojis Unicode (`📊`, `🚀`, `⚡`, `💡`, `✅`, `⚠️`) en controles, estados `PASA/ALERTA/BLOQUEO`, `Δ Rank` o cumplimiento `4×4`; usar exclusivamente SVG inline minimalista (`stroke-width="1.5"`–`"1.75"`).
4. **PROHIBIDO** usar `Lorem ipsum`, nombres genéricos (`Item 1`, `Acme Corp`), botones muertos, `alert()`/`confirm()` nativos o animaciones desde `scale(0)`.
