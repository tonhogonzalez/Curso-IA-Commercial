# Kit Universal «Folio Completo» — Guía Rápida (Inicio en 30 Segundos)

> **La idea clave:** No necesitas saber CSS ni explicar reglas de diseño a la IA. Este kit incluye la plantilla viva **`folio-plantilla-maestra.html`** (**7 temas WCAG 2.2 AA**, **14 capítulos / 21 visualizaciones y patrones interactivos 100 % SVG nativo sin CDN**, tecla **`G`**, scrollytelling, simulador P10–P90 + evaluador de reglas, scoring `Δ Rank`, higiene/enriquecimiento por cuota, playbooks `{{tokens}}`, cumplimiento `4×4`, acciones en lote y **AI Copilot Drawer** con redactor citado `[1][2][3]`) junto a la **fábrica multi-agente para VS Code local** y el **Agente Declarativo para Microsoft Copilot 365**.

---

## 1. Inicio en 30 Segundos y Comprobación en 10 Segundos

### Checklist de Configuración — VS Code Local (Recomendado)
1. **Prerrequisitos:** VS Code actualizado + extensiones **GitHub Copilot** y **GitHub Copilot Chat** (sesión iniciada) + **Node.js ≥ 18** (`node -v`).
2. **Descomprime `Kit_Folio_Universal_VSCode_M365.zip` en la raíz exacta de tu carpeta de proyecto** (`mi-proyecto/.github/` y `mi-proyecto/.vscode/settings.json` — **nunca** dentro de una subcarpeta doble `mi-proyecto/Kit_Folio_.../.github/`).
   - *Instalación global opcional (todos tus proyectos):* copia `.github/agents/*.agent.md` a `~/.copilot/agents/` (`C:\Users\<usuario>\.copilot\agents\`) y `.github/skills/*` a `~/.copilot/skills/`.
3. **Comprobación en 10 segundos:**
   - Abre Copilot Chat (`Ctrl+Alt+I`) → selector de agentes (abajo izquierda): deben aparecer `folio-orchestrator`, `folio-data-architect`, `folio-ui-builder` y `folio-critic`.
   - Escribe `/` → deben salir `/folio-multiagent-run`, `/build-folio-from-data`, `/figma-to-folio`, `/visual-audit-folio` y `/folio-share-pack`.
   - Ejecuta `node scripts/verify-folio.mjs folio-plantilla-maestra.html` → debe devolver **`11 PASS | 0 FAIL`**.
   - *Si no aparecen:* verifica que `.github/` está en la raíz exacta, ejecuta `Ctrl+Shift+P` → `Developer: Reload Window` y revisa `chat.agent.enabled` / `chat.promptFiles` en `Ctrl+,`.

### Checklist de Configuración — Microsoft Copilot 365 (2 opciones)
- **Opción A (Agent Builder):** `Crear agente` → `Configurar` → pega Nombre (`26/30`), Descripción (`466/1.000`) e Instrucciones (`6.445/8.000`) desde [`COPILOT_365_AGENTE_Y_PROMPTS.md`](COPILOT_365_AGENTE_Y_PROMPTS.md), activa **Code Interpreter (`ON`)**, deja **Web Search (`OFF`)**, pulsa **Crear** y úsalo con **Think Deeper**.
- **Opción B (Sin Agent Builder):** pega las *Instrucciones personalizadas* de la Sección 1.6 en `Copilot Chat → ... → Configuración del chat → Personalización`, o adjunta directamente `folio-plantilla-maestra.html` + Prompt 1.

*(Detalle completo de ajustes JSON, instalación global y solución de problemas en [`GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md`](GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md)).*

---

## 2. Elige tu Ruta de Trabajo

### Ruta A · Rápida en VS Code o Copilot Chat (1 Prompt — 2 minutos)
Ideal para un prototipo ágil de 3 a 6 gráficos sin pasos intermedios:
- En **VS Code (Agent Mode)** escribe **`/build-folio-from-data`** (o adjunta `#file:folio-plantilla-maestra.html` y tus datos) y pega el prompt invocador de la Sección 3.
- Para revisar antes de compartir, ejecuta en el terminal de VS Code:
  ```bash
  node scripts/verify-folio.mjs mi-informe.html
  ```

### Ruta B · Pro Multi-Agente en VS Code Local (Recomendada para informes clave)
Ideal para proyectos complejos de 6 a 14 capítulos con **tolerancia 0 en sumas matemáticas** y auditoría independiente:
1. Abre Copilot Chat en VS Code y ejecuta **`/folio-multiagent-run`** (o selecciona **`folio-orchestrator`** en el selector de agente).
2. Sigue el flujo de **4 agentes especializados con botones de *Handoff* en 1 clic**:
   - `1. folio-orchestrator` (planifica capítulos/figuras) →
   - `2. folio-data-architect` (concilia datos y crea `folio-spec.json`) →
   - `3. folio-ui-builder` (maqueta el HTML 100 % SVG nativo y ejecuta `node scripts/verify-folio.mjs mi-informe.html`) →
   - `4. folio-critic` (**solo lectura**, audita sobre el Scorecard Anti-Slop 25 pts y devuelve fallos exactos).
3. Cierra con **`/folio-share-pack`** para revisar anonimización, vista impresión PDF y redactar el mensaje de envío.

> **Guía completa paso a paso (Handoffs, Subagentes, Sesiones Paralelas y Límites Reales):** lee [`GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md`](GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md).

### Ruta C · Microsoft Copilot 365 (Sin instalar VS Code)
Ideal para paneles rápidos de **3 a 6 figuras** directamente desde Excel/CSV en OneDrive o SharePoint:
1. Abre Copilot Chat (activa *Think Deeper*), adjunta `folio-plantilla-maestra.html` y tus datos (o usa el agente **`@Arquitecto Editorial Folio`** de [`COPILOT_365_AGENTE_Y_PROMPTS.md`](COPILOT_365_AGENTE_Y_PROMPTS.md)).
2. Pega el Prompt Invocador pidiendo entre **3 y 6 figuras** (pedir las 21 a la vez en M365 se trunca).
3. **Guarda el `.html` en tu disco** (M365 no renderiza apps HTML interactivas dentro del chat y los enlaces de Code Interpreter caducan) y ábrelo con doble clic en Edge/Chrome.

---

## 3. Prompt Invocador Universal (Copiar y Pegar en Ruta A o Ruta C)

````text
Usa el archivo adjunto `folio-plantilla-maestra.html` como plantilla visual y estructural EXACTA.
Mantén intactos:
- El estilo editorial «Folio Completo» (100 % SVG nativo responsivo sin dependencias externas/CDN, esquinas 0px–2px, líneas finas de 1px, pliegos con lomo central `.spread--spined`, cero tarjetas con sombras, sin emojis).
- La cabecera fija con doble folio, barra `.scroll-progress`, paginador con indicador `.pager-circle` (teclas J/K), retícula editorial de 12 columnas con tecla G (`.grid-overlay`), el Control Panel `<dialog id="themePanel">` con los 7 temas WCAG 2.2 AA (`lavender-press`, `newsprint`, `night-edition`, `gazette-mono`, `swiss-poster`, `forest-ochre`, `riso-pastel`) + botón Restablecer defecto, el colofón de 4 columnas y el panel AI Copilot Drawer (con Redactor IA y citas [1][2][3]).
- Los textos editoriales claros (titulares fluidos, entradillas, pies FIG. XX con Fuente y el botón «Ver tabla de datos ↓» bajo cada visualización).

Sustituye el contenido de ejemplo por mi proyecto y elige del catálogo de 14 capítulos / 21 figuras y patrones (`FIG. 01`–`FIG. 14B`) solo las visualizaciones que mejor encajen con mis datos, sin inventar cifras y asegurando que los totales de los KPIs cuadren exactamente con las tablas:

[PEGA AQUÍ TUS INSTRUCCIONES Y OBJETIVO DEL PROYECTO]

[PEGA AQUÍ TUS DATOS CSV / JSON / TABLA DE EXCEL]
````

---

## 4. Catálogo Completo (14 Capítulos · 21 Visualizaciones y Patrones SVG Nativos)

| Cap. | Figura | Visualización o Patrón «Folio Completo» (100 % SVG Nativo) | Ideal cuando tus datos son… |
| :-: | :--- | :--- | :--- |
| **01** | **`FIG. 01`** | **Unit Matrix** (4 agrupaciones + cross-highlight) | Cartera discreta de cuentas, proyectos o incidencias |
| **02** | **`FIG. 02A`** | **Stacked Bar 100 % Horizontal** (5 categorías) | Reparto porcentual global en una sola barra limpia |
| **02** | **`FIG. 02B`** | **Tabla Regional Ordenable** conectada a `FIG. 01` | Desglose por región/unidad con fila Total y resaltado cruzado |
| **03** | **`FIG. 03`** | **Dumbbell Animado** (Antes vs. Después) | Comparativa entre 2 periodos o Meta vs. Real ordenable |
| **04** | **`FIG. 04`** | **Barras KPI Verticales** (`-90deg` + `clip-path` + *rolling*) | Distribución en 3 estados (`Aumenta / Estable / Desciende`) filtrable |
| **05** | **`FIG. 05`** | **Línea Temporal Scroll-Scrubbed + Milestone Explorer** (+ `Periódico \| Acumulado`) | Evolución histórica periódica/acumulada con hitos clicables |
| **06** | **`FIG. 06`** | **Columnas Apiladas Scrollytelling Sticky** (`2026e` hatch + 3 pasos + `Absoluto \| %`) | Historia paso a paso ligada al scroll con año estimado rayado |
| **07** | **`FIG. 07`** | **Heatmap Full-Width `role="grid"`** (rampa 6 pasos + umbral + **`Fijar ventana óptima`** + Top-3) | Matriz 2D de intensidad/SLA con detección de ventana óptima |
| **08** | **`FIG. 08A`** | **Waffle 10×10 + Numeral Gigante Rotado** | Cuota o proporción visual con estimación en trama diagonal |
| **08** | **`FIG. 08B`** | **Likert Divergente + Tira de Evidencia 3 cols** | Encuestas de acuerdo/sentimiento + 3 hallazgos ejecutivos |
| **09** | **`FIG. 09`** | **Scatter Multi-Forma (5 formas) + Regresión OLS en vivo + slider `Min Score`** | Correlación entre 2 métricas con pendiente y $R^2$ dinámicos |
| **10** | **`FIG. 10A`** | **Simulador Multivariable (P10–P90) + Evaluador de Reglas y Riesgo `0–100`** | Escenarios «qué pasa si…» + validación contra 7 reglas (`PASA / ALERTA / BLOQUEO`) |
| **10** | **`FIG. 10B`** | **Waterfall (Cascada)** con 4 sliders de sensibilidad | Puente de valor Base → adiciones/deducciones → Neto |
| **11** | **`FIG. 11A`** | **Mix de Proyección 3 Barras** (`Expandir / Mantener / Reducir`) | Resumen compacto de decisiones futuras sobre la cartera |
| **11** | **`FIG. 11B`** | **Índice Operativo CSV** (+ **Vistas/Facetas `⌘F`**, **`<tfoot>` sticky + Barra en lote**, **Triaje inline con `Deshacer`**, **Redactor IA con `[1][2][3]`** y Drawer de Aprobación) | Ranking operativo accionable en 1 clic, en lote y exportable en CSV UTF-8 BOM |
| **12** | **`FIG. 12A`** | **Scoring Ponderado + `Δ Rank` + Tiers (`A/B/C/D`)** | Priorización multicriterio con 4 sliders de peso y re-ranking en vivo |
| **12** | **`FIG. 12B`** | **Combinado Doble Eje** (`Desglosado \| Total`) | Barras apiladas de volumen (eje izq.) + línea de ratio/margen `%` (eje der.) |
| **12** | **`FIG. 12C`** | **Embudo Comparativo A vs. B + Guardrail Estadístico** | Conversión por fases A/B con aviso automático de potencia muestral (95 %) |
| **13** | **`FIG. 13A`** | **Higiene de Datos 100 % + Matriz de Solapamiento `3×3`** | Calidad del dato, fusión de duplicados con `Deshacer` y cruce entre listas |
| **13** | **`FIG. 13B`** | **Grid de Enriquecimiento por Celdas y Cola de Cuota** | Cobertura por columna, selección de celdas vacías y consumo controlado de créditos |
| **14** | **`FIG. 14A`** | **Playbook Multi-Paso + `{{merge_tokens}}` + Vista Previa Viva** | Secuencias operativas/comerciales con variantes `A \| B` y personalización en vivo |
| **14** | **`FIG. 14B`** | **Matriz de Cumplimiento `4×4` + Inspector de Registro** | Auditoría de controles por entorno con detalle técnico, `Copiar` y `Re-verificar` |

---

## 5. Los 7 Temas Editoriales (WCAG 2.2 AA) y Atajos Clave

- **7 temas en `<dialog id="themePanel">` (+ `Restablecer defecto` y `localStorage('folio.theme.v1')`):** `lavender-press` *(defecto)*, `newsprint`, `night-edition` *(dark)*, `gazette-mono`, `swiss-poster`, `forest-ochre` y `riso-pastel` con rampa de 6 pasos (`--ramp-100..600`).
- **Atajos de teclado:** **`J`/`K`** (capítulos `01`–`14`), **`G`** (retícula 12 columnas `.grid-overlay`), **`⌘F`/`/`** (buscador índice), **`T`** (Control Panel de temas), **`Esc`** (cerrar diálogos/limpiar selección en lote) y **flechas (`← → ↑ ↓`)** en gráficos.

---

## 6. Estructura Completa del Kit Descargable

```text
kit-folio-universal/
├── folio-plantilla-maestra.html                 ← Demo viva completa (14 caps · 21 figuras/patrones · 7 temas)
├── README_USO_RAPIDO.md                         ← Esta guía rápida (3 rutas + comando QA)
├── GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md         ← Guía exhaustiva: Multi-Agente VS Code, compartición y límites reales
├── PROJECT_BRIEF_Y_DATOS_TEMPLATE.md            ← Plantilla opcional de brief, datos y salidas (compatible con folio-spec.json)
├── COPILOT_365_AGENTE_Y_PROMPTS.md              ← Agente Declarativo M365 + 6 Prompts Universales + límites M365
└── vscode-starter/                              ← Copia el contenido a la raíz de tu proyecto en VS Code local
    ├── DESIGN.md                                ← Contrato visual v3 (14 caps · 21 figuras · 7 temas)
    ├── tokens.css                               ← 7 temas WCAG 2.2 AA + rampas + primitivas operativas
    ├── .vscode/settings.json                    ← Activa agentes, skills, prompts, handoffs y subagentes
    ├── scripts/verify-folio.mjs                 ← Validador QA local en 1 segundo (Node ESM, cero npm)
    └── .github/
        ├── copilot-instructions.md              ← Reglas globales siempre activas
        ├── instructions/folio-ui.instructions.md
        ├── agents/                              ← 4 especialistas: orchestrator, data-architect, ui-builder, critic
        ├── skills/                              ← 4 skills: design-system, svg-charts, data-reconciliation, qa-and-export
        └── prompts/                             ← 5 slash commands: multiagent-run, build-from-data, figma, audit, share-pack
```

> **Recordatorio de privacidad:** En una demo HTML autocontenida los datos viajan dentro del propio archivo. Ejecuta **`/folio-share-pack`** (o anonimiza nombres reales y cifras confidenciales) antes de compartir el `.html` fuera de tu equipo.
