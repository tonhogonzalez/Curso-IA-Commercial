---
name: folio-svg-charts
description: Árbol de decisión agnóstico de dominio y recetas técnicas de implementación 100 % SVG nativo responsivo (ResizeObserver, tooltips role="tooltip", tablas desplegables, patrones <pattern> daltónicos y reactividad a 7 temas) para las 21 figuras y patrones de Folio (FIG. 01–FIG. 14B). Úsala al seleccionar o programar cualquier visualización.
---

# Skill: Visualizaciones 100 % SVG Nativo («Folio Completo» · `FIG. 01`–`FIG. 14B`)

Todas las visualizaciones del sistema Folio se renderizan con **SVG nativo responsivo y cero dependencias externas de gráficos**. Esto garantiza ejecución instantánea offline, cumplimiento estricto de políticas CSP y control tipográfico al píxel.

## 1. Árbol de Decisión Agnóstico de Dominio (21 Figuras y Patrones)

Selecciona únicamente las figuras que respondan preguntas reales de los datos del usuario (**3–6 figuras** para informes ejecutivos concisos; hasta **14 capítulos / 21 figuras** para observatorios y workbenches completos):

| Qué necesitas mostrar | Figura Folio | Estructura y controles clave |
| :--- | :--- | :--- |
| Universo discreto de registros / cartera (`N` ítems) | **`FIG. 01`** Unit Matrix SVG | Cuadrados `0–2px`, 4 modos de agrupación (`Todas / Dim1 / Dim2 / Dim3`), clic cross-filter y cross-highlight desde `FIG. 02B`. |
| Reparto porcentual global en 3–6 categorías | **`FIG. 02A`** Stacked Bar 100 % | Barra horizontal 100 %, etiquetas inline si ancho `>= 44px`, hover que atenúa hermanos (`opacity: 0.35`). |
| Desglose por región/unidad con total y vínculo visual | **`FIG. 02B`** Tabla Regional Ordenable | Tabla visible de 4+ cols ordenables + `<tfoot>` Total; `mouseenter`/`focus` ilumina elementos correspondientes en `FIG. 01`. |
| Comparativa Antes vs. Después o Meta vs. Real | **`FIG. 03`** Dumbbell Animado | Anillo hueco (origen) → punto sólido (actual/meta), ordenación 3 vías y columna derecha de delta (`text-anchor="end"`). |
| Distribución en 3 direcciones (`Sube / Estable / Baja`) | **`FIG. 04`** Barras KPI (`-90deg`) | Callout grande sincronizado + 3 barras verticales con doble capa de numeral rotado `-90deg` recortado con `clip-path` y flechas `←/→`. |
| Evolución temporal con hitos narrativos | **`FIG. 05`** Línea Scroll-Scrubbed | Trazo SVG revelado al scroll (`stroke-dashoffset`), hitos clicables (`←/→` + `.tl-mobile-list`) y toggle **`Periódico \| Acumulado`**. |
| Evolución apilada por periodos + dato estimado | **`FIG. 06`** Columnas Scrollytelling | 8 periodos con trama diagonal `<pattern>` en el estimado (`2026e`), 3 pasos `IntersectionObserver`/clic, chips y **`Absoluto \| %`**. |
| Matriz 2D de intensidad / SLA / franjas horarias | **`FIG. 07`** Heatmap `role="grid"` | Rampa 6 pasos `--ramp-100..600`, ordenable, slider umbral, foco en cruz, flechas 2D, col-1 sticky + **`Fijar ventana óptima`** + Top-3. |
| Proporción visual 0–100 % de impacto inmediato | **`FIG. 08A`** Waffle 10×10 + Numeral | Matriz 100 celdas (sólido / `<pattern>` diagonal / contorno) + numeral gigante (`--t-numeral`) + tabla desplegable propia. |
| Encuestas de acuerdo/sentimiento + 3 hallazgos | **`FIG. 08B`** Likert Divergente | Barras divergentes de 5 niveles ordenables por acuerdo + tira `.evidence-strip` de 3 columnas con cifras clave. |
| Correlación entre 2 métricas y tendencia lineal | **`FIG. 09`** Scatter Multi-Forma + OLS | Hasta 5 categorías con 5 formas geométricas (`● ■ ▲ ◆ ⬟`), recta OLS en vivo, callouts `Pendiente`/`R²`, toggles y slider `Min Score`. |
| Simulación «qué pasa si» + reglas de negocio | **`FIG. 10A`** Simulador P10–P90 + Riesgo | Sliders + 3 presets + corredor SVG `P10–P50–P90` + evaluador de reglas (`PASA \| ALERTA \| BLOQUEO` con SVG `1px` y `.risk-gauge` `0–100`). |
| Descomposición Base → variaciones → Neto | **`FIG. 10B`** Waterfall (Cascada) | 4 sliders de sensibilidad, conectores punteados `1px`, `Base + Σ(variaciones) === Neto`, signos estrictos (`-€120k`). |
| Resumen rápido de decisiones sobre la cartera | **`FIG. 11A`** Mix de Proyección 3 Barras | Bloque compacto de 3 barras (`Expandir / Mantener / Reducir`) sincronizado con el índice operativo. |
| Tabla operativa accionable con búsqueda y exportación | **`FIG. 11B`** Índice Operativo CSV | `thead`/`<tfoot>` y col-1 sticky, `.saved-views-popover`, `.facet-rail` (`⌘F`/`/`), `.bulk-bar`, triaje inline con `Deshacer`, sparklines SVG, CSV UTF-8 BOM y Redactor IA con `[1][2][3]`. |
| Priorización multicriterio con pesos ajustables | **`FIG. 12A`** Scoring + `Δ Rank` + Tiers | 4 presets + 4 sliders normalizados al 100 %, barra SVG de Tiers (`A/B/C/D`), tabla reordenada con columna `.delta-rank` (`↑ +N / ↓ -N / — 0`). |
| Volumen apilado junto a ratio o margen `%` | **`FIG. 12B`** Combinado Doble Eje | Barras apiladas (`0px`) en eje izquierdo + línea de ratio `%` en eje derecho tabular + toggle **`Desglosado \| Total`**. |
| Conversión por fases A vs. B con control estadístico | **`FIG. 12C`** Embudo A/B + Guardrail | Barras pareadas A (sólido) vs. B (hatch diagonal), tasas de paso, toggle `Volumen \| %` y aviso `border-left: 3px` si `n < 380`. |
| Calidad de datos, duplicados y cruces entre fuentes | **`FIG. 13A`** Higiene 100 % + Matriz `3×3` | Barra 100 % de 5 estados (sólido + `<pattern>`), botón `Fusionar duplicados` con `Deshacer` y matriz simétrica `3×3` clicable. |
| Cobertura de atributos y consumo de cuota/créditos | **`FIG. 13B`** Grid Enriquecimiento | Col-1 sticky + micro-barras `3px` + celdas vacías `.enrichment-cell-empty` (`1px dashed`) encolables con contador de cuota mono. |
| Secuencias operativas con variables dinámicas | **`FIG. 14A`** Playbook + `{{tokens}}` | `.playbook-rail` vertical (`1.5px`), nodos `0px`, variantes `A \| B`, chips `{{token}}` y vista previa viva resaltada en `--accent-soft`. |
| Auditoría de controles por entorno con detalle técnico | **`FIG. 14B`** Matriz Cumplimiento `4×4` | `.compliance-grid` `4×4` con iconos SVG redundantes (`✓ / ! / ×`) + panel Inspector (`Tipo`, `Clave/Host`, `Valor` mono, `Copiar`, `Re-verificar`). |

