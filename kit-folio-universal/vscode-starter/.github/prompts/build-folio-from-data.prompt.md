---
name: build-folio-from-data
description: Construye una maqueta HTML interactiva completa con estética Editorial «Folio» (5 temas WCAG AA, paginador J/K, Ver tabla de datos, ECharts + fallback SVG) a partir de tus instrucciones y datos CSV/JSON.
argument-hint: "[archivo destino, ej. index.html] [ruta a tu brief/datos o 'en el chat']"
agent: agent
---

# Misión: Construir Prototipo Editorial «Folio» Completo desde tus Instrucciones y Datos

Vas a generar una aplicación HTML interactiva standalone en `${input:targetFile:Archivo HTML destino (ej. index.html)}` usando las instrucciones de negocio y los datos aportados en `${input:sourceBrief:Ruta de archivo con tu brief/CSV/JSON o escribe 'adjunto en el chat'}`.

## Paso 1 — Lectura de Contrato y Análisis de Datos
1. Lee `DESIGN.md` y `tokens.css` en la raíz del proyecto. Respeta al 100 % la estética *print-first* (`0px–2px` radius, cero sombras, retícula 12 columnas, líneas `1px solid var(--rule)`, `Geist` + `Geist Mono`, `tabular-nums`, cero emojis).
2. Inspecciona los datos aportados por el usuario (CSV, JSON o tabla Markdown):
   - Identifica dimensiones categóricas (para *cross-filtering*), series temporales, métricas clave (KPIs) y variables numéricas controlables (para sliders/simuladores).
   - Calcula **exactamente** los totales, promedios y variaciones desde el dataset real (prohibido inventar totales que no cuadren con las filas).

## Paso 2 — Arquitectura Editorial «Folio» Obligatoria
Estructura `${input:targetFile}` con:
1. **Masthead fijo (`44px`, `--band`):** número de folio + sección activa (`001 Resumen Ejecutivo`), paginador numerado (`01` `02` `03` …) sincronizado por scroll-spy, navegación por teclado **`J` / `K`** + **`T`** (Temas) + **`Esc`** (cerrar drawers), conmutador de densidad (`Comfortable` / `Compact`) y botones **`Temas`** y **`Asistente IA`**.
2. **Panel de 5 Temas WCAG 2.2 AA en vivo:** selector funcional que cambia `data-theme` entre `newsprint`, `lavender`, `night`, `swiss` y `forest`, re-tematizando instantáneamente CSS, SVGs y todos los gráficos **Apache ECharts 5**.
3. **Capítulos / Spreads separados por hairlines `1px`:**
   - **01 Resumen Ejecutivo:** Titular editorial fluido `clamp()`, lead analítico, visualización protagonista de entrada (ej. **Matriz de Unidades SVG** o serie principal con filtros de 1 clic) y **tira de 4 KPIs sin tarjetas** con *sparklines* SVG inline.
   - **02 Análisis Visual Principal (`FIG. 01`–`FIG. 02`):** Gráficos interactivos en **Apache ECharts 5** (curva suave con degradado vertical sutil, línea objetivo `markLine`, `dataZoom`, tooltip HTML tabular `confine: true`, `containLabel: true`, `ResizeObserver`) con **fallback SVG nativo** automático si el CDN falla offline.
   - **03 Comparativa y Simulador Multivariable (`FIG. 03`):** Gráfico comparativo (Dumbbell o Heatmap con slider de umbral) + panel de 3–5 sliders en tiempo real con presets ejecutivos y botón `Restablecer` que recalculan métricas y gráficos en `<100ms`.
   - **04 Tabla Editorial Sincronizada (`FIG. 04`):** Búsqueda instantánea, filtros sincronizados por *cross-filtering*, ordenación por columna, medidores/sparklines inline y botón **`Descargar CSV ↓`** de las filas filtradas (UTF-8 BOM).
4. **Regla universal de transparencia:** Bajo CADA visualización principal incluye pie `FIG. XX` + `Fuente:` + botón desplegable funcional **`Ver tabla de datos ↓`** con los valores exactos de esa figura.
5. **Contextual AI Insight Drawer (opcional si aplica al brief):** Panel derecho deslizable con *Context Chips* vivos del filtro activo, 2 tarjetas proactivas (*zero-prompt*), acordeón de trazabilidad y confirmación **Draft & Apply** que ejecuta cambios reales sobre `AppState`.

## Paso 3 — Entrega Completa y Autoverificación
1. Escribe `${input:targetFile}` completo de principio a fin (cero truncamientos, cero placeholders, cero `alert()`).
2. Verifica la sintaxis del JavaScript embebido ejecutando `node --check` sobre el bloque `<script>` y comprueba que todos los IDs referenciados en JS existan en el HTML.
3. Entrega un resumen de los capítulos construidos, las métricas cuadradas desde los datos del usuario y recomienda ejecutar `/visual-audit-folio` para la auditoría en navegador real.
