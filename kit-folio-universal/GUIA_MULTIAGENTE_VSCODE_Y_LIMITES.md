# Guía Exhaustiva: Múltiples Agentes en VS Code Local, Compartición y Límites Reales (VS Code vs. Microsoft Copilot 365)

> **Para quién es esta guía:** Para cualquier persona o equipo (banca, comercial, operaciones, finanzas, producto, RR. HH., logística o datos) que quiera replicar exactamente el sistema editorial **«Folio Completo»** (**14 capítulos · 21 visualizaciones y patrones `FIG. 01`–`FIG. 14B` · 7 temas WCAG 2.2 AA · 100 % SVG nativo sin CDN**) ejecutándolo en **VS Code local** con múltiples agentes y compartiendo la salida final como prefiera (archivo `.html` único, `.zip`, SharePoint/Teams o PDF).

---

## Parte 1 · Mapa de Piezas en VS Code Local (¿Por qué existen 4 capas?)

Cuando descomprimes `Kit_Folio_Universal_VSCode_M365.zip` (o copias el contenido de `kit-folio-universal/vscode-starter/` a la raíz de tu carpeta de proyecto en VS Code), obtienes una **fábrica editorial completa** dividida en **4 capas + 1 validador automático**. Separarlas evita saturar la memoria del modelo y te permite trabajar siempre con máxima precisión:

| Capa | Ruta dentro de tu proyecto | Cuándo actúa | Para qué sirve |
| :--- | :--- | :--- | :--- |
| **1. Instrucciones fijas** | `.github/copilot-instructions.md`<br>`.github/instructions/folio-ui.instructions.md` | **Siempre activas** automáticamente en cada chat y edición de `.html`/`.css`/`.js`. | Fijan las reglas innegociables: estética *print-first* (`0–2px`, hairlines `1px`, cero sombras, cero emojis), 7 temas WCAG 2.2 AA, 100 % SVG nativo sin CDN y cifras `tabular-nums`. |
| **2. Skills modulares** | `.github/skills/folio-design-system/SKILL.md`<br>`.github/skills/folio-svg-charts/SKILL.md`<br>`.github/skills/folio-data-reconciliation/SKILL.md`<br>`.github/skills/folio-qa-and-export/SKILL.md` | **Bajo demanda** (VS Code Copilot carga solo la skill relevante para la tarea actual). | Aportan recetas profundas sin desperdiciar contexto: paleta exacta de los 7 temas y `--ramp-100..600`, código SVG de las 21 figuras (`FIG. 01`–`FIG. 14B`), protocolo de cuadre matemático y guía de anonimización/exportación. |
| **3. 4 Agentes especializados** | `.github/agents/folio-orchestrator.agent.md`<br>`.github/agents/folio-data-architect.agent.md`<br>`.github/agents/folio-ui-builder.agent.md`<br>`.github/agents/folio-critic.agent.md` | **Cuando los eliges** en el selector de agentes o mediante botones de **Handoff**. | Separan responsabilidades en contextos limpios: coordinar, auditar datos y generar `folio-spec.json`, maquetar HTML SVG nativo y auditar en modo **solo lectura** (el crítico nunca edita código). |
| **4. 5 Prompts `/slash`** | `.github/prompts/folio-multiagent-run.prompt.md`<br>`.github/prompts/build-folio-from-data.prompt.md`<br>`.github/prompts/figma-to-folio.prompt.md`<br>`.github/prompts/visual-audit-folio.prompt.md`<br>`.github/prompts/folio-share-pack.prompt.md` | **Al escribir `/` en el chat** de VS Code Copilot. | Lanzas flujos completos con un solo comando sin memorizar instrucciones largas. |
| **5. Configuración + QA automático** | `.vscode/settings.json`<br>`scripts/verify-folio.mjs`<br>`DESIGN.md` · `tokens.css` | Al abrir la carpeta y al ejecutar `node scripts/verify-folio.mjs`. | Activa agentes, skills, handoffs y subagentes automáticamente en VS Code y audita cualquier HTML generado en **menos de 1 segundo** (sin librerías npm). |

