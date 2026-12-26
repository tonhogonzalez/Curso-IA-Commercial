# Plantilla Universal de Brief y Datos — Sistema Editorial «Folio»

> **Cómo usar esta plantilla:** Duplica este archivo para cada proyecto nuevo, rellena las secciones que apliquen a tu caso (borra las que no necesites) y pégalo —o adjúntalo con `/archivo` o `#file:`— junto al prompt elegido de **Microsoft 365 Copilot** o **VS Code + GitHub Copilot**.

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

## 2. Dirección Estética «Folio» (5 Temas WCAG 2.2 AA)

Marca con `[x]` el **tema por defecto al abrir** (los 5 permanecerán disponibles en el *Panel de Temas*):

* [ ] **`newsprint`** (`#f0eadb` / `#1a1714`) — Prensa económica, informes de dirección y finanzas corporativas.
* [ ] **`lavender`** (`#e8e6ef` / `#6c50f6`) — Producto digital, analítica SaaS y tecnología.
* [ ] **`night`** (`#121318` / `#f2b84b`) — Salas de control operativo y uso prolongado en modo oscuro.
* [ ] **`swiss`** (`#f3f1ec` / `#d7141a` + `#1e4fd6`) — Máximo contraste editorial y presentaciones ejecutivas.
* [ ] **`forest`** (`#eae6d6` / `#24432e`) — Sostenibilidad, ESG, estrategia corporativa y operaciones.

* **Densidad por defecto de tablas:** `[Cómodo (42px) | Compacto (32px)]` *(con botón para alternar ambas)*
* **Restricciones de marca adicionales (opcional):** `[Ej.: Usar "Dirección de Operaciones" en el masthead; evitar jerga en inglés; importes siempre en miles de euros €k]`

---

## 3. Arquitectura de Capítulos / Secciones (`01`–`05`)

Define entre **3 y 5 capítulos** navegables desde el paginador superior y con las teclas `J`/`K`:

| Cap. | Nombre corto (Masthead) | Pregunta que responde | Visualización principal (`FIG. XX`) | Interacción clave |
| :-: | :--- | :--- | :--- | :--- |
| **`01`** | `[Ej.: Resumen Ejecutivo]` | `[Estado global vs. objetivo]` | `[Ej.: Matriz de Unidades SVG + 4 KPIs]` | `[Filtros por región / estado + clic cross-filter]` |
| **`02`** | `[Ej.: Evolución Temporal]` | `[Tendencia mensual vs. presupuesto]` | `[Ej.: Línea ECharts + markLine objetivo + dataZoom]` | `[Zoom temporal recalcula KPIs]` |
| **`03`** | `[Ej.: Comparativa y Brechas]` | `[Dónde se concentra el desvío]` | `[Ej.: Dumbbell SVG + Heatmap con slider umbral]` | `[Slider de umbral + clic en celda]` |
| **`04`** | `[Ej.: Simulador Multivariable]` | `[Qué pasa si movemos palancas]` | `[Ej.: Waterfall ECharts Base vs. Simulado]` | `[5–6 sliders acoplados + 3 presets]` |
| **`05`** | `[Ej.: Detalle y Acciones]` | `[Qué registros requieren acción hoy]` | `[Ej.: Tabla ordenable con sparklines inline]` | `[Buscador + Descargar CSV ↓ + Drawer detalle]` |

---

## 3.5 Selector de Visualizaciones por Tipo de Dato (8 Arquetipos Folio)

Marca con `[x]` las visualizaciones que quieres incluir en tu proyecto (o deja todas sin marcar para que el agente elija automáticamente según tus datos del bloque 8). **Todas incluyen pie `FIG. XX`, `Fuente:`, botón `Ver tabla de datos ↓` y compatibilidad 100 % con los 5 temas WCAG 2.2 AA y modo sin conexión/CSP:**

