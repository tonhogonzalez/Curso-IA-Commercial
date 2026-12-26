# Investigación Técnica: Cómo Eliminar el «AI Design Slop» y Alcanzar Calidad Flagship en Dashboards e Interfaces Generadas con IA

> **Propósito del documento:** Base teórica, arquitectónica y operativa de referencia para diseñar y construir mockups HTML interactivos, dashboards analíticos y aplicaciones web de nivel institucional (especialmente en contextos corporativos y financieros/FX) mediante **Microsoft 365 Copilot**, **VS Code + GitHub Copilot** y **Figma (MCP / Variables / Code Connect / Make)** sin caer en la estética genérica generada por IA.

---

## Índice

1. [Anatomía del «AI Design Slop» vs. Productos Flagship](#1-anatomía-del-ai-design-slop-vs-productos-flagship)
2. [Frameworks y Sistemas de Restricción Anti-Slop (2025–2026)](#2-frameworks-y-sistemas-de-restricción-anti-slop-20252026)
3. [Arquitectura de Superficies, Color OKLCH y Disciplina Cromática](#3-arquitectura-de-superficies-color-oklch-y-disciplina-cromática)
4. [Tipografía Editorial y Financiera de Alta Precisión](#4-tipografía-editorial-y-financiera-de-alta-precisión)
5. [Ritmo Espacial, Densidad Operativa y Layouts Anti-Card-Soup](#5-ritmo-espacial-densidad-operativa-y-layouts-anti-card-soup)
6. [Micro-interacciones Basadas en Física e Iluminación Ambiental](#6-micro-interacciones-basadas-en-física-e-iluminación-ambiental)
7. [Ingeniería de Visualización en HTML Autocontenido: De «Básico» a «Jaw-Dropping»](#7-ingeniería-de-visualización-en-html-autocontenido-de-básico-a-jaw-dropping)
8. [El Patrón «AI Insight Assistant Drawer» para Dashboards Financieros](#8-el-patrón-ai-insight-assistant-drawer-para-dashboards-financieros)
9. [Playbooks Operativos por Herramienta: Copilot 365, VS Code + GitHub Copilot y Figma](#9-playbooks-operativos-por-herramienta-copilot-365-vs-code--github-copilot-y-figma)
10. [Scorecard de Auditoría Anti-Slop (Checklist de 25 Puntos)](#10-scorecard-de-auditoría-anti-slop-checklist-de-25-puntos)
11. [Caso de Estudio Verificado: Google AI Studio Folio (`interactive-data-dashboard`)](#11-caso-de-estudio-verificado-google-ai-studio-folio-interactive-data-dashboard)

---

## 1. Anatomía del «AI Design Slop» vs. Productos Flagship

### 1.1 Por qué ocurre el «AI Design Slop»: convergencia distribucional

El fenómeno conocido como **AI Design Slop** (o *vibe-coded UI* / *template convergence*) no es un defecto aleatorio de un modelo concreto, sino una consecuencia matemática de cómo los LLMs optimizan la probabilidad condicional. Cuando un usuario pide un «dashboard moderno, limpio y profesional» sin restricciones estructurales, el modelo converge hacia el **centroide estadístico** de su conjunto de entrenamiento: plantillas populares de Dribbble, componentes por defecto de Tailwind/Bootstrap y *landing pages* SaaS genéricas de 2022–2024.

El resultado es inmediatamente reconocible en menos de tres segundos y proyecta falta de criterio técnico y de dominio del negocio.

### 1.2 Los 10 síntomas diagnósticos exactos del AI Design Slop

| # | Síntoma | Manifestación técnica habitual | Por qué destruye la credibilidad |
| :-: | :--- | :--- | :--- |
| 1 | **Síndrome Violeta-Azul** | Degradados lineales diagonales de `#6366f1` / `#8b5cf6` a cian en headers, botones y bordes brillantes. | Es la huella dactilar universal de una UI generada sin dirección artística ni identidad de marca. |
| 2 | **«Inter Everywhere»** | Una sola fuente sans-serif neutra (`Inter`, `Roboto` o `system-ui`) con escala plana para títulos, etiquetas, tablas y cifras. | Elimina toda tensión editorial y dificulta escanear cifras financieras si carece de `tabular-nums`. |
| 3 | **«Card Soup» (Sopa de Tarjetas)** | Rejillas simétricas de 3 o 4 tarjetas idénticas (`rounded-2xl`, `border-zinc-800`, icono brillante, título, 2 líneas de texto). | Todas las piezas compiten con igual peso visual; el usuario no sabe qué requiere acción primero. |
| 4 | **Glassmorphism gratuito** | `backdrop-blur-md` arbitrario sobre fondos oscuros con sombras difusas cian/púrpura sin lógica de iluminación. | Reduce contraste, ensucia la lectura de datos y carece de la física óptica de un material real. |
| 5 | **Píldoras flotantes con emojis** | Badges tipo `🚀 Live AI Powered` o `⚡ Smart Insights` sobre cada bloque o titular. | Infantiliza herramientas corporativas y añade ruido semántico cero-valor. |
| 6 | **Métricas con texto degradado** | KPIs numéricos pintados con `background-clip: text` multicolor. | Viola accesibilidad (WCAG) y hace imposible la lectura rápida bajo estrés operativo. |
| 7 | **Modo oscuro por inversión o negro puro** | Fondos `#000000` o `#0f172a` plano con tarjetas `#1e293b` y `box-shadow` negro invisible. | Genera fatiga ocular (*halation*) y aplana la jerarquía Z al carecer de escalera de superficies. |
| 8 | **Gráficos «de fábrica» sin narrativa** | Gráficos Chart.js/SVG con colores primarios saturados, rejillas gruesas, tooltips genéricos y ejes sin formato numérico. | Ocupan píxeles sin responder preguntas de negocio ni permitir exploración cruzada. |
| 9 | **Datos *placeholder* incoherentes** | Cifras redondas inventadas (`$100,000`, `Item 1`, `Acme Corp`) que no cuadran entre KPIs, gráficos y tablas. | En una demo ejecutiva (tesorería, FX, dirección financiera), una suma que no cuadra invalida toda la propuesta. |
| 10 | **Interactividad cosmética** | Filtros, pestañas o botones decorativos que no actualizan los datos ni sincronizan vistas. | Delata un «cascarón estático» frente a un prototipo funcional de toma de decisiones. |

### 1.3 Benchmark de Productos Flagship (9 Referentes de Industria)

Para superar el *slop*, hay que estudiar qué decisiones concretas toman los equipos de diseño e ingeniería líderes en productividad, infraestructura, pagos y tesorería institucional:

| Referente | Filosofía Central | Arquitectura Visual y Superficies | Tipografía y Datos | Patrón Diferenciador Clave |
| :--- | :--- | :--- | :--- | :--- |
| **Linear** | Velocidad operativa y precisión táctil. | Dark-native «void» (`#08090a` / `#0f1011`), escalera de elevación por luminosidad + bordes *hairline* `rgba(255,255,255,0.05)`. | Variable sans con peso intermedio `510`, *tracking* negativo agresivo (`-1.0px` a `-1.5px`), OpenType `cv01`/`ss03`. | Disciplina mono-acento (`#5e6ad2`) reservado a foco/acción y arquitectura *keyboard-first* (`Cmd+K`). |
| **Stripe** | Calma financiera y confianza absoluta (*calm density*). | Lienzos luminosos `#ffffff` / `#f6f9fc`, divisores 1px `#e3e8ee`, tinta marina `#0d253d`, contenedores técnicos oscuros `#1c1e54`. | Söhne / Grotesk limpia con `tabular-nums` estricto y alineación decimal perfecta en libros y liquidaciones. | Alta densidad dentro de tablas rodeada de aire generoso en el *chrome*; jerarquía tipográfica antes que cajas. |
| **Ramp** | Eficiencia de cola de trabajo y calma editorial. | Neutros cálidos/limpios de altísima legibilidad, mínimo borde decorativo, acentos solo donde hay decisión o anomalía. | Sans funcional de alto contraste + cifras alineadas con contexto de variación inmediato. | **Actionable Work Queues**: sustituye muros de gráficos pasivos por colas accionables + filtrado *inline* instantáneo. |
| **Ebury** | Claridad corporativa en FX y pagos transfronterizos. | Paleta institucional sobria orientada a reducir la ansiedad operativa en transacciones multimoneda de alto importe. | Separación visual tajante entre código ISO de divisa (`EUR`, `USD`, `GBP`), tipo de cambio y contravalor. | Visibilidad consolidada de balances multimoneda y flujos *end-to-end* de conversión/pago sin jerga opaca. |
| **Kantox** | Automatización inteligente de cobertura FX (*Dynamic Hedging*). | Estructura orientada a procesos de tesorería conectados con ERP: estados, reglas y ventanas de cobertura. | Representación inequívoca de tipos *spot*, *forward points*, *budget rate* y ratios de cobertura (`% hedged`). | **Pipelines de estado de exposición** (`Collected → Hedged → Scheduled → Settled`) integrados en cada fila operativa. |
| **Bloomberg Terminal / BQuant** | Máxima densidad de información por pulgada cuadrada. | Fondos oscuros de altísimo contraste funcional, módulos multipanel densos, colores puramente semánticos (mercado/alerta). | Monospace/tabular ultracompacto con precisión fija de 4 decimales en FX (`1.0842`) y resaltado de *pips* críticos. | Matrices cruzadas de divisas, *tickers* persistentes (BCE, SOFR, EURIBOR) y densidad dual para usuarios expertos. |
| **Apple (HIG)** | Profundidad física, deferencia y ciencia de materiales. | Materiales translúcidos con `backdrop-filter: blur(...) saturate(180%)`, **bordes especulares** (0.5–1px) y *vibrancy*. | SF Pro / SF Mono con *optical sizing* automático y escalas dinámicas calibradas a distancia de lectura. | Simulación realista de luz ambiental sobre planos Z + transiciones guiadas por **física de resortes (*springs*)**. |
| **Vercel (Geist)** | Precisión de compilador e infraestructura. | Monocromo de alta autoridad (blanco galería / carbón limpio) y técnica **shadow-as-border** (`0 0 0 1px rgba(...)`). | **Geist Sans + Geist Mono** con *tracking* display extremo (hasta `-2.88px`) y ligaduras activas. | Cero artefactos de rasterizado en esquinas y estética de «salida de compilador» para logs y telemetría. |
| **Google AI Studio (Interactive Data Dashboard)** | Analítica narrativa interactiva en artefacto vivo. | Combinación de tarjetas editoriales, gráficos SVG/canvas fluidos, barras laterales de control y tablas accesibles. | Titulares editoriales con jerarquía clara sobre controles compactos y etiquetas de serie limpias. | Fusión de **visualización interactiva + columnas de scrollytelling + filtros en vivo** dentro de un artefacto autocontenido. |

---

## 2. Frameworks y Sistemas de Restricción Anti-Slop (2025–2026)

Los modelos frontera ya conocen OKLCH, ritmo vertical, `clamp()`, ECharts y física de resortes, pero **no los aplican espontáneamente** salvo que se sustituya el «prompt abierto» por un **sistema de restricciones determinista**. En 2025–2026 han madurado tres grandes enfoques complementarios.

### 2.1 Contratos de Diseño: el estándar `DESIGN.md`

Popularizado originalmente en torno a **Google Stitch** y consolidado por ecosistemas abiertos como **`VoltAgent/awesome-design-md`**, `DESIGN.md` funciona como el equivalente visual de `README.md` (para humanos) y `AGENTS.md` (para agentes de código). Es un archivo en la raíz del proyecto que actúa como **contrato vinculante de diseño**.

#### Arquitectura de doble capa de un `DESIGN.md` profesional

1. **Capa 1 — Front Matter YAML (normativa y legible por máquina):** define tokens inmutables (colores en OKLCH/HEX, familias tipográficas, escalas de espaciado, radios, curvas de easing y umbrales de densidad).
2. **Capa 2 — Cuerpo Markdown (intención y reglas operativas):** explica *el porqué* de cada decisión, la anatomía exacta de los componentes clave, la jerarquía de información y una lista explícita de **Prohibiciones (Hard Bans)**.

```markdown
---
design_contract: "fx-treasury-editorial-v1"
theme_default: "dark"
color_space: "oklch"
tokens:
  surface:
    l0_canvas: "oklch(14% 0.012 248)"
    l1_panel:  "oklch(17.5% 0.013 248)"
    l2_raised: "oklch(21.5% 0.014 248)"
    l3_modal:  "oklch(26% 0.015 248)"
  accent:
    brand:     "oklch(72% 0.14 195)"
    positive:  "oklch(72% 0.15 155)"
    negative:  "oklch(66% 0.18 25)"
    warning:   "oklch(78% 0.15 78)"
  typography:
    display:   "'Instrument Serif', Georgia, serif"
    ui:        "'Plus Jakarta Sans', 'Geist', sans-serif"
    mono:      "'JetBrains Mono', 'Geist Mono', monospace"
  density:
    row_compact_px: 34
    row_comfortable_px: 42
    radius_panel_px: 10
    radius_control_px: 6
---

# Contrato de Diseño — Plataforma de Tesorería FX

## Principio rector
Calma institucional con densidad de terminal. Cada píxel debe acelerar una decisión de cobertura o liquidez.

## Reglas obligatorias (DO)
- Todas las cifras, tipos FX, porcentajes y fechas llevan `font-variant-numeric: tabular-nums`.
- Alineación financiera estricta: texto a la izquierda, cifras y pips a la derecha.
- Elevación exclusivamente por escalera L0→L3 + borde especular 1px (`rgba(255,255,255,0.07)`).

## Prohibiciones absolutas (DON'T)
- Prohibido usar degradados violeta-azul, glow neón decorativo o glassmorphism arbitrario.
- Prohibido generar rejillas uniformes de 3-4 tarjetas iguales sin foco dominante.
- Prohibido usar emojis en títulos, botones o badges de estado.
- Prohibido aplicar degradados de color sobre texto numérico.
```

### 2.2 Principios de Artesanía de Anthropic (`frontend-design` skill)

El enfoque formalizado por Anthropic en su skill oficial **`frontend-design`** ataca directamente la convergencia distribucional obligando al modelo a pasar por una fase explícita de **dirección artística antes de escribir código**:

1. **Compromiso con un tono estético definido (nunca el centro tibio):** elegir deliberadamente una polaridad clara (*editorial financiero*, *industrial utilitario*, *minimalismo brutal*, *lujo técnico refinado*) en lugar de un «moderno corporativo» diluido.
2. **El *Hero* como tesis del dominio:** prohibido abrir con un titular centrado + subtítulo + tres tarjetas genéricas. La primera pantalla debe sumergir inmediatamente en el artefacto vivo del dominio (por ejemplo, posición neta de caja multimoneda + curva de exposición/cobertura en tiempo real + cola de alertas accionables).
3. **Un riesgo estético memorable y justificado:** incorporar una firma visual coherente con el negocio (ej. una combinación editorial *serif + mono tabular*, una matriz de calor FX interactiva o un panel contextual de auditoría IA) que diferencie la interfaz de cualquier plantilla.
4. **Prohibición de fuentes y paletas reflejas:** forzar emparejamientos tipográficos con contraste intencional y paletas gobernadas por variables CSS con un color dominante y un acento quirúrgico.
5. **Movimiento con propósito estructural:** animar únicamente transiciones de estado que guíen el foco cognitivo, sin *layout shift* (CLS = 0) y con curvas orgánicas.

### 2.3 Sistemas de Restricción: `Impeccable` y `Taste Skill`

Mientras `DESIGN.md` define el contrato estático, dos marcos complementarios operacionalizan la **ejecución y auditoría continua**:

* **Impeccable (`impeccable.style`, Paul Bakaus):**
  * Actúa como **vocabulario de diseño y árbitro determinista** para agentes de código.
  * Combina archivos de contexto (`DESIGN.md`, `PRODUCT.md`) con comandos especializados de refinamiento iterativo: `/impeccable critique` (auditoría de fallos jerárquicos y anti-patrones), `/impeccable polish` (ajuste fino de alineación, contraste y ritmo), `/impeccable bolder` (romper timidez visual) y `/impeccable distill` (eliminar ruido y chrome sobrante).
  * Incluye detectores basados en reglas para cazar anti-patrones de *AI slop* sin depender únicamente de la autoevaluación subjetiva del modelo.
* **Taste Skill (`tasteskill.dev`):**
  * Introduce **«diales de gusto» parametrizables** en reglas portables (`SKILL.md`) para calibrar el comportamiento del agente según el tipo de producto:
    * `DESIGN_VARIANCE` (grado de asimetría y singularidad compositiva; alto en editoriales, controlado en terminales FX).
    * `MOTION_INTENSITY` (nivel de coreografía y física de micro-interacciones; bajo-medio en herramientas financieras de alta frecuencia).
    * `VISUAL_DENSITY` (compacto tipo Bloomberg/Linear vs. espaciado tipo reporte ejecutivo).
  * Cierra el ciclo con **verificación en navegador real** a múltiples *viewports* para inspeccionar desbordamientos, solapamientos y contraste antes de entregar.

> **Conclusión arquitectónica:** Un sistema Anti-Slop robusto combina las tres piezas: **Contrato (`DESIGN.md`) + Dirección Estética (Anthropic craft) + Auditoría/Diales (`Impeccable` / `Taste`)**.

---

## 3. Arquitectura de Superficies, Color OKLCH y Disciplina Cromática

### 3.1 Por qué OKLCH reemplaza a HEX y HSL en sistemas modernos

En HSL o RGB, dos colores con la misma luminosidad nominal (`L = 50%`) —por ejemplo amarillo y azul— tienen luminancias perceptuales radicalmente distintas para el ojo humano, lo que rompe contrastes WCAG y produce escalas grises inconsistentes.

**OKLCH** (`oklch(Lightness Chroma Hue)`) es un espacio **perceptualmente uniforme**:
* **`L` (0%–100% o 0–1):** luminosidad percibida real. Subir `+0.04` en `L` produce exactamente el mismo salto visual en cualquier matiz.
* **`C` (0–0.4):** croma/saturación real sin alterar la luminosidad percibida.
* **`H` (0–360):** ángulo de matiz.

### 3.2 Neutros Tintados (*Tinted Neutrals*)

Los grises acromáticos puros (`#111111`, `#222222`, `C = 0`) se perciben fríos, muertos y «baratos» en pantallas OLED/Retina. Los productos flagship (Linear, Stripe, Ramp) inyectan un **tinte cromático minúsculo (`C = 0.008` a `0.018`)** alineado con el carácter de marca:
* **Fintech/Tesorería técnica (frío institucional):** `H ≈ 240–255` (azul pizarra abisal).
* **Editorial/Banca privada (cálido táctil):** `H ≈ 65–85` (piedra cálida / papel marfil en claro, grafito carbón cálido en oscuro).

### 3.3 Escalera de Elevación L0–L3 (Dark Mode y Light Mode)

En modo oscuro, las sombras negras no generan profundidad porque no contrastan contra fondos oscuros. La profundidad física se construye elevando la **luminosidad (`L`) conforme el plano se acerca al usuario** (simulando luz ambiental cenital), combinada con bordes *hairline* de baja opacidad y un borde especular superior.

```css
:root[data-theme="dark"] {
  --hue-neutral: 248;
  --chroma-neutral: 0.013;

  /* Escalera de superficies calculada dinámicamente con CSS Relative Color Syntax */
  --surface-l0: oklch(13.5% var(--chroma-neutral) var(--hue-neutral));            /* Canvas / Fondo app */
  --surface-l1: oklch(from var(--surface-l0) calc(l + 0.035) c h);                /* Paneles, sidebar, módulos */
  --surface-l2: oklch(from var(--surface-l0) calc(l + 0.070) c h);                /* Hover, tabs activos, inputs */
  --surface-l3: oklch(from var(--surface-l0) calc(l + 0.115) c h);                /* Popovers, drawers, modales */

  /* Bordes estructurales y reflejo especular */
  --border-subtle:   oklch(100% 0 0 / 0.06);
  --border-default:  oklch(100% 0 0 / 0.11);
  --border-specular: oklch(100% 0 0 / 0.14);

  /* Jerarquía de texto (nunca blanco puro #fff para cuerpo extenso) */
  --text-primary:    oklch(95% 0.005 var(--hue-neutral));
  --text-secondary:  oklch(72% 0.010 var(--hue-neutral));
  --text-muted:      oklch(54% 0.010 var(--hue-neutral));

  /* Acentos disciplinados (Regla 90/8/2) */
  --accent-brand:    oklch(72% 0.14 195);  /* Cian/petróleo institucional */
  --sem-positive:    oklch(74% 0.15 155);  /* Ganancia / Cobertura óptima */
  --sem-negative:    oklch(66% 0.18 24);   /* Pérdida / Riesgo abierto */
  --sem-warning:     oklch(80% 0.14 78);   /* Vencimiento / Umbral */
}

:root[data-theme="light"] {
  --hue-neutral: 245;
  --chroma-neutral: 0.008;

  /* En modo claro: L0 ligeramente tintado para que L1 (blanco puro) destaque sin sombras pesadas */
  --surface-l0: oklch(96.8% var(--chroma-neutral) var(--hue-neutral));            /* Canvas tipo Stripe #f6f9fc */
  --surface-l1: oklch(99.5% 0.002 var(--hue-neutral));                            /* Paneles principales */
  --surface-l2: oklch(94.5% 0.010 var(--hue-neutral));                            /* Hover / controles */
  --surface-l3: oklch(100% 0 0);                                                  /* Modales / Popovers + sombra fina */

  --border-subtle:   oklch(22% 0.02 var(--hue-neutral) / 0.08);
  --border-default:  oklch(22% 0.02 var(--hue-neutral) / 0.14);
  --border-specular: oklch(100% 0 0 / 0.80);

  --text-primary:    oklch(21% 0.025 var(--hue-neutral));                         /* Tinta marina profunda */
  --text-secondary:  oklch(45% 0.018 var(--hue-neutral));
  --text-muted:      oklch(60% 0.012 var(--hue-neutral));

  --accent-brand:    oklch(52% 0.14 205);
  --sem-positive:    oklch(52% 0.14 155);
  --sem-negative:    oklch(55% 0.19 25);
  --sem-warning:     oklch(64% 0.15 72);
}
```

### 3.4 Disciplina de Acentos Semánticos (Regla 90 / 8 / 2)

* **90% Neutros tintados (L0–L3 + texto):** estructura, respiración y calma cognitiva.
* **8% Tintes suaves semánticos (`oklch(... / 0.10–0.14)`):** fondos de badges de estado, bandas de tolerancia en gráficos, filas seleccionadas.
* **2% Acento puro de alta señal:** botón de acción primaria, línea de serie activa, alertas críticas de exposición FX no cubierta.
* **Prohibición cromática en finanzas:** nunca usar verde o rojo para decoración de marca; reservarlos estrictamente para dirección financiera/riesgo y acompañarlos siempre de signo (`+`/`−`), flecha o etiqueta textual para usuarios con daltonismo.

---

## 4. Tipografía Editorial y Financiera de Alta Precisión

La tipografía es el 80% de la percepción de calidad de un dashboard. Abandonar el «Inter uniforme» requiere diseñar un **sistema tripartito calibrado ópticamente**.

### 4.1 Emparejamiento Tripartito (Display + UI + Mono/Data)

| Rol | Función en el Dashboard | Emparejamiento Editorial-Fintech | Emparejamiento Terminal-Precision |
| :--- | :--- | :--- | :--- |
| **Display** | Título del workspace, narrativa ejecutiva, contexto de reporte. | `Instrument Serif` o `Newsreader` (contraste editorial elegante) | `Geist` o `Plus Jakarta Sans` (peso 600, tracking cerrado) |
| **UI Sans** | Navegación, filtros, cabeceras de tabla, descripciones, botones. | `Plus Jakarta Sans` o `IBM Plex Sans` | `Geist` o `IBM Plex Sans` |
| **Mono / Data** | Tipos FX (`1.0842`), códigos ISO/ISIN/SWIFT, timestamps, *pips*, deltas. | `JetBrains Mono` o `IBM Plex Mono` | `Geist Mono` o `IBM Plex Mono` |

### 4.2 Reglas Tipográficas Críticas para Finanzas y FX

1. **Cifras Tabulares Obligatorias (`tabular-nums`):**
   Sin `tabular-nums`, el dígito `1` es más estrecho que el `8`. Cuando un tipo de cambio en vivo oscila de `1.0811` a `1.0888`, toda la columna vibra horizontalmente (*jitter*) y las comas decimales se desalinean.
   ```css
   .num, .kpi-value, td[data-numeric="true"], .fx-rate {
     font-variant-numeric: tabular-nums lining-nums;
     font-feature-settings: "tnum" 1, "lnum" 1, "zero" 1;
     text-align: right;
   }
   ```
2. **Optical Tracking y Optical Sizing:**
   * **Titulares Display y KPIs Hero (`≥ 28px`):** cerrar el *tracking* (`letter-spacing: -0.025em` a `-0.04em`) y compactar el interlineado (`line-height: 1.05–1.15`) para que las grandes cifras se sientan sólidas y arquitectónicas.
   * **Micro-etiquetas en mayúsculas (`10px–11px`, ej. `EXPOSICIÓN NETA USD`):** abrir ligeramente el *tracking* (`letter-spacing: 0.05em` a `0.08em`), peso `600`, color `--text-muted`.
   * **Variable fonts:** activar `font-optical-sizing: auto;` y aprovechar pesos intermedios (`font-weight: 510` o `550`) donde la fuente lo soporte para evitar saltos bruscos entre `400` y `700`.
3. **Jerarquía intra-número en tipos FX y grandes importes:**
   * En tesorería FX profesional (Bloomberg/Kantox), atenuar sutilmente el símbolo de divisa (`€`, `$`) o los decimales menores con menor tamaño u opacidad (`0.65`), o destacar los *big figures / pips* críticos (`1.08`**`42`**`5`), acelera la lectura comparativa en más de un 30%.
4. **Alineación estricta en tablas:**
   * **Izquierda:** entidades, contrapartes, descripciones, pares de divisas (`EUR/USD`), códigos identificadores (`FWD-2026-0842`).
   * **Derecha:** nominales, tipos *spot/forward*, *MtM (Mark-to-Market)*, porcentajes de cobertura, deltas.
   * **Precisión uniforme:** todas las celdas de una misma columna deben compartir exactamente el mismo número de decimales (`0.00` para importes en divisa, `0.0000` para tipos FX).

---

## 5. Ritmo Espacial, Densidad Operativa y Layouts Anti-Card-Soup

### 5.1 Ratio Datos-Tinta de Edward Tufte aplicado a UI

Edward Tufte definió el **Data-Ink Ratio** como la proporción de tinta dedicada a información real frente al adorno estructural (bordes gruesos, sombras pesadas, fondos repetitivos, rejillas saturadas). El *Card Soup* es la violación extrema de Tufte: gastar el 40% del contraste visual en dibujar cajas alrededor de cada métrica.

#### El Test de Eliminación de Contenedores (*Border Audit*)
> *«Si eliminas temporalmente el fondo y el borde de tus tarjetas, ¿sigue entendiéndose qué datos pertenecen juntos?»*
> Si la respuesta es **no**, el layout depende de cajas para enmascarar una mala tipografía y una mala aplicación de proximidad (Gestalt).

### 5.2 Técnicas Concretas Anti-Card-Soup

1. **Regla de Una Sola Pregunta Principal (Jerarquía Asimétrica):**
   En lugar de 4 KPIs iguales + 4 gráficos del mismo tamaño, establecer una **dominancia clara**:
   * **Banda superior compacta (KPI Strip sin cajas pesadas):** métricas unidas por divisores verticales de `1px` (`--border-subtle`), con *sparkline* integrada y delta semántico.
   * **Foco dominante (65%–70% del ancho):** el gráfico analítico principal o la matriz de decisión que responde a la pregunta crítica del usuario.
   * **Panel lateral o columna secundaria (30%–35%):** cola de acciones priorizadas (*Ramp Work Queue*) o resumen de coberturas por vencer.
2. **Bento Inteligente vs. Bento Decorativo:**
   Un Bento funcional usa **proporciones asimétricas significativas** (`grid-template-columns: repeat(12, 1fr)` con módulos `8 + 4` o `7 + 5`, nunca `4 + 4 + 4` repetido en tres filas) y asigna superficie proporcional a la importancia analítica del módulo.
3. **Densidad Operativa Dual (*Compact vs. Comfortable*):**
   * En herramientas ejecutivas/tesorería, ofrecer un conmutador de densidad real:
     * **Comfortable:** altura de fila `42px`, padding de panel `20px`, gap `16px`.
     * **Compact (Trader/Treasurer):** altura de fila `32px`, padding de panel `12px`, gap `10px`.
4. **Shadow-as-Border (Técnica Vercel):**
   Sustituir bordes duros por sombras de `1px` sin desenfoque (`box-shadow: 0 0 0 1px var(--border-subtle)`) para evitar saltos de layout de 1 píxel y lograr esquinas perfectamente suaves.
5. **Scrollytelling + Bento + Cross-Filtering:**
   Para presentaciones ejecutivas o informes estratégicos (inspirados en Google AI Studio), estructurar la página en **capas narrativas progresivas**:
   * *Nivel 1 (Pulso instantáneo):* KPI Strip + filtro global de escenario/horizonte.
   * *Nivel 2 (Análisis visual sincronizado):* Bento asimétrico con gráficos enlazados por *cross-filtering* y *brush*.
   * *Nivel 3 (Operativa accionable):* Tabla densa filtrable con *pipeline* de estado y simulador de acción.
   * *Nivel 4 (Profundización bajo demanda):* Drawer lateral de IA contextual que no contamina el lienzo hasta que se invoca.

---

## 6. Micro-interacciones Basadas en Física e Iluminación Ambiental

Siguiendo la escuela de *Design Engineering* de **Emil Kowalski** y **Rauno Freiberg**, el movimiento y la luz no son adornos: son **retroalimentación física y orientación espacial**.

### 6.1 Reglas de Oro del Movimiento de Alta Artesanía

1. **Velocidad y contención:** acciones frecuentes (hover, pestañas, filtros, toggles) deben resolverse en **`120 ms – 220 ms`**. Drawers y modales en **`240 ms – 320 ms`**. Superar los `400 ms` en software de trabajo se percibe lento, nunca «elegante».
2. **Prohibido `scale(0)`:** ningún modal, tooltip o popover nace de tamaño cero; escalar desde **`0.96 → 1`** combinado con opacidad y un desplazamiento sutil de `4px–8px` desde su origen espacial.
3. **Consistencia espacial:** un drawer derecho entra desde la derecha; un tooltip anclado a un punto de datos aparece en su eje; al cambiar de pestaña, un indicador deslizante (*sliding pill*) traslada el foco sin parpadeos.
4. **Física de resortes en CSS nativo (`linear()`):**
   En lugar de `ease-in-out` robótico, usar curvas decelerativas rápidas o resortes muestreados con CSS `linear()`, ejecutados en el hilo del compositor GPU (`transform` y `opacity` únicamente):
   ```css
   :root {
     /* Deceleración editorial limpia (Kowalski / Apple-style) */
     --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
     /* Resorte táctil sutil en CSS nativo sin librerías JS */
     --ease-spring-snappy: linear(
       0, 0.009, 0.035 2.1%, 0.141 4.4%, 0.723 12.9%, 0.938 16.7%,
       1.017, 1.041 21.1%, 1.038 24.1%, 1.01 30.8%, 0.998 38.4%, 1
     );
   }

   .interactive-panel {
     transition: transform 220ms var(--ease-out-expo),
                 background-color 160ms ease,
                 box-shadow 180ms ease;
   }

   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after {
       animation-duration: 0.01ms !important;
       transition-duration: 0.01ms !important;
     }
   }
   ```
5. **Escalonamiento breve (*micro-stagger*):** en la carga inicial o al filtrar un bloque, limitar el retraso entre elementos a `25–45 ms` con un tope total `< 250 ms`.

### 6.2 Iluminación Ambiental y Materialidad sin Neón Barato

Lo que separa una superficie «plana» de una superficie estilo Apple/Linear es la **luz física sutil**:

* **Borde especular superior (*top specular hairline*):** simula una luz cenital sobre el canto superior del panel:
  ```css
  .surface-panel {
    background: var(--surface-l1);
    box-shadow:
      0 0 0 1px var(--border-subtle),
      inset 0 1px 0 0 var(--border-specular);
  }
  ```
* **Gradiente ambiental cenital ultra-sutil en L0:** un único halo radial con opacidad `0.06–0.10` en la parte superior del viewport (nunca manchas flotantes saturadas) para dar atmósfera espacial al lienzo.
* **Micro-textura táctil opcional (SVG noise al 1.5%–2.5%):** elimina el *banding* de gradientes en monitores de 8 bits y añade una sensación orgánica de papel/aluminio anodizado.
* **Resplandor de puntero sutil (*ambient cursor sheen*):** opcional en cabeceras o tarjetas activas usando `--mouse-x` / `--mouse-y` con `radial-gradient` al `3%–5%` de opacidad blanca.

---

## 7. Ingeniería de Visualización en HTML Autocontenido: De «Básico» a «Jaw-Dropping»

### 7.1 Por qué los mockups HTML generados de forma ingenua parecen «básicos»

Cuando un LLM construye un HTML autocontenido sin especificaciones de ingeniería visual, suele cometer cinco fallos técnicos:
1. **Usa Chart.js o SVG dibujado a mano con configuración de fábrica:** barras cuadradas de colores saturados, ejes con 10 líneas de rejilla opacas, sin formato de moneda ni unidad, y tooltips grises sin jerarquía.
2. **Gráficos aislados sin estado compartido:** cambiar un filtro arriba no actualiza los gráficos, o hacer clic en una barra no filtra la tabla inferior.
3. **Ausencia de capas de contexto analítico:** una línea temporal sola no dice nada; en un entorno real necesita **bandas de referencia** (*budget rate*, rango de volatilidad, umbral de cobertura), **anotaciones de eventos** (decisión BCE/Fed, vencimiento de forward) y **comparación contra objetivo**.
4. **Cero micro-visualizaciones integradas:** los KPIs son solo números muertos sin *sparklines* ni barras de progreso de cobertura en las filas de la tabla.
5. **Colapso en resize o cambio de tema:** los gráficos no responden a `ResizeObserver` y al cambiar de modo oscuro a claro quedan con ejes ilegibles.

### 7.2 Matriz de Selección de Motor de Visualización (Standalone HTML vía CDN)

| Motor | Fortaleza Principal | Cuándo elegirlo en un HTML autocontenido | Limitación clave |
| :--- | :--- | :--- | :--- |
| **Apache ECharts 5** | Motor Canvas/SVG de grado institucional: `echarts.connect()`, `dataZoom`, `brush`, `markLine/markArea`, `graphic`, rendimiento fluido con miles de puntos. | **Opción #1 recomendada para dashboards financieros/FX y analítica multipanel** con tooltips sincronizados y zoom interactivo. | Requiere pasar temas explícitamente en JS al alternar Dark/Light. |
| **ApexCharts** | API declarativa muy limpia, excelentes *sparklines*, degradados y animaciones suaves por defecto. | Dashboards ejecutivos de 2–4 gráficos donde prima la rapidez de configuración sobre sincronización avanzada. | Menos flexible que ECharts para anotaciones complejas y matrices densas. |
| **D3.js** | Control absoluto a nivel de píxel para visualizaciones a medida (Sankey, grafos de flujo de liquidez, mapas de calor FX personalizados). | Cuando una visualización central no existe en librerías estándar y requiere *scrollytelling* o geometría única. | Mayor volumen de código para tooltips, ejes y *responsiveness*. |
| **SVG Inline en Capas** | Cero dependencias externas, carga instantánea, perfecto para *sparklines* en tablas, barras de cobertura y micro-indicadores. | **Combinado con ECharts** para micro-visualizaciones dentro de KPIs y celdas de tabla sin instanciar 20 canvas. | No escalable para *zoom/brush* pesado en series largas. |

### 7.3 Patrones Técnicos «Jaw-Dropping» en un Solo Archivo HTML

#### Patrón 1: Curvas Bézier con Degradado Vertical, Umbral de Negocio (`markLine`/`markArea`) y Tooltip Tabular Enriquecido

```javascript
function buildFxExposureChart(el, data, tokens) {
  const chart = echarts.init(el, null, { renderer: 'svg' }); // SVG para nitidez Retina en dashboards medios

  chart.setOption({
    animationDuration: 550,
    animationEasing: 'cubicOut',
    grid: { top: 28, right: 20, bottom: 54, left: 56 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: tokens.surfaceL3,
      borderColor: tokens.borderDefault,
      borderWidth: 1,
      padding: [10, 12],
      textStyle: { color: tokens.textPrimary, fontFamily: tokens.fontUi, fontSize: 12 },
      axisPointer: {
        type: 'cross',
        lineStyle: { color: tokens.accentBrand, width: 1, type: 'dashed' },
        crossStyle: { color: tokens.borderDefault }
      },
      formatter: (params) => {
        const header = `<div style="font-size:11px;color:${tokens.textMuted};margin-bottom:6px;letter-spacing:0.04em;text-transform:uppercase">${params[0].axisValue}</div>`;
        const rows = params.map(p => `
          <div style="display:flex;justify-content:space-between;gap:18px;align-items:center;margin:3px 0">
            <span style="display:flex;align-items:center;gap:6px;color:${tokens.textSecondary}">
              <i style="width:7px;height:7px;border-radius:50%;background:${p.color};display:inline-block"></i>${p.seriesName}
            </span>
            <strong style="font-family:${tokens.fontMono};font-variant-numeric:tabular-nums">${p.value.toFixed(4)}</strong>
          </div>`).join('');
        return header + rows;
      }
    },
    dataZoom: [
      { type: 'inside', start: 35, end: 100 },
      {
        type: 'slider',
        height: 18,
        bottom: 10,
        borderColor: 'transparent',
        backgroundColor: tokens.surfaceL2,
        fillerColor: 'rgba(56, 189, 248, 0.16)',
        handleStyle: { color: tokens.accentBrand, borderColor: tokens.accentBrand },
        textStyle: { color: tokens.textMuted, fontFamily: tokens.fontMono, fontSize: 10 }
      }
    ],
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.dates,
      axisLine: { lineStyle: { color: tokens.borderSubtle } },
      axisTick: { show: false },
      axisLabel: { color: tokens.textMuted, fontFamily: tokens.fontMono, fontSize: 11 }
    },
    yAxis: {
      type: 'value',
      scale: true,
      splitLine: { lineStyle: { color: tokens.borderSubtle, type: 'dashed' } },
      axisLabel: {
        color: tokens.textMuted,
        fontFamily: tokens.fontMono,
        fontSize: 11,
        formatter: v => v.toFixed(4)
      }
    },
    series: [
      {
        name: 'Spot EUR/USD',
        type: 'line',
        smooth: 0.32,
        showSymbol: false,
        symbolSize: 7,
        lineStyle: { width: 2.2, color: tokens.accentBrand },
        itemStyle: { color: tokens.accentBrand },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(56, 189, 248, 0.28)' },
            { offset: 0.75, color: 'rgba(56, 189, 248, 0.04)' },
            { offset: 1, color: 'rgba(56, 189, 248, 0.00)' }
          ])
        },
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { color: tokens.semWarning, type: 'dashed', width: 1.2 },
          label: {
            formatter: 'Budget Rate 1.0820',
            color: tokens.semWarning,
            fontFamily: tokens.fontMono,
            fontSize: 10,
            position: 'insideEndTop'
          },
          data: [{ yAxis: 1.0820 }]
        },
        data: data.spot
      }
    ]
  });

  return chart;
}
```

#### Patrón 2: Sincronización Multi-Gráfico (`echarts.connect`) + Brush Reactivo

Conectar dos o más gráficos (por ejemplo, **Tipo Spot EUR/USD** arriba + **Volatilidad Implícita / Exposición Abierta** abajo) logra en una línea de código una sensación de terminal profesional:

```javascript
// Sincroniza crosshairs, tooltips y ventanas de zoom entre múltiples gráficos
echarts.connect([spotChart, exposureChart]);

// Recalcular KPIs del período exacto cuando el usuario hace zoom o arrastra el slider
spotChart.on('datazoom', (evt) => {
  const opt = spotChart.getOption();
  const { startValue, endValue } = opt.dataZoom[0];
  AppState.setDateSlice(startValue, endValue); // Recalcula KPIs, tabla y contexto del Drawer IA
});
```

#### Patrón 3: KPI Sparklines Ultracompactas en SVG Inline (Cero Overhead)

Para mostrar 4–6 *sparklines* en la banda KPI o dentro de cada fila de una tabla de divisas, un generador SVG con curva Bézier cúbica suave (`Catmull-Rom → Cubic Bézier`) y degradado vertical pesa menos de 30 líneas y escala perfectamente en Retina:

```javascript
function renderSparklineSVG(values, strokeColor, id) {
  const w = 96, h = 28, pad = 3;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [
    pad + (i / (values.length - 1)) * (w - pad * 2),
    h - pad - ((v - min) / span) * (h - pad * 2)
  ]);
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const cx = ((x0 + x1) / 2).toFixed(1);
    d += ` C ${cx} ${y0.toFixed(1)}, ${cx} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  const area = `${d} L ${last[0].toFixed(1)} ${h} L ${pts[0][0].toFixed(1)} ${h} Z`;
  return `
    <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">
      <defs>
        <linearGradient id="sg-${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${area}" fill="url(#sg-${id})"/>
      <path d="${d}" fill="none" stroke="${strokeColor}" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.4" fill="${strokeColor}"/>
    </svg>`;
}
```

#### Patrón 4: Motor de *Cross-Filtering* y Re-tematización Dark/Light sin Build Step

Todo dashboard standalone debe tener un **almacén de estado único (`AppState`)** que sincronice:
* Filtros globales (Divisa/Par, Entidad/Filial, Horizonte `30D / 90D / 12M`, Escenario de estrés `Base / -3% / +3%`).
* Selecciones directas en gráficos (`chart.on('click', ...)` filtra la tabla de operaciones y resalta la divisa activa).
* Re-lectura dinámica de tokens CSS (`getComputedStyle(document.documentElement)`) al cambiar `data-theme="dark" | "light"` para actualizar instantáneamente todas las instancias ECharts y los gráficos SVG.
* `ResizeObserver` sobre los contenedores para redimensionar limpiamente al abrir o cerrar el *AI Insight Drawer*.

---

## 8. El Patrón «AI Insight Assistant Drawer» para Dashboards Financieros

Un error habitual en prototipos con IA es incrustar una caja de chat genérica flotante con el texto *«Ask me anything»*. En entornos corporativos y financieros (CFO, tesorería, control de gestión), los usuarios operan bajo escrutinio de auditoría y rechazan «cajas negras».

El patrón de referencia de 2025–2026 es el **Contextual AI Insight Drawer** orientado a **explicabilidad y acción supervisada**.

### 8.1 Arquitectura Espacial y Anatomía del Drawer

* **Ubicación:** panel lateral derecho desplegable (`360px – 400px` de ancho en desktop, plano `L3`, borde izquierdo `1px` + sombra direccional) que **no tapa los KPIs principales** y redimensiona suavemente el lienzo analítico.
* **Sincronización de contexto viva (*Context Chips*):** cabecera con chips editables que muestran exactamente qué recorte está leyendo el asistente (ej. `Par: EUR/USD`, `Horizonte: Q3–Q4`, `Exposiciones: 14 facturas`). Si el usuario filtra el dashboard a `GBP/EUR`, el drawer se actualiza al instante.
* **Estado *Zero-Prompt* (Tarjetas Proactivas de Anomalía):** al abrir el drawer nunca aparece vacío; presenta 2–3 **Insight Cards** calculadas dinámicamente sobre los datos filtrados (ej. *«Brecha de cobertura en USD: el 38% de los vencimientos a 60 días está por debajo del Budget Rate 1.0820»*).
* **Acordeón de Explicabilidad (*«Mostrar cálculo y trazabilidad»*):**
  * **Procedencia de datos (*Data Provenance*):** enlaces clicables que resaltan en la tabla principal exactamente las facturas, forwards o asientos implicados.
  * **Lógica y supuestos:** fórmula aplicada, sensibilidad por cada 100 pips y nivel de confianza calibrado (*«Basado en 14 flujos confirmados ERP + curva forward BCE»*).
* **Acciones Prescriptivas con *Human-in-the-Loop* (Draft & Apply):**
  * Botones de acción concretos (`[Simular Forward 75%]`, `[Aplicar Collar 1.075–1.105]`, `[Generar Nota Comité]`).
  * **Guardrail obligatorio:** nunca mutar el estado silenciosamente; mostrar una tarjeta comparativa **Antes vs. Después (*Diff Card*)** con botones explícitos **`[Aplicar simulación]`** y **`[Descartar]`**.
* **Compositor fijado al pie:** caja de consulta contextual + 3 sugerencias rápidas derivadas del estado activo del dashboard.

---

## 9. Playbooks Operativos por Herramienta: Copilot 365, VS Code + GitHub Copilot y Figma

### 9.1 Microsoft 365 Copilot (Copilot Chat, Copilot Pages y Analyst)

En Microsoft 365 Copilot no existe un sistema de archivos local ni un MCP de diseño, por lo que el riesgo de *AI slop* es máximo si se usan prompts cortos. La solución es **empaquetar el contrato de diseño dentro del flujo conversacional**.

#### Estrategia de 4 Bloques + Micro-Contrato Inline
1. **Rol de Ingeniería de Diseño:** definir explícitamente *«Actúa como Principal Design Engineer y especialista en UI financiera (nivel Stripe/Linear/Ramp)»*.
2. **Fuente de Datos Estructurada:** adjuntar Excel/CSV/lista de SharePoint o inyectar el JSON realista coherente con sumas verificables.
3. **Micro-Contrato Anti-Slop (bloque fijo reutilizable):** pegar las reglas de `DESIGN.md` (tokens OKLCH L0–L3, trío tipográfico con `tabular-nums`, prohibición de degradados violeta, emojis y *card soup*, requerimiento de ECharts vía CDN + *cross-filtering* + AI Insight Drawer).
4. **Protocolo Iterativo en 3 Pasadas (nunca pedir todo perfecto en 1 turno):**
   * **Pasada 1 — Arquitectura y Datos:** validar estructura del layout asimétrico, KPIs, consistencia matemática del dataset y controles de filtro.
   * **Pasada 2 — Visualización y Calibración Estética:** inyectar configuración avanzada de ECharts (degradados, `markLine`, `dataZoom`, tooltips tabulares), bordes especulares, tipografía editorial y toggle Dark/Light.
   * **Pasada 3 — Auditoría y Micro-interacciones:** pedir a Copilot que audite su propio HTML contra el checklist de 25 puntos (corregir alineaciones derechas, *sparklines*, trazabilidad en el Drawer IA y cero desbordamientos).

> **Nota de gobernanza M365:** los HTML autocontenidos generados a partir de hojas Excel embeben el snapshot de datos en el `<script>`; verificar siempre clasificación de confidencialidad antes de compartir el archivo fuera del tenant o usar datos sintéticos/anonimizados en demos comerciales.

### 9.2 VS Code + GitHub Copilot (Agent Mode + Instrucciones Persistentes)

En VS Code, GitHub Copilot pasa de generador oportunista a **compilador disciplinado de tu sistema de diseño** mediante tres capas de configuración en el repositorio:

1. **`DESIGN.md` en la raíz del proyecto:** contrato normativo con front matter YAML de tokens OKLCH, tipografía, densidad y lista de prohibiciones.
2. **`.github/copilot-instructions.md`:** instrucciones globales que GitHub Copilot lee automáticamente en cada sesión de chat/agente:
   ```markdown
   # Reglas de Ingeniería UI Anti-Slop
   1. Antes de crear o modificar cualquier interfaz, lee `DESIGN.md` en la raíz y aplica estrictamente sus tokens CSS/OKLCH y tipografía.
   2. Prohibido usar colores hexadecimales inventados, degradados violeta-azul, emojis en UI, o rejillas uniformes de tarjetas sin jerarquía.
   3. Todas las cifras financieras, porcentajes y fechas deben llevar `font-variant-numeric: tabular-nums` y alineación derecha en tablas.
   4. Para dashboards autocontenidos usa Apache ECharts 5 vía CDN con tooltips HTML tabulares, sincronización `echarts.connect()`, `ResizeObserver` y soporte completo Dark/Light.
   5. Verifica coherencia aritmética: la suma de filas de tabla debe coincidir con los KPIs agregados.
   ```
3. **Instrucciones modulares por archivo (`.github/instructions/*.instructions.md`):** usar *front matter* `applyTo: "**/*.html"` o `applyTo: "src/components/**"` para aplicar reglas especializadas solo al código frontend/visualización.
4. **Bucle de Verificación Visual en Agent Mode:** tras generar el HTML, abrirlo en navegador local (o previsualización) y ejecutar una pasada de revisión visual/DOM (inspirada en *Impeccable*): revisar *console errors = 0*, solapamiento de etiquetas a `1440px` y `1280px`, contraste WCAG, funcionamiento real de filtros cruzados y cambio de tema.

### 9.3 Figma (Variables/Tokens + Code Connect + Figma MCP + Figma Make)

El flujo moderno **Figma → Código** elimina la «traducción a ojo» basada en capturas de pantalla (principal fuente de *AI slop* cuando el agente inventa márgenes y hexadecimales) mediante una metodología de **Zero-Fabrication / 100% Extraction**:

1. **Variables y Tokens en Figma:** definir colecciones de Variables en Figma separadas en *Primitives* y *Semantics* (`surface/l0` a `surface/l3`, `text/primary`, `semantic/positive`) con *Code Syntax* mapeada directamente a variables CSS (`var(--surface-l1)`).
2. **Figma Code Connect:** vincular los componentes del Design System en Figma con sus componentes reales de código para que el agente reciba `<CodeConnectSnippet>` con imports y props exactas en lugar de recrear rectángulos genéricos.
3. **Servidor MCP de Figma en VS Code (`mcp.json`):**
   ```json
   {
     "servers": {
       "figma": {
         "url": "https://mcp.figma.com/mcp",
         "type": "http"
       }
     }
   }
   ```
   Con OAuth activo, Copilot Agent consulta la URL de un frame de Figma mediante `get_design_context`, extrae *Auto Layout*, restricciones, tipografía y variables reales, y reconcilia todo contra `DESIGN.md`.
4. **Iteración Bidireccional con Figma Make:** permite explorar variantes interactivas rápidas desde tokens gobernados y sincronizar implementaciones locales de vuelta a capas editables de Figma (`send_code_to_figma`) para auditoría visual conjunta entre diseño e ingeniería.

---

## 10. Scorecard de Auditoría Anti-Slop (Checklist de 25 Puntos)

Utilizar esta rúbrica determinista antes de aprobar cualquier mockup, dashboard o aplicación generada con IA. **Umbral mínimo de calidad Flagship: ≥ 22/25 (y 0 incumplimientos en los ítems marcados como Críticos `[C]`).**

### A. Dirección Estética, Superficies y Color (5 pts)
- [ ] **A1 `[C]`:** Cero degradados violeta-azul genéricos, cero *glows* neón decorativos y cero emojis en titulares, botones o badges.
- [ ] **A2 `[C]`:** Superficies construidas sobre escalera explícita **L0 → L1 → L2 → L3** con neutros tintados (OKLCH), nunca negro puro `#000` ni gris muerto.
- [ ] **A3:** Borde especular superior (`inset 0 1px 0`) o técnica *shadow-as-border* de 1px con contraste calibrado.
- [ ] **A4:** Disciplina cromática 90/8/2: un único acento de marca y colores semánticos estrictamente reservados a variación/riesgo.
- [ ] **A5:** Modo oscuro y modo claro ambos funcionales (o modo único calibrado con contraste WCAG AA ≥ 4.5:1 verificado en todo texto).

### B. Tipografía y Precisión Numérica (5 pts)
- [ ] **B1 `[C]`:** Sistema tipográfico intencional (Display + UI + Mono) que evita el «Inter uniforme» plano.
- [ ] **B2 `[C]`:** `font-variant-numeric: tabular-nums` aplicado a todos los KPIs, tablas, tipos de cambio, ejes y tooltips.
- [ ] **B3:** *Optical tracking* calibrado: negativo en grandes titulares/KPIs (`-0.025em` a `-0.04em`), ligeramente positivo en micro-etiquetas uppercase.
- [ ] **B4:** Alineación financiera impecable: texto izquierda, cifras/pips derecha, precisión decimal homogénea por columna.
- [ ] **B5:** Jerarquía de contraste clara entre cifra principal, unidad/divisa y variación porcentual/absoluta.

### C. Layout, Ritmo Espacial y Anti-Card-Soup (5 pts)
- [ ] **C1 `[C]`:** Pasa el *Border Audit* (la agrupación se entiende por proximidad y tipografía, no por paredes de cajas iguales).
- [ ] **C2:** Composición asimétrica con foco dominante claro (60–70%) en lugar de rejillas simétricas de 3–4 tarjetas clónicas.
- [ ] **C3:** Escala de espaciado consistente (múltiplos de 4px/8px) con aire generoso en el *chrome* y densidad controlada dentro de tablas.
- [ ] **C4:** Información accionable visible en el primer pantallazo (sin depender de scroll infinito para detectar alertas o decisiones).
- [ ] **C5:** Responsivo y limpio en `1280px` y `1440px` sin solapamiento de etiquetas ni barras de scroll horizontales accidentales.

### D. Visualización de Datos y Coherencia Analítica (5 pts)
- [ ] **D1 `[C]`:** Motor profesional (ECharts / ApexCharts / D3 / SVG en capas) con curvas suaves, degradados sutiles y ejes limpios sin rejillas ruidosas.
- [ ] **D2:** Incluye al menos una capa de contexto de negocio (línea de objetivo/*budget rate*, banda de tolerancia o anotación de evento).
- [ ] **D3:** *Tooltips* personalizados en HTML tabular y sincronización entre gráficos (`echarts.connect` / *crosshair* compartido).
- [ ] **D4:** *KPI Sparklines* o micro-visualizaciones integradas en métricas/tablas + control interactivo de rango (`dataZoom` / selector de horizonte).
- [ ] **D5 `[C]`:** **Coherencia aritmética real:** datos realistas del dominio donde KPIs, gráficos y sumatorios de tablas cuadran matemáticamente.

### E. Interactividad, Física y UX de IA (5 pts)
- [ ] **E1 `[C]`:** *Cross-filtering* funcional: los filtros globales y clics en gráficos actualizan en vivo KPIs, series y tabla sin recargar.
- [ ] **E2:** Transiciones rápidas (`120–280 ms`) con curvas decelerativas o `linear()` spring, sin `scale(0)` y respetando `prefers-reduced-motion`.
- [ ] **E3:** Estados interactivos completos (`:hover`, `:focus-visible`, estado activo de filtro, feedback de simulación aplicada).
- [ ] **E4:** Si incluye asistente IA, implementa **Contextual Insight Drawer** con *Context Chips* vivos, tarjetas proactivas (*zero-prompt*) y acordeón de trazabilidad.
- [ ] **E5:** Toda recomendación o simulación de IA sigue el patrón **Draft & Apply (Human-in-the-Loop)** mostrando impacto cuantificado antes de confirmar.

---

## 11. Caso de Estudio Verificado: Google AI Studio Folio (`interactive-data-dashboard`)

La inspección directa de la plantilla oficial **`Folio — Interactive Data Visualization & Dashboard Template`** en Google AI Studio constituye la demostración empírica más clara de cómo una interfaz web puede alcanzar calidad editorial de publicación financiera (*Financial Times / Swiss Press*) eliminando de raíz el *AI Design Slop*.

### 11.1 Estética Editorial *Print-First*: Cero Cajas, Cero Sombras, Cero Redondeos Genéricos

Mientras una UI generada por IA sin restricciones apila tarjetas con `border-radius: 16px`, sombras difusas y bordes gruesos, **Folio** aplica disciplina de maquetación impresa suiza llevada al navegador:

* **Geometría afilada (`0px`–`2px`):** `border-radius: 0px` en controles segmentados, botones (`Show data table ↓`), matrices y contenedores estructurales; la única forma circular del sistema es el indicador de sección activa en la barra superior, creando un punto focal inequívoco.
* **Cero sombras decorativas (`box-shadow: none`):** la jerarquía no depende de elevaciones artificiales, sino de **espacio negativo generoso**, escala tipográfica extrema y **líneas *hairline* de `1px` (`--rule`)** sobre un grid estricto de 12 columnas.
* **Barra Masthead fija (`42px`, color `--band`):** funciona como la cabecera de un pliego impreso:
  * *Izquierda:* número de folio de página (`002`) y nombre de la sección activa (`Overview`).
  * *Centro:* logotipo editorial minimalista (`folio | Data Visualization Template`).
  * *Derecha:* paginador secuencial de secciones (`01` a `10`) con folio enfrentado (`003`), divisor vertical y disparador del **`Control panel`** de temas.
* **Anatomía de pliego (*spread*) verificada:**
  * *Columna narrativa izquierda (5/12):* micro-etiqueta `01 — Overview`, titular monumental, regla `1px` y entradilla editorial concisa.
  * *Columna analítica derecha (7/12):* título de gráfico + selector segmentado de 0px (`All | Region | Tier | Segment`), visualización viva, regla `1px`, bloque de metadatos de figura (`FIG. 01` a `FIG. 10A` + `Source:` en monoespaciada) y botón universal **`Show data table ↓`**.
  * *Banda KPI a ancho completo:* 4 cifras monumentales (`412`, `64`, `$1.84tn`, `14.1%`) separadas únicamente por líneas verticales y horizontales de `1px` —sin fondo de tarjeta ni relleno decorativo— demostrando el *Border Audit* de Tufte al 100%.

### 11.2 Sistema Multi-Tema WCAG 2.2 AA con CSS `color-mix()` y View Transitions

Folio sustituye el típico interruptor binario «Dark/Light básico» por una arquitectura de **7 paletas editoriales de alto contraste certificadas WCAG 2.2 AA** conmutables en caliente mediante un atributo `data-theme` en `<html>`:

| Tema Editorial | Lienzo (`--paper`) | Tinta / Banda (`--ink` / `--band`) | Carácter Visual |
| :--- | :--- | :--- | :--- |
| **Lavender Press** | `#e8e6ef` | `#171520` / `#6c50f6` | Prensa tecnológica contemporánea, vibrante y limpia. |
| **Newsprint** | `#f0eadb` | `#1a1714` / `#1a1714` | Papel prensa financiero cálido (ADN *FT / The Economist*). |
| **Night Edition** | `#121318` | `#f1f0ec` / `#f2b84b` | Edición nocturna institucional con acento ámbar-oro. |
| **Swiss Poster** | `#f3f1ec` | `#121212` / `#d7141a` + `#1e4fd6` | Estilo tipográfico internacional de alto impacto gráfico. |
| **Forest & Ochre** | `#eae6d6` | `#1b2a1f` / `#24432e` | Sobriedad patrimonial, ESG y banca privada. |
| **Gazette Mono** | Neutro claro puro | Negro tinta / escala de grises | Máxima neutralidad analítica libre de sesgo cromático. |
| **Riso Pastel** | Papel crema suave | Tintas risográficas calibradas | Editorial creativo con contraste de lectura garantizado. |

A nivel de ingeniería CSS, el sistema deriva automáticamente bordes, estados *hover* y series atenuadas a partir de 3–4 tokens semilla usando **`color-mix(in srgb, ...)`** (o `in oklch`) y transiciona suavemente entre temas con la **View Transitions API**:

```css
:root {
  --rule: color-mix(in oklch, var(--ink) 16%, transparent);
  --rule-strong: color-mix(in oklch, var(--ink) 78%, transparent);
  --ink-muted: color-mix(in oklch, var(--ink) 58%, var(--paper));
  --accent-tint: color-mix(in oklch, var(--band) 12%, var(--paper));
}

/* Transición fluida sin parpadeos al cambiar data-theme */
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 240ms;
  animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### 11.3 Tipografía `Geist` + `Geist Mono` con Escalas Fluidas `clamp()`

Folio abandona la escala fija genérica y gobierna toda la lectura con dos familias complementarias y matemáticas fluidas:
* **Display y cuerpo editorial (`Geist`):** titulares monumentales con `font-size: clamp(2.5rem, 4.8vw, 4.5rem)`, `line-height: 1.02` y `letter-spacing: -0.035em`.
* **Metadatos, citas `FIG. XX`, fuentes y ejes (`Geist Mono`):** garantiza separación cognitiva inmediata entre prosa interpretativa y evidencia cuantitativa.
* **Cifras tabulares alineadas globalmente:** `font-variant-numeric: lining-nums tabular-nums;` aplicado a KPIs gigantes, ejes, deltas (`↑ 4.5 pp`) y tablas desplegables para estabilidad perfecta al animar filtros.

### 11.4 Visualización en SVG Nativo Sin Librerías Pesadas y Accesibilidad Universal

Uno de los hallazgos técnicos más potentes de Folio es que **no depende de pesados paquetes monolíticos** para sus 10 tipos de gráfico: los renderiza como **SVG nativo responsivo y reactivo al DOM**, garantizando nitidez infinita en Retina, herencia automática de variables CSS al cambiar de tema y carga instantánea:

1. **Matriz de Unidades (*Unit Matrix*, 412 registros):** cada cuadrado SVG representa un registro real; al pulsar `All | Region | Tier | Segment`, los 412 nodos se reagrupan y recolorean animadamente sin perder identidad individual.
2. **Gráfico *Dumbbell* comparativo:** visualiza brechas (*baseline vs. actual* o *Budget Rate vs. Spot*) con máxima eficiencia datos-tinta.
3. **Gráfico *Waffle* proporcional:** desglose porcentual exacto en cuadrícula 10×10, superior a los *pie charts* tradicionales.
4. ***Heatmap* interactivo con slider de umbral:** permite resaltar celdas por encima de un corte dinámico (`≥ X%`) con foco en cruz sobre fila y columna.
5. ***Scatter Plot* con regresión OLS calculada en cliente:** línea de tendencia y coeficiente calculados dinámicamente en JavaScript puro sobre el subconjunto filtrado.
6. **Tabla analítica con *sparklines* y medidores inline:** combina ordenación, búsqueda y **exportación CSV exacta de las filas filtradas**.
7. **Accesibilidad y navegación de primer nivel:**
   * Botón **`Show data table ↓`** debajo de **cada figura (`FIG. 01`–`FIG. 10A`)**, cumpliendo doble función: accesibilidad real (lectores de pantalla/auditoría numérica) y transparencia ejecutiva inmediata.
   * Navegación secuencial por teclado **`J` / `K`** (*Siguiente / Anterior sección*) anunciada discretamente al pie del primer pliego (`Scroll, or press J / K to explore all 10 interactive charts ↓`).

### 11.5 Por qué esta arquitectura destruye el *AI Design Slop* y cómo replicarla

Folio erradica el *slop* porque **invierte por completo las decisiones por defecto de un LLM**:

| Dimensión | Default del LLM (AI Slop) | Patrón Verificado Folio |
| :--- | :--- | :--- |
| **Contenedores** | Tarjetas `rounded-2xl` + sombras + relleno diferente en cada bloque. | `0px` radio, `0` sombras, separación pura por líneas `1px` `--rule` y aire. |
| **Tema** | Un solo dark mode slate + degradado violeta-cian. | 7 temas WCAG 2.2 AA gobernados por `data-theme` + `color-mix()`. |
| **Gráficos** | 2 gráficos Chart.js estáticos con colores primarios saturados. | 10 visualizaciones narrativas SVG (y/o ECharts temáticos) + `FIG. XX` + `Show data table ↓`. |
| **Lectura e interacción** | Scroll pasivo sin control ni exportación. | Pliegos numerados `01`–`10`, atajos `J`/`K`, sliders reactivos y CSV filtrado. |

#### Cómo replicar el patrón Folio en tus herramientas diarias
* **En Microsoft 365 Copilot (Copilot Chat / Pages):** incluir en el bloque de restricciones del prompt las 5 directivas de Folio: *(1) «Estética editorial print-first con `border-radius: 0px`, sin sombras y separadores `1px`»*, *(2) «Masthead fijo de 42px con numeración de secciones `01–06` y selector de 5 temas WCAG AA vía `data-theme` + `color-mix()`»*, *(3) «Tipografía `Geist` + `Geist Mono` con `clamp()` y `lining-nums tabular-nums`»*, *(4) «Cada figura titulada `FIG. 01..0N` con `Fuente:` y botón expandible `Ver tabla de datos ↓`»*, y *(5) «Navegación por teclado `J`/`K` y exportación CSV de la vista filtrada»*.
* **En VS Code + GitHub Copilot (Agent Mode):** codificar estas reglas como variante `editorial-print-first` dentro de `DESIGN.md` y `tokens.css` (con los temas `Newsprint`, `Lavender Press`, `Night Edition`, `Swiss Poster` y `Forest & Ochre`), y combinar la arquitectura de pliegos editoriales de Folio con **SVG nativo** (para matrices de unidades, *dumbbells*, *heatmaps* y *sparklines* en tabla) más **Apache ECharts 5** (cuando el dominio financiero exija `dataZoom`, velas OHLC o curvas interactivas complejas con `markLine`).

---

*Documento elaborado como base teórica y estándar de ingeniería UI para la creación de demos, cuadernos de curso y prototipos interactivos de calidad institucional.*
