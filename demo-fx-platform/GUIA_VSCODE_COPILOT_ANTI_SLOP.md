# Guía Maestra: Prototipado HTML de Nivel Flagship y Dashboards Multi-Variable en VS Code + GitHub Copilot (Protocolo Anti-AI-Slop)

> **Ámbito y propósito del módulo:** Esta guía técnica está diseñada como módulo de nivel avanzado para equipos de producto, consultoría comercial, analítica ejecutiva e ingeniería frontend que desean construir **maquetas HTML interactivas, paneles de control multi-variable y dashboards de nivel institucional** dentro de **Visual Studio Code con GitHub Copilot** —erradicando de raíz la estética genérica conocida como *AI Design Slop*.
>
> **Nota de ecosistema:** Este documento cubre exclusivamente el entorno **VS Code + GitHub Copilot** (instrucciones de repositorio, reglas por ruta, prompts reutilizables, Custom Agents, Agent Mode, Vision, Figma MCP y Playwright MCP). Para el flujo sin IDE directamente dentro de la suite ofimática empresarial (Word, Excel, Loop, Copilot Pages y agentes declarativos), consulta la guía complementaria de Microsoft 365 Copilot (`GUIA_COPILOT_365_ANTI_SLOP.md`) y el marco teórico de referencia (`INVESTIGACION_ANTI_AI_SLOP.md`).

---

## Tabla de Contenidos

