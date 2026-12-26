---
applyTo: "**/*.{html,css,js}"
---

# Reglas de Oficio Visual «Folio» (Aplicadas Automáticamente a HTML/CSS/JS)

## 1. Geometría Editorial Print-First (Cero Card Soup)
- Usa `border-radius: 0px` en paneles, contenedores de gráficos y tablas, y `2px` máximo en botones, filtros o inputs.
- **Cero sombras difusas (`box-shadow: none`)** en superficies base; estructura toda la página con la retícula de 12 columnas (`.folio-grid-12`), espacio negativo intencional y líneas *hairline* de `1px solid var(--rule)`.
- Garantiza `min-width: 0` en todos los hijos de CSS Grid y Flexbox que contengan gráficos o tablas para impedir desbordamientos horizontales a `1440px`, `1280px` y `390px`.
- En la barra superior fija **Masthead** (`44px`, fondo `var(--band)`), mantén folio dinámico (`001`…`00N`), paginador numerado (`01`…`0N`) sincronizado con el scroll y botones de **Temas (5 temas WCAG AA)** y **Asistente IA**.

## 2. Tipografía y Disciplina Numérica
- Carga `Geist` (UI/Display) y `Geist Mono` (datos, folios, etiquetas `FIG. XX`, ejes y tablas) con fallback limpio de sistema.
- Aplica `.num` (`font-variant-numeric: lining-nums tabular-nums`) a **todas** las cifras, porcentajes, deltas, sliders y columnas numéricas.
- Alinea texto a la izquierda y cifras a la derecha (`text-align: right`) con precisión decimal homogénea en toda la columna.
- Usa encabezados fluidos `clamp()` con *optical tracking* negativo (`-0.025em` a `-0.035em`).

## 3. Iconografía Vectorial (Cero Emojis)
- Prohibido insertar emojis Unicode en navegación, botones, titulares o badges de estado.
- Usa únicamente iconos SVG inline minimalistas estilo Lucide (`viewBox="0 0 24 24"`, `width="15"`, `height="15"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.65"`).

## 4. Visualización de Datos (Catálogo de 8 Arquetipos Folio), `FIG. XX` y `Ver tabla de datos ↓`
- Cada visualización principal lleva:
  1. Etiqueta superior mono (`FIG. 01`…`FIG. 08`) + título conciso + unidad/periodo.
  2. Pie con **`Fuente:`** y botón desplegable funcional **`Ver tabla de datos ↓`** que revela una tabla accesible con las cifras exactas subyacentes.
- **Reglas obligatorias de implementación por arquetipo (SVG nativo o Apache ECharts 5 + fallback offline):**
  1. **Matriz de Unidades (`Unit Grid`):** cuadros con esquinas `0px–2px`, filtros animados por atributo y clic que actualiza `AppState` (*cross-filtering*).
  2. **Dumbbell (Antes vs. Después):** anillo hueco de origen + punto sólido de destino; columna derecha de deltas fijada con `text-anchor="end"` y margen derecho suficiente en `viewBox` (`>= 72px`) para cero recortes; color del delta ligado al signo (`--pos` / `--neg`).
  3. **Línea Temporal + Hitos:** área degradada sutil (`opacity <= 0.18`), línea objetivo punteada y marcadores clicables en el eje X que actualizan una nota editorial contextual.
  4. **Mapa de Calor (`Heatmap`):** slider de umbral en vivo que actualiza el conteo exacto de celdas activas (`N de M`), foco en cruz en hover y leyenda cromática explícita.
  5. **Scatter Multi-Forma + OLS:** 4 formas SVG distintas por categoría (`circle`, `rect`, `polygon` triángulo, `polygon` rombo) y cálculo real en cliente de regresión lineal por mínimos cuadrados (pendiente, intercepto y coeficiente $R^2$) recalculado al filtrar categorías.
  6. **Waffle 10×10 + Likert Divergente:** usar `<pattern>` SVG diagonal para segmentos estimados o intermedios; barras divergentes centradas en el eje neutro `0` con ordenación por acuerdo.
  7. **Waterfall (Cascada):** conectores punteados `1px` entre bloques y **validación estricta de signos monetarios**: formatear negativos como `-€120k` o `-120.000 €` (**nunca** `€-120k`), verificando que `Base + Σ(variaciones) === Neto Final`.
  8. **Tabla Editorial con Medidores Inline y Sparklines:** barras proporcionales inline, sparklines SVG en celdas de tendencia, ordenación por columna y **`Descargar CSV ↓`** en UTF-8 BOM de las filas filtradas.
- **En Apache ECharts 5 (cuando se use para series densas):**
  - Altura explícita del contenedor (`min-height: 280px`), `grid: { containLabel: true }`, tooltips HTML tabulares con `confine: true`, `ResizeObserver`, re-tematización instantánea al cambiar cualquiera de los 5 `data-theme`, reutilización con `chart.setOption(opt, { notMerge: false })` y **fallback SVG nativo limpio** si el CDN no responde.

## 5. Interactividad Real, CSV y Asistente IA
- Implementa **Cross-Filtering real**: hacer clic en un segmento de gráfico o unidad filtra simultáneamente KPIs, gráficos vinculados y tablas, mostrando un indicador visible con botón `Limpiar filtro`.
- Toda tabla principal incluye búsqueda en tiempo real, ordenación por columna y botón **`Descargar CSV ↓`** que exporta exclusivamente las filas filtradas en UTF-8 con BOM.
- Si el prototipo incluye panel lateral de **Asistente IA**, muestra *Context Chips* vivos del estado activo, tarjetas proactivas (*zero-prompt*), trazabilidad del cálculo y confirmación **Draft & Apply** antes de aplicar cambios.
