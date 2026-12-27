# Plantilla Universal de Brief y Datos — Sistema Editorial «Folio Completo»

> **Cómo usar esta plantilla:** Duplica este archivo para cada proyecto nuevo, rellena las secciones que apliquen a tu caso (borra las que no necesites) y pégalo —o adjúntalo con `/archivo` o `#file:`— junto al comando **`/folio-multiagent-run`** / **`/build-folio-from-data`** en **VS Code local** o junto al prompt elegido de **Microsoft 365 Copilot**.

---

## 1. Identidad del Proyecto y Objetivo Ejecutivo

* **Nombre del proyecto / panel:** `[Ej.: Torre de Control Comercial Iberia Q3 2026]`
* **Organización o unidad interna:** `[Ej.: Dirección Comercial y Operaciones]`
* **Audiencia principal:** `[Ej.: Comité de Dirección, CFO, Directores Regionales]`
* **Pregunta crítica que debe responder en los primeros 5 segundos (Above the Fold):**
  > `[Ej.: ¿Qué regiones y líneas de producto están desviadas respecto al objetivo trimestral de margen y qué palanca comercial corrige la brecha antes del cierre?]`
* **Decisiones concretas que el usuario tomará con esta herramienta:**
  1. `[Decisión 1 — ej.: Priorizar campañas en las 3 cuentas con mayor desviación]`
  2. `[Decisión 2 — ej.: Simular el impacto en margen al ajustar descuentos o mezcla de canal]`
  3. `[Decisión 3 — ej.: Exportar el listado filtrado de acciones pendientes para el comité semanal]`

---

## 2. Dirección Estética «Folio Completo» (7 Temas WCAG 2.2 AA)

Marca con `[x]` el **tema por defecto al abrir** (los 7 permanecerán disponibles en el Control Panel `<dialog id="themePanel">` con rampa de 6 pasos `--ramp-100..600`, botón `Restablecer defecto` y persistencia en `localStorage('folio.theme.v1')`):

* [ ] **`lavender-press`** *(Defecto)* (`#e8e6ef` / `#121116` · banda `#6c50f6`) — Editorial contemporáneo, producto digital y dirección.
* [ ] **`newsprint`** (`#f0eadb` / `#1a1714` · banda `#1a1714`) — Prensa económica, informes de dirección y finanzas corporativas.
* [ ] **`night-edition`** *(Dark)* (`#121318` / `#eceaf2` · banda `#f2b84b`) — Salas de control operativo y uso prolongado en modo oscuro.
* [ ] **`gazette-mono`** (`#ffffff` / `#0a0a0a` · banda `#0a0a0a`) — Monocromo editorial puro de máximo rigor e impresión.
* [ ] **`swiss-poster`** (`#f3f1ec` / `#111111` · banda `#d7141a`) — Cartel suizo de alto contraste y presentaciones ejecutivas.
* [ ] **`forest-ochre`** (`#eae6d6` / `#18201a` · banda `#24432e`) — Sostenibilidad, ESG, estrategia corporativa y operaciones.
* [ ] **`riso-pastel`** (`#f7f2e8` / `#22203a` · banda `#d6246e`) — Risografía editorial vibrante, innovación y estudios de mercado.

* **Densidad por defecto de tablas:** `[Cómodo (40px) | Compacto (30px)]` *(con botón para alternar ambas)*
* **Chrome editorial obligatorio:** cabecera fija (`header.band`, 40px) con doble folio (`002/003`..`106/107`), `.scroll-progress`, `.pager-circle` (`01`–`14`) / `.pager-mobile`, pliegos `.spread--spined` (lomo central 50 % `>= 1024px`), retícula de 12 columnas activable con tecla **`G`** (`.grid-overlay`), atajo **`⌘F`/`/`** para buscador y `footer.colophon` de 4 columnas + `Volver arriba ↑`.
* **Restricciones de marca adicionales (opcional):** `[Ej.: Usar "Dirección de Operaciones" en el masthead; evitar jerga en inglés; importes siempre en miles de euros €k]`

---

## 3. Arquitectura de Capítulos / Secciones (`01`–`14`)

