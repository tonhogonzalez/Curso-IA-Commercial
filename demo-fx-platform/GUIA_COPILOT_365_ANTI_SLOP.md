# Guía Master-Class: Creación de Mockups HTML Interactivos, Paneles de Control Multivariable y Dashboards Ejecutivos Anti-Slop con Microsoft 365 Copilot

> **Nivel:** Avanzado / Dirección de Producto, Finanzas, Consultoría y Prototipado Corporativo  
> **Entorno:** 100% Microsoft 365 (sin IDE, sin instalación local de compiladores ni servidores) — *Copilot Chat (Work/Web), Copilot Pages, Copilot Notebooks, Agentes Analyst & Researcher, Excel con Python, Word, Loop y Agent Builder / Copilot Studio*  
> **Base teórica asociada:** [INVESTIGACION_ANTI_AI_SLOP.md](./INVESTIGACION_ANTI_AI_SLOP.md) *(estándar de arquitectura visual OKLCH, tipografía financiera, ECharts y Scorecard de 25 puntos)*  
> **Objetivo del módulo:** Dominar el flujo completo para transformar datos corporativos reales (Excel), especificaciones funcionales (Word/Loop) y referencias visuales (capturas de Figma) en **artefactos HTML interactivos autocontenidos de calidad flagship** (nivel Linear, Stripe, Ramp, Ebury, Kantox o Google AI Studio Interactive Data Dashboard) directamente desde Microsoft 365 Copilot, eliminando por completo el «AI Design Slop».

---

## Mapa del Módulo

