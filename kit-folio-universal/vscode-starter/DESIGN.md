---
design_contract: "folio-editorial-universal-v1"
aesthetic: "print-first-editorial-anti-slop"
theme_default: "newsprint"
themes_available:
  - "newsprint"
  - "lavender"
  - "night"
  - "swiss"
  - "forest"
accessibility: "WCAG-2.2-AA"
geometry:
  border_radius_panel_px: 0
  border_radius_control_px: 2
  box_shadow: "none"
  grid_columns: 12
  rule_hairline_px: 1
  masthead_height_px: 44
style_dials:
  design_variance: "editorial-asymmetric"      # Spreads 12 cols con foco dominante (65/35 o 7/5), cero card soup
  motion_intensity: "restrained-editorial"     # 140-240ms, deceleración limpia, prohibido scale(0)
  visual_density: "dual-comfortable-compact"   # Filas 40px comfortable / 30px compact
typography:
  ui_and_display: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
  mono_and_data: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  numeric_features: "lining-nums tabular-nums"
chromatic_budget: "90-paper-and-ink / 8-muted-tints / 2-editorial-accent"
---

# DESIGN.md — Contrato Visual Universal «Folio» (Editorial Print-First Anti-AI-Slop)

> **Propósito:** Este contrato gobierna la dirección estética, tipográfica, espacial y de visualización de cualquier prototipo HTML interactivo, tablero ejecutivo o panel multivariable generado en este repositorio. Es **100 % agnóstico de dominio** (válido para dirección general, ventas, operaciones, finanzas, producto, marketing o gestión de proyectos).

---

## 1. Tesis Estética: Editorial *Print-First* contra el *AI Design Slop*

- **Filosofía central:** El prototipo debe sentirse como una **publicación editorial de datos interactiva** (inspirada en *Financial Times*, diseño editorial suizo, *Linear* y el sistema *Folio*), nunca como una plantilla genérica de IA.
- **Sin cajas gratuitas (*Border Audit* de Tufte):** La jerarquía y agrupación se construyen con **líneas *hairline* de `1px` (`--rule`)**, **espacio negativo generoso** y **escala tipográfica monumental**, NO con rejillas de tarjetas redondeadas ni sombras borrosas.
- **Esquinas afiladas y cero sombras:** `border-radius: 0px` en contenedores, paneles, tablas y módulos (`2px` máximo en botones, chips o inputs); `box-shadow: none` en superficies estándar (solo una separación lineal `1px solid var(--rule)`).
- **Numeración editorial de publicación:**
  - Barra superior fija **Masthead** de `44px` en tono `--band` con: número de folio + sección activa (`001 Resumen Ejecutivo`), paginador numerado de secciones (`01` `02` `03` …) con navegación por teclado **`J` / `K`** y botones **`Temas`** + **`Asistente IA`**.
  - Cada gráfico o bloque analítico lleva pie editorial estructurado: **`FIG. 01`**, título breve, **`Fuente:`** y botón desplegable **`Ver tabla de datos ↓`** inmediatamente debajo.

---

## 2. Sistema de 5 Temas Editoriales WCAG 2.2 AA

Todos los componentes HTML, tablas, SVG nativos y gráficos **Apache ECharts 5** deben leer exclusivamente las variables CSS de `tokens.css` y re-renderizarse en vivo al cambiar `data-theme` en `<html>`:

| Tema (`data-theme`) | Carácter | Papel (`--paper`) | Banda (`--band`) | Tinta (`--ink`) | Acento 1 (`--accent`) | Acento 2 (`--accent-2`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`newsprint`** *(Default)* | Prensa económica cálida | `#F0EADB` | `#E6DECA` | `#1A1714` | `#B83B24` | `#1F4E5F` |
| **`lavender`** | Editorial contemporáneo | `#E8E6EF` | `#DCD9E8` | `#191726` | `#5B3EE6` | `#0F6B6E` |
| **`night`** | Edición nocturna institucional | `#121318` | `#191B22` | `#ECEAE4` | `#F2B84B` | `#68B8D6` |
| **`swiss`** | Cartel suizo de alto contraste | `#F3F1EC` | `#E8E4DC` | `#111111` | `#C81016` | `#1B49C4` |
| **`forest`** | Institucional bosque y ocre | `#EAE6D6` | `#DFD9C3` | `#18291E` | `#24432E` | `#A86414` |

### Disciplina Cromática 90 / 8 / 2
- **90 %** papel (`--paper`), bandas (`--band`) y tintas neutras (`--ink`, `--ink-2`, `--ink-3`).
- **8 %** tintes suaves derivados por `color-mix()` para fondos de selección, cabeceras de tabla y bandas de referencia en gráficos.
- **2 %** acento editorial (`--accent`) reservado a foco activo, serie protagonista y acción primaria.
- **Semántica estricta:** positivo (`--pos`), negativo (`--neg`) y alerta (`--warn`) acompañados siempre de signo (`+`/`−`), icono SVG o etiqueta textual para accesibilidad daltónica.

---

## 3. Tipografía y Precisión Numérica

- **UI y Display:** `'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`.
- **Datos, folios, etiquetas `FIG. XX`, ejes, cifras y tablas:** `'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.
- **Escala fluida (`clamp()`):**
  - Titular Hero (`H1`): `clamp(2.25rem, 4.4vw, 4.25rem)`, `line-height: 1.04`, `letter-spacing: -0.035em`.
  - Titular de capítulo (`H2`): `clamp(1.5rem, 2.4vw, 2.25rem)`, `line-height: 1.12`, `letter-spacing: -0.025em`.
  - KPI protagonista: `clamp(1.85rem, 3vw, 2.75rem)`, `font-variant-numeric: lining-nums tabular-nums`, `letter-spacing: -0.03em`.
  - Micro-etiquetas (*eyebrows*, folios, encabezados de tabla): `11px`, `font-family: var(--font-mono)`, `text-transform: uppercase`, `letter-spacing: 0.08em`.
- **Regla tabular innegociable:** toda cifra en KPIs, sliders, ejes, tooltips y columnas numéricas DEBE aplicar `.num` (`font-variant-numeric: lining-nums tabular-nums`) y alineación derecha (`text-align: right`) en tablas.

---

## 4. Retícula, Ritmo y Matriz de Selección de 8 Visualizaciones «Folio»

- **Retícula de 12 columnas** (`max-width: 1440px`) con divisores verticales y horizontales de `1px solid var(--rule)`.
- **Banda KPI sin cajas:** 3 a 5 métricas separadas únicamente por reglas verticales de `1px`, cada una con micro-etiqueta mono arriba, cifra grande, delta semántico y *sparkline* SVG inline.

### Matriz de Selección de 8 Visualizaciones por Tipo de Dato

Elige la visualización exacta según la forma de los datos del proyecto (en **SVG nativo puro** para inmunidad offline/CSP o **Apache ECharts 5** con fallback SVG):

| # | Tipo de Dato | Arquetipo «Folio» | Interacción y Reglas Editoriales Obligatorias |
| :-: | :--- | :--- | :--- |
| **01** | **Composición discreta** *(registros, cuentas, proyectos)* | **Matriz de Unidades SVG** (*Unit Grid*) | 1 cuadrado (`0px–2px`) = 1 unidad/bloque; filtros animados por categoría/estado; clic para filtrar cartera; pie `FIG. 01` + `Ver tabla de datos ↓`. |
| **02** | **Comparativa Antes vs. Después o Brecha** *(2 periodos u Objetivo vs. Real)* | **Gráfico Dumbbell SVG** | Anillo hueco (origen) → punto sólido (actual/meta) unidos por barra de `2px`; ordenación en vivo (`Actual \| Variación \| Origen`); delta en columna tabular derecha con color semántico y margen derecho amplio en `viewBox` (cero clipping). |
| **03** | **Evolución temporal + hitos** *(series mensuales/anuales)* | **Línea Temporal + Hitos Clicables** | Curva limpia con área vertical muy sutil, línea objetivo punteada (`markLine`), selector de métrica y hitos clicables en el eje X que actualizan una nota editorial contextual. |
| **04** | **Matriz 2D / Intensidad** *(áreas × periodos o segmentos × regiones)* | **Mapa de Calor (Heatmap Grid)** | Escala tonal monocroma/bicolor derivada de `tokens.css`, **slider de umbral en vivo** (`Resaltar ≥ X %`) con contador (`N de M celdas`), foco en cruz al pasar el ratón y leyenda cromática explícita. |
| **05** | **Correlación entre 2 variables** *(esfuerzo vs. retorno, coste vs. calidad)* | **Scatter Multi-Forma + Regresión OLS Real** | Formas geométricas distintas por categoría (**círculo, cuadrado, triángulo, rombo**) para accesibilidad daltónica, chips de filtro, toggle `Mostrar recta OLS` y **cálculo real en cliente de pendiente y $R^2$** recalculado al filtrar. |
| **06** | **Proporción y encuesta / sentimiento** *(escala de acuerdo 1–5)* | **Waffle 10×10 + Barras Divergentes Likert** | Selector de segmento; Waffle 10×10 diferenciando sólido, **trama diagonal `<pattern>`** (estimaciones/parciales) y contorno; barras divergentes de 5 niveles ordenables por acuerdo neto. |
| **07** | **Puente de valor / descomposición** *(Base → adiciones/deducciones → Neto)* | **Gráfico Waterfall (Cascada)** | Selector de escenario (`Real \| Presupuesto \| Optimista`), conectores punteados `1px`, diferenciación cromática positivo/negativo/total y formato estricto de signos (`-€120k`, **nunca** `€-120k`). |
| **08** | **Ranking multivariable y tendencia** *(listado operativo completo)* | **Tabla Editorial + Medidores Inline + Sparklines + CSV** | Buscador instantáneo, filtro categórico, ordenación por columna, barras de progreso inline, sparklines SVG inline y botón **`Descargar CSV ↓`** (UTF-8 BOM de filas filtradas). |

### Reglas transversales de las 8 visualizaciones
- **Cero clipping en `viewBox`:** reservar siempre márgenes explícitos para etiquetas de ejes y columnas de deltas a la derecha (`text-anchor="end"`).
- **Tramas `<pattern>` y formas accesibles:** nunca depender únicamente del color para distinguir series o valores estimados (combinar relleno sólido, trama diagonal `<pattern>` y formas geométricas distintas).
- **Trazabilidad universal:** toda figura `FIG. 01`–`FIG. 08` incluye `Fuente:` y botón funcional **`Ver tabla de datos ↓`** directamente debajo.

---

## 5. Reglas Obligatorias (DO) y Prohibiciones Absolutas (DON'T)

### DO (Obligatorio)
1. Mantener un único objeto de estado reactivo (`AppState`) que sincronice filtros globales, clics en gráficos (*cross-filtering*), sliders, tema activo y tablas.
2. Garantizar coherencia aritmética verificable: la suma y promedios mostrados en los KPIs deben coincidir exactamente con las filas del dataset activo.
3. Incluir atajos de teclado (`J` siguiente sección, `K` sección anterior, `T` panel de temas, `Esc` cerrar drawers/modales).
4. Implementar soporte completo de `ResizeObserver` en gráficos ECharts y **fallback SVG limpio** si el entorno es offline o bloquea CDNs.
5. Si existe un panel lateral de **Asistente IA**, incluir *Context Chips* sincronizados con los filtros actuales, tarjetas proactivas (*zero-prompt*), trazabilidad del cálculo y confirmación **Draft & Apply (*Human-in-the-Loop*)** antes de aplicar cambios.

### DON'T (Lista Negra Anti-AI-Slop)
1. **PROHIBIDO** usar degradados genéricos violeta-azul-cian, resplandores neón, texto degradado (`bg-clip-text`) o *glassmorphism* borroso gratuito.
2. **PROHIBIDO** usar *Card Soup* (rejillas uniformes de cajas con `rounded-2xl` y `shadow-xl`).
3. **PROHIBIDO** usar emojis Unicode (`📊`, `🚀`, `⚡`, `💡`, `✅`, `⚠️`) en menús, encabezados, badges o botones; usar exclusivamente SVG inline minimalista estilo Lucide (`stroke-width="1.5"` o `"1.75"`).
4. **PROHIBIDO** usar `Lorem ipsum`, nombres genéricos (`Item 1`, `Acme Corp`), botones muertos o `alert()` / `confirm()` nativos.
5. **PROHIBIDO** animar modales o drawers desde `scale(0)` (usar transiciones limpias de `140–240ms` con opacidad/desplazamiento sutil y respeto a `prefers-reduced-motion`).