Define los capítulos que necesite tu proyecto (hasta **14 capítulos** en `.spread` / `.spread--spined`), navegables desde el paginador superior (`01`–`14`) y con las teclas `J`/`K`:

| Cap. | Nombre corto (Masthead) | Pregunta que responde | Visualización principal (`FIG. XX`, 100 % SVG nativo) | Interacción clave |
| :-: | :--- | :--- | :--- | :--- |
| **`01`** | `[Ej.: Resumen Ejecutivo]` | `[Estado global vs. objetivo]` | `[Ej.: FIG. 01 Unit Matrix + 4 KPIs]` | `[4 agrupaciones + clic cross-filter + cross-highlight]` |
| **`02`** | `[Ej.: Reparto y Brechas]` | `[Cuánto aporta cada región y qué avanza]` | `[Ej.: FIG. 02A/B Stacked + Tabla Regional · FIG. 03 Dumbbell]` | `[Hover/focus resalta FIG. 01 + orden 3 vías]` |
| **`03`** | `[Ej.: Historia y Calor]` | `[Cómo evolucionamos y dónde está la ventana óptima]` | `[Ej.: FIG. 05 Timeline Periódico/Acum. · FIG. 07 Heatmap Top-3]` | `[Toggle acumulado + Fijar ventana óptima]` |
| **`04`** | `[Ej.: Simulación y Scoring]` | `[Qué escenario gana y qué cuentas priorizar]` | `[Ej.: FIG. 10A/B P10–P90 + Riesgo 0–100 · FIG. 12A/B/C Scoring/Doble Eje/A-B]` | `[Sliders + Evaluador 7 reglas + Δ Rank]` |
| **`05`** | `[Ej.: Operaciones y Control]` | `[Qué aprobar, enriquecer, comunicar y auditar]` | `[Ej.: FIG. 11B Índice + FIG. 13A/B Higiene/Cuota + FIG. 14A/B Playbook/4×4]` | `[Vistas/Facetas ⌘F + Lotes + Triaje + {{tokens}}]` |

---

## 3.5 Selector de Visualizaciones y Patrones (14 Capítulos · 21 Figuras y Patrones «Folio Completo», 100 % SVG Nativo)

Marca con `[x]` los módulos que quieres incluir en tu proyecto (o deja todos sin marcar para que el agente elija automáticamente según tus datos del bloque 8). **Todos son 100 % SVG nativo responsivo sin CDN, incluyen pie `FIG. XX`, `Fuente:`, `Ver tabla de datos ↓` y compatibilidad total con los 7 temas WCAG 2.2 AA:**

