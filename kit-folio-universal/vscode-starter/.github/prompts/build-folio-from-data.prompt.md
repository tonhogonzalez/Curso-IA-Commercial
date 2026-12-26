---
name: build-folio-from-data
description: Construye una maqueta HTML interactiva completa con estética Editorial «Folio» (5 temas WCAG AA, paginador J/K, Ver tabla de datos, ECharts + fallback SVG) a partir de tus instrucciones y datos CSV/JSON.
argument-hint: "[archivo destino, ej. index.html] [ruta a tu brief/datos o 'en el chat']"
agent: agent
---

# Misión: Construir Prototipo Editorial «Folio» Completo desde tus Instrucciones y Datos

Vas a generar una aplicación HTML interactiva standalone en `${input:targetFile:Archivo HTML destino (ej. index.html)}` usando las instrucciones de negocio y los datos aportados en `${input:sourceBrief:Ruta de archivo con tu brief/CSV/JSON o escribe 'adjunto en el chat'}`.

## Paso 1 — Lectura de Contrato y Mapeo Automático de Columnas a los 8 Arquetipos «Folio»
1. Lee `DESIGN.md` y `tokens.css` en la raíz del proyecto. Respeta al 100 % la estética *print-first* (`0px–2px` radius, cero sombras, retícula 12 columnas, líneas `1px solid var(--rule)`, `Geist` + `Geist Mono`, `tabular-nums`, cero emojis).
2. Inspecciona los datos aportados por el usuario (CSV, JSON o tabla Markdown), calcula **exactamente** todos los totales/promedios desde las filas reales y selecciona automáticamente las visualizaciones adecuadas del **catálogo de 8 arquetipos Folio** según la forma de las columnas:
   - **Registros discretos con categoría/estado** (`id, categoria, estado, valor`) → **01 · Matriz de Unidades SVG** con filtros clicables.
   - **Dos periodos u Objetivo vs. Real por entidad** (`area, valor_anterior, valor_actual`) → **02 · Gráfico Dumbbell SVG** ordenable con columna de deltas sin clipping.
   - **Serie temporal con fechas/periodos e hitos** (`fecha, metrica, objetivo, hito`) → **03 · Línea Temporal + Hitos Clicables** con nota editorial contextual.
   - **Tabla cruzada 2D de intensidad/porcentaje** (`fila, columna, valor_pct`) → **04 · Mapa de Calor (Heatmap)** con slider de umbral en vivo (`Resaltar ≥ X%`) y foco en cruz.
   - **Dos métricas numéricas continuas + segmento** (`entidad, x, y, segmento`) → **05 · Scatter Multi-Forma + Regresión OLS real en cliente** (pendiente y $R^2$ dinámicos).
   - **Resultados de encuesta, satisfacción o cuotas porcentuales** (`segmento, muy_acuerdo..muy_desacuerdo`) → **06 · Waffle 10×10 (con `<pattern>` diagonal) + Barras Divergentes Likert**.
   - **Descomposición de un resultado (Base → +/- impactos → Neto)** (`concepto, delta, tipo`) → **07 · Gráfico Waterfall (Cascada)** con signos `-€` bien formateados (nunca `€-`).
   - **Listado completo multivariable con tendencia** (`entidad, region, kpi, serie_historica`) → **08 · Tabla Editorial con medidores inline, sparklines SVG y `Descargar CSV ↓`** de filas filtradas.

## Paso 2 — Arquitectura Editorial «Folio» Obligatoria
Estructura `${input:targetFile}` con:
1. **Masthead fijo (`44px`, `--band`):** número de folio + sección activa (`001 Resumen Ejecutivo`), paginador numerado (`01` `02` `03` …) sincronizado por scroll-spy, navegación por teclado **`J` / `K`** + **`T`** (Temas) + **`Esc`** (cerrar drawers), conmutador de densidad (`Comfortable` / `Compact`) y botones **`Temas`** y **`Asistente IA`**.
2. **Panel de 5 Temas WCAG 2.2 AA en vivo:** selector funcional que cambia `data-theme` entre `newsprint`, `lavender`, `night`, `swiss` y `forest`, re-tematizando instantáneamente CSS, todos los SVG nativos y cualquier gráfico **Apache ECharts 5**.
3. **Capítulos / Spreads separados por hairlines `1px`:**
   - **01 Resumen Ejecutivo:** Titular editorial fluido `clamp()`, lead analítico, primera visualización seleccionada del catálogo y **tira de 4 KPIs sin tarjetas** con *sparklines* SVG inline.
   - **02–03 Visualizaciones Analíticas Seleccionadas (`FIG. 01`–`FIG. 0N`):** Implementa los arquetipos mapeados en el Paso 1 en **SVG nativo puro** (inmune a offline/CSP) o **Apache ECharts 5** (`containLabel: true`, tooltip HTML tabular `confine: true`, `ResizeObserver` + **fallback SVG nativo**), conectados mediante **Cross-Filtering real** sobre `AppState`. Si existen variables de palanca en el brief, incluye un panel de 3–5 sliders con presets ejecutivos y botón `Restablecer`.
   - **04 Índice y Tabla Editorial Sincronizada (`FIG. 0N`):** Búsqueda instantánea, filtros sincronizados por *cross-filtering*, ordenación por columna, medidores/sparklines inline y botón **`Descargar CSV ↓`** de las filas filtradas (UTF-8 BOM).
4. **Regla universal de transparencia:** Bajo CADA visualización principal incluye pie `FIG. XX` + `Fuente:` + botón desplegable funcional **`Ver tabla de datos ↓`** con los valores exactos de esa figura.
5. **Contextual AI Insight Drawer (opcional si aplica al brief):** Panel derecho deslizable con *Context Chips* vivos del filtro activo, 2 tarjetas proactivas (*zero-prompt*), acordeón de trazabilidad y confirmación **Draft & Apply** que ejecuta cambios reales sobre `AppState`.

## Paso 3 — Entrega Completa y Autoverificación
1. Escribe `${input:targetFile}` completo de principio a fin (cero truncamientos, cero placeholders, cero `alert()`).
2. Verifica la sintaxis del JavaScript embebido ejecutando `node --check` sobre el bloque `<script>` y comprueba que todos los IDs referenciados en JS existan en el HTML.
3. Entrega un resumen de los capítulos construidos, las métricas cuadradas desde los datos del usuario y recomienda ejecutar `/visual-audit-folio` para la auditoría en navegador real.
