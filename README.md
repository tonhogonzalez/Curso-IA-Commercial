# Curso IA Commercial — Cuadernos de Inteligencia Artificial

<div align="center">

![Version](https://img.shields.io/badge/Versi%C3%B3n-2026%20Edition-8b5cf6?style=for-the-badge)
![Tech](https://img.shields.io/badge/Stack-Vanilla%20HTML%2FCSS%2FJS-3b82f6?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-10b981?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)

**Plataforma de divulgación y profundización técnica sobre Inteligencia Artificial construida a partir de transcripciones íntegras con líderes de la industria, investigadores y expertos.**

[🚀 Ver Despliegue en Vivo](#despliegue-y-acceso) • [📚 Cuadernos](#-cuadernos-disponibles) • [🧠 Simuladores](#-simuladores-y-herramientas) • [🗺️ Lienzo](#%EF%B8%8F-lienzo-de-conocimiento)

</div>

---

## 🌟 Características Principales

* 📖 **Cuadernos Íntegros**: Conversaciones completas sin cortes ni resúmenes superficiales, enriquecidas con esquemas conceptuales y glosario interactivo.
* 🌓 **Doble Tema (Claro / Oscuro)**: Selector de tema con paleta clara de revista científica y tema oscuro OLED con persistencia local.
* 🧘 **Modo Enfoque (Zen Reader)**: Lectura inmersiva a pantalla limpia activable con la tecla <kbd>Z</kbd>.
* 🔬 **Laboratorio de Simuladores Interactivos**:
  * **Visualizador de Self-Attention**: Proyección interactiva de pesos de atención ($Q \cdot K^T / \sqrt{d_k}$) con mapas de calor en tiempo real.
  * **Calculadora de VRAM & KV Cache**: Estimación exacta de memoria GPU requerida para modelos de 3.8B a 405B en FP16/INT8/INT4.
  * **Espacio Semántico de Embeddings 2D**: Plano vectorial interactivo con cálculo de similitud coseno $\cos(\theta)$ y aritmética $(\text{Rey} - \text{Hombre} + \text{Mujer} \to \text{Reina})$.
  * **Tokenizador Interactivo BPE**: Visualización de segmentación en subwords con coloreado, conteo y cálculo de costes de API.
  * **Simulador de Muestreo (Sampling)**: Gráfica en vivo de alteraciones de probabilidad por Temperatura ($T$), Top-K y Top-P (Nucleus Sampling).
* 💻 **Playground Python Multirreceta**: Entorno de ejecución WebAssembly (Pyodide) con recetas listas para probar (Softmax, RAG vectorial, KV Cache, BPE y Muestreo).
* 🎧 **Narrador de Voz Inteligente 2.0 (TTS)**: Reproductor flotante con lectura por párrafos sincronizada (*karaoke highlight* con auto-scroll), selector de velocidad (1x a 2x) y botones de escucha por sección.
* 🗂️ **Tarjetas de Estudio & Repaso Espaciado**: Sistema de Flashcards 3D interactivas en el Laboratorio con 20 conceptos clave, filtrado temático y seguimiento de porcentaje de dominio.
* ⌨️ **Centro de Atajos de Teclado**: Presiona <kbd>?</kbd> en cualquier momento para ver atajos (<kbd>Z</kbd> Zen, <kbd>T</kbd> Tema, <kbd>P</kbd> Imprimir, <kbd>K</kbd> Audio, <kbd>Esc</kbd>).
* 🧭 **Paginación Fluida entre Cuadernos**: Tarjetas de navegación anterior / siguiente al final de cada cuaderno formativo y copia rápida de enlaces directos a secciones (🔗).
* 📝 **Matriz de Prompt Engineering**: Plantillas copiables de producción (Metaprompting de Javier Ideami, Chain-of-Thought, ReAct y JSON Schema).
* 📖 **Glosario Técnico Filtrable**: Buscador en tiempo real con filtros categóricos y enlaces cruzados a los cuadernos formativos.
* 📚 **Compendio de Papers & Ecosistema 2026**: Fichas directas a ArXiv con conclusiones clave y directorio de herramientas clasificadas (Inferencia local, Vector DBs, Agentes, Observabilidad).
* 📝 **Autoevaluación Pedagógica**: Quizzes interactivos al final de cada cuaderno con retroalimentación técnica inmediata y persistencia en `localStorage`.
* 🗺️ **Lienzo de Conocimiento**: Tablero espacial con notas adhesivas, conexiones dinámicas (flechas SVG) y exportación a **Obsidian Canvas (`.canvas`)**, **Markdown** y **PowerPoint (.pptx)**.
* ⚡ **Zero-Lag & Offline**: Motor de búsqueda con Web Worker, carga diferida (*lazy loading*) de WebAssembly/Pyodide y Service Worker (v4) para uso sin conexión.

---

## 📚 Cuadernos Disponibles

| Cuaderno | Título | Invitado / Formato | Temas Clave |
| :--- | :--- | :--- | :--- |
| **01** | **La Naturaleza de la IA y su Impacto en el Sistema Productivo** | Pep Martorell (*Arpa Talks*) | *Transformers, Polisemia, Superinterpolador estadístico, Supercomputación.* |
| **02** | **Pensamiento Crítico, Prompting y el Horizonte 2030** | Javier Ideami (*Tengo un Plan*) | *Correlación vs Causalidad, 7 Mandamientos de Dartmouth, Metaprompting, AGI.* |
| **03** | **Compendio Técnico de IA Generativa** | Compendio Especializado | *Matemáticas, Backprop, Optimización AdamW, KV Cache, RAG, Agentes Autónomos.* |
| **04** | **El Universo del Transformer y Operatividad de LLMs** | Compendio Docente Avanzado | *Attention Is All You Need, Softmax Saturation, MHA, RoPE/ALiBi, GPT Lifecycle, Grounding, PyTorch.* |
| **05** | **Compendio Integral: De los Paradigmas al Grounding y Harness** | Módulos 1 a 7 | *Turing vs Conexionismo, Autodiff DAG, AdamW, Pre-LN, SFT, RLHF, GraphRAG, Evaluation Harness.* |
| **06** | **Guía Práctica de Ingeniería de Prompts Avanzada para Banca Comercial (Tier 1)** | Microsoft 365 Copilot | *Framework OCFE, 150 Prompts (Outlook, Teams, SharePoint, Word, Excel, PowerPoint) y Copilot Studio.* |
| **07** | **Guía Operativa de Prompts: Migración de ChatGPT Projects a Microsoft Copilot M365** | Guía Operativa & Shadow Testing | *Ingeniería inversa de hilos en ChatGPT, System Prompt determinista y auditoría A/B en paralelo.* |
| **08** | **Agente Especialista de Confluence en M365 Copilot** | Microsoft Graph & SKILL.md | *Instrucciones (< 8.000 chars), enrutador A–E, 8 Mega-Prompts PO Tier 1 y validación SCA PSD2 / EU AI Act.* |
| **09** | **Suite Tri-Agente M365 Copilot: Arquitecto Excel, PPTX y Frontend UI** | Declarative Agents & Code Interpreter | *3 paquetes ZIP listos para Teams/M365, auditoría OOXML (recalc.py), python-pptx y 12 Mega-Prompts.* |
| **10** | **Agentes en VS Code para UX/UI: Estándar PaceUI ("Alive UI")** | VS Code & UX Design | *Tokens de luminancia, bordes 1px, tabular-nums, Prompt Files, Skills locales y micro-animaciones CSS.* |
| **11** | **Playbook Maestro: Ingeniería Visual en Databricks (PySpark/HTML), Excel y PPT** | Databricks · VS Code · M365 Copilot | *Consolas ECharts (Markov/Sankey/IFRS 9/War Room), XlsxWriter, Excel 365, Slides, SVG y Diccionario 44 KPIs.* |
| **12** | **Spec-Driven Analytics: de la exploración de tablas al notebook de Databricks auditable** | GitHub Spec-Kit · VS Code · Databricks | *Comandos /speckit.*, perfilador 1-shot, librería safe_join(), catálogo persistente y preparación MCP.* |
| **13** | **Autoresearch & Ratchet Engineering en PySpark (VS Code Copilot → Databricks)** | Autoresearch · PySpark · Databricks | *Evaluador Catalyst inmutable en 4 capas (SHA-256 + AST + Paridad + Shuffles), 5 prompts /ratchet.* y kit ZIP/PS1.* |
| **14** | **Presentaciones Cinematográficas 2.5D y 3D (Estilo Scrolltide)** | Scrolltide · WebGL · 3D Scrollytelling | *Single Sticky Stage, cámara Lerp, shaders procedurales, objetos 3D mutantes y comando /scrolltide.deck.* |
| **15** | **Arquitectura del Chatbot Commercial (Web & App): RAG Híbrido y Protocolo A2A** | RAG · Protocolo A2A · Python Agents | *JSON-RPC 2.0 + SSE, Agent Cards, FastAPI, LangGraph, OAuth2 OBO y simulador en tiempo real.* |

---

## 🧠 Simuladores y Herramientas

* **Sistema de Exámenes Online y Certificación Oficial**: `examen.html` (50 preguntas de nivel Master, 10 módulos técnicos, temporizador de 90 min, modo estudio con justificaciones, desglose de competencias y emisión de Certificado Digital con ID criptográfico).
* **Laboratorio de Simulaciones (7 visualizadores en tiempo real)**: `js/simulations.js` (Self-Attention, VRAM, Embeddings 2D, BPE Tokenizer, Sampling, Pipeline RAG y Agente ReAct).
* **Retos Prácticos Interactivos (Challenge Sandboxes)**: `recursos.html` (Prompting con Guardrails y Dimensionamiento de VRAM).
* **Sistema de Subrayado Multi-color & Mis Notas de Estudio**: `js/highlighter.js` (Exportación a Markdown y PDF).
* **Python Interactive Playground (Pyodide)**: `js/playground.js`
* **Glosario Dinámico Filtrable**: `recursos.html` & `js/glossary.js`
* **Matriz de Prompt Engineering**: `recursos.html`
* **Mermaid Interactive Diagrams**: `js/diagrams.js`
* **Interactive Quizzes**: `js/quiz.js`

---

## 📁 Estructura del Proyecto

```
Curso_IA_Commercial/
├── css/
│   └── styles.css              # Sistema de diseño con temas Claro y Oscuro
├── cuadernos/
│   ├── 01-pep-martorell.html   # Cuaderno 01: Pep Martorell
│   ├── 02-javier-ideami.html   # Cuaderno 02: Javier Ideami
│   ├── 03-compendio-tecnico.html # Cuaderno 03: Compendio Técnico
│   ├── 04-el-universo-del-transformer.html # Cuaderno 04: Transformers & GPT Lifecycle
│   ├── 05-paradigmas-y-computacion.html # Cuaderno 05: Compendio 7 Módulos
│   ├── 06-m365-copilot-banca-comercial.html # Cuaderno 06: M365 Copilot en Banca Comercial Tier 1
│   ├── 07-migracion-chatgpt-copilot-m365.html # Cuaderno 07: Migración de ChatGPT Projects a Copilot M365
│   ├── 08-agente-copilot-confluence-po-tier1.html # Cuaderno 08: Agente Confluence PO Tier 1
│   ├── 09-agentes-m365-copilot-ui-pptx-xlsx.html # Cuaderno 09: Suite Tri-Agente M365 (UI, PPTX, XLSX)
│   ├── 10-agentes-vscode-ux-dashboards.html # Cuaderno 10: Agentes VS Code & PaceUI
│   ├── 11-ingenieria-visual-databricks-m365-vscode.html # Cuaderno 11: Ingeniería Visual, Databricks & Diccionario
│   ├── 12-spec-driven-analytics-databricks.html # Cuaderno 12: Spec-Driven Analytics (Spec-Kit)
│   ├── 13-autoresearch-ratchet-pyspark-databricks.html # Cuaderno 13: Autoresearch & Ratchet PySpark
│   ├── 14-presentaciones-cinematograficas-scrolltide.html # Cuaderno 14: Presentaciones 2.5D/3D Scrolltide
│   ├── 15-arquitectura-chatbot-agentes-a2a-commercial.html # Cuaderno 15: Chatbot Commercial RAG + A2A
│   └── _template.html          # Plantilla para nuevos cuadernos
├── js/
│   ├── main.js                 # Control de tema, modo Zen, progreso de lectura
│   ├── exam-data.js            # Banco de 50 preguntas del examen oficial
│   ├── exam-engine.js          # Motor del examen, temporizador y certificado
│   ├── simulations.js          # Simuladores de Self-Attention y VRAM/KV Cache
│   ├── quiz.js                 # Motor de autoevaluación interactivo
│   ├── muro.js                 # Lienzo espacial y exportador Obsidian Canvas
│   ├── search.js               # Buscador global con atajo Ctrl+K
│   ├── search-worker.js        # Web Worker para búsqueda instantánea
│   ├── glossary.js             # Detección y tooltips automáticos de términos
│   └── playground.js           # Entorno interactivo de Python (Pyodide)
├── scripts/
│   └── build.js                # Indexador automático de cuadernos y búsqueda
├── examen.html                 # Portal del Examen de Certificación Técnica
├── index.html                  # Portal principal y catálogo de cuadernos
├── muro.html                   # Lienzo de conocimiento interactivo
├── recursos.html               # Laboratorio de simuladores, glosario y playground
├── manifest.json               # Configuración de Progressive Web App (PWA)
└── sw.js                       # Service Worker para caché offline
```

---

## 🚀 Despliegue y Acceso

El proyecto está diseñado para desplegarse automáticamente en **GitHub Pages**.

Para compilar o regenerar el índice tras añadir nuevos cuadernos:
```bash
node scripts/build.js
```