| Selección | Figura / Patrón «Folio Completo» (100 % SVG Nativo) | Tipo de Dato / Pregunta | Columnas o entradas necesarias |
| :-: | :--- | :--- | :--- |
| `[ ]` | **`FIG. 01` · Unit Matrix SVG** | Composición discreta de un universo (4 agrupaciones + cross-highlight). | `id`, `region`, `nivel`, `segmento`, `valor` |
| `[ ]` | **`FIG. 02A` · Stacked Bar 100 % Horizontal** | Reparto porcentual global en 5 categorías. | `categoria`, `valor`, `pct` |
| `[ ]` | **`FIG. 02B` · Tabla Regional Ordenable** | Desglose por región con fila `Total` y cross-highlight hacia `FIG. 01`. | `region`, `unidades`, `facturacion`, `participacion_pct` |
| `[ ]` | **`FIG. 03` · Dumbbell Animado** | Comparativa Antes vs. Después (o Meta vs. Real) ordenable en 3 vías. | `entidad/area`, `valor_2024`, `valor_2026` |
| `[ ]` | **`FIG. 04` · Barras KPI Verticales (`-90deg` + `clip-path`)** | Distribución en 3 direcciones (`Aumenta / Estable / Desciende`) con *rolling*. | `region`, `pct_aumenta`, `pct_estable`, `pct_desciende` |
| `[ ]` | **`FIG. 05` · Línea Temporal Scroll-Scrubbed + Milestone Explorer** | Evolución temporal (`Periódico \| Acumulado`) + hitos clicables en eje X. | `periodo`, `metrica`, `hitos[]` (`fecha`, `titulo`, `nota`) |
| `[ ]` | **`FIG. 06` · Columnas Apiladas Scrollytelling Sticky** | 8 periodos (`2026e` hatch diagonal), 3 pasos scroll/clic y `Absoluto \| %`. | `periodo`, `es_estimado`, `serie_1..serie_4` |
| `[ ]` | **`FIG. 07` · Heatmap Full-Width `role="grid"`** | Matriz 2D ordenable (rampa 6 pasos, umbral, **`Fijar ventana óptima`** + Top-3). | `fila`, `col_1..col_5`, `valor_pct` |
| `[ ]` | **`FIG. 08A` · Waffle 10×10 + Numeral Gigante Rotado** | Proporción visual (sólido / trama `<pattern>` diagonal / contorno) por segmento. | `segmento`, `pct_solido`, `pct_estimado`, `pct_resto` |
| `[ ]` | **`FIG. 08B` · Likert Divergente + Tira de Evidencia 3 cols** | Encuestas de acuerdo en 5 niveles ordenables + 3 hallazgos ejecutivos. | `afirmacion`, `muy_desacuerdo..muy_acuerdo`, `evidencia[3]` |
| `[ ]` | **`FIG. 09` · Scatter Multi-Forma + Regresión OLS en vivo** | Correlación y $R^2$ (5 formas `● ■ ▲ ◆ ⬟`, callouts OLS/`R²`, slider `Min Score`). | `etiqueta`, `categoria` (hasta 5), `score_x`, `metrica_y` |
| `[ ]` | **`FIG. 10A` · Simulador Multivariable (P10–P90) + Evaluador de Reglas y Riesgo `0–100`** | Escenarios con 6 sliders + evaluación de 7 reglas (`PASA/ALERTA/BLOQUEO`) y `.risk-gauge`. | `base_model`, `palancas[6]`, `reglas[7]` |
| `[ ]` | **`FIG. 10B` · Waterfall (Cascada) con 4 sliders** | Puente Base → adiciones/deducciones → Neto con sensibilidad (`-€120k`). | `paso`, `tipo` (`base/pos/neg/total`), `importe` |
| `[ ]` | **`FIG. 11A` · Mix de Proyección 3 Barras** | Resumen compacto `Expandir / Mantener / Reducir` sobre la cartera. | `accion`, `conteo`, `pct` |
| `[ ]` | **`FIG. 11B` · Índice Operativo CSV + Vistas/Facetas + Bulk + Triaje + Redactor IA** | Ranking accionable (`⌘F`, vistas guardadas, facetas, `<tfoot>` sticky, `.bulk-bar`, triaje inline con `Deshacer`, Drawer Aprobación y Redactor con grounding `[1][2][3]`). | `id`, `nombre`, `region`, `segmento`, `valor`, `margen`, `estado`, `tendencia_6m` |
| `[ ]` | **`FIG. 12A` · Scoring Ponderado + `Δ Rank` + Tiers (`A/B/C/D`)** | Priorización multicriterio con 4 presets/sliders normalizados y re-ranking vivo. | `id`, `criterio_1..criterio_4`, `rank_base` |
| `[ ]` | **`FIG. 12B` · Combinado Doble Eje (`Desglosado \| Total`)** | Barras apiladas de volumen (`Core` + `Expansión`) + línea de ratio/margen `%`. | `periodo`, `vol_core`, `vol_expansion`, `ratio_pct` |
| `[ ]` | **`FIG. 12C` · Embudo Comparativo A vs. B + Guardrail Estadístico** | Conversión por fases A vs B (`Volumen \| %`) y aviso de potencia al 95 % (`n ≥ 380`). | `fase`, `brazo_a`, `brazo_b`, `n_muestra` |
| `[ ]` | **`FIG. 13A` · Higiene 100 % + Matriz de Solapamiento `3×3`** | Calidad de registros, `Fusionar duplicados` con `Deshacer` y solapamiento entre listas. | `estado_higiene`, `listas[3]`, `matriz_solapamiento` |
| `[ ]` | **`FIG. 13B` · Grid de Enriquecimiento por Celdas y Cola de Cuota** | Cobertura por columna, selección de celdas vacías y consumo de cuota en créditos. | `id`, `col_1..col_4`, `coste_creditos`, `cuota_total` |
| `[ ]` | **`FIG. 14A` · Playbook Multi-Paso + `{{merge_tokens}}` + Vista Previa Viva** | Secuencia con rail vertical, esperas (`+2 d`), variantes `A \| B` y tokens vivos. | `pasos[]`, `variante_a`, `variante_b`, `tokens[]` |
| `[ ]` | **`FIG. 14B` · Matriz de Cumplimiento `4×4` + Inspector de Registro** | Controles técnicos/normativos por entorno con Inspector, `Copiar` y `Re-verificar`. | `control`, `entorno`, `estado`, `tipo`, `clave`, `valor` |