---

## Parte 2 · Cómo Trabajar con Múltiples Agentes en VS Code Local (Paso a Paso)

### 2.0 Configuración Inicial Paso a Paso (VS Code Local y Microsoft Copilot 365)

#### A. Prerrequisitos en VS Code local (1 sola vez)
1. **VS Code actualizado** con las extensiones oficiales **GitHub Copilot** y **GitHub Copilot Chat** instaladas y con sesión iniciada.
2. **Node.js ≥ 18** instalado en tu equipo para ejecutar el validador QA local sin `npm install`. Compruébalo abriendo el terminal de VS Code (``Ctrl+` ``) y ejecutando:
   ```bash
   node -v
   ```

#### B. Dónde descomprimir el ZIP (¡paso crítico!)
> [!IMPORTANT]
> Descomprime `Kit_Folio_Universal_VSCode_M365.zip` **directamente en la raíz de la carpeta de tu proyecto** (`mi-proyecto/`) para que `.github/` y `.vscode/settings.json` queden en el primer nivel:
> - **CORRECTO:** `mi-proyecto/.github/` y `mi-proyecto/.vscode/settings.json`
> - **INCORRECTO:** `mi-proyecto/Kit_Folio_Universal_VSCode_M365/.github/` *(si queda una subcarpeta doble, VS Code NO detectará los agentes ni los comandos `/slash`)*.

Una vez abierto `mi-proyecto/` en VS Code, `.vscode/settings.json` activa automáticamente el ecosistema multi-agente. Si prefieres activar estas opciones a nivel global en tus **Ajustes de usuario** (`Ctrl+,` → *Open Settings (JSON)*), asegúrate de tener este bloque:

```json
{
  "chat.promptFiles": true,
  "chat.useAgentSkills": true,
  "chat.agent.enabled": true,
  "chat.agentHost.handoffs.enabled": true,
  "chat.subagents.allowInvocationsFromSubagents": true
}
```

#### C. Opción de Instalación Global (`~/.copilot/`) — Úsalo en todos tus proyectos sin copiar el kit
Si prefieres tener los **4 agentes** y las **4 skills** disponibles en cualquier carpeta que abras en VS Code sin repetir la copia:
- **macOS / Linux:**
  - Copia `.github/agents/*.agent.md` → `~/.copilot/agents/`
  - Copia `.github/skills/*` → `~/.copilot/skills/`
- **Windows (PowerShell o Explorador):**
  - Copia `.github/agents/*.agent.md` → `C:\Users\<usuario>\.copilot\agents\`
  - Copia `.github/skills/*` → `C:\Users\<usuario>\.copilot\skills\`

*(Conserva igualmente `DESIGN.md`, `tokens.css` y `scripts/verify-folio.mjs` en la carpeta donde construyas el HTML para que el validador local y las referencias de tokens estén a mano).*

#### D. Comprobación en 10 segundos (antes de tu primer proyecto)
1. Abre **Copilot Chat** en VS Code (`Ctrl+Alt+I`).
2. Pulsa el **selector de agentes** (abajo a la izquierda del cuadro de chat) y verifica que aparecen los 4 especialistas: **`folio-orchestrator`**, **`folio-data-architect`**, **`folio-ui-builder`** y **`folio-critic`**.
3. Escribe **`/`** en el cuadro de chat y comprueba que salen los 5 comandos: **`/folio-multiagent-run`**, **`/build-folio-from-data`**, **`/figma-to-folio`**, **`/visual-audit-folio`** y **`/folio-share-pack`**.
4. Ejecuta el validador local sobre la plantilla incluida y confirma **`11 PASS | 0 FAIL`**:
   ```bash
   node scripts/verify-folio.mjs folio-plantilla-maestra.html
   ```
5. Coloca tus archivos de datos (`.csv`, `.json`, tablas o notas `.md` y capturas `.png`) en una subcarpeta `datos/`.

#### E. Solución de Problemas Rápida (VS Code Local)

| Síntoma | Causa habitual | Solución inmediata |
| :--- | :--- | :--- |
| No aparecen los 4 agentes ni los `/slash` | El ZIP se extrajo dentro de una subcarpeta doble (`mi-proyecto/Kit_Folio_.../.github/`) | Mueve `.github/`, `.vscode/`, `scripts/`, `DESIGN.md` y `tokens.css` a la **raíz exacta** de la carpeta abierta en VS Code. |
| Los archivos están en la raíz pero el chat no los lista | VS Code aún no ha recargado el índice de agentes/prompts | Pulsa `Ctrl+Shift+P` → ejecuta **`Developer: Reload Window`**. |
| Siguen sin aparecer tras recargar | Ajustes desactivados o extensión desactualizada | Abre `Ctrl+,`, verifica `chat.agent.enabled: true` y `chat.promptFiles: true`, y actualiza VS Code + **GitHub Copilot** / **GitHub Copilot Chat**. |
| `node scripts/verify-folio.mjs` dice comando no encontrado | Node.js no está instalado o no está en `PATH` | Instala Node.js LTS (≥ 18), reinicia VS Code y verifica con `node -v`. |

#### F. Configuración Clic a Clic en Microsoft Copilot 365 (2 opciones)
Si además quieres usar Folio desde **Microsoft 365 Copilot** para paneles rápidos de 3–6 figuras:
- **Opción A · Agente Declarativo en Agent Builder (recomendado si tu empresa lo habilita):**
  1. Abre **Microsoft 365 Copilot** → menú izquierdo **Crear agente** (*Create an agent*) → pestaña **Configurar** (*Configure*).
  2. Copia desde [`COPILOT_365_AGENTE_Y_PROMPTS.md`](COPILOT_365_AGENTE_Y_PROMPTS.md) los 3 campos exactos: **Nombre** (`Arquitecto Editorial Folio`, `26/30`), **Descripción** (`466/1.000`) e **Instrucciones del Sistema** (`6.445/8.000`).
  3. En **Capacidades**, activa **Code Interpreter (`ON`)** y deja **Web Search (`OFF`)**.
  4. Pulsa **Crear**. Al abrir el agente, elige siempre el modelo **`Think Deeper`** (o Claude si tu tenant lo ofrece).
- **Opción B · Sin Agent Builder (Instrucciones personalizadas o chat normal):**
  - Ve a **Copilot Chat → `...` → Configuración del chat → Personalización → Instrucciones personalizadas** y pega el bloque compacto de la Sección 1.6 de [`COPILOT_365_AGENTE_Y_PROMPTS.md`](COPILOT_365_AGENTE_Y_PROMPTS.md) (o simplemente adjunta `folio-plantilla-maestra.html` + Prompt 1 en un chat estándar).

---

### 2.1 Modo A — Flujo Guiado con *Handoffs* en 1 Clic (Recomendado para empezar)

Es la forma más sencilla, predecible y con mayor control humano. Cada agente hace su trabajo especializado y, al terminar, **te muestra un botón de *Handoff* en el chat** para pasar el testigo al siguiente agente con el contexto exacto:

```text
[Tu objetivo + datos/]
        │
        ▼
  1. @folio-orchestrator  (o comando /folio-multiagent-run)
     • Analiza objetivo, audiencia y archivos de datos
     • Decide qué capítulos y figuras (de FIG. 01–FIG. 14B) encajan mejor
        │  ── botón Handoff ──▶
        ▼
  2. @folio-data-architect
     • Inspecciona tus datos reales y concilia TODOS los totales (tolerancia 0)
     • Redacta titulares, hallazgos y escribe el contrato `folio-spec.json`
     • TÚ revisas `folio-spec.json` (10 segundos) antes de construir el HTML
        │  ── botón Handoff ──▶
        ▼
  3. @folio-ui-builder
     • Construye el `.html` autocontenido 100 % SVG nativo sobre `DESIGN.md` y `tokens.css`
     • Ejecuta `node scripts/verify-folio.mjs mi-informe.html` hasta lograr 0 FAIL
        │  ── botón Handoff ──▶
        ▼
  4. @folio-critic  (SOLO LECTURA — nunca toca tu código)
     • Evalúa Scorecard Anti-Slop 25 pts, 7 temas WCAG AA, cuadre matemático y privacidad
     • Si detecta fallos concretos ── botón Handoff de vuelta a @folio-ui-builder ──▶ parche quirúrgico
```

**Cómo lanzarlo hoy mismo en 3 pasos:**
1. Abre el panel de **Chat de GitHub Copilot** en VS Code (`Ctrl+Alt+I`).
2. Escribe **`/folio-multiagent-run`** (o elige **`folio-orchestrator`** en el selector de agente abajo a la izquierda) y adjunta tus archivos con `#file:datos/mis-datos.csv`.
3. Sigue los botones de **Handoff** al final de cada respuesta. Cuando `folio-critic` dé el visto bueno, lanza **`/folio-share-pack`** para revisar anonimización, vista PDF y generar el texto listo para compartir.

---

### 2.2 Modo B — Delegación con Subagentes y Sesiones Paralelas (*Agent Sessions*)

Cuando ya domines el Modo A o trabajes con proyectos grandes, tienes dos aceleradores nativos en VS Code:

1. **Delegación automática con Subagentes:**
   - `folio-orchestrator` declara `agents: ['folio-data-architect', 'folio-ui-builder', 'folio-critic']`.
   - Puedes pedirle: *"Coordina la creación completa de `informe-q3.html` a partir de `#file:datos/ventas.csv`, delegando primero la especificación a `folio-data-architect`, luego la construcción a `folio-ui-builder` y cerrando con auditoría de `folio-critic`."*
   - Cada subagente corre con **contexto aislado** (no arrastra ruido del chat anterior) y devuelve al coordinador solo su resultado verificado.
2. **Sesiones Paralelas en *Agent Sessions*:**
   - En la vista **Agent Sessions** de VS Code puedes abrir **2 o más sesiones locales a la vez** sobre tareas independientes:
     - *Sesión 1:* `folio-data-architect` prepara `folio-spec-finanzas.json` desde `datos/finanzas.csv`.
     - *Sesión 2:* `folio-ui-builder` construye `informe-operaciones.html` desde `folio-spec-operaciones.json`.
     - *Sesión 3:* `folio-critic` audita un informe terminado mientras tú iteras otro.
   - **Regla de oro del paralelismo:** **NUNCA pongas dos agentes a editar el mismo archivo `.html` o `.json` a la vez.** Asigna siempre archivos distintos a cada sesión paralela.

---

### 2.3 Trucos Anti-Bloqueo para Proyectos Grandes (8–14 Capítulos)

- **Nunca saltes `folio-spec.json`:** si pides en un solo prompt "lee 3 Excel, calcula todo, inventa narrativa y escribe 3.000 líneas de HTML", el modelo mezcla aritmética con CSS y comete errores. Separar **datos + contrato (`folio-spec.json`)** de **maquetación (`informe.html`)** elimina prácticamente todos los errores numéricos.
- **Construye por bloques si tu informe supera 8 capítulos:** pide a `folio-ui-builder` generar primero la carcasa completa + Capítulos 01–06, corre `node scripts/verify-folio.mjs`, y en el siguiente turno añade los Capítulos 07–14.
- **Valida siempre en 1 segundo antes de mirar el navegador:**
  ```bash
  node scripts/verify-folio.mjs mi-informe.html
  ```
  El script comprueba automáticamente: `DOCTYPE`/`lang`/`UTF-8`/`viewport`, **0 dependencias CDN de gráficos**, **0 emojis en UI**, sintaxis JS de todos los `<script>` con `node:vm`, balance de llaves `{}` en `<style>`, los **7 temas WCAG 2.2 AA** + `prefers-reduced-motion`, que **todos los IDs DOM usados en JS existan en el HTML**, presencia de SVG/accesibilidad y soporte de impresión.

---

## Parte 3 · Cómo Compartir tu Resultado Local (Sin Servidores)

Al ser un **único archivo `.html` autocontenido 100 % SVG nativo (cero CDN externo de gráficos)**, cualquier destinatario puede abrirlo con doble clic en Edge, Chrome, Safari o Firefox sin instalar nada ni tener conexión a Internet. Elige el canal según tu política corporativa:

| Canal de compartición | Cómo hacerlo | Cuándo elegirlo |
| :--- | :--- | :--- |
| **OneDrive / SharePoint / Teams** | Sube `mi-informe.html` a la carpeta del proyecto (o como archivo en el canal de Teams). El destinatario lo descarga y lo abre con doble clic en Edge/Chrome. *(Nota: el visor web de SharePoint a veces desactiva scripts; abrir el archivo descargado en local da el 100 % de interactividad).* | Comités internos, seguimiento semanal con equipo y compartición dentro del tenant corporativo. |
| **Correo electrónico (`.zip`)** | Comprime `mi-informe.html` en un `.zip` (muchos filtros corporativos de Exchange/Outlook bloquean adjuntos `.html` directos). | Envío rápido por email a dirección o a usuarios que prefieren abrirlo desde su carpeta de Descargas. |
| **PDF estático (`Ctrl+P` / `Cmd+P`)** | Abre tu `.html` en Edge/Chrome → elige el tema `newsprint` o `gazette-mono` → `Ctrl+P` → **Guardar como PDF** (activa *Gráficos de fondo*). La plantilla incluye estilos `@media print` limpios. | Actas formales, anexos de comité, distribución externa sin interactividad o archivo regulatorio. |
| **Sitio estático interno (opcional)** | Si tu organización dispone de GitHub Pages interno, Azure Static Web Apps o servidor intranet, basta subir el único `.html` sin paso de compilación. | Publicación viva accesible por URL sin enviar adjuntos. |

### Checklist Obligatorio de Privacidad antes de Compartir (`/folio-share-pack`)
> [!WARNING]
> En un HTML autocontenido **el dataset viaja incrustado dentro del propio código fuente** (en el JSON, los tooltips y el exportador CSV). Cualquiera con acceso al `.html` puede abrir `Ver código fuente` y leer todas las filas.

Antes de enviar el archivo fuera de tu círculo autorizado, ejecuta **`/folio-share-pack`** (o revisa manualmente):
1. ¿Contiene nombres reales de clientes, empleados, NIF/DNI, IBAN o correos? → Sustituir por alias realistas manteniendo intactas las proporciones matemáticas.
2. ¿Existen cifras confidenciales en los datos ocultos de `Ver tabla de datos ↓` o en la exportación CSV? → Revisar también los arrays internos, no solo los KPIs visibles.
3. ¿Pasa `node scripts/verify-folio.mjs mi-informe.html` con `0 FAIL` y exit code `0`?
4. ¿Se ve limpio al imprimir a PDF (`Ctrl+P`) en tema claro (`lavender-press`, `newsprint` o `gazette-mono`)?

---

## Parte 4 · ¿Se puede usar al 100 %? Viabilidad Real y Límites Exactos

**Respuesta directa:**
- **En VS Code local + GitHub Copilot: SÍ, es viable al 100 %** para todo el sistema Folio Completo (los 14 capítulos, las 21 visualizaciones y patrones `FIG. 01`–`FIG. 14B`, los 7 temas WCAG 2.2 AA, los 4 agentes, las 4 skills, los 5 prompts y la verificación automática local con Node).
- **En Microsoft Copilot 365: SÍ es viable para prototipos rápidos de 3 a 6 figuras**, pero tiene límites estructurales de plataforma que conviene conocer de antemano para no frustrarse.

### Tabla Comparativa Honesta: VS Code Local vs. Microsoft Copilot 365

| Dimensión | VS Code Local + GitHub Copilot *(Recomendado)* | Microsoft 365 Copilot *(Chat / Agent Builder / Analyst)* |
| :--- | :--- | :--- |
| **Viabilidad del kit completo** | **100 % viable.** Soporta el sistema íntegro: 14 capítulos / 21 figuras SVG, 7 temas, `.spread--spined`, tecla `G`, scrollytelling, simulador, scoring, enriquecimiento y AI Copilot Drawer. | **Parcial (óptimo 3–6 figuras por entrega).** Ideal para paneles ejecutivos ágiles; pedir las 21 figuras en un solo turno se trunca por límite de longitud de respuesta. |
| **Límite de instrucciones** | **Sin tope de 8.000 caracteres.** `.github/copilot-instructions.md` + 4 `SKILL.md` + 4 `.agent.md` se cargan de forma modular según necesidad. | **Tope oficial en Agent Builder:** Nombre **≤ 30 caracteres** (UI) / ≤ 100 (manifiesto), Descripción **≤ 1.000**, Instrucciones **≤ 8.000**, máx. 5 capacidades. **No** pongas reglas de comportamiento en SharePoint (*Knowledge*) por mitigación **XPIA** de Microsoft. |
| **Múltiples agentes** | **Nativo completo:** 4 agentes con herramientas diferenciadas (`folio-critic` solo lectura), *Handoffs* en 1 clic, subagentes aislados y *Agent Sessions* paralelas. | **1 agente declarativo por chat** (puedes combinarlo manualmente con *Analyst* para validar Excel antes, pero no hay handoffs de código local ni edición directa de archivos en disco). |
| **Renderizado del HTML** | **Inmediato en local:** editas el archivo real en tu carpeta y lo abres/recargas en Edge/Chrome al instante (incluso 100 % offline). | **No renderiza apps HTML interactivas arbitrarias dentro del chat.** Debes copiar el bloque `html` a un archivo local `.html` o descargar el archivo generado por *Code Interpreter* (**cuidado: los enlaces de descarga de Code Interpreter son temporales y caducan**). |
| **Verificación automática (QA)** | **Local en 1 segundo:** `node scripts/verify-folio.mjs` + Playwright MCP opcional para capturas reales a `1440px` / `1280px` / `390px`. | **Manual o vía Code Interpreter** (con timeout de ~120 s por bloque de ejecución y sin navegador real interactivo). |
| **Límites reales que debes vigilar** | 1. **Ventana de contexto:** mitígala usando `folio-spec.json` + fases.<br>2. **Consumo de *premium requests*:** el flujo de 4 agentes consume más solicitudes que un chat simple (usa `/build-folio-from-data` para cosas rápidas y `/folio-multiagent-run` para entregables clave).<br>3. **Tamaño del dataset embebido:** óptimo **≤ 500–2.000 filas** dentro de un HTML estático; si tienes `> 10.000` filas, pre-agrega primero en `folio-data-architect`.<br>4. **Tipografías sin Internet:** si el destinatario abre el HTML sin red, Google Fonts (`Geist`) no cargará, pero el CSS aplica fallback limpio (`Segoe UI` / `system-ui` y `Consolas` / `Cascadia Code`) sin romper el diseño. | 1. **Truncado de código largo** si pides más de 6 figuras a la vez.<br>2. **Bloqueo CSP** en previsualizaciones web si usaras librerías externas (por eso Folio es **100 % SVG nativo sin CDN**).<br>3. **Timeout ~120 s** en *Code Interpreter* al procesar libros Excel pesados.<br>4. **Caducidad de enlaces temporales** generados en el chat: guarda siempre el `.html` en tu disco/OneDrive al terminar. |

### Regla Práctica de Elección (10 segundos)
- **¿Quieres el informe completo, control total sobre tus archivos, múltiples agentes, QA automático y cero truncados?** → Usa **VS Code local** con `/folio-multiagent-run`.
- **¿Solo quieres un borrador rápido de 3–5 gráficos desde un Excel en OneDrive/SharePoint sin abrir VS Code?** → Usa **Microsoft Copilot 365** (con el Agente Declarativo de `COPILOT_365_AGENTE_Y_PROMPTS.md`), guarda el `.html` en local y ábrelo en Edge/Chrome.
