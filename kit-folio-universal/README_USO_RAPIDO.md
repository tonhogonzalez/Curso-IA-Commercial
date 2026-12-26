# Kit Universal «Folio» Anti-AI-Slop — Guía de Uso Rápido (2 Minutos)

> **Propósito:** Transformar tus **propias instrucciones, capturas de Figma y datos de negocio (Excel / CSV / JSON)** en una maqueta HTML interactiva, un panel multivariable o un dashboard ejecutivo con estética **Editorial *Print-First* «Folio»** (esquinas afiladas `0px–2px`, líneas *hairline* `1px`, cero *card soup*, tipografía `Geist` + `Geist Mono` con `tabular-nums`, 5 temas WCAG 2.2 AA, gráficos ECharts/SVG con `Ver tabla de datos ↓` y navegación `J`/`K`) — **100 % agnóstico de dominio** (comercial, operaciones, finanzas corporativas, producto, dirección o RR. HH.).

---

## 1. Qué contiene este Kit (`kit-folio-universal/`)

```text
kit-folio-universal/
├── README_USO_RAPIDO.md                       ← Estás aquí (arranque en 2 minutos)
├── PROJECT_BRIEF_Y_DATOS_TEMPLATE.md          ← Plantilla rellenable: pega aquí tu brief + datos
├── COPILOT_365_AGENTE_Y_PROMPTS.md            ← Agente Declarativo + 5 Prompts para Microsoft Copilot 365
└── vscode-starter/                            ← Copia esta carpeta a la raíz de cualquier proyecto en VS Code
    ├── DESIGN.md                              ← Contrato visual Folio (YAML + DO/DON'T + 5 temas WCAG AA)
    ├── tokens.css                             ← CSS listo para importar (5 temas + grid 12 cols + masthead)
    └── .github/
        ├── copilot-instructions.md            ← Reglas permanentes Anti-Slop para GitHub Copilot
        ├── instructions/
        │   └── folio-ui.instructions.md       ← Reglas por archivo HTML/CSS/JS
        ├── prompts/
        │   ├── build-folio-from-data.prompt.md  ← Prompt reutilizable: Brief + Datos → Maqueta Folio
        │   ├── figma-to-folio.prompt.md         ← Prompt reutilizable: Captura/MCP Figma → Sección Folio
        │   └── visual-audit-folio.prompt.md     ← Prompt reutilizable: 2.ª Pasada Scorecard 25 pts
        └── agents/
            └── folio-critic.agent.md          ← Agente auditor visual (solo lectura)
```

---

## 2. Arranca en 2 Minutos según tu Herramienta

### Ruta A · Microsoft 365 Copilot *(sin instalar nada · solo navegador)*

1. **Rellena tu brief (1 min):** Abre `PROJECT_BRIEF_Y_DATOS_TEMPLATE.md`, completa los bloques de tu proyecto (objetivo, capítulos `01`–`05`, tema Folio, KPIs y variables) y pega tus tablas CSV/JSON (si partes de un Excel complejo, limpia y verifica sumas antes con el **Agente Analyst** usando el paso previo del Prompt 4).
2. **Activa el agente o las reglas (30 s, solo la primera vez):** Abre `COPILOT_365_AGENTE_Y_PROMPTS.md` → copia el bloque del agente **«Arquitecto Editorial Folio»** en **Agent Builder** (*Crear agente → Configurar → Instrucciones*, verificado por debajo de 8.000 caracteres). Si tu empresa no permite crear agentes, pega la alternativa de **Custom Instructions** en *Configuración del chat → Personalización*.
3. **Genera tu maqueta v1 (30 s):** Selecciona modo **`Think Deeper`** (o Claude si está activo en tu tenant), adjunta tus capturas de Figma PNG `2x` si las tienes, y pega el **Prompt 1** (o Prompt 2/3/4 según el caso) sustituyendo `[PEGA AQUÍ TUS INSTRUCCIONES]` y `[PEGA AQUÍ TUS DATOS CSV/JSON]`.
4. **Previsualiza:** Pulsa **Editar en Pages → Vista previa** o guarda el bloque ` ```html ` como `index.html` y ábrelo en **Microsoft Edge**.

### Ruta B · VS Code + GitHub Copilot *(máximo control · multi-archivo · Figma MCP)*

1. **Copia la plantilla (20 s):** Crea una carpeta nueva para tu proyecto y copia dentro todo el contenido de `kit-folio-universal/vscode-starter/` (asegurándote de incluir la carpeta oculta `.github/`).
2. **Aporta tu contexto (1 min):** Copia `PROJECT_BRIEF_Y_DATOS_TEMPLATE.md` a la raíz de tu proyecto como `BRIEF_PROYECTO.md`, rellena tus instrucciones y datos reales, y deja tus capturas de Figma PNG `2x` en una subcarpeta `refs/` (o conecta el servidor Figma MCP si trabajas sobre el enlace vivo de Figma).
3. **Lanza el prompt en Agent Mode (40 s):** Abre el chat de GitHub Copilot en **Agent Mode**, selecciona un modelo frontera (Claude Sonnet/Opus o GPT-5) y ejecuta `/build-folio-from-data` (o `/figma-to-folio` si partes de diseño visual), adjuntando `#file:BRIEF_PROYECTO.md`, `#file:DESIGN.md` y `#file:tokens.css`.
4. **Abre en navegador:** Previsualiza el `index.html` generado a `1440×900` y `1280×800`, y prueba el cambio de los **5 temas WCAG AA**, los atajos `J`/`K`, los botones `Ver tabla de datos ↓` y la exportación CSV.