---

## 4. Banda de KPIs Principales (Máximo 4 Indicadores)

| # | Nombre del KPI (Micro-etiqueta) | Fórmula o fuente de cálculo | Formato exacto | Delta comparativo |
| :-: | :--- | :--- | :--- | :--- |
| **1** | `[Ej.: INGRESOS NETOS Q3]` | `[Suma de columna ingresos_k]` | `[€0.00M / 2 decimales]` | `[vs. Presupuesto (%)]` |
| **2** | `[Ej.: MARGEN OPERATIVO]` | `[margen_k / ingresos_k × 100]` | `[0.0% / 1 decimal]` | `[en puntos porcentuales pp]` |
| **3** | `[Ej.: CUMPLIMIENTO OBJETIVO]` | `[unidades_en_objetivo / total]` | `[0.0% / 1 decimal]` | `[vs. Trimestre anterior]` |
| **4** | `[Ej.: PROYECTOS EN RIESGO]` | `[Conteo estado == "En riesgo"]` | `[Entero tabular]` | `[variación absoluta]` |

---

## 5. Variables Interactivas / Panel Multivariable *(opcional — rellenar si hay simulador)*

* **Presets ejecutivos de 1 clic (3 escenarios):**
  1. `Base:` `[Ej.: Parámetros actuales del presupuesto aprobado]`
  2. `Escenario A (Estrés / Conservador):` `[Ej.: Demanda -8 %, Costes +5 %, Descuento máx. 4 %]`
  3. `Escenario B (Expansión / Optimista):` `[Ej.: Demanda +10 %, Mezcla canal directo 65 %, Productividad +6 %]`

* **Palancas de control acopladas a `AppState`:**
  1. **Variable 1 (Slider):** `[Nombre] · Rango: [mín a máx] · Paso: [paso] · Impacto en fórmula: [explicación]`
  2. **Variable 2 (Slider):** `[Nombre] · Rango: [mín a máx] · Paso: [paso] · Impacto en fórmula: [explicación]`
  3. **Variable 3 (Slider):** `[Nombre] · Rango: [mín a máx] · Paso: [paso] · Impacto en fórmula: [explicación]`
  4. **Variable 4 (Selector segmentado):** `[Opciones: A | B | C]`
  5. **Variables 5–6 (Toggles ON/OFF + Evaluador de Reglas):** `[Regla operativa 1]`, `[Regla operativa 2]`, `[Umbral de riesgo 0–100]`

* **AI Copilot Drawer + Redactor IA Contextual:** `[Sí / No]`
  * *3 consultas rápidas que deben ejecutar acciones reales sobre el dashboard:*
    1. `"[Ej.: Simula caída de demanda del 10 %]"`
    2. `"[Ej.: Filtra solo unidades por debajo del objetivo y abre acciones en lote]"`
    3. `"[Ej.: Redacta resumen Ejecutivo con citas [1][2][3] para la cuenta líder]"`

---

## 6. Inventario de Capturas de Figma *(opcional — rellenar si partes de diseño visual)*