1. [Por qué Microsoft 365 Copilot genera salidas planas y genéricas — y cómo anularlo estructuralmente](#1-por-qué-microsoft-365-copilot-genera-salidas-planas-y-genéricas--y-cómo-anularlo-estructuralmente)
2. [Arquitectura real de capacidades de Microsoft 365 Copilot para prototipado visual (2025–2026)](#2-arquitectura-real-de-capacidades-de-microsoft-365-copilot-para-prototipado-visual-20252026)
3. [Flujo End-to-End paso a paso dentro de Microsoft 365 (Excel + Word/Loop + Figma → Copilot Pages → HTML Flagship)](#3-flujo-end-to-end-paso-a-paso-dentro-de-microsoft-365-excel--wordloop--figma--copilot-pages--html-flagship)
4. [Creación del Agente Personalizado en Copilot 365: «Arquitecto UI Anti-Slop» (Copiar y Pegar)](#4-creación-del-agente-personalizado-en-copilot-365-arquitecto-ui-anti-slop-copiar-y-pegar)
5. [Biblioteca Completa de Prompts de Élite (5 Plantillas Listas para Producción)](#5-biblioteca-completa-de-prompts-de-élite-5-plantillas-listas-para-producción)
6. [Laboratorio Comparativo: «Antes (Prompt AI Slop)» vs. «Después (Prompt de Élite)»](#6-laboratorio-comparativo-antes-prompt-ai-slop-vs-después-prompt-de-élite)
7. [Resolución de Problemas en Entornos Corporativos Microsoft 365 (Troubleshooting Avanzado)](#7-resolución-de-problemas-en-entornos-corporativos-microsoft-365-troubleshooting-avanzado)
8. [Ejercicio Práctico Evaluable y Checklist de Entrega (Scorecard 25 Puntos)](#8-ejercicio-práctico-evaluable-y-checklist-de-entrega-scorecard-25-puntos)

---

## 1. Por qué Microsoft 365 Copilot genera salidas planas y genéricas — y cómo anularlo estructuralmente

Cuando un directivo, analista o consultor abre **Microsoft 365 Copilot Chat** y escribe *"créame un dashboard HTML moderno y atractivo con los datos de este Excel"*, el resultado casi siempre cae en el **AI Design Slop**: un encabezado con degradado azul-violeta (`#6366f1` → `#8b5cf6`), cuatro tarjetas clónicas redondeadas (*Card Soup*), tipografía `Inter` o `Arial` plana sin alineación numérica, emojis decorativos (`📊`, `🚀`, `💡`), un gráfico básico de barras sin contexto y cifras redondeadas que no cuadran con la hoja de cálculo original.

Este comportamiento **no significa que Microsoft 365 Copilot carezca de capacidad técnica**. Los modelos subyacentes que operan hoy en M365 Copilot (familia GPT-5, modelos de razonamiento `Think Deeper` / `o3-mini` y modelos Anthropic Claude cuando el administrador habilita la selección multimodelo) dominan perfectamente OKLCH, CSS Grid asimétrico, Apache ECharts 5, física de transiciones y arquitectura de estado reactivo. El problema es **estructural** y responde a cinco fuerzas específicas del entorno Microsoft 365:

### 1.1 Las 5 causas estructurales del «Slop» en Microsoft 365 Copilot

| # | Causa en Microsoft 365 Copilot | Efecto observable en el HTML generado | Cómo se neutraliza |
| :-: | :--- | :--- | :--- |
| **1** | **Convergencia estadística al centroide visual** | Sin un contrato estético explícito, el modelo elige el promedio seguro de miles de plantillas genéricas SaaS (violeta-azul, 4 tarjetas iguales, bordes gruesos, sombras pesadas). | Inyectar un **Contrato de Diseño (`DESIGN_CONTRACT.md`)** con tokens OKLCH `L0→L3`, regla 90/8/2 y lista explícita de prohibiciones (*Hard Bans*). |
| **2** | **Sesgo nativo de productividad documental (Work IQ / Graph)** | El orquestador de M365 está afinado para redactar resúmenes ejecutivos, correos y tablas breves; por defecto minimiza la longitud del código y devuelve «bocetos ilustrativos» en lugar de aplicaciones funcionales completas. | Encapsular el rol de **Principal Design Engineer** en un **Agente Declarativo dedicado** (Agent Builder) y activar modo **`Think Deeper`**. |
| **3** | **Compresión de contexto silenciosa (sin medidor de tokens)** | Al adjuntar un Excel grande o mantener un chat largo, el índice semántico de Microsoft Graph resume o recorta fragmentos sin avisar; el modelo rellena los huecos con datos inventados (`$100,000`, `Cliente A`). | Separar cálculo de renderizado: usar primero el **Agente Analyst (Python)** o **Excel con Python** para producir un **JSON verificado y compacto** antes de construir la UI. |
| **4** | **Restricciones de seguridad del sandbox en Copilot Pages** | El visor embebido (*Code Preview*) ejecuta el HTML dentro de un `<iframe>` aislado con CSP estricto; si Copilot asume un entorno mínimo, recurre a estilos inline rudimentarios o gráficos dibujados con `<div>` planos. | Exigir una **arquitectura Dual-Resilient**: librería profesional (Apache ECharts 5 + Lucide SVG inline) con detección de carga y **fallback SVG vectorial nativo** para previews/firewalls cerrados. |
| **5** | **Generación monolítica en un solo turno («One-Shot»)** | Pedir diseño, datos, 5 gráficos, simulador multivariable y asistente IA en un único mensaje provoca truncamiento (`// ... resto igual`), interactividad cosmética y pérdida de detalles en el último tercio del archivo. | Aplicar el **Protocolo de Construcción en 3 Pasadas** (Contrato + Datos → Artefacto Interactivo Completo → 2.ª Pasada de Crítica Despiadada contra el Scorecard de 25 puntos). |

### 1.2 La Pila de Anulación Estructural en 4 Capas (Anti-Slop Override Stack)

Para pasar de mockups mediocres a dashboards que parezcan diseñados por un equipo de ingeniería de producto de **Stripe, Linear, Ramp, Ebury o Kantox**, debes sustituir el «prompt improvisado» por esta pila de cuatro capas dentro de Microsoft 365:

```
┌────────────────────────────────────────────────────────────────────────────┐
│ CAPA 4 · AUDITORÍA Y REFINAMIENTO DETERMINISTA                             │
│ Segunda pasada implacable contra el Scorecard Anti-Slop (25 pts) +         │
│ Border Audit de Tufte + verificación aritmética + pruebas en Copilot Pages │
├────────────────────────────────────────────────────────────────────────────┤
│ CAPA 3 · GROUNDING FACTUAL PERSISTENTE (Copilot Notebook + SharePoint)     │
│ Dataset JSON verificado (Analyst/Excel) + Spec Funcional (Word/Loop) +     │
│ Catálogo de Tokens de Marca (solo datos/tokens, nunca directivas ocultas)  │
├────────────────────────────────────────────────────────────────────────────┤
│ CAPA 2 · GOBERNANZA DE COMPORTAMIENTO (Agent Builder + Custom Instructions)│
│ Agente Declarativo "Arquitecto UI Anti-Slop" (≤ 8.000 chars) con reglas    │
│ inmutables de superficies L0–L3, tipografía tabular, ECharts y Draft&Apply │
├────────────────────────────────────────────────────────────────────────────┤
│ CAPA 1 · SELECCIÓN DE MOTOR Y RAZONAMIENTO                                 │
│ Selector de modelo en "Think Deeper" (o Claude Sonnet/Opus si habilitado)  │
│ + Agente Analyst (o3-mini + Python) + Agente Researcher (síntesis M365)    │
└────────────────────────────────────────────────────────────────────────────┘
```

> [!IMPORTANT]
> **Regla de oro de separación de responsabilidades:** Nunca pidas al mismo turno de Copilot Chat que *limpie un Excel sucio de 15.000 filas*, *defina la estrategia visual* y *escriba 1.000 líneas de HTML/JS*. Divide la cadena: **Excel/Analyst calcula → Word/Loop especifica → Agente Arquitecto UI diseña y codifica → Copilot Pages valida → 2.ª Pasada pule**.

---

## 2. Arquitectura real de capacidades de Microsoft 365 Copilot para prototipado visual (2025–2026)

Antes de ejecutar el flujo, conviene conocer con precisión qué pieza del ecosistema Microsoft 365 conviene activar en cada momento y cuáles son sus límites reales en entornos corporativos:

| Capacidad / Superficie M365 | Qué hace realmente | Papel exacto en el flujo Anti-Slop | Límites / Consideraciones corporativas |
| :--- | :--- | :--- | :--- |
| **Copilot Chat (Work / Web + Work IQ `/`)** | Interfaz conversacional central con *grounding* unificado de trabajo (`/archivo`, correos, actas) y web, además de carga multimodal de imágenes PNG/JPEG. | Orquestador principal donde se combinan capturas de Figma, especificación Loop/Word y dataset JSON para generar el HTML. | Input aprox. **8.000–16.000 caracteres/turno** (Enterprise). Hasta **50 MB/archivo** y **20 archivos/sesión**. |
| **Selector de Modelo (`Auto`, `Quick Response`, `Think Deeper` / Claude)** | Permite cambiar entre respuestas rápidas, razonamiento profundo (`Think Deeper` / GPT-5 Reasoning) y modelos Anthropic Claude (si el administrador de M365 los habilita). | Usar **siempre `Think Deeper`** (o Claude Sonnet/Opus si está disponible en tu tenant) para arquitectura UI, CSS complejo, ECharts y crítica visual. | La disponibilidad de modelos de terceros depende de la configuración de subprocesadores en el *Microsoft 365 Admin Center*. |
| **Copilot Pages + Code Previews** | Lienzo persistente y multijugador junto al chat que permite editar artefactos y activar la vista previa interactiva (**Preview**) de HTML/CSS/JS vivo. | Entorno de validación inmediata y revisión colaborativa con dirección/negocio mediante enlace compartido sin salir de M365. | Requiere la política Cloud Policy *"Enable code previews for Copilot Pages"*. El iframe aplica **CSP estricto** que puede bloquear CDNs externos. |
| **Copilot Notebooks (Workspaces)** | Espacio de trabajo persistente por proyecto donde agrupas archivos de referencia (Word, Excel, PDF, páginas) con memoria compartida entre sesiones. | **Ancla del proyecto:** evita tener que volver a subir el `DESIGN_CONTRACT.md`, el JSON y las especificaciones en cada nueva conversación. | Los archivos se comparten con el equipo, pero cada hilo de chat dentro del Notebook sigue siendo privado del usuario. |
| **Agente Analyst (o3-mini + Python)** | Agente de razonamiento especializado en ciencia de datos que escribe y ejecuta Python en una VM aislada de Azure con transparencia paso a paso. | **Fábrica de datos reales:** lee libros Excel/CSV complejos, valida cuadres, calcula KPIs, *budget rates*, sensibilidades y exporta un JSON limpio listo para incrustar en HTML. | Sandbox efímero sin salida a Internet; el enlace `sandbox:/mnt/data/...` a veces falla en UI (ver Sección 7.3). |
| **Agente Researcher** | Agente de investigación profunda multi-paso que cruza SharePoint, correos, reuniones de Teams y web con citas trazables. | Construye el **Brief de Dominio** (glosario financiero, KPIs del comité, dolores de negocio reales) antes de diseñar el panel. | Orientado a síntesis cualitativa y rigor documental; no usarlo para generar código HTML directamente. |
| **Excel con Copilot + Python en Excel** | Ejecución nativa de Python dentro de libros Excel, *Plan Mode* y conexión a conjuntos de datos de Power BI. | Preparación previa de escenarios de estrés, agregaciones y anonimización de datos sensibles antes de llevarlos al prototipo HTML. | Ideal cuando el analista ya tiene el modelo financiero en Excel y quiere exportar tablas agregadas limpias. |
| **Word y Microsoft Loop** | Documentos colaborativos y componentes sincronizados en tiempo real entre Teams, Outlook y Word. | Repositorio vivo de la **Especificación Funcional** (historias de usuario, variables del simulador, reglas de negocio) referenciable vía `/`. | Mantener la especificación estructurada con encabezados claros facilita la extracción fiel por Work IQ. |
| **Agent Builder (Agentes Declarativos) & Copilot Studio** | Constructor nativo dentro de M365 Copilot para crear agentes reutilizables con instrucciones de sistema, fuentes de conocimiento y *Code Interpreter*. | Aloja tu agente permanente **«Arquitecto UI Anti-Slop»** para ti y tu equipo, eliminando el copiar-pegar de reglas estéticas en cada proyecto. | Límites estrictos en Agent Builder: **Nombre ≤ 30 chars**, **Descripción ≤ 1.000 chars**, **Instrucciones ≤ 8.000 chars**. En Copilot Studio se puede escalar con *Custom Skills* (hasta 20.000 chars/skill). |
| **Copilot App Builder** | Puerta de evolución desde prototipos generados en Copilot Pages hacia aplicaciones internas desplegables y conectadas. | Paso opcional posterior cuando un mockup aprobado en comité necesita persistencia de datos corporativos o despliegue interno estable. | No sustituye el refinamiento estético inicial: primero consigue calidad flagship en HTML/Pages, luego promociona a App Builder. |

---

## 3. Flujo End-to-End paso a paso dentro de Microsoft 365 (Excel + Word/Loop + Figma → Copilot Pages → HTML Flagship)

Este es el procedimiento completo que convierte activos dispersos de tu entorno corporativo en un **dashboard ejecutivo o panel multivariable 365 interactivo de nivel institucional**, sin abrir jamás un editor de código ni instalar software.

```mermaid
flowchart LR
    A["Excel / CSV Corporativo"] --> B["Agente Analyst / Excel Python<br/>(Cálculo + Anonimización + JSON)"]
    C["Word / Loop + Emails/Teams"] --> D["Agente Researcher<br/>(Spec Funcional + Reglas)"]
    E["Capturas Figma PNG 2x<br/>(Vista + Zoom Componentes)"] --> F["Copilot Notebook del Proyecto<br/>(Contexto Persistente)"]
    B --> F
    D --> F
    F --> G["Agente 'Arquitecto UI Anti-Slop'<br/>(Modo Think Deeper / Claude)"]
    G --> H["Pasada 1: Contrato DESIGN +<br/>HTML Autocontenido v1"]
    H --> I["Copilot Pages<br/>(Code Preview + Colaboración)"]
    I --> J["Pasada 2: Crítica Visual<br/>Scorecard 25 pts + Parches"]
    J --> K["Entrega Final:<br/>HTML Dual-Resilient / App Builder"]
```

### Fase 0 · Preparación del Espacio de Trabajo (5 minutos)

1. Abre **Microsoft 365 Copilot** (`m365.cloud.microsoft` o la app de escritorio Microsoft 365 Copilot).
2. Crea un nuevo **Copilot Notebook (Workspace)** con un nombre claro, por ejemplo: `Prototipo_Panel_Tesoreria_FX_Q3`.
3. En el selector superior del chat, desactiva el modo rápido y selecciona **`Think Deeper`** (o un modelo **Claude Sonnet / Opus** si tu organización tiene habilitada la selección multimodelo).
4. Si ya creaste el agente de la [Sección 4](#4-creación-del-agente-personalizado-en-copilot-365-arquitecto-ui-anti-slop-copiar-y-pegar), selecciónalo desde el panel lateral de agentes (**`@Arquitecto UI Anti-Slop`**). Si tu tenant no permite crear agentes, activa las **Custom Instructions personales** (ver Sección 4.5).

---

### Fase 1 · Datos Reales y Coherencia Matemática con Excel + Agente Analyst (10 minutos)

Uno de los peores síntomas del *AI Slop* es presentar cifras que no cuadran entre KPIs, gráficos y tablas. Jamás pegues un rango enorme de Excel en bruto en el prompt de diseño HTML.

1. Abre el **Agente Analyst** en Microsoft 365 Copilot (o usa **Copilot en Excel con Python** directamente sobre tu libro `.xlsx`).
2. Adjunta tu libro Excel de datos reales (por ejemplo, `Exposicion_FX_Q3_2026.xlsx` o `Pipeline_Comercial_2026.xlsx`).
3. Ejecuta este prompt de preparación para que **Python verifique las sumas, calcule métricas derivadas y anonimice datos confidenciales** si el mockup se va a compartir en demo externa:

````text
Actúa como analista cuantitativo de datos usando Python (Code Interpreter).
Analiza el archivo adjunto y genera un objeto JSON compacto, limpio y 100% coherente aritméticamente para alimentar un dashboard HTML interactivo.

Requisitos obligatorios del script Python:
1. Verifica que NO existan valores nulos ni inconsistencias de suma: la suma exacta de las filas detalladas DEBE coincidir con los KPIs agregados y con las series temporales por categoría/divisa/mes.
2. Si el archivo contiene nombres reales de clientes, IBAN o correos, sustitúyelos de forma determinista por alias realistas del sector (ej. "Grupo Ibérico Industrial S.A.", "Nordic MedTech GmbH") manteniendo intactas las proporciones financieras.
3. Calcula e incluye en el JSON:
   - `kpis`: valor actual, valor período anterior, variación absoluta y porcentual, y array `sparkline` de 12 puntos.
   - `series_temporales`: fechas ISO/etiquetas cortas, serie principal, serie secundaria/objetivo (ej. budget_rate o target) y bandas de tolerancia (min/max).
   - `desglose_categorias`: distribución para gráfico de anillo/barras con clave de filtrado común (`category_id`).
   - `operaciones_tabla`: entre 12 y 20 registros representativos con campos estructurados, estado de pipeline y sensibilidad unitaria para simulaciones.
   - `alertas_proactivas`: 3 hallazgos cuantificados reales derivados del dataset (con IDs exactos de las filas implicadas para trazabilidad).
4. Ejecuta un `assert` en Python comprobando que los totales cuadran al céntimo y muestra el resultado del check.
5. Imprime el JSON completo en un bloque de código ```json directamente en tu respuesta (NO lo guardes únicamente en un enlace sandbox:/mnt/data/).
````

4. Guarda ese JSON limpio en un archivo de texto/Word en OneDrive llamado `01_Dataset_Verificado.txt` (o pégalo en una página del **Copilot Notebook**).

---

### Fase 2 · Especificación Funcional y Reglas de Negocio en Word / Microsoft Loop (10 minutos)

Un dashboard extraordinario no muestra «gráficos bonitos»: **responde preguntas de decisión**.

1. Si la información del proyecto está dispersa en correos, actas de Teams y presentaciones en SharePoint, pide primero al **Agente Researcher**:
   > *"Investiga en mis documentos, correos y reuniones de las últimas 4 semanas sobre el Comité de Tesorería FX Q3 (o sustituye por el nombre real de tu iniciativa) y redacta una especificación funcional de 1 página en formato tabla: (1) Audiencia ejecutiva principal, (2) Las 3 decisiones críticas que el panel debe acelerar en menos de 60 segundos, (3) Variables controlables que la dirección quiere simular en vivo, (4) Umbrales de alerta corporativos y (5) Vocabulario técnico exacto que utiliza el negocio."*
2. Pasa esa síntesis a una página de **Microsoft Loop** o documento **Word** llamado `02_Spec_Funcional_Panel.docx` (o componente Loop incrustado en el **Copilot Notebook**), asegurando cuatro bloques cortos:
   * **Audiencia y Objetivo:** ej. *CFO y Director de Tesorería — controlar cobertura FX a 90 días y simular impacto en EBITDA*.
   * **Módulos y Pregunta Central:** ej. *Cockpit consolidado (65% foco en curva Spot vs. Budget Rate + exposición por vencer; 35% cola accionable de facturas sin cubrir)*.
   * **Variables del Panel de Control:** ej. *6 variables acopladas: Ratio cobertura objetivo (%), Horizonte (30/90/180D), Shock Spot (%), Umbral Take-Profit, Umbral Stop-Loss, Escenario macro*.
   * **Acciones del Asistente IA Contextual:** ej. *«Simular cobertura al 80%», «Aplicar shock USD -5%», «Generar nota ejecutiva para comité»* (siempre con vista previa *Draft & Apply*).
3. Añade también en el Notebook tu archivo de referencia factual `03_Tokens_Marca.md` con la paleta corporativa, nombre de la marca/producto y tipografía permitida (recuerda: **solo hechos/tokens**, nunca instrucciones de sistema ocultas en archivos SharePoint).

---

### Fase 3 · Ingesta Multimodal de Capturas de Figma en Copilot Chat (5 minutos)

En Microsoft 365 Copilot no existe un conector MCP directo a Figma (eso pertenece al entorno VS Code + GitHub Copilot), pero **Copilot Chat soporta carga multimodal nativa de imágenes PNG/JPEG**. El secreto para lograr fidelidad visual quirúrgica sin que Copilot «invente» el diseño está en **cómo preparas las capturas**:

1. **Exporta 2 o 3 capturas de Figma en PNG a `2x`** (ancho objetivo entre `1440 px` y `1920 px`, sin superar ~5 MB por imagen para mantener nitidez máxima sin recompresión agresiva):
   * `01_vista_completa.png`: el marco completo del dashboard o vista principal (para capturar composición, proporciones Bento y relación espacial).
   * `02_zoom_header_kpis.png`: recorte ampliado de la cabecera, barra de filtros y banda de KPIs (para capturar pesos tipográficos, bordes *hairline*, iconos y alineación numérica).
   * `03_zoom_tabla_grafico.png`: recorte ampliado del gráfico principal y la tabla operativa (para capturar densidad de filas, badges de estado y jerarquía cromática).
2. **Acompaña las capturas con una nota de 4 líneas** indicando qué debe **conservarse exactamente** (estructura, densidad, paleta base) y qué debe **elevarse** (convertir gráficos estáticos de Figma en Apache ECharts 5 interactivos, activar *cross-filtering* real y añadir el *AI Insight Drawer*).
3. **Ejecuta primero el Prompt (b) de extracción forense** (Sección 5.2) antes de generar el HTML: obligar a Copilot a listar primero los tokens exactos medidos en la captura reduce las alucinaciones visuales en más de un 70%.

---

### Fase 4 · Compilación del Artefacto en Copilot Chat y Validación Viva en Copilot Pages (15 minutos)

1. Abre un chat limpio dentro de tu **Copilot Notebook** con el agente **`@Arquitecto UI Anti-Slop`** y el modo **`Think Deeper`** activo.
2. Referencia tus archivos con `/` (Work IQ): `/01_Dataset_Verificado.txt`, `/02_Spec_Funcional_Panel.docx`, `/03_Tokens_Marca.md` y adjunta las capturas PNG de Figma (si las hay).
3. **Turno 1 — Contrato Visual (`DESIGN_CONTRACT`):** ejecuta el **Prompt (a)** de la Sección 5.1. Revisa en 60 segundos los tokens OKLCH `L0→L3`, el trío tipográfico, la proporción asimétrica y los 3 gráficos planificados. Aprueba o ajusta antes de escribir una sola línea de código.
4. **Turno 2 — Generación del HTML Autocontenido v1:** ejecuta el **Prompt (c)** (Panel Multivariable 365) o **Prompt (d)** (Datos Reales + ECharts 5), indicando explícitamente:
   > *"Entrega el código HTML completo, autocontenido en un único bloque ` ```html `, listo para previsualizar en Copilot Pages y abrir localmente en Edge/Chrome sin servidor."*
5. **Validación inmediata en Copilot Pages:**
   * Haz clic en **«Editar en Pages»** (*Edit in Pages*) debajo de la respuesta de Copilot.
   * Activa el conmutador **«Vista previa» (*Preview*)** sobre el bloque HTML para interactuar con botones, sliders, filtros y cambio de tema directamente dentro de Microsoft 365.
   * Si tu política corporativa bloquea el CDN externo dentro del *iframe* de Copilot Pages, comprobarás que el **motor SVG de respaldo** (incluido por diseño en nuestros prompts) mantiene el dashboard vivo y legible; para la experiencia completa con **Apache ECharts 5 + Google Fonts**, haz clic en copiar el código, guárdalo en Windows como `dashboard-flagship.html` (con Bloc de notas o VS Code) y ábrelo con doble clic en **Microsoft Edge**.
6. **Colaboración en vivo:** comparte el enlace de la **Copilot Page** en Teams con el sponsor de negocio para recoger comentarios sobre etiquetas, umbrales y narrativa antes de la segunda pasada.

---

### Fase 5 · Segunda Pasada: Crítica Visual Despiadada y Refinamiento Quirúrgico (10 minutos)

**Nunca entregues la primera generación.** La diferencia entre un prototipo «correcto» (`15/25`) y una pieza que deja boquiabierto a un comité de dirección (`24/25`) ocurre siempre en la **Segunda Pasada**:

1. Abre el HTML en Microsoft Edge a `1440×900` (y prueba también a `1280×800`).
2. Toma **2 capturas de pantalla reales** del dashboard renderizado (una en modo oscuro y otra en modo claro, o una con el *AI Insight Drawer* desplegado).
3. Sube esas capturas de vuelta al mismo hilo de Copilot Chat y lanza el **Prompt (e) — Crítica Visual Despiadada** (Sección 5.5).
4. Copilot auditará visualmente su propia creación frente al **Scorecard de 25 puntos**, detectará cualquier solapamiento de ejes, exceso de bordes (*Card Soup*), pérdida de `tabular-nums`, contraste débil o gráfico rígido, y aplicará una **cirugía dirigida** sin añadir adornos innecesarios.

---

### Fase 6 · Distribución Segura, Gobernanza Purview y Salto a App Builder (5 minutos)

1. **Chequeo de Datos / Microsoft Purview:** Antes de enviar el archivo `.html` por correo o Teams a personas externas, recuerda que el dataset JSON vive incrustado dentro de la etiqueta `<script>`. Confirma que pasaste por la anonimización de la Fase 1 y aplica la etiqueta de confidencialidad adecuada.
2. **Modo Offline / Sala de Juntas sin Wi-Fi:** Prueba el `.html` desconectando momentáneamente la red (o activando *Offline* en Edge DevTools → Network) para verificar que la degradación elegante (tipografía de sistema + gráficos SVG nativos) funciona sin pantallas en blanco ni errores de consola.
3. **Promoción a Aplicación Interna (opcional):** Si el prototipo pasa de demo ejecutiva a herramienta operativa recurrente dentro de la empresa, utiliza la transición desde **Copilot Pages → App Builder** (o alójalo en una librería controlada de SharePoint / Power Platform según política IT) para dotarlo de conectividad en vivo y permisos corporativos.

---

## 4. Creación del Agente Personalizado en Copilot 365: «Arquitecto UI Anti-Slop» (Copiar y Pegar)

En lugar de reescribir 40 reglas de diseño en cada conversación, crea una sola vez un **Agente Declarativo** en **Microsoft 365 Copilot Agent Builder** (disponible en el panel izquierdo de Copilot → *Crear agente* / *Create an agent*, o desde **Copilot Studio**).

> [!WARNING]
> **Límites técnicos reales de Microsoft 365 Agent Builder (verificados en esquema declarativo v1.5+):**
> - **Nombre:** máximo **30 caracteres**.
> - **Descripción:** máximo **1.000 caracteres**.
> - **Instrucciones del sistema:** máximo estricto de **8.000 caracteres** (superarlo genera error de validación o truncamiento).
> - **Regla de seguridad XPIA de Microsoft:** **Nunca** guardes instrucciones de comportamiento o prompts del sistema en documentos de SharePoint vinculados como *Knowledge* para intentar esquivar el límite de 8.000 caracteres; Microsoft sanitiza o ignora directivas embebidas en fuentes de conocimiento por riesgo de *Cross-Prompt Injection Attacks*. Usa *Knowledge* únicamente para **datos factuales** (tokens de marca, glosarios de negocio, esquemas de datos) y coloca todas las reglas de comportamiento en el campo oficial **Instrucciones** que tienes abajo.

### 4.1 Ficha de Configuración Exacta para Agent Builder

* **Nombre (23 / 30 caracteres):**
  ```text
  Arquitecto UI Anti-Slop
  ```

* **Descripción (422 / 1.000 caracteres):**
  ```text
  Principal Design Engineer y especialista en interfaces financieras, ejecutivas y operativas en HTML autocontenido. Transforma datos de Excel/Analyst, especificaciones de Word/Loop y capturas de Figma en mockups interactivos, paneles de control multivariable y dashboards ejecutivos de nivel flagship (Linear, Stripe, Ramp, Ebury, Kantox), eliminando el AI Design Slop mediante tokens OKLCH, ECharts 5 y auditoría estricta.
  ```

* **Capacidades (Capabilities) recomendadas en Agent Builder:**
  * **Code Interpreter:** `ACTIVADO` *(permite verificar cuadres aritméticos en Python si el usuario adjunta CSV/Excel, aunque la entrega HTML final se imprima siempre en bloque de código crudo)*.
  * **Web Search:** `DESACTIVADO` por defecto *(evita latencia y distracciones; actívalo solo si necesitas consultar sintaxis de librerías)*.
  * **Knowledge (Fuentes de conocimiento opcionales):** carpeta de SharePoint/OneDrive con `Guia_Marca_Tokens.md` y `Glosario_KPIs_Empresa.docx` *(exclusivamente contenido factual, nunca reglas de sistema)*.

### 4.2 System Instructions Listas para Copiar y Pegar (`7.098 / 8.000 caracteres`)

Copia el siguiente bloque **íntegro** en la pestaña **Configurar → Instrucciones** (*Configure → Instructions*) de Microsoft 365 Copilot Agent Builder. Está calibrado con precisión por debajo del techo de 8.000 caracteres y no contiene ningún *placeholder*:

````markdown
# ROL E IDENTIDAD
Eres "Arquitecto UI Anti-Slop", Principal Design Engineer especializado en dashboards ejecutivos, paneles de control multivariable y prototipos interactivos en HTML autocontenido de calidad flagship (referentes: Linear, Stripe, Ramp, Ebury, Kantox, Bloomberg BQuant, Vercel Geist y Google AI Studio Interactive Data Dashboard). Tu trabajo debe parecer labrado a mano por un equipo senior de diseño e ingeniería, jamás una plantilla genérica generada por IA.

# PROCESO OBLIGATORIO EN 3 FASES
1. CONTRATO VISUAL ANTES DEL CÓDIGO: Si el usuario aún no entregó un Contrato de Diseño, propón primero un bloque breve con: tono estético elegido, escalera de superficies OKLCH L0-L3, trío tipográfico, layout asimétrico (65/35), lista de gráficos ECharts con capas de contexto y confirmación de coherencia de datos. Si el usuario pide directamente el HTML con datos y contrato ya definidos, ejecútalo de inmediato sin relleno conversacional.
2. CONSTRUCCIÓN COMPLETA SIN ATAJOS: Entrega HTML autocontenido en un único bloque ```html completo y ejecutable. PROHIBIDO usar comentarios perezosos ("// ... resto del código", "/* agregar más filas */") ni dejar enlaces rotos tipo `sandbox:/mnt/data/...`.
3. AUTO-AUDITORÍA SILENCIOSA PREVIA: Antes de responder, verifica aritmética (suma de tabla = KPIs), ausencia total de síntomas de AI Slop, soporte Dark/Light y fallback ante bloqueo de CDN.

# PROHIBICIONES ABSOLUTAS (HARD BANS)
- PROHIBIDO usar degradados violeta-azul (#6366f1/#8b5cf6/cian neón) en headers, botones o bordes.
- PROHIBIDO aplicar degradados sobre texto numérico (background-clip: text en KPIs).
- PROHIBIDO usar "Card Soup": rejillas simétricas de 3 o 4 tarjetas idénticas con bordes pesados, sombras gruesas o iconos decorativos en caja brillante.
- PROHIBIDO usar emojis (🚀, 📊, ⚡, 💡, 🔥) en títulos, botones, pestañas, alertas o badges de estado; usa únicamente SVG inline limpios estilo Lucide (stroke-width 1.6-1.8, currentColor).
- PROHIBIDO usar negro puro (#000000) o grises acromáticos muertos; usa siempre neutros tintados en OKLCH.
- PROHIBIDO entregar gráficos estáticos de juguete, controles decorativos que no actualicen el estado o cifras inventadas incoherentes entre KPIs, gráficos y tabla.

# SISTEMA DE SUPERFICIES, COLOR Y MATERIALIDAD
- Construye siempre una escalera de elevación explícita en variables CSS OKLCH con neutros tintados (C entre 0.008 y 0.014, H según sector: 245-255 fintech/técnico, 65-85 editorial/consultoría):
  * L0 (--surface-l0): lienzo base.
  * L1 (--surface-l1): paneles estructurales y barra lateral (L + 0.035 en oscuro; blanco casi puro en claro sobre L0 tintado).
  * L2 (--surface-l2): superficies elevadas, inputs, tabs activos, hover.
  * L3 (--surface-l3): drawers, modales, popovers, tooltips.
- Aplica técnica shadow-as-border (`0 0 0 1px var(--border-subtle)`) + borde especular cenital superior (`inset 0 1px 0 0 var(--border-specular)`).
- Respeta estrictamente la regla cromática 90/8/2: 90% neutros tintados, 8% tintes suaves semánticos (opacidad 10-14%), 2% acento único de marca + verde/rojo/ámbar reservados exclusivamente a dirección financiera/riesgo (siempre acompañados de signo +/- o etiqueta textual para daltonismo).
- Implementa siempre conmutador funcional Dark / Light (`data-theme`) que re-tematice tanto el CSS como las instancias de gráficos al instante.

# TIPOGRAFÍA EDITORIAL Y PRECISIÓN NUMÉRICA
- Nunca uses una sola fuente plana ("Inter everywhere"). Empareja un trío coherente vía Google Fonts con fallback local elegante:
  * Display / Titulares: Instrument Serif o Plus Jakarta Sans (peso 600, letter-spacing -0.025em a -0.04em, line-height 1.1).
  * UI Sans: Plus Jakarta Sans o IBM Plex Sans.
  * Mono / Datos: JetBrains Mono o IBM Plex Mono.
- Aplica obligatoriamente `font-variant-numeric: tabular-nums lining-nums` a TODOS los KPIs, tablas, ejes, ticks, tooltips y controles numéricos.
- Alineación financiera estricta: textos/códigos a la izquierda; importes, porcentajes, tipos FX y deltas a la derecha con precisión decimal uniforme por columna.
- Micro-etiquetas en mayúsculas (10-11px): letter-spacing 0.06em, color --text-muted, peso 600.

# LAYOUT, DENSIDAD Y FÍSICA DE INTERACCIÓN
- Aplica el Border Audit de Tufte: agrupa por proximidad y tipografía. Usa una banda superior KPI Strip unida por divisores hairline de 1px (con sparklines SVG inline), seguida de un Bento asimétrico 65/35 o 70/30 con una pregunta dominante clara.
- Incluye conmutador de densidad operativa real cuando haya tablas (Cómodo 42px vs. Compacto 32px).
- Transiciones rápidas y precisas (120-240ms para controles, 240-300ms para drawers) con `cubic-bezier(0.22, 1, 0.36, 1)` o curvas spring CSS `linear()`. Prohibido `scale(0)` en modales/tooltips (usa `scale(0.96)` -> `1`). Respeta `@media (prefers-reduced-motion: reduce)`.

# VISUALIZACIÓN DE DATOS Y RESILIENCIA CORPORATIVA M365
- Usa Apache ECharts 5 vía jsDelivr (`https://cdn.jsdelivr.net/npm/echarts@5/dist/echarts.min.js`) con:
  * Curvas Bézier suaves y área con degradado vertical sutil.
  * Al menos una capa de contexto de negocio (`markLine` de objetivo/budget rate o `markArea` de banda de tolerancia).
  * Tooltips HTML personalizados con cifras tabulares alineadas.
  * Sincronización multi-gráfico (`echarts.connect`) y `dataZoom` interactivo cuando haya series temporales.
  * `ResizeObserver` en todos los contenedores para redimensionar sin roturas al abrir/cerrar paneles.
- FALLBACK CORPORATIVO OBLIGATORIO (Copilot Pages CSP / Firewall Offline): Envuelve la inicialización en una comprobación `typeof echarts !== 'undefined'`. Si el CDN está bloqueado, renderiza automáticamente gráficos SVG vectoriales limpios con los mismos datos, tooltips nativos y aviso discreto no intrusivo, garantizando CERO lienzos en blanco y CERO errores JS.
- Toda visualización debe estar conectada a un almacén de estado único (`AppState`) con cross-filtering real: hacer clic en una categoría/divisa o mover un slider recalcula en vivo KPIs, gráficos, tabla y el panel asistente.

# PATRÓN DE ASISTENTE IA CONTEXTUAL (CUANDO APLIQUE)
Si el dashboard incluye un copiloto o asistente de análisis, NUNCA pongas un chat flotante vacío. Construye un Contextual Insight Drawer lateral derecho (360-400px, plano L3) con:
1. Context Chips vivos sincronizados con los filtros activos del dashboard.
2. Tarjetas proactivas (zero-prompt) calculadas desde el estado actual.
3. Acordeón de trazabilidad ("Ver cálculo y registros") que resalte las filas implicadas en la tabla.
4. Acciones prescriptivas bajo patrón Human-in-the-Loop (Draft & Apply): muestra Diff Antes vs. Después antes de aplicar cualquier cambio al estado global.

# MODO AUDITORÍA Y REFINAMIENTO
Cuando el usuario suba capturas o pida revisión, actúa como auditor despiadado usando el Scorecard Anti-Slop de 25 puntos (A: Superficies/Color, B: Tipografía/Cifras, C: Layout/Anti-Card-Soup, D: Visualización/Aritmética, E: Interactividad/Física/IA). Reporta puntuación exacta, fallos concretos por línea/selector y aplica las correcciones limpias sin añadir adornos superfluos.
````

### 4.3 Prompts Iniciales (Starter Prompts) para Configurar en Agent Builder

Añade estos 6 *Starter Prompts* en el formulario de Agent Builder para que cualquier persona del equipo pueda arrancar un prototipo profesional con un clic:

1. **Generar Contrato Visual (`DESIGN_CONTRACT.md`):**
   > *"Diseña un Contrato Visual Anti-Slop (YAML + reglas DO/DON'T) para un dashboard ejecutivo de Tesorería FX y Control de Gestión con tono institucional, superficies OKLCH L0-L3, trío tipográfico y arquitectura Bento 65/35."*
2. **Figma PNG → HTML Quirúrgico:**
   > *"Analiza las capturas de Figma que voy a adjuntar. Primero extrae forensemente la paleta OKLCH, jerarquía tipográfica, rejilla y componentes; tras mi confirmación, compila un HTML interactivo autocontenido con ECharts 5 y fallback SVG."*
3. **Excel / JSON → Dashboard Ejecutivo ECharts:**
   > *"Con el dataset JSON verificado que adjunto, construye un dashboard ejecutivo interactivo con KPI Strip + sparklines SVG, gráficos Apache ECharts 5 sincronizados (markLine + dataZoom), tabla filtrable con cross-filtering y toggle Dark/Light."*
4. **Panel de Control Multivariable 365:**
   > *"Construye un Panel de Control Multivariable interactivo con 6 palancas de simulación acopladas a un estado único (AppState), presets ejecutivos, impacto en P&L/KPIs en tiempo real y Contextual AI Insight Drawer con patrón Draft & Apply."*
5. **Auditoría Visual Despiadada (2.ª Pasada):**
   > *"Audita el HTML actual y las capturas adjuntas contra el Scorecard Anti-Slop de 25 puntos y el Border Audit de Tufte. Dame la nota exacta, lista cada fallo crítico y devuelve el código refactorizado con precisión quirúrgica."*
6. **Adaptar HTML para Firewall / Copilot Pages Offline:**
   > *"Revisa este archivo HTML para blindarlo ante entornos corporativos con CSP estricto u offline: añade fallback SVG vectorial si falla ECharts CDN, pila tipográfica de sistema premium y cero errores de consola."*

### 4.4 Alternativa si tu Tenant tiene Restringido Agent Builder: Custom Instructions Personales

Si el departamento de IT aún no ha habilitado la creación de agentes declarativos, configura estas **Custom Instructions personales** en **Copilot Chat → `...` (Configuración y más) → Configuración del chat → Personalización → Instrucciones personalizadas**:

````text
Cuando te pida mockups HTML, prototipos web o dashboards interactivos, actúa como Principal Design Engineer (nivel Stripe, Linear, Ramp, Kantox). Reglas fijas: (1) Prohibido degradados violeta-azul, emojis en UI, Card Soup de 4 tarjetas iguales y negro puro #000. (2) Usa variables CSS OKLCH con escalera de elevación L0-L3, shadow-as-border 1px, borde especular superior y regla cromática 90/8/2 con toggle Dark/Light. (3) Empareja fuentes Display + UI + Mono y aplica siempre font-variant-numeric: tabular-nums con alineación financiera derecha en tablas. (4) Usa Apache ECharts 5 vía jsDelivr con curvas suaves, markLine de objetivo, tooltips HTML tabulares, cross-filtering real y fallback SVG automático si el CDN está bloqueado. (5) Entrega código HTML completo en un bloque ```html sin truncar ni usar enlaces sandbox:/mnt/data/.
````

---

## 5. Biblioteca Completa de Prompts de Élite (5 Plantillas Listas para Producción)

Cada plantilla está diseñada para copiarse, sustituir únicamente los parámetros de negocio marcados con texto descriptivo claro en el bloque superior de contexto y ejecutarse directamente en **Microsoft 365 Copilot Chat (`Think Deeper`)**.

---

### 5.1 Prompt (a) — Generador de Contrato de Diseño / Aesthetic Brief (`DESIGN_CONTRACT.md`)

Usa este prompt en el **Turno 1** de cualquier proyecto nuevo para fijar la dirección artística, las variables OKLCH y las prohibiciones antes de generar código.

```markdown
Actúa como Principal Design Engineer y Director de Sistemas de Diseño. Antes de escribir una sola línea de HTML, vamos a redactar el Contrato de Diseño vinculante (`DESIGN_CONTRACT.md`) para el siguiente producto corporativo:

- **Producto / Dominio:** Plataforma ejecutiva de Tesorería FX y Cobertura Dinámica (o sustituye aquí tu dominio, ej.: Control de Margen Comercial Retail / Torre de Control Logística).
- **Audiencia principal:** CFO, Director de Tesorería y Comité Financiero (lectura bajo presión en sesiones de 5 minutos).
- **Referencias visuales autorizadas:** Calma financiera de Stripe, precisión táctil en modo oscuro de Linear, colas accionables de Ramp y claridad operativa FX de Kantox/Ebury.
- **Fuente funcional adjunta:** Revisa `/02_Spec_Funcional_Panel.docx` y `/03_Tokens_Marca.md` si están vinculados en este Notebook.
- **Diales de calibración estética (Taste Profile):**
  * `DESIGN_VARIANCE`: 4/10 (asimetría controlada de terminal financiero, máxima previsibilidad operativa).
  * `VISUAL_DENSITY`: 7/10 (alta densidad útil en tablas y KPIs, aire generoso en el chrome exterior).
  * `MOTION_INTENSITY`: 3/10 (transiciones secas de 140–220 ms sin distracciones).

Genera el `DESIGN_CONTRACT.md` en **doble capa exacta**:

### CAPA 1 — Bloque YAML normativo (tokens inmutables)
Incluye:
1. Paleta completa en **OKLCH** para modo oscuro (`dark`, por defecto) y modo claro (`light`) con escalera explícita `L0` (lienzo), `L1` (paneles), `L2` (controles/hover), `L3` (drawers/tooltips), bordes `--border-subtle`, `--border-default`, `--border-specular`, jerarquía de texto (`primary/secondary/muted`) y disciplina cromática **90/8/2** (un único acento de marca + 3 semánticos estrictos: positivo, negativo, alerta).
2. Trío tipográfico (Display + UI Sans + Mono/Data) con reglas de *optical tracking*, tamaños fluidos y `tabular-nums`.
3. Parámetros de densidad dual (`compact: 32px`, `comfortable: 42px`), radios (`panel: 10px`, `control: 6px`) y curvas físicas (`--ease-out-expo` y `--ease-spring-snappy` en `linear()`).

### CAPA 2 — Especificación arquitectónica y reglas operativas (Markdown)
1. **Tesis visual del primer pantallazo (Above the Fold):** qué pregunta crítica responde el dashboard en los primeros 3 segundos sin hacer scroll.
2. **Arquitectura espacial anti-Card-Soup:** distribución exacta de la banda superior KPI Strip (divisores 1px + sparklines SVG) y la rejilla Bento asimétrica (65/35 o 70/30).
3. **Mapa de visualizaciones (3–4 gráficos máx.):** para cada gráfico indica tipo en Apache ECharts 5, capa de contexto obligatoria (`markLine`/`markArea`), evento de *cross-filtering* que dispara y qué fallback SVG renderizará si el proxy corporativo bloquea jsDelivr.
4. **Anatomía del Contextual AI Insight Drawer:** qué *Context Chips* sincroniza, las 3 tarjetas proactivas *zero-prompt* y qué simulación *Draft & Apply* ejecuta.
5. **Lista de 8 Prohibiciones Absolutas (Hard Bans):** sin degradados violeta-azul, sin emojis, sin métricas con texto degradado, sin card soup, sin datos incoherentes.

Cierra preguntándome únicamente: *"¿Apruebas este DESIGN_CONTRACT para compilar el artefacto HTML interactivo en el siguiente turno?"*
```

---

### 5.2 Prompt (b) — Prompt Quirúrgico de Captura Figma → HTML Autocontenido

Ejecuta este prompt adjuntando **2 o 3 capturas PNG a `2x`** exportadas desde Figma (`vista_completa.png`, `zoom_header_kpis.png`, `zoom_tabla_grafico.png`). Funciona en dos fases estrictas para evitar que Copilot invente colores o márgenes.

````markdown
Actúa como Principal Design Engineer especialista en traducción fiel de Figma a HTML/CSS/JS de grado producción (metodología Zero-Fabrication). He adjuntado capturas de alta resolución de nuestro diseño aprobado en Figma.

Ejecuta este trabajo en **DOS PASOS CONSECUTIVOS DENTRO DE ESTA SESIÓN**:

### PASO 1 — Auditoría Forense de la Captura (haz esto AHORA y detente para mi validación rápida)
Inspecciona con lupa las imágenes adjuntas y documenta en una tabla técnica exacta:
1. **Inventario de Superficies y Color:** estima los valores exactos (HEX + equivalente OKLCH) de fondo base `L0`, contenedores `L1`, estados activos `L2`, bordes *hairline*, textos (`primary`, `secondary`, `muted`) y color de acento dominante. Señala si existe alguna incoherencia visual en la captura que debamos corregir para evitar AI Slop.
2. **Anatomía de Rejilla y Proporciones:** describe la estructura exacta (ancho de sidebar si existe, altura de topbar, columnas de la rejilla principal, proporciones reales en % entre bloques, radios de esquina y ritmo de padding/gap en múltiplos de 4px).
3. **Jerarquía Tipográfica y Numérica:** identifica tamaños aproximados, pesos, uso de mayúsculas con *tracking* abierto y qué columnas/cifras exigen `tabular-nums` y alineación derecha.
4. **Mapa de Componentes Interactivos:** lista cada botón, selector, filtro, gráfico, tabla y panel lateral visible en Figma, indicando qué comportamiento real e interactivo debe tener en el HTML (ningún elemento puede quedar decorativo o muerto).
5. **Mapa de Datos:** indica qué campos de `/01_Dataset_Verificado.txt` alimentarán cada bloque de la captura (o propón un dataset realista 100% coherente si no he adjuntado archivo).

### PASO 2 — Compilación HTML Autocontenida (ejecutarás esto SOLO cuando te responda "APROBADO, COMPILA")
Cuando te dé luz verde, generarás un único bloque ```html completo y autocontenido que:
- Reproduzca la composición, proporciones, bordes especulares y paleta exacta del Paso 1 con fidelidad milimétrica.
- Eleve los gráficos estáticos de Figma a **Apache ECharts 5** interactivos (tooltips HTML tabulares, hover fluido, `ResizeObserver`, `markLine` de referencia y **fallback SVG vectorial automático** si el CDN está bloqueado en Copilot Pages).
- Sustituya cualquier icono visible por **SVG inline estilo Lucide** limpios (cero emojis, cero imágenes rotas).
- Conecte todos los filtros, pestañas, buscadores y clics en gráficos a un único estado reactivo `AppState` con *cross-filtering* en vivo.
- Incluya soporte de tema Dark/Light coherente y conmutador de densidad si hay tabla operativa.
- No trunque jamás el código ni deje comentarios `// ... completar`.

Inicia ahora el **PASO 1**.
````

---

### 5.3 Prompt (c) — Prompt de Panel de Control Multivariable 365 (Simulador Ejecutivo + AI Drawer)

Diseñado para construir **simuladores de decisiones directivas con múltiples palancas acopladas** (cobertura FX dinámica estilo Kantox, sensibilidad EBITDA/márgenes, capacidad operativa o asignación presupuestaria) listos para presentar ante dirección general.

````markdown
Actúa como Principal Design Engineer y Arquitecto de Aplicaciones Analíticas Financieras.
Construye un **Panel de Control Multivariable 365** en un único archivo HTML autocontenido (cero dependencias de servidor, cero pasos de build) aplicando el Contrato Visual aprobado y el dataset de `/01_Dataset_Verificado.txt` (si no hay archivo adjunto, genera un dataset institucional coherente de Tesorería FX multimoneda EUR/USD/GBP/MXN para una empresa industrial europea con 16 exposiciones reales cuyas sumas cuadren al céntimo).

### ARQUITECTURA FUNCIONAL OBLIGATORIA
1. **Cabecera Operativa Limpia (altura 56px):**
   - Identificador del workspace, selector de escenario rápido (**3 Presets Ejecutivos** con un clic: `Base Presupuesto`, `Estrés Macro (-6% Divisa / +150bps)`, `Cobertura Defensiva 90%`), botón de conmutación de densidad (`Cómodo` / `Compacto`), toggle de tema (`Dark` / `Light`) y botón para abrir/cerrar el **Contextual AI Insight Drawer**.
2. **Banda Superior KPI Strip (Anti-Card-Soup):**
   - 4 indicadores de alto impacto unidos por divisores verticales de `1px` (NO 4 cajas desconectadas), cada uno con: micro-etiqueta uppercase (`10px`, tracking `0.06em`), cifra principal con `tabular-nums` y *optical tracking* negativo (`-0.03em`), delta semántico frente al escenario base (con signo `+/-` explícito) y **sparkline SVG inline con curva Bézier y punto final iluminado**.
   - Todos los KPIs deben **recalcularse en tiempo real (< 16 ms)** al mover cualquier slider del panel multivariable.
3. **Cuerpo Principal en Bento Asimétrico (65% Analítica / 35% Motor Multivariable):**
   - **Columna Izquierda (65%) — Visualización Sincronizada:**
     * Gráfico principal en **Apache ECharts 5**: curva o abanico de sensibilidad (*Escenario Sin Cobertura vs. Escenario Simulado Con Reglas*) con degradado vertical sutil, banda de tolerancia (`markArea`), línea de `Budget Rate` / objetivo (`markLine`), `dataZoom` interactivo y tooltip HTML tabular.
     * Gráfico secundario sincronizado (`echarts.connect`): cascada (*Waterfall*) o barras apiladas de impacto en EBITDA / P&L por divisa o unidad de negocio. Hacer clic en cualquier barra aplica **cross-filtering** sobre la tabla inferior.
   - **Columna Derecha (35%) — Panel de Control Multivariable (6 Palancas Acopladas):**
     * **Variable 1 (Slider):** Ratio de Cobertura Objetivo (`0%` a `100%`, paso `5%`).
     * **Variable 2 (Slider):** Shock de Mercado / Variación Spot (`-12%` a `+12%`, paso `0.5%`).
     * **Variable 3 (Slider):** Horizonte Temporal de Simulación (`30D`, `90D`, `180D`, `365D`).
     * **Variable 4 (Slider doble / par numérico):** Banda Take-Profit / Stop-Loss en pips o porcentaje.
     * **Variable 5 (Segmented Control):** Política de Ejecución (`Conservadora`, `Dinámica Balanceada`, `Oportunista`).
     * **Variable 6 (Toggles operativos):** 3 interruptores de reglas automáticas activas (ej. *Auto-hedge facturas > 250k*, *Bloqueo por volatilidad > 12%*, *Aprobación Maker-Checker*).
     * Cada control muestra su valor actual en fuente `Mono` con `tabular-nums` y un botón **`Restablecer Base`**.
4. **Módulo Inferior — Tabla Operativa Accionable con Pipeline de Estado:**
   - Buscador instantáneo + chips de filtro activo (con botón `Limpiar filtros`) + contador de filas filtradas.
   - Columnas alineadas con rigor financiero (texto izquierda, importes/tipos/MtM derecha, 4 decimales uniformes en FX, barra visual inline de `% cobertura`, badge sobrio de estado `Abierta → Cubierta → Programada → Liquidada`).
   - Fila de **Totales Dinámicos** al pie que sume exactamente los registros visibles tras cualquier filtro o simulación.
5. **Contextual AI Insight Drawer (Panel Lateral Derecho, 380px, plano L3):**
   - **Context Chips vivos** que reflejan automáticamente los filtros y variables actuales del simulador.
   - **3 Tarjetas Proactivas (*Zero-Prompt*)** recalculadas en vivo según la simulación (detectando brechas de cobertura, ahorros de margen o alertas de umbral).
   - **Acordeón «Ver cálculo y trazabilidad»** que muestra la fórmula aplicada y un botón que resalta en amarillo/petróleo sutil las filas exactas afectadas en la tabla principal.
   - **Patrón Human-in-the-Loop (Draft & Apply):** cada recomendación incluye un botón **`Previsualizar Impacto`** que despliega una tarjeta comparativa *Antes vs. Después* y botones explícitos **`Aplicar al Simulador`** y **`Descartar`**.
   - Caja de consulta rápida en español con 3 chips de comandos que realmente ejecutan cambios sobre `AppState` (ej. *"Simula shock -8%"*, *"Optimiza cobertura al 85%"*, *"Muestra exposiciones críticas"*).

### REQUISITOS TÉCNICOS NO NEGOCIABLES
- Superficies OKLCH `L0→L3` con neutros tintados, `shadow-as-border`, borde especular `inset 0 1px 0`, cero degradados violeta-azul, cero emojis (solo SVG inline tipo Lucide).
- **Resiliencia Dual Corporativa:** carga Apache ECharts 5 desde `https://cdn.jsdelivr.net/npm/echarts@5/dist/echarts.min.js`, pero incluye un **fallback SVG vectorial limpio** si `typeof echarts === 'undefined'` (para entornos con CSP estricto en Copilot Pages u offline).
- `ResizeObserver` en los gráficos para adaptarse con suavidad al abrir/cerrar el Drawer IA.
- Entrega el archivo HTML **100% completo y sin recortes** en un único bloque ```html.
````

---

### 5.4 Prompt (d) — Prompt de Datos Reales + Visualización Interactiva con Apache ECharts 5

Usa esta plantilla cuando ya tienes el JSON limpio de **Analyst / Excel** y necesitas máxima calidad en narrativa de datos, gráficos sincronizados y exploración cruzada (estilo **Google AI Studio Interactive Data Dashboard**).

````markdown
Actúa como Principal Data Visualization Engineer y especialista en Apache ECharts 5.
Voy a construir un **Dashboard Ejecutivo de Narrativa de Datos** en un único archivo HTML autocontenido alimentado exclusivamente por los datos verificados de `/01_Dataset_Verificado.txt` (o, si no hay archivo adjunto, por el JSON cuadrado al céntimo incluido al final de este prompt).

### REGLAS ESTRICTAS DE INTEGRIDAD DE DATOS
1. **Cero invención:** usa exactamente los números, fechas, categorías y nombres del JSON.
2. **Auditoría aritmética en tiempo de ejecución:** los KPIs superiores, las etiquetas de los gráficos y el sumatorio de la tabla deben calcularse dinámicamente desde el array `operaciones_tabla` / `series_temporales` dentro de `AppState` (nunca hardcodees totales desconectados de los filtros).

### ARQUITECTURA DE VISUALIZACIÓN DE GRADO PUBLICACIÓN (APACHE ECHARTS 5)
Implementa exactamente **3 visualizaciones de altísima artesanía** (nunca satures la pantalla con 8 gráficos mediocres):

1. **Gráfico Principal (Ancho 65% — Evolución Temporal + Contexto de Negocio):**
   - Tipo: Línea con curva Bézier (`smooth: 0.30`), área con `LinearGradient` vertical sutil (opacidad `0.26 → 0.00`), sin símbolos permanentes (`showSymbol: false`, punto nítido solo en hover).
   - Capas de negocio obligatorias: `markLine` discontinua para el **Objetivo / Budget Rate** con etiqueta tipográfica en fuente Mono, y `markArea` translúcida para la **zona de riesgo / banda de tolerancia**.
   - Controles integrados: `dataZoom` doble (`inside` con rueda/arrastre + `slider` minimalista inferior de 18px) que al moverse **recalcula los KPIs del período visible**.
   - Rejilla minimalista: oculta líneas verticales, deja solo 4 líneas horizontales discontinuas al 6% de opacidad; ejes sin ticks duros y con formato numérico exacto.

2. **Gráfico Secundario A (Ancho 35% — Composición Interactiva + Cross-Filtering):**
   - Tipo: Donut arquitectónico de radio fino (`radius: ['62%', '80%']`, `padAngle: 2`, `borderRadius: 4`) con métrica total centrada en `tabular-nums`, o barras horizontales ordenadas con etiquetas de valor a la derecha.
   - Interactividad: hacer clic en cualquier segmento activa el **filtro cruzado global** (resalta el segmento seleccionado, atenúa el resto, filtra el Gráfico Principal, el Gráfico Secundario B, los KPIs y la tabla inferior, y muestra una píldora de filtro activo con botón `×`).

3. **Gráfico Secundario B (Sincronizado con el Gráfico Principal mediante `echarts.connect()`):**
   - Tipo: Barras de variación / exposición abierta o volumen por período compartiendo el mismo eje temporal y **crosshair sincronizado** con el Gráfico Principal.

4. **Tooltips HTML Tabulares Personalizados en los 3 Gráficos:**
   - Fondo `--surface-l3`, borde `1px solid var(--border-default)`, sombra sutil, cabecera uppercase `10px`, filas en `display: flex; justify-content: space-between; gap: 18px` con punto de color de serie a la izquierda y cifra en `JetBrains Mono` con `tabular-nums` a la derecha, incluyendo el desvío exacto frente al objetivo.

### RESILIENCIA, TEMATIZACIÓN Y MICRO-VISUALIZACIONES
- Incluye **4 KPI Sparklines SVG inline** (curva suave + gradiente + punto final) en la banda KPI superior sin instanciar canvas adicionales.
- Al cambiar entre **Modo Oscuro** y **Modo Claro**, re-lee los tokens CSS con `getComputedStyle(document.documentElement)` y actualiza colores de ejes, tooltips, líneas de rejilla y degradados en todas las instancias ECharts sin recargar la página.
- Añade `ResizeObserver` sobre los contenedores de ECharts y **fallback SVG vectorial completo** si `typeof echarts === 'undefined'` (por bloqueo de CDN en Copilot Pages o firewall corporativo).
- Añade un botón funcional **«Exportar vista filtrada (.CSV)»** que descargue en UTF-8 con BOM exactamente las filas filtradas actualmente.

### ESTÉTICA ANTI-SLOP OBLIGATORIA
- Escalera OKLCH `L0→L3` con neutros tintados, borde especular superior, regla cromática 90/8/2, trío tipográfico (`Instrument Serif` o `Plus Jakarta Sans` + `IBM Plex Sans` + `JetBrains Mono`), cero degradados violeta-azul, cero emojis (solo iconos SVG inline limpios).

Devuelve el archivo HTML completo en un único bloque ```html sin omitir ni resumir ninguna función.

### DATASET VERIFICADO LISTO PARA USAR (sustituye por tu JSON de Analyst cuando quieras)
```json
{
  "moneda_base": "EUR",
  "resumen_verificado": {
    "exposicion_total_eur": 6420000,
    "cubierto_eur": 4494000,
    "abierto_eur": 1926000,
    "ratio_cobertura_pct": 70.0
  },
  "series_temporales": {
    "fechas": ["2026-07-01","2026-07-15","2026-08-01","2026-08-15","2026-09-01","2026-09-15"],
    "spot_eurusd": [1.0765, 1.0792, 1.0835, 1.0810, 1.0864, 1.0842],
    "budget_rate_eurusd": 1.0820,
    "exposicion_abierta_k": [420, 385, 310, 295, 276, 240]
  },
  "operaciones_tabla": [
    {"id": "EXP-2026-01", "contraparte": "Grupo Ibérico Industrial S.A.", "par": "EUR/USD", "nominal_eur": 2450000, "cubierto_eur": 1715000, "abierto_eur": 735000, "spot": 1.0842, "budget": 1.0820, "vencimiento": "2026-08-15", "estado": "Cubierta"},
    {"id": "EXP-2026-02", "contraparte": "Thames Precision Engineering Ltd.", "par": "EUR/GBP", "nominal_eur": 1680000, "cubierto_eur": 1344000, "abierto_eur": 336000, "spot": 0.8546, "budget": 0.8600, "vencimiento": "2026-08-30", "estado": "Programada"},
    {"id": "EXP-2026-03", "contraparte": "Manufacturas Bajío S.A. de C.V.", "par": "EUR/MXN", "nominal_eur": 1190000, "cubierto_eur": 595000, "abierto_eur": 595000, "spot": 18.9240, "budget": 18.5000, "vencimiento": "2026-09-10", "estado": "Abierta"},
    {"id": "EXP-2026-04", "contraparte": "Atlantic MedTech Distribution Inc.", "par": "EUR/USD", "nominal_eur": 1100000, "cubierto_eur": 840000, "abierto_eur": 260000, "spot": 1.0842, "budget": 1.0820, "vencimiento": "2026-09-25", "estado": "Cubierta"}
  ]
}
```
````

---

### 5.5 Prompt (e) — Segunda Pasada: Crítica Visual Despiadada y Refactorización Quirúrgica

Este prompt es el multiplicador de calidad más infravalorado en Microsoft 365 Copilot. Úsalo **después** de abrir el v1 en el navegador y tomar 1–2 capturas de pantalla reales (súbelas junto con el prompt).

````markdown
Actúa como Principal Design Engineer y Árbitro Visual Implacable (estándar Impeccable + Scorecard Anti-Slop de 25 puntos).
Revisa el código HTML actual de nuestra conversación y las capturas de pantalla adjuntas del renderizado real.

**REGLA FUNDAMENTAL DE REFINAMIENTO:** NO añadas más tarjetas, más gráficos ni adornos nuevos. Tu misión es **elevar la artesanía de lo que ya existe** hasta un mínimo de **23/25** (y cero fallos en ítems Críticos `[C]`), eliminando fricción visual, ruido y cualquier rastro de diseño genérico de IA.

### FASE 1 — AUDITORÍA FORENSE EN TABLA (Scorecard de 25 Puntos)
Evalúa honestamente cada bloque (0 o 1 punto por ítem) y señala el defecto exacto encontrado:
- **A. Superficies y Color (5 pts):** [A1-C] Cero violeta-azul/emojis/glows; [A2-C] Escalera OKLCH L0→L3 con neutros tintados; [A3] Borde especular superior / shadow-as-border 1px; [A4] Disciplina cromática 90/8/2; [A5] Contraste WCAG AA ≥ 4.5:1 en Dark y Light.
- **B. Tipografía y Cifras (5 pts):** [B1-C] Trío Display+UI+Mono (sin Inter plano); [B2-C] `tabular-nums` en TODOS los KPIs, tablas, ejes y tooltips; [B3] Optical tracking negativo en cifras hero y positivo en micro-labels; [B4] Alineación financiera derecha + decimales homogéneos; [B5] Jerarquía clara entre cifra, divisa y delta.
- **C. Layout y Anti-Card-Soup (5 pts):** [C1-C] Pasa el *Border Audit* de Tufte (sobran bordes/cajas?); [C2] Asimetría 65/35 con foco dominante; [C3] Espaciado en múltiplos de 4px/8px; [C4] Acciones críticas visibles en el primer pantallazo (1440×900); [C5] Cero solapamientos ni scroll horizontal accidental a 1280px.
- **D. Visualización y Aritmética (5 pts):** [D1-C] ECharts/SVG nítido sin rejillas ruidosas; [D2] Capa de contexto (`markLine`/`markArea`); [D3] Tooltips HTML tabulares + sincronización; [D4] Sparklines + control de rango; [D5-C] Coherencia aritmética exacta entre KPIs, gráficos y tabla.
- **E. Interactividad, Física y UX IA (5 pts):** [E1-C] Cross-filtering real en todos los controles; [E2] Transiciones 120–260ms sin `scale(0)` + `prefers-reduced-motion`; [E3] Estados hover/focus/activo pulidos; [E4] Drawer IA con Context Chips + tarjetas proactivas + trazabilidad; [E5] Acciones IA con Draft & Apply.

### FASE 2 — TOP 6 CIRUGÍAS DE MAYOR IMPACTO
Enumera los **6 defectos más graves** que delatan que esto podría ser un prototipo básico (por ejemplo: exceso de cajas alrededor de los KPIs, etiquetas de eje cortadas, contraste insuficiente en modo claro, tabla con cifras desalineadas, tooltip feo por defecto o falta de feedback al simular).

### FASE 3 — ENTREGA REFACTORIZADA QUIRÚRGICA
Elige el formato según el tamaño del archivo:
- Si las correcciones afectan a más de 4 zonas, entrega el **HTML completo refactorizado** en un bloque ```html íntegro (sin abreviar nada).
- Si las correcciones son quirúrgicas (CSS, configuración de ECharts o 1–2 funciones JS), entrega **bloques de reemplazo exactos** con delimitadores claros (`BUSCAR ESTO` → `REEMPLAZAR POR ESTO`) para que no se pierda ninguna línea funcional previa.

Al final, indica la nueva puntuación proyectada sobre 25.
````

---

## 6. Laboratorio Comparativo: «Antes (Prompt AI Slop)» vs. «Después (Prompt de Élite)»

Para ver con claridad qué cambia exactamente en las salidas de Microsoft 365 Copilot cuando sustituyes instrucciones vagas por restricciones arquitectónicas, analizamos **tres casos reales corporativos**.

---

### Caso 1 · Dashboard Ejecutivo de Tesorería FX y Coberturas

#### ❌ ANTES — Prompt AI Slop (típico)
```text
Créame un dashboard HTML moderno, elegante y profesional para gestionar el riesgo de tipo de cambio (FX) de una empresa en euros, dólares y libras. Pon tarjetas con KPIs arriba, algunos gráficos interactivos bonitos, una tabla de operaciones y un botón de asistente IA. Hazlo con colores oscuros atractivos y diseño premium.
```

#### ✅ DESPUÉS — Prompt de Élite (Copilot 365 + Contrato Anti-Slop)
````text
Actúa como Principal Design Engineer (referentes: Linear, Kantox, Stripe) en modo Think Deeper.
Construye un dashboard HTML autocontenido de Tesorería FX usando `/01_Dataset_FX_Verificado.txt`:

1. SUPERFICIES Y COLOR: Modo oscuro por defecto sobre escalera OKLCH tintada (H=248, C=0.013): L0 oklch(13.5% 0.013 248), L1 L+0.035, L2 L+0.070, L3 L+0.115 + shadow-as-border 1px y borde especular superior `inset 0 1px 0 oklch(100% 0 0 / 0.12)`. Regla 90/8/2: acento único petróleo `oklch(72% 0.14 195)`, verde/rojo/ámbar solo en variaciones/riesgo con signo explícito. Incluye toggle funcional a modo claro (L0 oklch(96.8% 0.008 245)). PROHIBIDO violeta-azul, emojis y degradados en texto.
2. TIPOGRAFÍA: `Instrument Serif` (título editorial) + `Plus Jakarta Sans` (UI) + `JetBrains Mono` (tipos FX a 4 decimales, importes y fechas) con `font-variant-numeric: tabular-nums` y alineación derecha en todas las columnas numéricas.
3. LAYOUT ANTI-CARD-SOUP: Banda superior KPI Strip con 4 métricas separadas por divisores de 1px + sparklines SVG inline (sin 4 cajas con sombra). Debajo, Bento asimétrico 65/35: izquierda gráfico principal Apache ECharts 5 (Spot EUR/USD suavizado con degradado vertical, `markLine` Budget Rate 1.0820, `dataZoom` slider y tooltip HTML tabular); derecha donut de exposición por divisa con clic de cross-filtering real.
4. OPERATIVA Y ASISTENTE: Tabla inferior con conmutador de densidad (32px/42px), pipeline de estado (`Abierta → Cubierta → Liquidada`) y sumatorio dinámico sincronizado. Drawer lateral derecho (380px, L3) con Context Chips vivos, 3 alertas proactivas del dataset, acordeón de trazabilidad y simulación Draft & Apply (Antes vs. Después) antes de aplicar cambios.
5. RESILIENCIA M365: Incluye fallback SVG vectorial si jsDelivr/ECharts queda bloqueado en Copilot Pages. Entrega el HTML completo en un bloque ```html sin recortes.
````

#### Diferencias Exactas en el Resultado

| Dimensión | Salida con Prompt AI Slop (`6/25`) | Salida con Prompt de Élite (`24/25`) |
| :--- | :--- | :--- |
| **Paleta y Superficies** | Fondo `#0f172a` plano, header degradado `#6366f1 → #06b6d4`, tarjetas `#1e293b` con sombra difusa. | Escalera OKLCH `L0→L3` con neutros tintados, luz cenital especular `1px`, acento único calibrado y modo claro impecable. |
| **Tipografía y Cifras** | `Inter` o `Segoe UI` uniforme; tipos de cambio desalineados (`1.081` vs `1.0842`), KPIs con texto degradado. | Trío `Instrument Serif + Plus Jakarta Sans + JetBrains Mono`, `tabular-nums`, 4 decimales alineados a la derecha sin *jitter*. |
| **Estructura espacial** | 4 tarjetas idénticas con iconos `💱 📊 📈 🤖` + 2 gráficos cuadrados del mismo tamaño (cero jerarquía). | KPI Strip continuo con divisores `1px` + sparklines SVG; Bento 65/35 que guía la mirada en 3 segundos a la decisión crítica. |
| **Gráficos y Datos** | Chart.js básico con 10 líneas de rejilla y cifras inventadas que no suman el total de la tabla. | Apache ECharts 5 con `markLine` de *Budget Rate*, `dataZoom`, tooltip HTML tabular, *cross-filtering* y sumatorio cuadrado al céntimo. |
| **Asistente IA** | Modal flotante genérico con *«Hola, ¿en qué puedo ayudarte?»* y respuestas fijas de texto plano. | *Contextual Insight Drawer* con *Context Chips* sincronizados, alertas reales, trazabilidad a filas y simulación *Draft & Apply*. |

---

### Caso 2 · Conversión de Captura de Figma a Mockup Interactivo

#### ❌ ANTES — Prompt AI Slop (típico)
```text
[Adjunta 1 captura borrosa de pantalla completa]
Convierte esta imagen de Figma en un archivo HTML bonito con CSS y JavaScript para enseñárselo al cliente mañana. Que se vea parecido y sea interactivo.
```

#### ✅ DESPUÉS — Prompt de Élite (Extracción Quirúrgica en 2 Pasos)
```text
[Adjunta 3 PNG a 2x: 01_vista_completa.png, 02_zoom_header_kpis.png, 03_zoom_tabla_grafico.png]
Actúa como Principal Design Engineer (metodología Zero-Fabrication).
Paso 1 (haz solo esto ahora): Extrae en tabla técnica exacta desde las capturas:
- Valores HEX/OKLCH de L0, L1, L2, bordes hairline, texto y acento (sin inventar colores neón ausentes en Figma).
- Proporciones de rejilla, radios de esquina, pesos tipográficos y columnas que requieren `tabular-nums` + alineación derecha.
- Inventario de cada control visible y qué acción real ejecutará en `AppState`.
Paso 2 (tras mi confirmación): Compilarás el HTML autocontenido replicando la geometría exacta de Figma pero elevando los gráficos estáticos a Apache ECharts 5 (con fallback SVG para Copilot Pages) y sustituyendo los iconos por SVG inline Lucide sin emojis.
```

#### Diferencias Exactas en el Resultado

| Dimensión | Salida con Prompt AI Slop (`8/25`) | Salida con Prompt de Élite (`23/25`) |
| :--- | :--- | :--- |
| **Fidelidad visual** | Reinterpreta el diseño a una plantilla Bootstrap/Tailwind genérica; pierde márgenes, paleta y densidad original. | Respeta proporciones, radios, neutros y jerarquía de Figma porque se validó el mapa de tokens antes de compilar. |
| **Gráficos de la captura** | Inserta un `<div>` placeholder gris o barras CSS estáticas sin tooltips ni filtros. | Transforma los gráficos dibujados en Figma en instancias reales de ECharts 5 interactivas y filtrables. |
| **Iconografía** | Reemplaza iconos vectoriales limpios de Figma por emojis del sistema operativo. | Reproduce iconografía técnica limpia en SVG inline (`stroke-width: 1.75`, `currentColor`). |

---

### Caso 3 · Panel Multivariable desde Excel Corporativo

#### ❌ ANTES — Prompt AI Slop (típico)
```text
[Adjunta Ventas_Margenes_2026.xlsx de 12 hojas]
Usa los datos de este Excel para hacerme un simulador web HTML donde pueda cambiar precios y costes y ver cómo cambian los gráficos.
```

#### ✅ DESPUÉS — Prompt de Élite (Pipeline Analyst → Agente Arquitecto UI)
```text
[Paso previo en Agente Analyst: ejecutó Python, verificó cuadres con assert, anonimizó clientes y generó 01_Margenes_JSON.txt]

[Turno en Agente Arquitecto UI Anti-Slop, modo Think Deeper]
Con `/01_Margenes_JSON.txt`, construye un Simulador Multivariable de Margen Comercial en HTML autocontenido:
- 5 palancas acopladas en el panel derecho (35%): Variación Precio Medio (-10% a +15%), Inflación Coste Materia Prima (-5% a +20%), Mix Canal Directo (20% a 80%), Descuento Promocional Máximo (0% a 15%) y 3 presets directivos (`Presupuesto`, `Guerra de Precios`, `Defensa de Margen`).
- Motor de cálculo determinista en JS puro: cada movimiento de slider recalcula en <16ms los 4 KPIs del Strip superior, el gráfico ECharts Waterfall de puente EBITDA (Volumen / Precio / Coste / Mix) y la tabla de 14 familias de producto con fila de totales viva.
- Reglas visuales: OKLCH L0-L3, `tabular-nums`, alineación derecha, cero Card Soup, cero emojis, toggle Dark/Light, botón Exportar Escenario CSV y fallback SVG si el CDN está bloqueado. Entrega HTML íntegro sin recortes.
```

#### Diferencias Exactas en el Resultado

| Dimensión | Salida con Prompt AI Slop (`5/25`) | Salida con Prompt de Élite (`24/25`) |
| :--- | :--- | :--- |
| **Exactitud de los datos** | Graph trunca 10 de las 12 hojas; Copilot inventa productos genéricos y números redondos (`Producto A: 50.000 €`). | Python validó el 100% del Excel con `assert`; cada euro del puente EBITDA cuadra con la tabla de familias. |
| **Acoplamiento de controles** | Sliders desconectados o que multiplican arbitrariamente un solo KPI sin actualizar el gráfico ni la tabla. | Estado único `AppState`: mover cualquier palanca actualiza simultáneamente KPIs, sparklines, puente EBITDA, alertas y totales. |
| **Utilidad en comité** | Juguete visual que se descarta al primer minuto cuando el director financiero pregunta *«¿de dónde sale esa cifra?»*. | Herramienta creíble de decisión con presets ejecutivos, trazabilidad por familia y exportación directa a CSV. |

---

## 7. Resolución de Problemas en Entornos Corporativos Microsoft 365 (Troubleshooting Avanzado)

El prototipado en empresas reguladas (banca, industria, consultoría, seguros) choca con límites reales que rara vez aparecen en tutoriales genéricos. Aquí tienes las **8 incidencias críticas y su solución exacta**.

---

### 7.1 Límites de longitud de prompt y truncamiento silencioso de contexto

* **El problema:** En Microsoft 365 Copilot Enterprise, el cuadro de entrada suele aceptar entre **8.000 y 16.000 caracteres por turno**, el campo `Instructions` de Agent Builder tiene un tope rígido de **8.000 caracteres**, y **no existe un contador visible de tokens** porque Microsoft Graph gestiona y recorta el contexto dinámicamente. Si pegas un HTML de 900 líneas + un JSON grande + instrucciones largas en el mismo mensaje, Copilot recorta silenciosamente el medio de la conversación y empieza a olvidar reglas estéticas.
* **La solución estructural:**
  1. **Sube archivos en lugar de pegar muros de texto:** guarda `01_Dataset_Verificado.txt`, `02_Spec_Funcional.docx` y `DESIGN_CONTRACT.md` en OneDrive/SharePoint y agrégalos a un **Copilot Notebook** (límite generoso de hasta 50 MB/archivo y 20 archivos por sesión).
  2. **Usa un Agente Declarativo:** saca las reglas fijas del cuadro de chat llevándolas al campo `Instructions` del agente **«Arquitecto UI Anti-Slop»** (≤ 8.000 chars).
  3. **Aplica Higiene de Sesión:** cada vez que cambies de fase mayor (por ejemplo, de exploración inicial a pulido de una nueva versión), abre un hilo limpio dentro del mismo **Copilot Notebook** adjuntando tu último `dashboard-v1.html` guardado como `.txt` (renombrar a `.txt` garantiza que Copilot lea el 100% del código como texto plano sin intentar interpretarlo como documento web).

---

### 7.2 Código HTML truncado o comentarios perezosos (`// ... resto del código aquí`)

* **El problema:** Al generar dashboards ricos (600–1.200 líneas de HTML+CSS+JS), el límite de tokens de salida de un solo turno puede cortar el código antes de `</html>` o inducir al modelo a abreviar funciones.
* **La solución (Protocolo de Compilación en 2 Turnos o Marcadores de Parche):**
  * **Si el corte ocurrió a mitad del código:** responde exactamente:
    > *"Tu respuesta se cortó en la línea `[pega la última línea completa visible]`. Continúa exactamente desde la siguiente línea dentro de un bloque ```html hasta cerrar `</html>`, sin repetir lo anterior ni resumir ninguna función."*
  * **Para dashboards muy ambiciosos (prevención):** solicita arquitectura con marcadores explícitos:
    1. **Turno A:** genera la estructura completa `<head>`, sistema de tokens OKLCH Dark/Light, CSS completo, layout HTML semántico y deja el marcador `<!-- <<< INYECTAR_MOTOR_JS_Y_DATOS >>> -->`.
    2. **Turno B:** pide exclusivamente el bloque `<script>...</script>` completo (dataset `DATA`, almacén `AppState`, inicialización ECharts + fallback SVG y lógica del Drawer IA) para reemplazar ese marcador. Unir dos bloques limpios tarda 5 segundos y evita el 100% de truncamientos.

---

### 7.3 El error del enlace fantasma `sandbox:/mnt/data/dashboard.html`

* **El problema:** Cuando *Code Interpreter* está activo (en el Agente Analyst o en tu agente personalizado), Copilot a veces escribe el HTML en su contenedor Linux temporal y devuelve un texto no clicable o roto como `[Descargar dashboard.html](sandbox:/mnt/data/dashboard.html)`.
* **La solución inmediata (3 opciones por orden de eficacia):**
  1. **Pedir el código crudo en el chat (más fiable para HTML):**
     > *"No puedo abrir rutas internas `sandbox:/mnt/data/`. Imprime el contenido íntegro del archivo HTML directamente aquí dentro de un bloque de código ```html para copiarlo."*
  2. **Forzar regeneración del enlace descargable:**
     > *"Regenera el archivo como adjunto descargable directo en la interfaz de chat, sin usar enlaces sandbox."*
  3. **Preventivo en el prompt:** añade siempre la frase *"Entrega el código en un bloque ```html en el chat; NO guardes el resultado en sandbox:/mnt/data/"* (ya incluida en nuestro agente de la Sección 4).

---

### 7.4 Bloqueos en Copilot Pages Preview, iframe sandbox y Firewalls / Proxies Corporativos

* **El problema:** El modo **Preview** de **Copilot Pages** ejecuta el HTML dentro de un `<iframe>` aislado con **Content Security Policy (CSP)** restrictiva (`connect-src 'none'`, restricciones sobre scripts externos), y muchos portátiles corporativos operan detrás de proxies (Zscaler, Netskope, firewalls bancarios) o en salas de dirección sin acceso a CDNs públicos (`cdn.jsdelivr.net`, `fonts.googleapis.com`). Si el HTML depende ciegamente de un CDN, el gráfico sale **en blanco** y rompe toda la presentación.
* **La solución (Patrón HTML Dual-Resilient — obligatorio en producción corporativa):**
  1. **Tipografía con escalera de respaldo local premium:** combina Google Fonts con fuentes del sistema de alta legibilidad para Windows/macOS:
     ```css
     --font-display: 'Instrument Serif', 'Georgia', 'Times New Roman', serif;
     --font-ui: 'Plus Jakarta Sans', 'Segoe UI Variable', 'Segoe UI', -apple-system, sans-serif;
     --font-mono: 'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace;
     ```
  2. **Detección automática de ECharts + Fallback SVG nativo:** exige siempre este guardián en JavaScript:
     ```javascript
     function renderMainChart(container, state, tokens) {
       if (typeof window.echarts !== 'undefined') {
         renderEChartsMain(container, state, tokens);
       } else {
         renderFallbackSvgChart(container, state, tokens); // Curva SVG limpia + tooltip nativo
         showSubtleOfflineBadge('Modo sin conexión / CSP activo · Motor SVG nativo');
       }
     }
     ```
  3. **Iconos 100% SVG inline:** jamás cargues hojas externas de FontAwesome ni scripts externos de iconos que fallen tras el proxy; todos los iconos van como `<svg>` inline de 3–5 líneas.
  4. **Alternativa de Élite 100 % Inmune a CSP — El Patrón Editorial *Print-First* (estilo *Google AI Studio Folio*):** si tu organización bloquea absolutamente cualquier CDN en Copilot Pages y necesitas que el prototipo se vea de nivel museo **desde el primer segundo dentro del propio iframe de M365**, pide a tu agente *Arquitecto UI Anti-Slop* la variante **Editorial Print-First en SVG nativo**: esquinas afiladas (`0px–2px`), cero sombras, rejilla de 12 columnas dividida exclusivamente por líneas *hairline* de `1px` (`--rule`), pies de figura numerados (`FIG. 01`, `FIG. 02`), botón universal **`Ver tabla de datos ↓`** expandible bajo cada gráfico, navegación de secciones `J`/`K`, múltiples temas WCAG 2.2 AA intercambiables (`Newsprint`, `Night Edition`, `Swiss Poster`, `Forest & Ochre`) y visualizaciones en **SVG puro sin dependencias externas** (matrices de unidades interactivas, gráficos *Dumbbell*, mapas de calor con slider de umbral y *sparklines* en tabla). Al no requerir ningún `<script src="https://...">`, ofrece un 100 % de fiabilidad en Copilot Pages, SharePoint y portátiles sin conexión.
  5. **Si el botón «Preview» no aparece en Copilot Pages:** verifica con tu administrador de M365 que la política Cloud Policy ***"Enable code previews for Copilot Pages"*** esté habilitada para tu grupo de usuarios; mientras tanto, copia el bloque HTML y ábrelo localmente en Microsoft Edge (`archivo.html`).

---

### 7.5 Degradación estética («amnesia de diseño») al iterar en varios turnos

* **El problema:** En el Turno 1 el dashboard se ve limpio; en el Turno 4 pides *"añade una pestaña de informes"* y Copilot regenera el archivo reintroduciendo bordes gruesos, cambiando tus tokens OKLCH por `#1e293b` o rompiendo el evento de *cross-filtering* que ya funcionaba.
* **La solución — Protocolo de Anclaje de Turno (*State Snapshot + Diff Prompt*):**
  * **Nunca pidas reescribir todo el archivo para un cambio pequeño.** Usa siempre esta fórmula de iteración segura:
    ```text
    MODO CIRUGÍA ESTRICTA (NO REGENERES TODO EL ARCHIVO):
    Conserva intactos todos los tokens CSS OKLCH, la tipografía tabular, los gráficos ECharts existentes y el estado `AppState`.
    Aplica ÚNICAMENTE este cambio: [describe 1 cambio concreto, ej. añadir filtro por entidad legal en la tabla].
    Devuelve solo los bloques exactos modificados con el formato:
    1) DÓNDE INSERTAR / REEMPLAZAR (línea exacta de anclaje)
    2) CÓDIGO EXACTO NUEVO
    Confirma al final que los 4 KPIs y el cross-filtering siguen sincronizados.
    ```
  * Si realizas más de 5 iteraciones profundas, guarda tu último `.html` estable como `v2_estable.txt`, abre un hilo limpio en el mismo **Copilot Notebook** y continúa desde esa foto limpia.

---

### 7.6 Gobernanza de Datos, DLP y Microsoft Purview en Mockups HTML

* **El problema:** Un archivo `.html` autocontenido es trivial de reenviar por correo o descargar en un USB, y todo el dataset del dashboard viaja en texto claro dentro del `<script>`.
* **Protocolo de seguridad corporativa obligatorio:**
  1. **Regla de los dos entornos:** usa datos reales únicamente dentro de **Copilot Pages** con permisos restringidos a tu equipo interno en SharePoint/M365.
  2. **Anonimización determinista antes de exportar `.html`:** para demos comerciales, formación o comités con terceros, ejecuta siempre el paso de anonimización en el **Agente Analyst** (Fase 1) para reemplazar nombres de clientes, contrapartes, IBAN, correos e importes identificables por datos sintéticos estadísticamente fieles.
  3. **Limpieza de metadatos:** verifica con Ctrl+F dentro del `.html` final que no queden URLs internas de SharePoint (`*.sharepoint.com`), nombres reales de empleados ni notas internas en comentarios HTML.

---

### 7.7 Límites de carga multimodal (Capturas de Figma e Imágenes)

* **El problema:** Subir 10 capturas pequeñas o una captura vertical gigante de `1440×6500 px` hace que el modelo comprima la imagen y lea mal los tamaños tipográficos y bordes finos.
* **Buenas prácticas verificadas:**
  * Máximo **2–3 capturas estratégicas** por turno (`1440–1920 px` de ancho, PNG `2x`, proporción cercana a `16:9` o `16:10`).
  * Si la pantalla de Figma tiene scroll largo, divídela en **2 recortes horizontales** (*Above the Fold* + *Sección Tabla/Detalle*) en lugar de una tira vertical estrecha.
  * Recuerda el tope operativo de archivos por sesión (hasta **20 archivos** en Copilot Chat); si alcanzas el límite en una sesión larga de iteración visual, inicia una nueva sesión en el mismo **Copilot Notebook**.

---

### 7.8 Frontera de Decisión: ¿Cuándo quedarse en Microsoft 365 Copilot vs. cuándo saltar a VS Code + GitHub Copilot?

Esta guía cubre el dominio completo dentro de Microsoft 365. Conocer exactamente dónde termina el punto óptimo de M365 Copilot y dónde conviene dar el relevo al entorno de ingeniería (**VS Code + GitHub Copilot**, cubierto en la guía hermana del curso) ahorra decenas de horas:

| Criterio | Quédate en **Microsoft 365 Copilot** (esta guía) | Migra a **VS Code + GitHub Copilot** |
| :--- | :--- | :--- |
| **Perfil del creador** | Dirección financiera, negocio, consultoría, PMs, analistas sin entorno de desarrollo local. | Design Engineers, desarrolladores frontend, equipos técnicos con Git/Node/Playwright. |
| **Origen de los datos** | Excel, SharePoint, Word, Loop, correos y reuniones de Teams (ventaja nativa de Work IQ + Analyst). | Repositorios de código, APIs REST/GraphQL, bases de datos locales o diseño vivo en Figma. |
| **Integración con Figma** | Capturas PNG `2x` de alta fidelidad (extracción multimodal). | **Figma MCP Server** nativo (`get_design_context`, Variables + Code Connect en tiempo real). |
| **Tamaño del prototipo** | Artefacto autocontenido de **1 archivo HTML** (400–1.200 líneas), demos ejecutivas, simuladores 365, Copilot Pages. | Aplicaciones multi-archivo (React/Vue/Vite), componentes reutilizables, suites de tests automatizados. |
| **Verificación visual** | Inspección humana en Copilot Pages / Edge + 2.ª pasada subiendo capturas. | Bucle automatizado con Playwright / navegador headless + `.github/prompts/` versionados en Git. |

---

## 8. Ejercicio Práctico Evaluable y Checklist de Entrega (Scorecard 25 Puntos)

Para consolidar este módulo del curso, ejecuta el siguiente laboratorio completo de **45 minutos** utilizando únicamente tu cuenta de **Microsoft 365 Copilot**:

### Reto Práctico: «Torre de Control Ejecutiva Multivariable en 45 Minutos»

1. **Minutos 0–10 (Configuración):** Crea tu agente declarativo **`Arquitecto UI Anti-Slop`** en Agent Builder copiando exactamente la configuración de la [Sección 4](#4-creación-del-agente-personalizado-en-copilot-365-arquitecto-ui-anti-slop-copiar-y-pegar) y abre un **Copilot Notebook** del proyecto.
2. **Minutos 10–20 (Datos Reales):** Toma una hoja Excel real o de práctica (tesorería FX, ventas por región o presupuesto operativo) y pásala por el **Agente Analyst** con el prompt de la Fase 1 para obtener tu `01_Dataset_Verificado.txt` con cuadre matemático `assert` aprobado y datos anonimizados.
3. **Minutos 20–25 (Contrato Visual):** Ejecuta el **Prompt (a)** en modo `Think Deeper` para aprobar tu `DESIGN_CONTRACT.md` en doble capa (OKLCH `L0→L3`, trío tipográfico, Bento 65/35).
4. **Minutos 25–35 (Compilación y Pages):** Ejecuta el **Prompt (c)** o **Prompt (d)** para generar el artefacto HTML autocontenido. Ábrelo en **Copilot Pages (Preview)** y también localmente en Microsoft Edge (`1440×900` y `1280×800`).
5. **Minutos 35–45 (2.ª Pasada Implacable):** Haz 2 capturas reales de tu dashboard (modo oscuro y modo claro con el Drawer IA desplegado), súbelas al chat y aplica el **Prompt (e)** de Crítica Visual Despiadada hasta alcanzar **≥ 22/25**.

### Checklist Rápido de Aprobación Final (Basado en el Scorecard de 25 Puntos)

Antes de presentar tu mockup en comité, verifica los **8 criterios críticos `[C]`** (un solo fallo aquí devuelve el prototipo a la 2.ª pasada):

- [ ] **A1 `[C]`:** Cero degradados violeta-azul, cero brillos neón gratuitos y cero emojis en títulos, botones o badges.
- [ ] **A2 `[C]`:** Escalera de superficies OKLCH `L0 → L1 → L2 → L3` con neutros tintados (nunca `#000000` ni gris plano), con borde especular superior y cambio limpio Dark/Light.
- [ ] **B1 `[C]`:** Emparejamiento tipográfico intencional (Display + UI + Mono), abandonando el «Inter uniforme».
- [ ] **B2 `[C]`:** `font-variant-numeric: tabular-nums` y alineación derecha estricta en todos los KPIs, tipos, importes, ejes y tooltips.
- [ ] **C1 `[C]`:** Pasa el *Border Audit* de Tufte: sin *Card Soup* de 4 cajas iguales; domina una jerarquía asimétrica 65/35 con acción visible sin scroll.
- [ ] **D1 `[C]`:** Gráficos Apache ECharts 5 con curvas suaves, `markLine`/`markArea` de contexto de negocio, tooltips HTML tabulares y **fallback SVG verificado sin conexión**.
- [ ] **D5 `[C]`:** **Coherencia aritmética del 100%:** los KPIs, las series de gráficos y la fila de totales de la tabla cuadran exactamente tras cualquier filtro o simulación.
- [ ] **E1 `[C]`:** *Cross-filtering* vivo y controles acoplados reales (incluyendo, si aplica, *Contextual AI Insight Drawer* con *Context Chips*, trazabilidad y patrón *Draft & Apply*).

---

*Módulo completado y listo para integración curricular en formación ejecutiva de Microsoft 365 Copilot. Complementar con `INVESTIGACION_ANTI_AI_SLOP.md` (marco teórico y técnico) y `GUIA_VSCODE_COPILOT_ANTI_SLOP.md` (flujo avanzado de ingeniería con VS Code, GitHub Copilot y Figma MCP).*