---

## 3. Paso Obligatorio: La 2.ª Pasada de Auditoría Visual (Scorecard 25 Puntos)

**Nunca entregues el primer render.** La diferencia entre una maqueta «aceptable» (`15/25`) y un artefacto listo para comité de dirección (`≥ 23/25`) está siempre en la segunda pasada:

1. Abre tu `index.html` en el navegador a `1440×900` y haz **2 capturas de pantalla reales** (por ejemplo: tema claro *Newsprint* y tema oscuro *Night Edition*, o una vista con tabla/drawer desplegado).
2. Sube esas capturas al mismo chat y ejecuta:
   * En **Microsoft 365 Copilot:** el **Prompt 5 (2.ª Pasada — Auditoría Visual Implacable)** de `COPILOT_365_AGENTE_Y_PROMPTS.md`.
   * En **VS Code + GitHub Copilot:** `/visual-audit-folio` o invoca al agente de solo lectura `@folio-critic`.
3. Aplica las cirugías detectadas **sin añadir nuevas cajas ni adornos**, y aprueba solo cuando alcances **≥ 22/25** con **0 fallos en criterios críticos `[C]`**: cero degradados violeta-azul, cero emojis, cero *card soup*, `tabular-nums` en todas las cifras, coherencia aritmética exacta y *cross-filtering* funcional.

---

## 4. Selector Rápido de los 5 Temas Editoriales «Folio» (WCAG 2.2 AA)

| Tema (`data-theme`) | Lienzo (`--paper`) | Tinta / Banda (`--ink` / `--band`) | Cuándo elegirlo por defecto |
| :--- | :--- | :--- | :--- |
| **`newsprint`** | `#f0eadb` | `#1a1714` / `#1a1714` | Informes de dirección, finanzas corporativas, prensa económica. |
| **`lavender`** | `#e8e6ef` | `#171520` / `#6c50f6` | Producto digital, SaaS, analítica tecnológica contemporánea. |
| **`night`** | `#121318` | `#f1f0ec` / `#f2b84b` | Centros de control operativo, monitorización prolongada en sala. |
| **`swiss`** | `#f3f1ec` | `#121212` / `#d7141a` (`#1e4fd6`) | Presentaciones ejecutivas de alto contraste y claridad editorial. |
| **`forest`** | `#eae6d6` | `#1b2a1f` / `#24432e` | Sostenibilidad, ESG, estrategia corporativa, patrimonio y operaciones. |

> **Consejo final de seguridad:** Antes de compartir un `.html` autocontenido fuera de tu organización, recuerda que el bloque de datos viaja incrustado en el `<script>`. Anonimiza nombres reales de clientes, empleados o importes confidenciales antes de exportarlo.