| Archivo adjunto (`PNG 2x`) | Qué muestra | Qué conservar exactamente | Qué elevar / hacer interactivo |
| :--- | :--- | :--- | :--- |
| `01_vista_completa.png` | `[Vista global]` | `[Proporciones, jerarquía y paleta]` | `[Añadir 7 temas Folio, tecla G y navegación J/K]` |
| `02_zoom_header_kpis.png` | `[Cabecera y KPIs]` | `[Pesos tipográficos y alineación]` | `[Sparklines SVG + recálculo en vivo]` |
| `03_zoom_grafico_tabla.png` | `[Gráfico y tabla]` | `[Columnas y densidad]` | `[100 % SVG nativo + Vistas/Facetas + Bulk + CSV]` |

---

## 7. Flujo Multi-Agente (`folio-spec.json`), Salida y Compartición

* **Modo de ejecución en VS Code local:**
  * `[ ]` **Flujo Multi-Agente (`/folio-multiagent-run`)**: `folio-data-architect` generará primero **`folio-spec.json`** con todos los totales conciliados (tolerancia 0) para tu revisión antes de que `folio-ui-builder` maquete el HTML y `folio-critic` lo audite.
  * `[ ]` **Ruta Rápida (`/build-folio-from-data` o M365 Copilot)**: generación directa en un turno (recomendado ≤ 6 figuras en M365).
* **Archivo HTML destino:** `[Ej.: informe-direccion-q3.html]`
* **Validación QA local obligatoria:** `node scripts/verify-folio.mjs [archivo.html]` (exit code `0`, `0 FAIL`).
* **Formato y canal de compartición previstos:**
  * `[ ]` Archivo `.html` único autocontenido (OneDrive / SharePoint / Teams)
  * `[ ]` Archivo `.zip` (si el correo corporativo bloquea adjuntos `.html`)
  * `[ ]` Exportación a **PDF** (`Ctrl+P` con `@media print` en tema `newsprint` o `gazette-mono`)
* **Gobernanza y anonimización (ejecutar `/folio-share-pack` antes de enviar fuera):**
  * **¿Se compartirá fuera del equipo/tenant interno?** `[Sí / No]`
  * **Campos sensibles a anonimizar (incluyendo JSON interno, tooltips y CSV):** `[Ej.: nombres reales de clientes, empleados, NIF, correos → sustituir por alias manteniendo intactas las sumas]`

---

## 8. Bloque de Datos del Proyecto (Pega Aquí tu CSV o JSON)

Sustituye el ejemplo neutro de formato por tus propios datos reales o por el JSON limpio generado con el **Agente Analyst** en Microsoft 365 Copilot (si tienes `> 10.000` filas, pre-agrega primero antes de embeber en un HTML estático):

```csv
id,unidad,region,categoria,ingresos_k,objetivo_k,margen_pct,estado,tendencia_6m
OP-01,Norte Retail,Norte,Canal Directo,1420,1350,24.5,En objetivo,"1180,1240,1290,1340,1385,1420"
OP-02,Centro Empresas,Centro,B2B Corporativo,1860,1900,21.2,Seguimiento,"1720,1750,1790,1810,1835,1860"
OP-03,Levante Digital,Este,Ecommerce,980,900,28.4,Superado,"760,810,855,890,940,980"
OP-04,Sur Servicios,Sur,Canal Partners,740,850,16.8,En riesgo,"820,805,790,775,755,740"
OP-05,Noroeste Industria,Norte,B2B Corporativo,1250,1200,22.9,En objetivo,"1090,1120,1150,1185,1215,1250"
OP-06,Cataluña Enterprise,Este,Canal Directo,1650,1600,25.1,En objetivo,"1480,1510,1545,1580,1615,1650"
```

> **Chequeo rápido del ejemplo de formato (referencia aritmética exacta):** Suma de `ingresos_k` = `7.900` (`€7,90M`), Suma de `objetivo_k` = `7.800` (`€7,80M`, desvío `+1,28 %`), registros totales = `6` (`1 Superado`, `3 En objetivo`, `1 Seguimiento`, `1 En riesgo`). Al pegar tus datos, comprueba siempre que los totales cuadran exactamente.