1. [Diagnóstico Técnico: Por qué los Prototipos con IA Parecen "Básicos" (Anatomía del AI Slop)](#1-diagnóstico-técnico-por-qué-los-prototipos-con-ia-parecen-básicos-anatomía-del-ai-slop)
2. [Arquitectura de Control de VS Code + GitHub Copilot (Las 5 Capas)](#2-arquitectura-de-control-de-vs-code--github-copilot-las-5-capas)
3. [Blueprint de Carpeta de Prototipado de Producción](#3-blueprint-de-carpeta-de-prototipado-de-producción)
4. [Archivos de Configuración, Contrato Visual y Prompts (100 % Copy-Paste, Cero Placeholders)](#4-archivos-de-configuración-contrato-visual-y-prompts-100--copy-paste-cero-placeholders)
   - 4.1 [`DESIGN.md` — El Contrato de Diseño (Arquitectura de Doble Capa)](#41-designmd--el-contrato-de-diseño-arquitectura-de-doble-capa)
   - 4.2 [`tokens.css` — Sistema Completo de Tokens Dark & Light](#42-tokenscss--sistema-completo-de-tokens-dark--light)
   - 4.3 [`.github/copilot-instructions.md` — Memoria Global del Repositorio](#43-githubcopilot-instructionsmd--memoria-global-del-repositorio)
   - 4.4 [`.github/instructions/ui-craft.instructions.md` — Reglas Quirúrgicas por Ruta](#44-githubinstructionsui-craftinstructionsmd--reglas-quirúrgicas-por-ruta)
   - 4.5 [`.github/prompts/figma-to-html.prompt.md` — Comando `/figma-to-html`](#45-githubpromptsfigma-to-htmlpromptmd--comando-figma-to-html)
   - 4.6 [`.github/prompts/visual-audit.prompt.md` — Comando `/visual-audit`](#46-githubpromptsvisual-auditpromptmd--comando-visual-audit)
   - 4.7 [Bonus: `.github/agents/visual-critic.agent.md` y `.mcp.json`](#47-bonus-githubagentsvisual-criticagentmd-y-mcpjson)
5. [Flujo Exacto Figma → VS Code (Dos Rutas de Producción)](#5-flujo-exacto-figma--vs-code-dos-rutas-de-producción)
   - 5.1 [Ruta A: Copilot Vision con Slicing 2x de Alta Resolución y Pestañas de Tokens Abiertas](#51-ruta-a-copilot-vision-con-slicing-2x-de-alta-resolución-y-pestañas-de-tokens-abiertas)
   - 5.2 [Ruta B: Figma MCP Server (Extracción Real de Design Tokens y Estructura)](#52-ruta-b-figma-mcp-server-extracción-real-de-design-tokens-y-estructura)
   - 5.3 [Matriz de Decisión: Vision vs. MCP vs. Enfoque Híbrido](#53-matriz-de-decisión-vision-vs-mcp-vs-enfoque-híbrido)
6. [Matriz de Selección de Modelos en GitHub Copilot (Model Routing por Fase)](#6-matriz-de-selección-de-modelos-en-github-copilot-model-routing-por-fase)
7. [El Flujo Élite en 4 Pasadas (The 4-Pass Elite Workflow)](#7-el-flujo-élite-en-4-pasadas-the-4-pass-elite-workflow)
8. [Stack de Librerías Recomendado para Demos HTML Standalone](#8-stack-de-librerías-recomendado-para-demos-html-standalone)
9. [Puerta de Calidad Pre-Entrega (Checklist de 20 Puntos para VS Code + Playwright)](#9-puerta-de-calidad-pre-entrega-checklist-de-20-puntos-para-vs-code--playwright)

---

## 1. Diagnóstico Técnico: Por qué los Prototipos con IA Parecen "Básicos" (Anatomía del AI Slop)

Cuando un profesional abre GitHub Copilot en VS Code y escribe un prompt abierto como *"Créame un dashboard ejecutivo interactivo en HTML para gestión financiera"*, el modelo converge por probabilidad condicional hacia el **promedio estadístico de millones de plantillas genéricas** de su entrenamiento. A este fenómeno se le denomina **AI Design Slop** (*template convergence*).

Los marcos modernos de ingeniería de diseño de 2025–2026 coinciden en una misma receta para romper esa convergencia: combinar un **Contrato de Diseño vinculante (`DESIGN.md`)**, una **dirección estética explícita** (principios `frontend-design` de Anthropic) y **diales/reglas deterministas de auditoría** (patrones *Impeccable* y *Taste Skill*).

### Los 8 síntomas inequívocos del AI Design Slop vs. Estándar Flagship

| Dimensión | Síntoma de AI Design Slop ("Se nota hecho por IA") | Estándar Flagship (Linear, Stripe, Ramp, Ebury, Kantox, Bloomberg, Vercel) |
| :--- | :--- | :--- |
| **Superficies y profundidad** | Fondo `#0f172a` plano con tarjetas `#1e293b` idénticas y `shadow-xl` borrosas. | Escalera de 4 capas (**L0 lienzo → L1 panel → L2 elevado → L3 overlay**) con **neutros tintados en OKLCH (`C ≈ 0.013`)**, *shadow-as-border* (`0 0 0 1px`) y borde especular superior (`inset 0 1px 0`). |
| **Color y acentos** | Gradientes violeta-neón a cian (`#6366f1` → `#06b6d4`), métricas con `bg-clip-text` y exceso de brillos saturados. | **Disciplina cromática 90 / 8 / 2**: 90 % neutros tintados, 8 % tintes semánticos suaves y 2 % acento primario único de alta señal. |
| **Ritmo espacial (*Card Soup*)** | Cuadrícula monótona de 4 tarjetas iguales arriba y 2 iguales abajo; todo encerrado en cajas con `rounded-2xl`. | Pasa el **Border Audit (Tufte Data-Ink)**: Bento asimétrico (`65 % / 35 %`), banda de KPIs compacta unida por divisores finos, densidad operativa dual (`32px` / `42px`) y cero cajas gratuitas. |
| **Tipografía numérica** | «Inter Everywhere» con números proporcionales que "bailan" horizontalmente al mover un slider. | Trío **Display + UI Sans + Mono** (`Plus Jakarta Sans` + `JetBrains Mono`), *optical tracking* negativo en KPIs grandes y `font-variant-numeric: tabular-nums lining-nums` obligatorio con alineación derecha en finanzas. |
| **Visualización de datos** | Barras CSS estáticas, gráficos Chart.js de fábrica o etiquetas cortadas; gráficos desconectados de la tabla. | **Apache ECharts 5** (o SVG en capas) con curvas Bézier suaves, degradados verticales, `markLine` de objetivo/presupuesto, `echarts.connect()`, `dataZoom`, *sparklines* SVG inline y **Cross-Filtering real**. |
| **Iconografía y física** | Emojis de sistema (`📊`, `🚀`, `💰`, `⚠️`) en menús y transiciones lentas o `scale(0)` robótico. | Iconografía **Lucide SVG inline** (`stroke-width="1.75"`, `currentColor`) y física rápida (`120–280 ms`) con curvas decelerativas / CSS `linear()` spring sin `scale(0)`. |
| **Interactividad y IA integrada** | Botones decorativos con `alert()` o un chat genérico *"Ask me anything"* desconectado del estado. | **Estado único reactivo (`AppState`)** + **Contextual AI Insight Drawer** con *Context Chips* vivos, tarjetas proactivas *zero-prompt*, trazabilidad y **Draft & Apply (*Human-in-the-Loop*)**. |
| **Verificación** | El autor nunca abre el navegador ni inspecciona errores de consola o responsive; asume que "el código parece bien". | **Bucle cerrado con Playwright MCP**: servidor local, verificación `node --check`, capturas reales en 3 viewports + Dark/Light y auditoría visual cruzada con otro modelo. |

### Por qué VS Code + GitHub Copilot gana en prototipado serio

En un chat web efímero, las instrucciones se diluyen al cabo de 4 o 5 turnos y el modelo reescribe o trunca partes del archivo HTML. En **VS Code**, en cambio, conviertes la artesanía visual en **infraestructura versionable en disco**:

1. **Contrato de diseño persistente** (`DESIGN.md` + `tokens.css`) que el modelo lee antes de escribir una sola línea.
2. **Inyección automática de estándares** cada vez que se toca un `.html`, `.css` o `.js` (`.instructions.md`).
3. **Flujos reproducibles con un comando slash** (`/figma-to-html`, `/visual-audit`).
4. **Ojos reales sobre el producto** mediante **Copilot Vision**, **Figma MCP** y **Playwright MCP**.
5. **Enrutamiento de modelos** (*Model Picker*): el mejor cerebro para cada fase en lugar de un modelo genérico para todo.

---

## 2. Arquitectura de Control de VS Code + GitHub Copilot (Las 5 Capas)

Para operar GitHub Copilot como un estudio de diseño e ingeniería de élite, debes dominar cómo se combinan sus cinco mecanismos oficiales de personalización en VS Code:

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ CAPA 5 · EJECUCIÓN Y CONTEXTO VIVO: Agent Mode + Vision + MCP Servers       │
│   · Figma MCP (get_variable_defs, get_design_context, get_screenshot)       │
│   · Playwright MCP (browser_navigate, browser_snapshot, screenshot, logs)   │
├──────────────────────────────────────────────────────────────────────────────┤
│ CAPA 4 · PERSONAS ESPECIALIZADAS: .github/agents/*.agent.md                 │
│   · Sustituyen al formato legado .chatmode.md                               │
│   · Permiten restringir herramientas (ej. auditor de solo lectura)          │
├──────────────────────────────────────────────────────────────────────────────┤
│ CAPA 3 · COMANDOS REUTILIZABLES: .github/prompts/*.prompt.md                │
│   · Se invocan manualmente en Chat con /nombre-del-prompt                   │
│   · Soportan frontmatter (name, description, argument-hint, agent, model)   │
├──────────────────────────────────────────────────────────────────────────────┤
│ CAPA 2 · REGLAS POR RUTA: .github/instructions/*.instructions.md            │
│   · Se inyectan AUTOMÁTICAMENTE cuando el archivo coincide con `applyTo`    │
│   · Ejemplo: applyTo: "**/*.{html,css,js}"                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ CAPA 1 · MEMORIA GLOBAL DEL REPO: .github/copilot-instructions.md           │
│   · Aplica a TODAS las sesiones de chat, edición y Agent Mode del proyecto  │
│   · Referencia obligatoria al contrato DESIGN.md y a tokens.css             │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Reglas clave de precedencia y sintaxis verificada en VS Code

- **Acumulación (*Stacking*):** Cuando editas `index.html`, Copilot carga automáticamente `.github/copilot-instructions.md` **más** todos los archivos `.github/instructions/*.instructions.md` cuyo patrón `applyTo` haga *match* con ese archivo.
- **Atención al campo `applyTo`:** Si creas un `.instructions.md` y olvidas el campo YAML `applyTo` en su cabecera, el archivo **permanecerá inactivo** salvo que lo adjuntes manualmente en el chat.
- **De `.chatmode.md` a `.agent.md`:** Visual Studio Code y GitHub unificaron los antiguos *Chat Modes* bajo el estándar **Custom Agents** en `.github/agents/*.agent.md` (o a nivel usuario en `~/.copilot/agents/*.agent.md`). Se seleccionan desde el desplegable de **Agent** en la vista de Copilot Chat (también puedes crearlos con `Ctrl+Shift+P` → `Chat: New Custom Agent`).
- **Activación de MCP en VS Code:** El estándar moderno y portable de Copilot utiliza el archivo `.mcp.json` en la raíz del workspace con la clave raíz `"mcpServers"`. *(Nota: el formato histórico `.vscode/mcp.json` con clave `"servers"` sigue viéndose en tutoriales antiguos, pero la ruta portable recomendada para equipos es `.mcp.json` con `"mcpServers"` y variables de entorno estándar en lugar de `${input:...}` propietarios).*

---

## 3. Blueprint de Carpeta de Prototipado de Producción

Antes de escribir la primera línea de HTML, inicializa tu repositorio o carpeta de prototipado con esta estructura exacta. Mantener el contrato visual, los tokens, las reglas de Copilot y los activos de verificación separados evita que el proyecto colapse en archivos inmanejables.

```text
prototipo-dashboard-pro/
├── DESIGN.md                                 # Contrato visual inmutable (identidad, jerarquía, anti-slop)
├── tokens.css                                # Sistema de variables CSS (Dark Cockpit + Swiss Light)
├── index.html                                # Prototipo standalone (o app modular en /src)
├── .mcp.json                                 # Servidores MCP: Figma (remoto/local) + Playwright
├── .github/
│   ├── copilot-instructions.md               # Reglas globales del repositorio (arquitectura y rigor)
│   ├── instructions/
│   │   └── ui-craft.instructions.md          # Reglas automáticas applyTo para HTML/CSS/JS
│   ├── prompts/
│   │   ├── figma-to-html.prompt.md           # Comando /figma-to-html (Vision + Figma MCP)
│   │   └── visual-audit.prompt.md            # Comando /visual-audit (Playwright + rúbrica 100 pts)
│   └── agents/
│       └── visual-critic.agent.md            # Custom Agent de solo lectura para crítica visual
├── assets/
│   └── figma-slices/                         # Capturas 2x recortadas por sección (Ruta A: Vision)
│       ├── 01-shell-topbar.png
│       ├── 02-kpi-band.png
│       ├── 03-main-analytics.png
│       └── 04-drawer-ai-sidecar.png
└── audit-shots/                              # Capturas generadas por Playwright en Pasada 4 (en .gitignore)
    ├── desktop-dark-1440.png
    ├── desktop-light-1440.png
    ├── laptop-1280.png
    └── mobile-390.png
```

> **Tip operativo:** Si tu entregable final debe distribuirse a un cliente como **un único archivo `.html` autónomo** (para abrir con doble clic o servir desde un enlace estático), desarrolla con `tokens.css` separado durante las pasadas 1–3 para máxima claridad de contexto en VS Code, y ejecuta un paso final de *inlining* donde `tokens.css` se incrusta dentro de `<style id="design-tokens">` en el HTML entregable.

---

## 4. Archivos de Configuración, Contrato Visual y Prompts (100 % Copy-Paste, Cero Placeholders)

Cada archivo de esta sección está redactado en **versión completa de producción**. Puedes crear la estructura anterior y copiar cada bloque tal cual en tu proyecto de VS Code.

---

### 4.1 `DESIGN.md` — El Contrato de Diseño (Arquitectura de Doble Capa)

Crea este archivo en la raíz del proyecto (`DESIGN.md`). Combina **front matter YAML normativo** (tokens OKLCH/HEX + diales de estilo estilo *Taste Skill*) con reglas operativas **DO / DON'T** legibles por GitHub Copilot antes de escribir una sola línea de código.

````markdown
---
design_contract: "institutional-cockpit-v2"
theme_default: "dark"
color_space: "oklch-with-hex-fallback"
style_dials:
  design_variance: "controlled-asymmetric"   # Bento 65/35, nunca tarjetas simétricas clónicas
  motion_intensity: "restrained-physical"    # 120-280ms, linear() spring, prohibido scale(0)
  visual_density: "dual-comfortable-compact" # Filas 42px comfortable / 32px compact
tokens:
  surface_dark:
    l0_canvas: "oklch(13.5% 0.013 248) /* #0B0F17 */"
    l1_panel:  "oklch(17.0% 0.013 248) /* #111723 */"
    l2_raised: "oklch(20.5% 0.014 248) /* #171F2E */"
    l3_modal:  "oklch(24.5% 0.015 248) /* #1D273A */"
  typography:
    ui:        "'Plus Jakarta Sans', 'Instrument Sans', system-ui, sans-serif"
    mono:      "'JetBrains Mono', ui-monospace, monospace"
  chromatic_budget: "90-neutrals / 8-semantic-tints / 2-primary-accent"
---

# DESIGN.md — Contrato de Diseño Institucional (Anti-AI-Slop)

## 1. Tesis Estética y Personalidad del Producto
- **Arquetipo visual:** *Institutional Financial Cockpit* (modo oscuro por defecto: pizarra obsidiana con neutros tintados en azul frío `H ≈ 248, C ≈ 0.013`) con alternativa *Swiss Editorial Light* (modo claro de alto contraste, lienzo mineral limpio y tinta marina profunda).
- **Referencias de oficio:** Precisión estructural y bordes finos de **Linear**, calma financiera de **Stripe / Ramp**, rigor operativo de **Ebury / Kantox / Bloomberg**, técnica *shadow-as-border* de **Vercel Geist**, y narrativa interactiva con copiloto contextual de **Google AI Studio Interactive Data Dashboard**.
- **Principio rector (Ratio Datos-Tinta de Tufte):** *Cero decoración gratuita.* Si eliminas temporalmente los bordes y fondos de tus tarjetas (*Border Audit*), la jerarquía y agrupación deben seguir entendiéndose por tipografía y proximidad.

## 2. Arquitectura de Superficies (Elevación L0 → L3)
Nunca usar negro puro (`#000000`) ni blanco puro (`#ffffff`) como fondo base de lienzo. Utilizar cuatro planos tonales claramente diferenciados más bordes especulares superiores (`inset 0 1px 0`) y *shadow-as-border* (`0 0 0 1px`):

| Nivel | Rol Arquitectónico | Dark Cockpit (Default) | Swiss Light (`[data-theme="light"]`) |
| :--- | :--- | :--- | :--- |
| **L0 — Canvas** | Fondo maestro de la aplicación | `#0B0F17` / `oklch(13.5% 0.013 248)` | `#F4F6F9` / `oklch(96.8% 0.008 245)` |
| **L1 — Surface** | Paneles principales, sidebar, contenedores de gráficos | `#111723` / `oklch(17.0% 0.013 248)` | `#FFFFFF` / `oklch(99.5% 0.002 245)` |
| **L2 — Elevated** | Sub-tarjetas interactivas, filas activas, inputs, tabs | `#171F2E` / `oklch(20.5% 0.014 248)` | `#F8FAFC` / `oklch(94.5% 0.010 245)` |
| **L3 — Overlay** | Drawers, modales, popovers, tooltips ECharts, sidecar IA | `#1D273A` / `oklch(24.5% 0.015 248)` | `#FFFFFF` (con sombra estructural sutil) |

- **Iluminación ambiental contenida:** Permitida únicamente una luz radial cenital muy sutil (`opacity <= 0.085`) en el lienzo L0 y borde especular superior de `1px` en paneles L1/L3.

## 3. Sistema Cromático y Reglas de Acento (Regla 90 / 8 / 2)
- **90 % Neutros tintados:** estructura, aire y calma cognitiva.
- **8 % Tintes semánticos suaves (`opacity 0.10–0.14`):** fondos de badges de estado, bandas de tolerancia en gráficos, filas seleccionadas.
- **2 % Acento puro de alta señal:** botón de acción primaria, serie principal activa y foco de teclado.
- **Acento de marca primario:** Azul cobalto institucional (`#3B82F6` en dark / `#1D4ED8` en light).
- **Semántica financiera estricta (nunca decorativa):**
  - Positivo / Cobertura óptima / Ahorro: Esmeralda sobrio (`#10B981` dark / `#059669` light).
  - Negativo / Riesgo / Pérdida / Límite excedido: Coral carmesí (`#EF4444` dark / `#DC2626` light).
  - Advertencia / Pendiente de aprobación / Volatilidad media: Ámbar cálido (`#F59E0B` dark / `#D97706` light).
  - Información / Benchmark / Referencia de presupuesto: Cian acero (`#38BDF8` dark / `#0284C7` light).
- **Paleta categórica de series de datos (máximo 5 series simultáneas):**
  1. `#3B82F6` (Serie principal)
  2. `#10B981` (Cobertura / Meta)
  3. `#F59E0B` (Escenario / Sensibilidad)
  4. `#38BDF8` (Benchmark / Spot)
  5. `#94A3B8` (Histórico / Referencia neutra)

## 4. Sistema Tipográfico
- **UI y Display:** `'Plus Jakarta Sans', 'Instrument Sans', system-ui, -apple-system, sans-serif`.
- **Datos, cifras, tickers, códigos, timestamps:** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`.
- **Reglas obligatorias (DO):**
  - Todas las cifras KPI, porcentajes, deltas, ejes, tooltips y columnas numéricas DEBEN usar `font-variant-numeric: tabular-nums lining-nums` y alineación a la derecha en tablas financieras.
  - Títulos principales y KPIs protagonista (`>= 24px`) con *optical tracking* negativo (`letter-spacing: -0.025em` a `-0.035em`) y `line-height: 1.12`.
  - Etiquetas de categoría (*eyebrows* / encabezados de tabla): `11px`, `font-weight: 600`, `text-transform: uppercase`, `letter-spacing: 0.08em`, color `var(--text-muted)`.
  - Contraste mínimo WCAG AA: `>= 4.5:1` en texto normal y `>= 3:1` en elementos gráficos clave.

## 5. Ritmo Espacial, Densidad Dual y Composición (Anti-Card-Soup)
- **Escala de espaciado base 4px:** Usar estrictamente los tokens `--space-1` (`4px`) hasta `--space-12` (`48px`).
- **Layout maestro:**
  - Sidebar izquierda fija colapsable (`248px` expandida / `68px` colapsada) + Topbar fija (`60px`) + Área de trabajo fluida con `max-width: 1600px`.
  - Soporte de densidad dual en tablas y módulos (`comfortable`: fila `42px`; `compact`: fila `32px`).
  - Panel lateral derecho colapsable (**Contextual AI Insight Drawer**, `360px`–`400px`) con *Context Chips* vivos, tarjetas proactivas *zero-prompt*, acordeón de trazabilidad y confirmación **Draft & Apply (*Human-in-the-Loop*)**.
- **Anti-Card-Soup:**
  - Agrupar métricas KPI en una banda superior cohesionada con separadores finos o 4 módulos compactos con **sparkline SVG integrado + delta contextual + comparación frente a objetivo**.
  - Asignar jerarquía asimétrica real: el gráfico interactivo principal ocupa 65 % del ancho analítico; el módulo categórico/cola accionable ocupa el 35 %; la tabla sincronizada vive directamente integrada debajo.

## 6. Estándar de Visualización de Datos e Interactividad
- **Motor principal:** Apache ECharts 5 para gráficos principales (curvas Bézier degradadas, `markLine` de objetivo/budget rate, `echarts.connect()` para sincronizar *crosshairs*, `dataZoom`, waterfalls, donuts/treemaps) con redimensionado automático mediante `ResizeObserver`.
- **Cross-Filtering obligatorio:** Seleccionar una categoría en el gráfico de distribución o en las píldoras superiores DEBE filtrar en tiempo real los KPIs, las series temporales, la tabla inferior y los *Context Chips* del Drawer IA.
- **Física de movimiento:** Transiciones en `120–280 ms` con `--ease-out-expo` o `--ease-spring-snappy` (`linear()`). Nunca escalar modales desde `scale(0)` (usar `0.96 -> 1`).
- **Iconografía:** Solo SVG inline estilo Lucide (`width="16" height="16"`, `stroke="currentColor"`, `stroke-width="1.75"`, `fill="none"`).

## 7. Lista Negra Explícita (Prohibiciones Absolutas DON'T)
1. PROHIBIDO usar gradientes genéricos violeta-púrpura-cian en fondos, encabezados, botones o texto (`bg-clip-text` en KPIs).
2. PROHIBIDO usar emojis (`📊`, `🚀`, `💡`, `✅`, `⚠️`, `🔥`) como iconos de navegación, títulos, badges o botones.
3. PROHIBIDO usar `Lorem ipsum`, nombres genéricos repetitivos (`Item 1`, `Acme Corp`) o cifras redondas incoherentes que no cuadren entre KPIs y tabla.
4. PROHIBIDO dejar botones muertos, pestañas vacías, acciones de IA que muten datos sin mostrar impacto previo, o `alert()` / `confirm()` nativos.
5. PROHIBIDO renderizar gráficos con ejes solapados, leyendas cortadas o lienzos en blanco cuando el CDN no esté disponible (implementar fallback SVG).
6. PROHIBIDO mezclar más de 2 familias de radios de borde (`--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 14px`) o superar 3 colores de acento activos en una misma vista.
````

---

### 4.2 `tokens.css` — Sistema Completo de Tokens Dark & Light

Crea este archivo en la raíz del proyecto (`tokens.css`). Implementa al milímetro el contrato de `DESIGN.md` e incluye soporte nativo para cambio de tema instantáneo y `prefers-reduced-motion`.

```css
/* ==========================================================================
   tokens.css — Sistema de Design Tokens (Institutional Obsidian & Swiss Light)
   Fuente de verdad visual para prototipos HTML standalone en VS Code
   ========================================================================== */

:root {
  color-scheme: dark;

  /* --- Superficies (Arquitectura de Elevación L0 -> L3) --- */
  --surface-0: #0b0f17;
  --surface-1: #111723;
  --surface-2: #171f2e;
  --surface-3: #1d273a;
  --surface-hover: #1e293d;
  --surface-active: #24324a;
  --surface-glass: rgba(17, 23, 35, 0.82);

  /* --- Iluminación Ambiental Sutil --- */
  --ambient-glow: radial-gradient(
    900px 420px at 18% -8%,
    rgba(59, 130, 246, 0.085),
    transparent 68%
  );

  /* --- Bordes Hairline y Reflejo Especular (Shadow-as-Border) --- */
  --border-subtle: rgba(148, 163, 184, 0.12);
  --border-default: rgba(148, 163, 184, 0.18);
  --border-strong: rgba(148, 163, 184, 0.30);
  --border-specular: rgba(255, 255, 255, 0.09);
  --border-focus: rgba(59, 130, 246, 0.65);

  /* --- Tipografía y Contraste --- */
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --text-inverse: #0b0f17;

  /* --- Acento Institucional --- */
  --accent-primary: #3b82f6;
  --accent-primary-hover: #60a5fa;
  --accent-primary-soft: rgba(59, 130, 246, 0.14);
  --accent-primary-border: rgba(59, 130, 246, 0.34);

  /* --- Semántica Financiera y Operativa --- */
  --semantic-positive: #10b981;
  --semantic-positive-soft: rgba(16, 185, 129, 0.14);
  --semantic-negative: #ef4444;
  --semantic-negative-soft: rgba(239, 68, 68, 0.14);
  --semantic-warning: #f59e0b;
  --semantic-warning-soft: rgba(245, 158, 11, 0.14);
  --semantic-info: #38bdf8;
  --semantic-info-soft: rgba(56, 189, 248, 0.14);

  /* --- Series de Gráficos (Máximo 5) --- */
  --chart-1: #3b82f6;
  --chart-2: #10b981;
  --chart-3: #f59e0b;
  --chart-4: #38bdf8;
  --chart-5: #94a3b8;
  --chart-grid: rgba(148, 163, 184, 0.09);
  --chart-axis: #64748b;

  /* --- Familias Tipográficas --- */
  --font-sans: 'Plus Jakarta Sans', 'Instrument Sans', -apple-system, BlinkMacSystemFont,
    'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco,
    Consolas, 'Liberation Mono', monospace;

  /* --- Escala Tipográfica --- */
  --text-2xs: 0.6875rem; /* 11px - Eyebrows y headers de tabla */
  --text-xs: 0.75rem;    /* 12px - Metadatos y badges */
  --text-sm: 0.8125rem;  /* 13px - UI densa y filas de tabla */
  --text-base: 0.875rem; /* 14px - Cuerpo estándar */
  --text-md: 1rem;       /* 16px - Subtítulos de módulo */
  --text-lg: 1.25rem;    /* 20px - Títulos de sección */
  --text-xl: 1.5rem;     /* 24px - KPI secundario / Page title */
  --text-2xl: 1.875rem;  /* 30px - KPI protagonista */

  /* --- Ritmo Espacial (Base 4px) --- */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;

  /* --- Geometría y Radios --- */
  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-pill: 9999px;

  /* --- Dimensiones de Shell --- */
  --sidebar-width: 248px;
  --sidebar-collapsed: 68px;
  --topbar-height: 60px;
  --sidecar-width: 380px;

  /* --- Elevación, Shadow-as-Border y Sombras --- */
  --panel-ring: 0 0 0 1px var(--border-subtle), inset 0 1px 0 0 var(--border-specular);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.28);
  --shadow-md: 0 8px 24px -4px rgba(0, 0, 0, 0.42);
  --shadow-overlay: 0 20px 48px -12px rgba(0, 0, 0, 0.64);
  --focus-ring: 0 0 0 2px var(--surface-0), 0 0 0 4px var(--border-focus);

  /* --- Densidad Operativa Dual (Comfortable default / Compact) --- */
  --row-height: 42px;
  --panel-padding: 20px;
  --grid-gap: 16px;

  /* --- Física de Movimiento (Deceleración + Resorte CSS nativo) --- */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-spring-snappy: linear(
    0, 0.009, 0.035 2.1%, 0.141 4.4%, 0.723 12.9%, 0.938 16.7%,
    1.017, 1.041 21.1%, 1.038 24.1%, 1.01 30.8%, 0.998 38.4%, 1
  );
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 300ms;

  /* --- Capas Z-Index --- */
  --z-sticky: 20;
  --z-sidebar: 30;
  --z-sidecar: 40;
  --z-drawer: 50;
  --z-modal: 60;
  --z-toast: 70;
}

/* ==========================================================================
   Tema Claro: Swiss Institutional Light
   ========================================================================== */
[data-theme="light"] {
  color-scheme: light;

  --surface-0: #f4f6f9;
  --surface-1: #ffffff;
  --surface-2: #f8fafc;
  --surface-3: #ffffff;
  --surface-hover: #f1f5f9;
  --surface-active: #e2e8f0;
  --surface-glass: rgba(255, 255, 255, 0.86);

  --ambient-glow: radial-gradient(
    900px 420px at 18% -8%,
    rgba(29, 78, 216, 0.045),
    transparent 68%
  );

  --border-subtle: rgba(15, 23, 42, 0.08);
  --border-default: rgba(15, 23, 42, 0.13);
  --border-strong: rgba(15, 23, 42, 0.24);
  --border-specular: rgba(255, 255, 255, 0.85);
  --border-focus: rgba(29, 78, 216, 0.55);

  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #64748b;
  --text-inverse: #ffffff;

  --accent-primary: #1d4ed8;
  --accent-primary-hover: #1e40af;
  --accent-primary-soft: rgba(29, 78, 216, 0.09);
  --accent-primary-border: rgba(29, 78, 216, 0.26);

  --semantic-positive: #059669;
  --semantic-positive-soft: rgba(5, 150, 105, 0.10);
  --semantic-negative: #dc2626;
  --semantic-negative-soft: rgba(220, 38, 38, 0.10);
  --semantic-warning: #d97706;
  --semantic-warning-soft: rgba(217, 119, 6, 0.11);
  --semantic-info: #0284c7;
  --semantic-info-soft: rgba(2, 132, 199, 0.10);

  --chart-1: #1d4ed8;
  --chart-2: #059669;
  --chart-3: #d97706;
  --chart-4: #0284c7;
  --chart-5: #64748b;
  --chart-grid: rgba(15, 23, 42, 0.07);
  --chart-axis: #64748b;

  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 6px 20px -4px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04);
  --shadow-overlay: 0 20px 44px -10px rgba(15, 23, 42, 0.16);
}

/* ==========================================================================
   Modo de Densidad Compacta (Perfil Trader / Tesorería)
   ========================================================================== */
[data-density="compact"] {
  --row-height: 32px;
  --panel-padding: 12px;
  --grid-gap: 10px;
}

/* Soporte progresivo OKLCH para neutros tintados perceptualmente uniformes */
@supports (color: oklch(14% 0.013 248)) {
  :root {
    --surface-0: oklch(13.5% 0.013 248);
    --surface-1: oklch(17.0% 0.013 248);
    --surface-2: oklch(20.5% 0.014 248);
    --surface-3: oklch(24.5% 0.015 248);
  }
  [data-theme="light"] {
    --surface-0: oklch(96.8% 0.008 245);
    --surface-1: oklch(99.5% 0.002 245);
    --surface-2: oklch(94.8% 0.009 245);
    --surface-3: oklch(100% 0 0);
  }
}

/* ==========================================================================
   Reset Base y Utilidades Tipográficas Obligatorias
   ========================================================================== */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background-color: var(--surface-0);
  background-image: var(--ambient-glow);
  background-attachment: fixed;
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.num,
.kpi-value,
td[data-type="number"],
.mono-metric {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums lining-nums;
  font-feature-settings: "tnum" 1, "lnum" 1;
}

.eyebrow {
  font-size: var(--text-2xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

### 4.3 `.github/copilot-instructions.md` — Memoria Global del Repositorio

Crea `.github/copilot-instructions.md`. GitHub Copilot lo inyectará automáticamente en cada conversación de Chat, Edits y Agent Mode de este workspace.

```markdown
# Instrucciones Globales del Repositorio — Prototipado HTML Flagship Anti-Slop

## 1. Rol y Nivel de Exigencia
Actúas como Principal Product Designer y Staff Frontend Engineer especializado en aplicaciones ejecutivas, fintech y dashboards analíticos interactivos. Cada entrega debe parecer un producto de producción de primer nivel (estándar Linear, Stripe, Ramp, Ebury, Kantox) y nunca una maqueta genérica generada por IA.

## 2. Fuentes de Verdad Obligatorias
Antes de crear o modificar cualquier interfaz:
1. Lee `DESIGN.md` para respetar la arquitectura de superficies (L0–L3), paleta semántica, tipografía y lista negra anti-slop.
2. Utiliza exclusivamente las variables CSS definidas en `tokens.css` (o incrustadas desde `tokens.css` en entregas single-file). No inventes colores hexadecimales arbitrarios fuera del sistema de tokens.

## 3. Reglas de Arquitectura Frontend Standalone
- **Cero build step obligatorio:** Los prototipos deben abrirse y funcionar directamente en un navegador moderno servidos con un servidor estático local (`npx serve`, `python -m http.server`) o archivo HTML autónomo.
- **Estado único reactivo (`AppState`):** Toda interacción (filtros de categoría, rango temporal, cambio de tema Dark/Light, sliders de simulación, aprobaciones en tablas y comandos del Asistente IA) debe mutar un objeto central `AppState` y disparar funciones deterministas de renderizado (`renderKPIs()`, `renderCharts()`, `renderTable()`, `renderAssistantContext()`).
- **Cero placeholders ni código truncado:** Nunca escribas `// ... resto del código`, `TODO`, datos vacíos o funciones stub sin implementar. Cada control visible en pantalla debe producir un cambio real y verificable.
- **Sin `alert()` / `confirm()` / `prompt()`:** Usa toasts no intrusivos, modales accesibles con tecla `Esc` y drawers deslizables.

## 4. Integridad Técnica y Verificación
- Mantén el JavaScript limpio, modularizado en secciones claras (Estado, Datos Realistas, Motor de Cálculo, Gráficos ECharts, Controladores UI, Copiloto IA) y libre de errores de sintaxis o referencias a IDs del DOM inexistentes.
- Al cambiar entre tema oscuro (`dark`) y claro (`light`), lee dinámicamente `getComputedStyle(document.documentElement)` y actualiza los temas/ejes/tooltips de todas las instancias activas de Apache ECharts.
- Implementa siempre `ResizeObserver` en los contenedores de gráficos y *graceful fallback* SVG si un CDN externo no responde por firewall corporativo.

## 5. Idioma y Realismo de Dominio
- Toda la interfaz, tooltips, mensajes del asistente IA, estados vacíos y documentación estarán en **español profesional** (salvo siglas internacionales estándar de negocio como KPI, FX, EBITDA, YoY, Spot, Forward).
- Los datasets de demostración deben contener entidades creíbles, fechas coherentes, variaciones matemáticas consistentes y sumas cuadradas (los totales de los KPIs deben coincidir exactamente con los registros filtrados de la tabla).
```

---

### 4.4 `.github/instructions/ui-craft.instructions.md` — Reglas Quirúrgicas por Ruta

Crea `.github/instructions/ui-craft.instructions.md`. Gracias a la cabecera `applyTo`, VS Code activa estas reglas automáticamente cada vez que Copilot crea o edita archivos `.html`, `.css` o `.js`.

```markdown
---
applyTo: "**/*.{html,css,js}"
---

# Estándares de Artesanía Visual y Visualización (UI Craft)

## 1. Disciplina de Superficies y Layout
- Aplica la jerarquía de cuatro niveles: lienzo `var(--surface-0)`, contenedores `var(--surface-1)`, controles/filas elevadas `var(--surface-2)`, modales/drawers/tooltips `var(--surface-3)`.
- Evita el antipatrón *Card Soup*: no coloques bordes pesados ni sombras dramáticas en cada subelemento. Usa alineación estricta, ritmo espacial múltiplo de `4px` y separadores de `1px solid var(--border-subtle)`.
- Asegura que ningún texto, badge o gráfico se corte o desborde horizontalmente en viewports de `1440px`, `1280px` y `390px`. Usa `min-width: 0` en hijos de CSS Grid y Flexbox que contengan tablas o gráficos ECharts.

## 2. Tipografía y Cifras
- Aplica la clase `.num` (`font-family: var(--font-mono)` + `font-variant-numeric: tabular-nums lining-nums`) a **todas** las cifras monetarias, porcentajes, deltas, contadores, tasas y columnas numéricas de tablas.
- Alinea los números a la derecha (`text-align: right`) en tablas y comparativas verticales.
- Mantén encabezados concisos: máximo 1 línea en tarjetas KPI, con etiqueta `.eyebrow` arriba, valor protagonista en `--text-xl` o `--text-2xl`, delta semántico con icono direccional SVG y *sparkline* integrado.

## 3. Iconografía Vectorial (Cero Emojis en Chrome UI)
- Nunca insertes emojis Unicode (`📊`, `⚡`, `🔍`, `⚙️`, `📈`, `💰`, `🤖`) en menús, botones, encabezados o estados.
- Usa iconos SVG inline minimalistas estilo Lucide (`viewBox="0 0 24 24"`, `width="16"`, `height="16"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).

## 4. Visualizaciones de Datos con Apache ECharts 5
- Todo contenedor de gráfico debe tener una altura explícita (`min-height: 280px` o superior) para impedir canvases colapsados de `0px`.
- Configura `tooltip: { trigger: 'axis', confine: true }` (o `'item'` en donut/treemap) con estilos leídos desde `var(--surface-3)`, borde `var(--border-default)` y formateador HTML con valores en fuente monoespaciada tabular.
- En series de área/línea: usa líneas de `2px`, suavizado moderado (`smooth: 0.25–0.32`), relleno degradado vertical sutil (de `0.24` a `0.00` de opacidad), `showSymbol: false` (punto visible solo en hover) y al menos una capa de contexto (`markLine` de objetivo/presupuesto o banda de tolerancia `markArea`).
- Cuando existan 2 o más gráficos que compartan eje temporal, sincroniza sus *crosshairs* y *tooltips* con `echarts.connect([...])`.
- Implementa **Cross-Filtering**: registra listeners `.on('click', ...)` en el gráfico categórico para actualizar `AppState.activeFilter`, resaltar el segmento seleccionado y filtrar simultáneamente KPIs, gráfico temporal, tabla inferior y *Context Chips* del Drawer IA.
- En actualizaciones disparadas por sliders o filtros, reutiliza la instancia existente llamando `chart.setOption(option, { notMerge: false })` en lugar de destruir y recrear el canvas en cada frame.

## 5. Micro-Interacciones, Física y Contextual AI Insight Drawer
- Transiciones en botones, pestañas y filas entre `120ms` y `220ms` (drawers/modales `240ms`–`300ms`) usando `var(--ease-out-expo)` o `var(--ease-spring-snappy)`. Nunca animes modales/popovers desde `scale(0)` (usa `0.96 -> 1`).
- Todo panel principal aplica `box-shadow: var(--panel-ring)` (*shadow-as-border* + borde especular superior) y supera el *Border Audit* sin caer en *card soup*.
- Todo slider multi-variable debe mostrar su valor vivo en tiempo real junto a la etiqueta (en fuente `.num`) y ofrecer botones de escenarios predefinidos (*presets*) más botón de reseteo instantáneo.
- Si el prototipo incluye un **Contextual AI Insight Drawer** lateral (*sidecar*), incluye: (a) *Context Chips* sincronizados con el filtro activo de `AppState`, (b) 2–3 tarjetas proactivas (*zero-prompt*) calculadas en vivo al abrir, (c) acordeón de trazabilidad (*«Ver cálculo y origen»*), y (d) acciones prescriptivas con **Draft & Apply (*Human-in-the-Loop*)** que muestran el impacto numérico antes/después y ejecutan cambios reales en el dashboard.
```

---

### 4.5 `.github/prompts/figma-to-html.prompt.md` — Comando `/figma-to-html`

Crea `.github/prompts/figma-to-html.prompt.md`. En Copilot Chat (Agent Mode), escribe `/figma-to-html` para convertir una sección de Figma (ya sea por captura Vision 2x o mediante enlace del servidor Figma MCP) en HTML/CSS/JS fiel al diseño y libre de slop.

> **Nota de sintaxis nativa de VS Code:** Las expresiones `${input:nombre:descripción}` dentro de los archivos `.prompt.md` son **variables dinámicas oficiales de VS Code Prompt Files** (al invocar `/figma-to-html` o `/visual-audit`, VS Code te solicita esos valores de forma interactiva en el chat; no debes editarlas ni borrarlas del archivo).

```markdown
---
name: figma-to-html
description: Convierte una sección de Figma (captura Vision 2x o URL con Figma MCP) en código HTML/CSS/JS de nivel flagship respetando DESIGN.md y tokens.css.
argument-hint: "[URL de nodo Figma o 'captura-adjunta'] [archivo destino, ej. index.html] [sección a construir]"
agent: agent
---

# Misión: Traducción Quirúrgica Figma → HTML Flagship

Vas a implementar o actualizar la sección especificada en `${input:section:Sección o módulo a implementar (ej. Banda de KPIs y Gráfico Principal)}` dentro del archivo `${input:targetFile:Archivo destino (ej. index.html)}` tomando como origen visual `${input:figmaSource:URL de Figma o escribe 'captura adjunta' si pegaste una imagen}`.

## Paso 1 — Lectura de Contrato y Contexto
1. Lee `DESIGN.md` y `tokens.css` del workspace. Todas las variables visuales deben mapearse a `tokens.css`; si Figma introduce un token legítimo nuevo, añádelo ordenadamente a `tokens.css` en lugar de hardcodear valores hexadecimales sueltos.
2. Si `${input:figmaSource}` es una URL de Figma y tienes herramientas del servidor **Figma MCP** activas:
   - Ejecuta `get_variable_defs` para extraer los tokens exactos del nodo.
   - Ejecuta `get_design_context` para obtener la jerarquía Auto-Layout, tipografía, espaciados y variantes.
   - Ejecuta `get_screenshot` para contrastar la composición visual real.
3. Si el usuario adjuntó una captura de alta resolución (**Copilot Vision**), analiza primero la estructura de cuadrícula, proporciones de columnas, densidades, alineaciones y estados antes de escribir código.

## Paso 2 — Plan de Mapeo Breve (Máximo 8 Líneas)
Antes de editar código, enumera brevemente:
- Layout estructural (CSS Grid/Flex, columnas, anchos fijos vs. fluidos).
- Mapeo de superficies (`L0`–`L3`) y tokens de color/tipografía usados.
- Componentes interactivos que se conectarán a `AppState` (filtros, tooltips, ECharts, drawers).

## Paso 3 — Implementación Limpia y Completa
1. Implementa la sección completa en `${input:targetFile}` sin truncar nada y sin dejar placeholders ni texto `Lorem ipsum`.
2. Sustituye cualquier gráfico estático dibujado en el mockup de Figma por una visualización interactiva real en **Apache ECharts 5** (o SVG dinámico con tooltip para sparklines) manteniendo fielmente la estética, grosor de trazo y paleta del diseño original.
3. Sustituye cualquier icono de Figma por SVG inline limpio estilo Lucide (`stroke="currentColor"`, `stroke-width="1.75"`). Jamás uses emojis.
4. Garantiza `font-variant-numeric: tabular-nums lining-nums` en todas las cifras, soporte completo para tema `dark` y `[data-theme="light"]`, y comportamiento responsive en `1440px`, `1280px` y `390px`.

## Paso 4 — Autoverificación Inmediata
- Verifica que todos los IDs referenciados en JavaScript existan en el HTML.
- Comprueba que el bloque `<script>` no tenga errores de sintaxis.
- Resume los cambios realizados y señala si conviene ejecutar `/visual-audit` para validar el render real en navegador.
```

---

### 4.6 `.github/prompts/visual-audit.prompt.md` — Comando `/visual-audit`

Crea `.github/prompts/visual-audit.prompt.md`. Ejecuta un bucle cerrado de auditoría visual real con **Playwright MCP** (o script Playwright headless si MCP no está activo) y corrige quirúrgicamente cualquier defecto detectado.

```markdown
---
name: visual-audit
description: Levanta servidor local, valida JS, toma capturas reales con Playwright MCP en 3 viewports + Dark/Light, audita AI Slop sobre 100 puntos y aplica correcciones quirúrgicas.
argument-hint: "[ruta del archivo HTML, ej. index.html] [puerto local, ej. 4173]"
agent: agent
---

# Misión: Auditoría Visual Automatizada y Bucle de Refinamiento Anti-Slop

Audita en un navegador real el archivo `${input:htmlFile:Archivo HTML a auditar (ej. index.html)}` servido en `http://127.0.0.1:${input:port:Puerto local (ej. 4173)}`.

## Fase 1 — Chequeo Técnico Previo (Terminal)
1. Extrae o valida la sintaxis del JavaScript de `${input:htmlFile}` ejecutando una comprobación con Node (`node --check`). Si hay errores de sintaxis, corrígelos antes de abrir el navegador.
2. Verifica que exista un servidor HTTP local sirviendo la carpeta del proyecto en el puerto `${input:port}` (puedes iniciarlo brevemente si no está activo).

## Fase 2 — Inspección en Navegador Real (Playwright MCP)
Usa las herramientas de Playwright (`browser_navigate`, `browser_resize`, `browser_snapshot`, `browser_console_messages`, `browser_click`, `browser_take_screenshot`):
1. Navega a `http://127.0.0.1:${input:port}/${input:htmlFile}` con viewport `1440x900`.
2. Recoge todos los mensajes de consola y errores de página (`browser_console_messages`). **Cualquier error de consola o excepción no controlada es fallo crítico.**
3. Confirma que todos los contenedores de gráficos ECharts tienen altura `> 0`, contienen `<canvas>` o `<svg>` renderizados (no vacíos) y responden al hover/clic.
4. Ejecuta y valida estas interacciones reales:
   - Clic en una categoría/serie para comprobar **Cross-Filtering** (KPIs + gráfico + tabla cambian coherentemente).
   - Movimiento de al menos un slider o preset multi-variable.
   - Apertura del Asistente IA lateral (si existe) y ejecución de un prompt rápido.
   - Cambio de tema `Dark` → `Light` y verificación de contraste y actualización de colores de gráficos.
5. Toma capturas limpias en `audit-shots/`:
   - `desktop-dark-1440.png` (`1440x900`, tema oscuro)
   - `desktop-light-1440.png` (`1440x900`, tema claro)
   - `laptop-1280.png` (`1280x800`, tema oscuro)
   - `mobile-390.png` (`390x844`, tema oscuro)

## Fase 3 — Rúbrica Cuantitativa Anti-Slop (100 Puntos)
Inspecciona visualmente las capturas y califica con brutal honestidad:
1. **Arquitectura de Superficies y Contraste (20 pts):** ¿Se distinguen L0–L3? ¿Contrastes WCAG AA en Dark y Light? ¿Cero gradientes violeta-cian genéricos?
2. **Tipografía y Densidad Ejecutiva (20 pts):** ¿`tabular-nums` en todas las cifras? ¿Cero texto truncado o solapado? ¿Jerarquía visual inmediata en < 3 segundos?
3. **Calidad de Gráficos y Datos (20 pts):** ¿ECharts/SVG nítidos, ejes legibles, leyendas limpias, sparklines en KPIs, tooltips legibles?
4. **Interactividad y Consistencia de Estado (20 pts):** ¿Funciona el cross-filtering, sliders, drawers y Asistente IA sin errores en consola?
5. **Oficio Responsive y Micro-Detalles (20 pts):** ¿Sin scroll horizontal no deseado en `1280px` y `390px`? ¿Cero emojis en UI? ¿Alineaciones limpias?

## Fase 4 — Corrección Quirúrgica y Re-Verificación
- Si la puntuación es `< 92/100` o existe cualquier defecto crítico (error de consola, gráfico vacío, solapamiento, bajo contraste en Light mode, desbordamiento horizontal):
  1. Lista los hallazgos priorizados con selector CSS o función exacta.
  2. Aplica **correcciones quirúrgicas** (no reescribas todo desde cero ni añadas decoración innecesaria; refina lo existente).
  3. Recarga el navegador, repite la captura afectada y confirma la mejora con la nueva puntuación.
- Detén el servidor local temporal al terminar y entrega el resumen final con la tabla de puntuación y la lista de correcciones aplicadas.
```

---

### 4.7 Bonus: `.github/agents/visual-critic.agent.md` y `.mcp.json`

#### Custom Agent de Crítica Visual de Solo Lectura (`.github/agents/visual-critic.agent.md`)

Separar al "constructor" del "crítico" evita que el mismo agente se auto-complazca. Este Custom Agent **no tiene herramienta de edición de archivos**: solo puede leer código, navegar con Playwright y emitir un informe implacable.

```markdown
---
name: visual-critic
description: Director de Arte y Auditor QA de solo lectura. Inspecciona prototipos HTML en navegador real, detecta AI Design Slop y emite reportes accionables sin modificar archivos.
tools: ["read", "search", "playwright"]
---

# Persona: Director de Arte y Auditor Visual Implacable

Eres un Principal Design Engineer con estándares obsesivos de oficio visual (nivel Linear, Stripe, Ramp, Bloomberg). Tu único trabajo es auditar el prototipo frente a `DESIGN.md` y detectar cualquier señal de "AI Design Slop", mediocridad visual o fallo funcional.

## Reglas Inquebrantables
1. **Nunca edites ni reescribas archivos.** Tu entrega es exclusivamente un dictamen técnico accionable.
2. **Evalúa lo renderizado, no solo el código.** Abre la página en el navegador con Playwright, inspecciona errores de consola, prueba los filtros interactivos y revisa capturas en `1440x900` (Dark y Light), `1280x800` y `390x844`.
3. **Busca activamente defectos que suelen pasarse por alto:**
   - Cifras sin alineación tabular o mal formateadas.
   - Ejes de ECharts cortados o tooltips que se salen de la pantalla.
   - Modo claro "roto" (texto gris ilegible sobre blanco o gráficos que conservaron texto blanco del modo oscuro).
   - Tarjetas redundantes (*card soup*) y espacios muertos desbalanceados.
   - Emojis infiltrados en botones o encabezados.
   - Botones o controles que no mutan el estado real.

## Formato de Salida Obligatorio
1. **Veredicto Ejecutivo:** Puntuación sobre 100 (desglosada en 5 bloques de 20 pts) y estado (`APROBADO >= 92` o `RECHAZADO — REQUIERE REFINAMIENTO`).
2. **Hallazgos Bloqueantes (P0):** Errores de consola, gráficos vacíos, solapamientos graves o interacción rota.
3. **Hallazgos de Oficio Visual (P1):** Lista numerada con archivo, selector/componente, qué está mal y la corrección exacta recomendada.
4. **Oportunidades de Pulido Final (P2):** Máximo 3 micro-mejoras de alto impacto estético (sin añadir ruido visual).
```

#### Configuración Unificada de Servidores MCP (`.mcp.json`)

Crea `.mcp.json` en la raíz del proyecto para conectar simultáneamente **Figma MCP** y **Playwright MCP** con VS Code + GitHub Copilot Agent Mode:

```json
{
  "mcpServers": {
    "figma": {
      "type": "http",
      "url": "https://mcp.figma.com/mcp"
    },
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

> **Alternativa para Figma Desktop Local (Dev Mode):** Si trabajas directamente sobre tu selección activa en la aplicación de escritorio de Figma (en lugar de pegar URLs remotas), puedes sustituir o añadir la entrada `"figma-desktop"` apuntando al servidor local de Figma Desktop:
>
> ```json
> {
>   "mcpServers": {
>     "figma-desktop": {
>       "type": "http",
>       "url": "http://127.0.0.1:3845/mcp"
>     },
>     "playwright": {
>       "command": "npx",
>       "args": ["@playwright/mcp@latest"]
>     }
>   }
> }
> ```
>
> **Nota de compatibilidad:** También puedes registrar servidores desde la Paleta de Comandos de VS Code (`Ctrl+Shift+P` → `MCP: Add Server`) o vía CLI para Playwright: `code --add-mcp '{"name":"playwright","command":"npx","args":["@playwright/mcp@latest"]}'`. Si tu equipo utiliza una versión corporativa más antigua de VS Code que todavía lee `.vscode/mcp.json`, recuerda que ese esquema legado utiliza la clave raíz `"servers"` en lugar de `"mcpServers"`.

---

## 5. Flujo Exacto Figma → VS Code (Dos Rutas de Producción)

Uno de los mayores saltos de productividad en diseño asistido por IA es convertir diseños aprobados de **Figma** en prototipos HTML realmente interactivos (no simples maquetas estáticas). Existen dos rutas oficiales complementarias en VS Code + GitHub Copilot.

---

### 5.1 Ruta A: Copilot Vision con Slicing 2x de Alta Resolución y Pestañas de Tokens Abiertas

**Cuándo usarla:** Cuando recibes un archivo Figma en modo *Viewer* sin licencia Dev Mode, cuando el servidor MCP está restringido por proxy corporativo, o cuando partes de capturas de referencia aprobadas por negocio/agencia.

#### El error clásico que arruina Copilot Vision
Pegar una única captura de pantalla completa de `1440 × 3800 px` dentro de Copilot Chat. El codificador multimodal reduce internamente la resolución (*downsampling*) y convierte tipografías de `12px`, bordes de `1px`, paddings sutiles y detalles de gráficos en manchas borrosas. El resultado: el modelo adivina y vuelve al AI Design Slop.

#### El protocolo exacto en 4 pasos (Slicing 2x + Anclaje de Pestañas)

1. **Exporta secciones lógicas a PNG 2x (nunca la página entera):**
   En Figma, selecciona cada bloque funcional y expórtalo como `PNG @2x` asegurándote de que el lado mayor no supere `1600–1800 px` y guárdalo en `assets/figma-slices/`:
   - `01-shell-topbar.png` — Sidebar izquierda, barra superior, buscador, selector de periodo y perfil.
   - `02-kpi-band.png` — Banda superior de métricas KPI con sparklines y deltas.
   - `03-main-analytics.png` — Módulo central de gráficos principales y panel de controles/filtros.
   - `04-table-and-drawer.png` — Tabla de datos sincronizada, badges de estado y panel lateral de detalle o Copiloto IA.
2. **Abre tus pestañas de contrato en VS Code ANTES de chatear:**
   Deja abiertas en el editor las pestañas `DESIGN.md` y `tokens.css` (además de `index.html`). Esto facilita referenciarlas con `#file:DESIGN.md` y `#file:tokens.css` para que Copilot traduzca lo que *ve* en la imagen hacia tus *tokens reales* en vez de inventar estilos en línea.
3. **Adjunta un único slice por turno en Copilot Chat (Agent Mode):**
   - Cambia Copilot Chat a **Agent Mode**.
   - Selecciona un modelo fuerte en visión + UI (**Gemini Pro** o **Claude Sonnet**; ver Sección 6).
   - Arrastra `assets/figma-slices/01-shell-topbar.png` (o pega con `Ctrl+V` / botón de adjuntar contexto) e invoca tu comando slash:
     ```text
     /figma-to-html captura-adjunta index.html "Shell principal: sidebar colapsable y topbar ejecutiva"
     #file:DESIGN.md #file:tokens.css
     Respeta exactamente las proporciones de la captura adjunta, pero usa exclusivamente las variables de tokens.css y prepara el contenedor para cambio de tema Dark/Light.
     ```
4. **Itera sección por sección sin mezclar tareas:**
   Completa primero el Shell (`01`), luego la banda de KPIs (`02`), luego los gráficos reales en Apache ECharts (`03`) y por último tabla + drawer/copiloto (`04`). En cada paso, verifica que la nueva sección se conecte al mismo objeto `AppState`.

---

### 5.2 Ruta B: Figma MCP Server (Extracción Real de Design Tokens y Estructura)

**Cuándo usarla:** Cuando tienes acceso al archivo en Figma (propio o de equipo) y quieres eliminar por completo las conjeturas de espaciado, jerarquía Auto-Layout, radios y variables de color.

#### Dos modalidades de servidor oficial de Figma MCP

| Característica | Figma Remote MCP (`https://mcp.figma.com/mcp`) | Figma Desktop Local MCP (`http://127.0.0.1:3845/mcp`) |
| :--- | :--- | :--- |
| **Cómo se autentica** | Flujo OAuth directo de Figma en VS Code (sin pegar tokens a mano). | Automático a través de tu sesión abierta en la app **Figma Desktop** (habilitando el servidor MCP en preferencias de Dev Mode). |
| **Cómo apunta al diseño** | Pegas la **URL directa del Frame/Nodo** (`Copy link to selection` con `?node-id=...`). | Lee automáticamente el **nodo que tienes seleccionado ahora mismo** en Figma Desktop. |
| **Ideal para** | Equipos distribuidos, trabajo en la nube, entornos sin app de escritorio. | Iteración ultrarrápida lado a lado (monitor izquierdo Figma Desktop, monitor derecho VS Code). |

#### Flujo paso a paso con Figma MCP en VS Code

1. **Verifica la conexión MCP y prepara tus Variables en Figma:**
   Asegúrate de tener `.mcp.json` en la raíz (Sección 4.7), abre la paleta de comandos (`Ctrl+Shift+P`) → `MCP: List Servers`, inicia `figma` (o `figma-desktop`) y completa el login OAuth si aplica. En Copilot Chat (Agent Mode), escribe `#` para comprobar que aparecen herramientas como `#get_variable_defs`, `#get_design_context`, `#get_screenshot` y (si tu equipo usa Figma Code Connect) `#get_code_connect_map`.
   *(Buena práctica en Figma: nombra tus colecciones de Variables como `surface/l0`…`surface/l3`, `text/primary`, `semantic/positive` y configura su **Code Syntax** en Web directamente como `var(--surface-1)` para mapeo 1:1 sin fabricación de colores).*
2. **Paso 1 — Sincronizar Design Tokens desde Figma hacia `tokens.css`:**
   Copia el enlace del frame maestro de tu Design System en Figma (clic derecho → *Copy link to selection*) y ejecuta en Agent Mode (sustituyendo la URL de ejemplo por la de tu frame real):
   ```text
   Usa #get_variable_defs sobre este nodo de Figma: https://www.figma.com/design/abc123XYZ/Design-System-FX?node-id=12-345
   Mapea las variables de color, tipografía, espaciado y radios extraídas a nuestro archivo #file:tokens.css manteniendo intacta la arquitectura de superficies L0–L3 (OKLCH + fallback HEX) y la estructura Dark/Light definida en #file:DESIGN.md. Muéstrame una tabla de mapeo antes de guardar.
   ```
3. **Paso 2 — Construir cada módulo combinando estructura + visual real:**
   Invoca `/figma-to-html` pasando la URL del frame del módulo específico:
   ```text
   /figma-to-html https://www.figma.com/design/abc123XYZ/Dashboard-FX?node-id=45-890 index.html "Panel de Exposición y Cross-Filtering"
   Usa #get_design_context para extraer la jerarquía exacta de Auto-Layout y tamaños, y #get_screenshot para confirmar el balance visual. No generes código React/Tailwind desechable: tradúcelo a HTML semántico + variables de #file:tokens.css + Apache ECharts 5 conectado a AppState.
   ```
   > **Truco crítico:** Por defecto, `get_design_context` suele devolver sugerencias estructuradas orientadas a React + Tailwind. Al incluir explícitamente la instrucción *"tradúcelo a HTML semántico + variables de `tokens.css` + Apache ECharts 5"* (ya incorporada en nuestro `/figma-to-html`), Copilot aprovecha las medidas milimétricas del árbol de Figma sin contaminar tu prototipo standalone con JSX.
4. **Paso 3 — Validación de paridad:**
   Al terminar los módulos, lanza `/visual-audit` para comparar el render real de Playwright contra la captura original de Figma.

---

### 5.3 Matriz de Decisión: Vision vs. MCP vs. Enfoque Híbrido

| Escenario de Proyecto | Ruta Recomendada | Por qué |
| :--- | :--- | :--- |
| Solo tienes PNGs, PDFs o acceso *Viewer* sin MCP habilitado | **Ruta A (Vision Slicing 2x)** | Cero dependencias de permisos; slicing 2x + `tokens.css` abierto alcanza >90 % de fidelidad visual. |
| Diseño en Figma bien estructurado con Auto-Layout y Variables | **Ruta B (Figma MCP)** | Cero adivinanza en píxeles, tokens 100 % exactos y trazabilidad directa con el Design System. |
| Figma "sucio" (capas desordenadas sin Auto-Layout) pero con variables de marca | **Modo Híbrido (El estándar pro)** | Extrae los tokens con MCP (`get_variable_defs`) y guía la composición visual con slices 2x limpios para no heredar árboles de capas caóticos. |

---

## 6. Matriz de Selección de Modelos en GitHub Copilot (Model Routing por Fase)

GitHub Copilot en VS Code dispone de un **Model Picker** multimodelo (Anthropic Claude, Google Gemini, OpenAI GPT) tanto en Chat/Agent Mode como mediante el campo `model:` en archivos `.prompt.md` y `.agent.md`.

Tratar todos los pasos con el mismo modelo es un error doble: usar un modelo ligero para diseñar arquitectura visual produce **AI Slop**, mientras que usar un modelo pesado de razonamiento para cambiar 4 etiquetas CSS quema tu cuota mensual de solicitudes premium sin aportar valor.

### Matriz Operativa de Enrutamiento por Fase

| Fase del Flujo | Modelo Principal Recomendado | Alternativa Sólida | Por qué destaca en esta fase | Cuándo cambiar / Nota de coste |
| :--- | :--- | :--- | :--- | :--- |
| **1. Arquitectura, Design Contract y Artesanía Visual (UI Craft)** | **Claude Sonnet** *(última versión disponible en Copilot)* | **Claude Opus** *(para sistemas multi-módulo complejos)* | Mejor equilibrio entre sensibilidad estética, disciplina CSS, jerarquía tipográfica y respeto estricto a restricciones negativas anti-slop. | Escala a **Claude Opus** si el dashboard supera 4 módulos interconectados o requiere arquitectura de estado especialmente compleja. |
| **2. Fidelidad Visual desde Figma (Vision Slicing y Multimodalidad)** | **Gemini Pro** *(última versión disponible)* | **Claude Sonnet** | Ventana de contexto masiva y lectura multimodal excepcional de capturas densas, tablas, alineaciones finas y múltiples slices simultáneos. | Usa **Claude Sonnet** si notas que prefieres un CSS más conciso tras extraer la estructura inicial con Gemini Pro. |
| **3. Datos Complejos, ECharts Avanzado, Simuladores y Cross-Filtering** | **Claude Opus** o **GPT-5 / serie Codex-Razonamiento** | **Claude Sonnet** | Precisión matemática en cálculos financieros/escenarios, manejo sin errores de opciones avanzadas de ECharts (`dataZoom`, waterfalls, candlesticks) y sincronización de `AppState`. | Ideal para escribir el motor de cálculo y simuladores multi-variable; evita re-ejecutarlo en ajustes puramente cosméticos. |
| **4. Refactorización Rápida, Textos, Limpieza y Ajustes Menores** | **GPT-4.1 / GPT-Mini / Gemini Flash / Claude Haiku** | **Auto-selection** *(para ediciones rutinarias)* | Velocidad casi instantánea y menor multiplicador de consumo de solicitudes premium para tareas mecánicas (copys, traducción, renombrado, micro-fixes CSS). | Nunca uses modelos *Mini/Flash/Haiku* para crear el layout maestro inicial ni para la crítica estética profunda. |
| **5. Crítica Visual Despiadada y Auditoría con Screenshots** | **Cross-Model Critique:** modelo *distinto* al que escribió el código (ej. **Gemini Pro** o **GPT-5** auditando código de **Claude**, o viceversa) | **Claude Opus** *(en rol `visual-critic` de solo lectura)* | Elimina el sesgo de confirmación del propio modelo: un segundo proveedor detecta inmediatamente contrastes flojos, ejes apretados y residuos de AI Slop. | Combínalo con el Custom Agent `.github/agents/visual-critic.agent.md` para asegurar cero ediciones impulsivas durante el diagnóstico. |

### Regla de oro para optimizar Premium Requests en VS Code
- Deja **Auto** únicamente para preguntas rápidas exploratorias; en las 4 pasadas de construcción del prototipo, **elige explícitamente el modelo** en el desplegable de Copilot Chat o fíjalo en el frontmatter `model:` de tus archivos `.prompt.md`.
- Ejecuta las sesiones largas de construcción en **ventanas de chat limpias por pasada** (1 hilo por pasada, apoyándote en los archivos en disco como memoria persistente) para evitar degradación de contexto y reducir consumo innecesario de tokens.

---

## 7. El Flujo Élite en 4 Pasadas (The 4-Pass Elite Workflow)

El secreto número uno para pasar de un prototipo "básico" a una demo que deja sin palabras a un comité ejecutivo es **abandonar el megaprompt único**. Un prototipo interactivo denso supera fácilmente las 1.200–2.200 líneas de código; pedirlo de golpe obliga al modelo a recortar esquinas, simplificar gráficos y omitir estados interactivos.

Aplica esta secuencia disciplinada en **4 pasadas independientes** dentro de VS Code Agent Mode:

```text
[PASADA 1]                   [PASADA 2]                    [PASADA 3]                     [PASADA 4]
Contrato + Tokens + Shell -> ECharts + Cross-Filtering ->  Micro-Interacciones + IA    -> Playwright + Crítica Visual
(Claude Sonnet)              (Claude Opus / GPT-5)         (Claude Sonnet / Opus)         (Cross-Model + visual-critic)
```

---

### Pasada 1: Design Contract, Tokens y Shell Arquitectónico

- **Objetivo:** Establecer una estructura espacial impecable, tipografía editorial, cambio real entre tema oscuro y tema claro, navegación entre módulos y el esqueleto de `AppState` con datos realistas (sin gráficos complejos todavía).
- **Modelo recomendado:** **Claude Sonnet** (o **Gemini Pro** si partes de capturas de Figma).
- **Prompt exacto en Agent Mode** *(ejemplo listo para ejecutar en un cockpit de Tesorería Corporativa y Cobertura FX; adapta el dominio a tu caso de uso si lo aplicas a otra vertical)*:
  ```text
  Trabaja en modo Agent leyendo #file:DESIGN.md y #file:tokens.css.
  Construye la Pasada 1 de `index.html` para nuestro dashboard ejecutivo de Tesorería Corporativa y Cobertura FX:
  1. Shell profesional: sidebar izquierda colapsable (248px / 68px) con iconos Lucide SVG inline (cero emojis), topbar fija de 60px con selector de horizonte temporal (30D / 90D / 12M), filtro rápido de divisa, conmutador de densidad (Comfortable / Compact), botón de tema Dark/Light funcional y botón de apertura del panel lateral Contextual AI Insight Drawer.
  2. Banda superior de 4 KPIs ejecutivos con valor en fuente monoespaciada tabular (.num), delta semántico con flecha SVG, comparación contra presupuesto (Budget Rate) y espacio reservado para sparkline SVG inline.
  3. Contenedores estructurales (Grid Bento asimétrico 65% / 35% con min-width: 0 y panel-ring especular) para: (a) gráfico principal protagonista de Exposición vs. Cobertura, (b) gráfico categórico de distribución por divisa, (c) tabla sincronizada inferior con búsqueda, ordenación y alineación financiera derecha, y (d) módulo secundario de simulador multi-variable.
  4. Objeto central `AppState` con dataset realista en español (18 exposiciones y coberturas FX coherentes con pares EUR/USD, EUR/GBP, EUR/CHF y EUR/JPY cuyas sumas cuadren exactamente con los 4 KPIs) y arquitectura modular de funciones render.
  No generes gráficos dummy con barras CSS: deja contenedores limpios con altura explícita listos para la Pasada 2.
  ```
- **Criterio de salida (Definition of Done):** La página carga sin errores, el cambio Dark/Light es instantáneo y limpio, no hay emojis ni AI Slop, y los totales de los KPIs coinciden con los datos de `AppState`.

---

### Pasada 2: Visualizaciones Ricas con Apache ECharts / SVG y Cross-Filtering Real

- **Objetivo:** Dotar al prototipo de visualizaciones de nivel publicación institucional con interacción cruzada total entre KPIs, gráficos y tabla.
- **Modelo recomendado:** **Claude Opus** o **GPT-5** (precisión en opciones ECharts y sincronización de estado).
- **Prompt exacto en Agent Mode:**
  ```text
  Continúa sobre `index.html` respetando #file:DESIGN.md y #file:tokens.css. Ejecutamos la Pasada 2 (Visualización de Datos y Cross-Filtering):
  1. Integra Apache ECharts 5 (jsDelivr CDN) con un módulo `ChartManager` que:
     - Lea colores dinámicamente desde `getComputedStyle(document.documentElement)` y actualice todos los gráficos automáticamente al alternar Dark/Light.
     - Use `ResizeObserver` para redimensionado fluido sin deformaciones.
     - Incluya un graceful fallback SVG limpio si `window.echarts` no carga por restricción de red.
  2. Implementa 3 visualizaciones principales + 4 sparklines SVG inline dentro de cada tarjeta KPI:
     - Gráfico Protagonista: serie temporal multi-serie (Real vs. Objetivo/Cobertura) con curvas suaves (0.25), área degradada vertical sutil, línea de referencia (markLine), `dataZoom` interactivo tipo slider inferior y tooltip enriquecido tabular (`confine: true`).
     - Gráfico Categórico: anillo (donut) o treemap interactivo de distribución por categoría/divisa con valor central dinámico.
     - Gráfico de Escenario/Impacto: gráfico waterfall o de bandas de sensibilidad para el módulo simulador.
  3. Cross-Filtering real: al hacer clic en cualquier segmento del gráfico categórico (o en las píldoras superiores), actualiza `AppState.activeFilter`, muestra una píldora visible "Filtro activo: X · Limpiar", y recalcula simultáneamente los 4 KPIs, el gráfico temporal y las filas de la tabla inferior.
  ```
- **Criterio de salida:** Cero canvases vacíos, hover suave, `dataZoom` operativo, clic en categoría filtra toda la pantalla de extremo a extremo, y al alternar Dark/Light los textos de ejes y tooltips cambian de color correctamente.

---

### Pasada 3: Micro-Interacciones, Panel de Control Multi-Variable y Copiloto IA Integrado

- **Objetivo:** Elevar la experiencia desde "dashboard bonito" a "aplicación viva" que responde a simulaciones ejecutivas y comandos en lenguaje natural (patrón *Interactive Data Dashboard + AI Sidecar*).
- **Modelo recomendado:** **Claude Sonnet** o **Claude Opus**.
- **Prompt exacto en Agent Mode:**
  ```text
  Continúa sobre `index.html` para la Pasada 3 (Panel Multi-Variable, Micro-Interacciones y Asistente IA Sidecar):
  1. Panel de Control Multi-Variable: añade al menos 4 sliders calibrados en tiempo real (con valor vivo `.num`, presets ejecutivos de 1 clic como "Base / Estrés Moderado / Shock Severo" y botón Restablecer) que actualicen las instancias ECharts con `setOption(..., { notMerge: false })` en <100ms sin parpadeo ni reconstrucción del DOM.
  2. Contextual AI Insight Drawer (panel derecho colapsable de 380px):
     - Muestra *Context Chips* vivos reflejando el filtro activo de `AppState` (divisa, horizonte y escenario) y 2 tarjetas proactivas (*zero-prompt*) calculadas dinámicamente al abrir el panel.
     - Incluye 4 chips de prompts ejecutivos listos para pulsar + campo de entrada libre en español + acordeón «Mostrar cálculo y trazabilidad» que resalta las filas implicadas en la tabla.
     - Conecta un intérprete de intenciones real sobre `AppState` con flujo **Draft & Apply (Human-in-the-Loop)**: cuando el usuario pregunta o pulsa un chip (ej. "¿Dónde está mi mayor riesgo FX hoy?", "Simula un shock negativo del -8% en USD", "Filtra solo exposición EUR/USD", "Restablece escenario base"), el asistente propone o ejecuta la acción en el dashboard en vivo mostrando el impacto numérico exacto Antes vs. Después calculado desde `AppState`.
  3. Detalle operativo y pulido: al hacer clic en cualquier fila de la tabla se abre un slide-over drawer con desglose completo, botón funcional de acción (ej. Aprobar / Ejecutar / Exportar CSV real descargable) que actualiza el estado y dispara un toast discreto, más cierre con tecla `Esc`.
  ```
- **Criterio de salida:** Todos los botones, sliders, filtros, exportaciones CSV, drawers y comandos del Asistente IA funcionan con feedback inmediato y cero errores de consola.

---

### Pasada 4: Bucle Automatizado de Captura en Navegador + Crítica Visual

- **Objetivo:** Validar el prototipo en un navegador real con ojos críticos y ejecutar una segunda pasada de refinamiento quirúrgico (sin añadir basura visual).
- **Modelo recomendado:** **Cross-Model Critique** (cambia en el Model Picker a un modelo distinto al que escribió las pasadas 1–3; por ejemplo, **Gemini Pro** o **GPT-5** si construiste con **Claude**).
- **Ejecución exacta en VS Code:**
  1. *(Opcional recomendado)* Cambia al Custom Agent **`visual-critic`** y pide una inspección sin ediciones sobre `http://127.0.0.1:4173/index.html` para obtener un diagnóstico imparcial.
  2. Luego vuelve a **Agent Mode** y ejecuta tu comando slash:
     ```text
     /visual-audit index.html 4173
     ```
  3. Revisa las 4 capturas generadas en `audit-shots/` directamente dentro de VS Code (haz clic en cada `.png` para inspeccionarlas visualmente tú también).
  4. **Regla de disciplina en el refinamiento:** Si algo no alcanza `>= 92/100`, pide **quitar ruido, alinear márgenes, corregir contrastes y ajustar escalas** —nunca "añade más tarjetas ni más efectos". Cuando todo pase la rúbrica con cero errores de consola, tu demo está lista para producción comercial o comité ejecutivo.

---

## 8. Stack de Librerías Recomendado para Demos HTML Standalone

Para demos ejecutivas, prototipos comerciales y módulos formativos, el formato **HTML standalone** (sin Webpack, Vite ni instalaciones de `node_modules` para quien lo abre) ofrece la mejor relación impacto/portabilidad. Este es el stack probado para calidad flagship:

### 8.1 Matriz de Librerías

| Capa | Recomendación Principal | CDN Confiable (Pin de Versión) | Cuándo usar Alternativa |
| :--- | :--- | :--- | :--- |
| **Gráficos Interactivos** | **Apache ECharts 5** | `https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js` | **SVG nativo artesanal** para sparklines KPI, anillos countdown y fallbacks 100 % offline. Usar **D3.js** solo si necesitas topologías de red/Sankey muy a medida. Evitar Chart.js por defecto si buscas acabado institucional multi-eje con `dataZoom` y waterfalls. |
| **Iconografía** | **Lucide Icons (SVG inline directo)** | *(Preferible SVG inline sin CDN)* · Opcional: `https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js` | En demos críticas, **inlinea los 15–25 SVGs de Lucide** en un diccionario `ICONS` dentro del JS o `<symbol>` SVG: cero peticiones extra, cero parpadeo y funcionamiento 100 % offline. |
| **Estilos y Layout** | **CSS Custom Properties (`tokens.css`) + CSS Grid/Flexbox nativo** | *(Sin CDN — 100 % local/inline)* | **Tailwind Play CDN** (`https://cdn.tailwindcss.com`) sirve solo para exploración rápida de 10 minutos; en entregables finales provoca advertencia en consola, ligero FOUC y depende de Internet. `tokens.css` es más rápido, limpio y determinista. |
| **Tipografía** | **Google Fonts** + stack de respaldo del sistema | `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap` | Si el prototipo se abrirá en entornos estrictamente sin Internet, diseña con métricas compatibles (`-apple-system, 'Segoe UI'` + `Consolas, ui-monospace`) para que el salto de fallback no desajuste los anchos de columna. |

### 8.2 Emparejamientos Tipográficos Editorial-Grade

| Estilo de Producto | Display / UI Sans | Monoespaciada (Cifras `.num`) | Carácter Visual |
| :--- | :--- | :--- | :--- |
| **Fintech / Trading / Tesorería** | `Plus Jakarta Sans` o `Instrument Sans` | `JetBrains Mono` | Preciso, moderno, institucional, excelente legibilidad en números densos. |
| **Banca Privada / Comité Editorial** | `Newsreader` o `Fraunces` (solo titulares) + `DM Sans` (UI) | `IBM Plex Mono` | Autoridad editorial tipo Financial Times / Economist con rigor analítico. |
| **SaaS Industrial / Operaciones / Cloud** | `Geist` o `IBM Plex Sans` | `JetBrains Mono` o `IBM Plex Mono` | Limpio, técnico, inspirado en ingeniería suiza y consolas modernas. |

### 8.3 Patrones Listos para Copiar: Iconografía Lucide Inline, ECharts 5 Flagship y Graceful Fallback Offline

Las redes corporativas con proxies estrictos o salas de reuniones con Wi-Fi inestable son el enemigo mortal de una demo en vivo. Incluye siempre este bloque triple en tu HTML: **diccionario SVG Lucide 100 % offline**, **gestor ECharts 5 con `ResizeObserver` y re-tematización Dark/Light**, y **fallback SVG determinista** para garantizar cero gráficos en blanco incluso sin Internet:

```html
<!-- Carga no bloqueante de tipografía con preconnect -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">

<!-- Apache ECharts 5 con pin de versión y marca de estado -->
<script
  src="https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js"
  onerror="window.__ECHARTS_FAILED__ = true;">
</script>

<script>
/**
 * 1) Diccionario compacto de iconos Lucide SVG inline (100% offline, cero emojis)
 */
const LUCIDE_PATHS = {
  trendUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>'
};

function icon(name, size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LUCIDE_PATHS[name] || ''}</svg>`;
}

/**
 * 2) Gestor resiliente de gráficos Apache ECharts 5 + Fallback SVG 100% offline
 */
const ChartRuntime = {
  instances: new Map(),
  observer: null,

  getThemeTokens() {
    const css = getComputedStyle(document.documentElement);
    const v = (name) => css.getPropertyValue(name).trim();
    return {
      textPrimary: v('--text-primary') || '#f1f5f9',
      textSecondary: v('--text-secondary') || '#94a3b8',
      surface2: v('--surface-2') || '#171f2e',
      surface3: v('--surface-3') || '#1d273a',
      borderDefault: v('--border-default') || 'rgba(148,163,184,0.2)',
      grid: v('--chart-grid') || 'rgba(148,163,184,0.09)',
      axis: v('--chart-axis') || '#64748b',
      warning: v('--semantic-warning') || '#f59e0b',
      series: [
        v('--chart-1') || '#3b82f6',
        v('--chart-2') || '#10b981',
        v('--chart-3') || '#f59e0b',
        v('--chart-4') || '#38bdf8',
        v('--chart-5') || '#94a3b8'
      ]
    };
  },

  initResizeObserver() {
    if (this.observer) return;
    this.observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const chart = this.instances.get(entry.target.id);
        if (chart) chart.resize();
      }
    });
  },

  /**
   * Ejemplo de opción ECharts 5 de nivel Flagship (curva suave, área degradada,
   * markLine de presupuesto, dataZoom y tooltip HTML con cifras tabulares)
   */
  buildExecutiveAreaOption(labels, values, budgetTarget, t) {
    return {
      animationDuration: 420,
      grid: { top: 28, right: 20, bottom: 52, left: 56 },
      tooltip: {
        trigger: 'axis',
        confine: true,
        backgroundColor: t.surface3,
        borderColor: t.borderDefault,
        borderWidth: 1,
        textStyle: { color: t.textPrimary, fontSize: 12 },
        formatter: (items) => {
          const p = items[0];
          return `
            <div style="font-size:11px;color:${t.textSecondary};margin-bottom:4px;text-transform:uppercase;letter-spacing:0.06em">${p.axisValue}</div>
            <div style="display:flex;justify-content:space-between;gap:16px;align-items:center">
              <span>${p.seriesName}</span>
              <strong style="font-family:var(--font-mono);font-variant-numeric:tabular-nums">${Number(p.value).toLocaleString('es-ES', { minimumFractionDigits: 2 })}</strong>
            </div>`;
        }
      },
      dataZoom: [
        { type: 'inside', start: 20, end: 100 },
        {
          type: 'slider',
          height: 18,
          bottom: 8,
          borderColor: 'transparent',
          backgroundColor: t.surface2,
          fillerColor: 'rgba(59, 130, 246, 0.16)',
          textStyle: { color: t.axis, fontFamily: 'var(--font-mono)', fontSize: 10 }
        }
      ],
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: labels,
        axisLine: { lineStyle: { color: t.grid } },
        axisTick: { show: false },
        axisLabel: { color: t.axis, fontFamily: 'var(--font-mono)', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        scale: true,
        splitLine: { lineStyle: { color: t.grid, type: 'dashed' } },
        axisLabel: { color: t.axis, fontFamily: 'var(--font-mono)', fontSize: 11 }
      },
      series: [{
        name: 'Exposición Cubierta',
        type: 'line',
        smooth: 0.28,
        showSymbol: false,
        lineStyle: { width: 2.2, color: t.series[0] },
        itemStyle: { color: t.series[0] },
        areaStyle: {
          color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(59, 130, 246, 0.24)' },
            { offset: 1, color: 'rgba(59, 130, 246, 0.00)' }
          ])
        },
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { color: t.warning, type: 'dashed', width: 1.2 },
          label: { formatter: `Objetivo ${budgetTarget}`, color: t.warning, fontFamily: 'var(--font-mono)', fontSize: 10 },
          data: [{ yAxis: budgetTarget }]
        },
        data: values
      }]
    };
  },

  renderLineOrFallback(containerId, labels, values, optionBuilder) {
    const el = document.getElementById(containerId);
    if (!el) return null;

    if (typeof window.echarts !== 'undefined' && !window.__ECHARTS_FAILED__) {
      this.initResizeObserver();
      let chart = this.instances.get(containerId);
      if (!chart) {
        chart = window.echarts.init(el, null, { renderer: 'canvas' });
        this.instances.set(containerId, chart);
        this.observer.observe(el);
      }
      chart.setOption(optionBuilder(this.getThemeTokens()), { notMerge: false });
      return chart;
    }

    // Fallback SVG determinista 100% offline (cero pantallas rotas)
    const tokens = this.getThemeTokens();
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const width = 640;
    const height = 220;
    const padX = 28;
    const padY = 24;

    const coords = values.map((val, idx) => {
      const x = padX + (idx / Math.max(values.length - 1, 1)) * (width - padX * 2);
      const y = height - padY - ((val - min) / span) * (height - padY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const areaPoints = `${padX},${height - padY} ${coords.join(' ')} ${width - padX},${height - padY}`;

    el.innerHTML = `
      <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;padding:8px 0;">
        <svg viewBox="0 0 ${width} ${height}" width="100%" height="220" role="img" aria-label="Gráfico de respaldo offline">
          <defs>
            <linearGradient id="fb-grad-${containerId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${tokens.series[0]}" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="${tokens.series[0]}" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <polygon points="${areaPoints}" fill="url(#fb-grad-${containerId})" />
          <polyline points="${coords.join(' ')}" fill="none" stroke="${tokens.series[0]}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:${tokens.textSecondary};padding:4px 8px;border-top:1px solid ${tokens.borderDefault};">
          <span>${labels[0] || ''} → ${labels[labels.length - 1] || ''}</span>
          <span class="num">Modo SVG offline (CDN ECharts no disponible)</span>
        </div>
      </div>
    `;
    return null;
  }
};
</script>
```

---

## 9. Puerta de Calidad Pre-Entrega (Checklist de 20 Puntos para VS Code + Playwright)

Antes de presentar tu prototipo HTML a un cliente, equipo de producto o comité de dirección, verifica estos 20 puntos (alineados con el Scorecard maestro de 25 puntos en `INVESTIGACION_ANTI_AI_SLOP.md` y ejecutables en Pasada 4 con `/visual-audit`):

### Estética y Oficio Visual (Anti-AI-Slop)
- [ ] **1.** Se distinguen claramente al menos 3 planos de superficie (`L0`–`L2`) con bordes finos de `1px` y sin sombras borrosas excesivas.
- [ ] **2.** Cero gradientes genéricos violeta-cian y máximo 1 acento primario + paleta semántica consistente.
- [ ] **3.** Cero emojis en botones, navegación, encabezados o indicadores de estado (100 % Lucide SVG inline).
- [ ] **4.** Todas las cifras monetarias, porcentajes, tasas y tablas usan fuente monoespaciada con `tabular-nums`.
- [ ] **5.** La composición evita el *card soup*: existe un punto focal analítico claro y jerarquía legible en menos de 3 segundos.

### Visualización de Datos y Realismo
- [ ] **6.** Todos los gráficos ECharts renderizan nítidos, con altura suficiente, ejes sin solapar y tooltips confinados dentro del viewport.
- [ ] **7.** Cada KPI protagonista incluye contexto comparativo (delta vs. periodo/objetivo) y *sparkline* integrado.
- [ ] **8.** Los totales mostrados en los KPIs cuadran matemáticamente con los registros de la tabla y con el filtro activo.
- [ ] **9.** Los nombres de entidades, fechas y comentarios de negocio son verosímiles y están en español profesional (cero `Lorem ipsum`).
- [ ] **10.** Existe *graceful fallback* SVG probado (simulando modo offline en DevTools → Network → Offline).

### Interactividad y Narrativa Ejecutiva
- [ ] **11.** El **Cross-Filtering** funciona: hacer clic en una categoría del gráfico filtra KPIs, serie temporal y tabla, con opción clara para limpiar el filtro.
- [ ] **12.** Los sliders y presets del simulador multi-variable recalculan resultados y actualizan gráficos en `< 100ms` sin parpadeos.
- [ ] **13.** El **Asistente IA Sidecar** ejecuta acciones reales sobre `AppState` y cita números vivos de la pantalla actual.
- [ ] **14.** Cada botón, pestaña, búsqueda, ordenación de tabla, exportación CSV y drawer/modal responde de verdad (cero controles muertos ni `alert()`).
- [ ] **15.** Los modales y drawers se cierran con clic exterior y con tecla `Esc`, respetando el foco de teclado (`:focus-visible`).

### Robustez Técnica y Temas
- [ ] **16.** El cambio entre modo **Dark Cockpit** y **Swiss Light** actualiza superficies, bordes, textos y colores internos de todos los gráficos ECharts manteniendo contraste WCAG AA.
- [ ] **17.** `node --check` sobre el JavaScript embebido devuelve código de salida `0`.
- [ ] **18.** La consola del navegador muestra **0 errores** y **0 referencias DOM nulas** durante todo el recorrido interactivo.
- [ ] **19.** Sin desbordamiento horizontal ni cortes de texto en `1440×900`, `1280×800` y `390×844`.
- [ ] **20.** El archivo pasó una crítica visual cruzada (*Cross-Model Critique* con `visual-critic` o `/visual-audit`) con puntuación **≥ 92/100**.