| Selección | Arquetipo Editorial Folio | Tipo de Dato / Pregunta | Columnas que necesita tu CSV / JSON |
| :-: | :--- | :--- | :--- |
| `[ ]` | **`FIG. 01` · Matriz de Unidades SVG** | Composición discreta de un universo (cada cuadrado = 1 unidad o bloque fijo). | `id`, `categoria_1` (ej. región), `categoria_2` (ej. estado), `valor` |
| `[ ]` | **`FIG. 02` · Gráfico Dumbbell SVG** | Comparativa Antes vs. Después o brecha entre Objetivo y Real. | `entidad/area`, `valor_inicial` (o `objetivo`), `valor_actual` |
| `[ ]` | **`FIG. 03` · Línea Temporal + Hitos Clicables** | Evolución en el tiempo frente a objetivo y explicación de eventos clave. | `periodo/fecha`, `metrica_real`, `objetivo` + lista corta `hitos[]` (`fecha`, `titulo`, `nota`) |
| `[ ]` | **`FIG. 04` · Mapa de Calor (Heatmap) + Slider** | Distribución 2D o intensidad entre dos dimensiones con umbral dinámico. | `fila` (ej. área), `columna` (ej. trimestre/región), `valor_pct` o `indice` |
| `[ ]` | **`FIG. 05` · Scatter Multi-Forma + Regresión OLS** | Correlación y tendencia estadística ($R^2$) entre dos variables continuas. | `etiqueta`, `categoria` (máx. 4 para formas accesibles), `variable_x`, `variable_y` |
| `[ ]` | **`FIG. 06` · Waffle 10×10 + Likert Divergente** | Proporciones exactas, encuestas de satisfacción o grados de acuerdo. | `segmento`, `pct_confirmado`, `pct_estimado` y/o 5 niveles Likert (`muy_desacuerdo`..`muy_acuerdo`) |
| `[ ]` | **`FIG. 07` · Gráfico Waterfall (Cascada)** | Puente de valor o descomposición de variaciones (Base → +/- factores → Neto). | `paso`, `tipo` (`base`, `positivo`, `negativo`, `total`), `importe` (y opcional `escenario`) |
| `[ ]` | **`FIG. 08` · Tabla Editorial + Medidores + Sparklines + CSV** | Ranking multivariable, auditoría registro a registro y exportación filtrada. | `id`, `nombre`, `region/categoria`, `valor`, `objetivo`, `estado`, `serie_historica` |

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
  5. **Variables 5–6 (Toggles ON/OFF):** `[Regla operativa 1]`, `[Regla operativa 2]`

* **Contextual AI Insight Drawer:** `[Sí / No]`
  * *3 consultas rápidas que deben ejecutar acciones reales sobre el dashboard:*
    1. `"[Ej.: Simula caída de demanda del 10 %]"`
    2. `"[Ej.: Filtra solo unidades por debajo del objetivo]"`
    3. `"[Ej.: Propón combinación de palancas para recuperar +2 pp de margen]"`

---

## 6. Inventario de Capturas de Figma *(opcional — rellenar si partes de diseño visual)*

| Archivo adjunto (`PNG 2x`) | Qué muestra | Qué conservar exactamente | Qué elevar / hacer interactivo |
| :--- | :--- | :--- | :--- |
| `01_vista_completa.png` | `[Vista global]` | `[Proporciones, jerarquía y paleta]` | `[Añadir 5 temas Folio y navegación J/K]` |
| `02_zoom_header_kpis.png` | `[Cabecera y KPIs]` | `[Pesos tipográficos y alineación]` | `[Sparklines SVG + recálculo en vivo]` |
| `03_zoom_grafico_tabla.png` | `[Gráfico y tabla]` | `[Columnas y densidad]` | `[ECharts + Ver tabla de datos ↓ + CSV]` |

---

## 7. Gobernanza y Privacidad de Datos

* **¿Este archivo `.html` se compartirá fuera del tenant interno?** `[Sí / No]`
* **Regla de anonimización:** `[Si es "Sí", sustituir nombres reales de clientes/empleados por alias realistas manteniendo intactas las proporciones matemáticas]`
* **Entorno de visualización principal:** `[Copilot Pages Preview / Edge local / Sala sin Wi-Fi → exigir fallback SVG nativo sin CDN]`

---

## 8. Bloque de Datos del Proyecto (Pega Aquí tu CSV o JSON)

Sustituye el ejemplo neutro de formato por tus propios datos reales o por el JSON limpio generado con el **Agente Analyst** en Microsoft 365 Copilot:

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
