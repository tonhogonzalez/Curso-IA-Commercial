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

## 4. Visualización de Datos, `FIG. XX` y `Ver tabla de datos ↓`
- Cada visualización principal lleva:
  1. Etiqueta superior mono (`FIG. 01`, `FIG. 02`…) + título conciso + unidad/periodo.
  2. Pie con **`Fuente:`** y botón desplegable funcional **`Ver tabla de datos ↓`** que revela una tabla accesible con las cifras exactas subyacentes.
- En **Apache ECharts 5**:
  - Altura explícita del contenedor (`min-height: 280px`), `grid: { containLabel: true }`, tooltips HTML tabulares con `confine: true` y re-tematización instantánea al cambiar `data-theme`.
  - Incluye al menos una referencia de negocio (`markLine` de objetivo/umbral o banda de tolerancia) y sincroniza gráficos del mismo eje con `echarts.connect([...])`.
  - En actualizaciones desde sliders o filtros, reutiliza la instancia con `chart.setOption(opt, { notMerge: false })` en lugar de destruir el canvas.
  - Incluye siempre un **fallback SVG nativo** si `window.echarts` no está disponible.
- En **SVG nativo** (matrices de unidades, dumbbells, heatmaps con slider de umbral, sparklines inline en KPIs/tablas): verifica márgenes derechos suficientes en `viewBox` para evitar cualquier recorte de etiquetas.

## 5. Interactividad Real, CSV y Asistente IA
- Implementa **Cross-Filtering real**: hacer clic en un segmento de gráfico o unidad filtra simultáneamente KPIs, gráficos vinculados y tablas, mostrando un indicador visible con botón `Limpiar filtro`.
- Toda tabla principal incluye búsqueda en tiempo real, ordenación por columna y botón **`Descargar CSV ↓`** que exporta exclusivamente las filas filtradas en UTF-8 con BOM.
- Si el prototipo incluye panel lateral de **Asistente IA**, muestra *Context Chips* vivos del estado activo, tarjetas proactivas (*zero-prompt*), trazabilidad del cálculo y confirmación **Draft & Apply** antes de aplicar cambios.