## 2. Recetas Obligatorias de Implementación SVG Nativo

### A. Contenedor Responsivo sin Recortes (`ResizeObserver`)
- Mide siempre `container.getBoundingClientRect().width` (fallback mínimo `320px`) y calcula `viewBox="0 0 W H"` y márgenes explícitos (`margin = { top, right, bottom, left }`) proporcionales al largo máximo de las etiquetas.
- Re-dibuja todos los SVG al dispararse `ResizeObserver` (con debounce `requestAnimationFrame`) y al cambiar `data-theme`.

### B. Reactividad a los 7 Temas (`getComputedStyle`)
```js
function readTokens() {
  const cs = getComputedStyle(document.documentElement);
  const get = (v) => cs.getPropertyValue(v).trim();
  return {
    paper: get('--paper'),
    ink: get('--ink'),
    inkMuted: get('--ink-muted') || get('--ink-3'),
    rule: get('--rule'),
    c1: get('--chart-1') || get('--violet'),
    c2: get('--chart-2') || get('--vermilion'),
    c3: get('--chart-3') || get('--magenta'),
    ramp: [100, 200, 300, 400, 500, 600].map((s) => get(`--ramp-${s}`))
  };
}
```
Nunca incrustes valores hexadecimales fijos dentro de los nodos SVG cuando exista un token CSS equivalente.

### C. Accesibilidad Daltónica (`<pattern>` + Formas Geométricas)
- Define un `<defs>` reutilizable con patrones diagonales (`<pattern id="hatch-diag" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">`) para distinguir estimaciones (`2026e`), brazo B en embudos (`FIG. 12C`), porciones estimadas en Waffle (`FIG. 08A`) y estados en barras apiladas (`FIG. 12A`, `FIG. 13A`).
- En gráficos de dispersión (`FIG. 09`), nunca diferencies series solo por color: asigna siempre forma distinta (`circle`, `rect`, `polygon` triángulo, rombo y pentágono).

### D. Tooltip Global Accesible + Región Viva + Tabla Desplegable
- Cada elemento interactivo SVG soporta `pointerenter`/`pointermove`/`pointerleave` y `focus`/`blur` (`tabindex="0"` + `aria-label` con etiqueta, cifra y unidad), posicionando `<div role="tooltip" id="tt">` dentro de los límites del viewport (sin salirse por derecha o abajo).
- Anuncia cambios de filtro, ordenación o modo en `<div id="liveRegion" aria-live="polite" class="sr-only">`.
- Bajo **CADA** figura, incluye:
  1. Pie editorial: `<span class="fig-caption-code">FIG. XX</span>` + título conciso + `Fuente: ...`.
  2. Botón accesible `<button aria-expanded="false" aria-controls="tbl-figXX">Ver tabla de datos ↓</button>` que despliega una `<table>` HTML real con `<thead>`, `<tbody>`, `<tfoot>` (cuando aplique) y columnas numéricas alineadas a la derecha con `.num`.
