---
name: visual-audit-folio
description: Ejecuta la 2.ª pasada implacable de auditoría sobre el Scorecard Anti-Slop de 25 puntos usando servidor local + Playwright MCP (3 viewports + 5 temas Folio) y aplica correcciones quirúrgicas.
argument-hint: "[archivo HTML a auditar, ej. index.html] [puerto local, ej. 4173]"
agent: agent
---

# Misión: Auditoría Visual Implacable «Folio» (Scorecard de 25 Puntos)

Audita en un navegador real el prototipo `${input:htmlFile:Archivo HTML a auditar (ej. index.html)}` servido en `http://127.0.0.1:${input:port:Puerto local (ej. 4173)}`.

## Fase 1 — Integridad Técnica Previa
1. Extrae y valida la sintaxis del JavaScript embebido en `${input:htmlFile}` ejecutando `node --check`. Corrige cualquier error antes de continuar.
2. Verifica que todos los selectores `getElementById` / `querySelector` apunten a elementos existentes en el HTML y que no haya emojis infiltrados en controles de interfaz.
3. Sirve la carpeta localmente en `http://127.0.0.1:${input:port}` si no hay servidor activo.

## Fase 2 — Inspección en Navegador Real (Playwright MCP)
Usa `browser_navigate`, `browser_resize`, `browser_snapshot`, `browser_console_messages`, `browser_click` y `browser_take_screenshot`:
1. Carga `http://127.0.0.1:${input:port}/${input:htmlFile}` a `1440x900` y captura todos los mensajes de consola (**0 errores permitidos**).
2. Comprueba que cada gráfico ECharts/SVG tiene dimensiones reales (`> 0px`), cero etiquetas cortadas y responde a hover/clic.
3. Prueba las interacciones reales:
   - Navegación por paginador y teclas **`J` / `K`**.
   - Cambio en vivo entre los 5 temas (`newsprint`, `lavender`, `night`, `swiss`, `forest`) verificando contraste WCAG AA y actualización de colores de gráficos.
   - Clic en una categoría/unidad para verificar **Cross-Filtering** (KPIs + gráficos + tabla).
   - Apertura de **`Ver tabla de datos ↓`**, descarga CSV filtrada y movimiento de sliders.
4. Captura evidencia en `audit-shots/`: `desktop-newsprint-1440.png`, `desktop-night-1440.png`, `laptop-1280.png` y `mobile-390.png`.

## Fase 3 — Evaluación Estricta sobre el Scorecard Anti-Slop de 25 Puntos
Califica cada bloque (`0` o `1` punto por criterio; umbral de aprobación **`>= 22/25`** y **0 fallos en ítems Críticos `[C]`**):

- **A. Estética Editorial Print-First y Temas (5 pts):**
  - `A1 [C]` Cero gradientes violeta-cian, cero sombras pesadas, cero emojis en UI.
  - `A2 [C]` Esquinas `0px–2px`, hairlines `1px solid var(--rule)` y retícula 12 columnas.
  - `A3` Los 5 temas Folio (`newsprint`, `lavender`, `night`, `swiss`, `forest`) funcionan con contraste WCAG 2.2 AA.
  - `A4` Disciplina cromática 90/8/2 respetada (acento solo en foco/acción/serie protagonista).
  - `A5` Masthead fijo `44px` limpio sin recortes de texto a `1280px` y `1440px`.
- **B. Tipografía y Precisión Numérica (5 pts):**
  - `B1 [C]` `Geist` + `Geist Mono` con escalas fluidas `clamp()` y *optical tracking* negativo en titulares/KPIs.
  - `B2 [C]` `lining-nums tabular-nums` en todas las cifras, ejes, tooltips y tablas.
  - `B3` Alineación derecha en columnas numéricas y precisión decimal homogénea.
  - `B4` Etiquetas `FIG. XX` + `Fuente:` presentes en cada visualización principal.
  - `B5` Jerarquía clara entre cifra KPI, unidad y delta semántico.
- **C. Ritmo Espacial y Anti-Card-Soup (5 pts):**
  - `C1 [C]` Supera el *Border Audit* de Tufte (banda KPI sin tarjetas pesadas, agrupación por proximidad y reglas finas).
  - `C2` Composición asimétrica con foco visual dominante en cada capítulo.
  - `C3` Conmutador de densidad (`Comfortable` / `Compact`) funcional y limpio.
  - `C4` Primer pantallazo inmediatamente accionable con datos reales.
  - `C5` Cero desbordamiento horizontal ni texto cortado en `1440px`, `1280px` y `390px`.
- **D. Visualización y Coherencia Aritmética (5 pts):**
  - `D1 [C]` Gráficos ECharts/SVG nítidos con `containLabel: true`, ejes legibles y cero clipping.
  - `D2` Referencia analítica de negocio (`markLine` objetivo o umbral interactivo) visible.
  - `D3` Tooltips HTML tabulares confinados al viewport y *sparklines* integrados en KPIs/tablas.
  - `D4` Botón **`Ver tabla de datos ↓`** funcional bajo los gráficos principales + **fallback SVG offline**.
  - `D5 [C]` Coherencia matemática exacta: KPIs, gráficos y sumatorios de tabla cuadran al 100 %.
- **E. Interactividad y UX (5 pts):**
  - `E1 [C]` **Cross-Filtering** real + indicador de filtro activo con botón `Limpiar`.
  - `E2` Transiciones rápidas (`140–240ms`), cero `scale(0)` y soporte `prefers-reduced-motion`.
  - `E3` Navegación por teclado (`J`/`K`, `T`, `Esc`) y foco `:focus-visible` operativo.
  - `E4` Búsqueda, ordenación y **`Descargar CSV ↓`** de filas filtradas operativos.
  - `E5` Asistente IA (si existe) con *Context Chips* vivos y confirmación **Draft & Apply** sin errores de consola.

## Fase 4 — Corrección Quirúrgica y Cierre
- Si la puntuación es `< 22/25` o falla cualquier criterio `[C]`:
  1. Emite la tabla de puntuación y enumera los fallos con selector CSS / función JS exacta.
  2. Aplica **correcciones quirúrgicas** (refina lo existente; nunca añadas decoración innecesaria).
  3. Recarga, re-captura y confirma la nueva puntuación `>= 22/25` con `0` fallos `[C]`.
- Detén el servidor local temporal y entrega el dictamen final.
