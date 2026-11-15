---
name: confluence-po-tier1-agent
description: Arquitectura completa, instrucciones del sistema (< 8.000 caracteres), base de conocimiento modular y Suite de 8 Mega-Prompts autocontenidos con inyección de contexto para crear un Agente Especialista en Confluence dentro de M365 Copilot / Copilot Studio. Funciona en modo híbrido: procesa tanto contexto pegado manualmente (actas, notas, chats, Figma) como el Grafo de Microsoft 365 para generar especificaciones nivel Banca Tier 1 sin HTML.
---

# Skill: Agente Especialista Confluence PO — Estándar Banca Tier 1 (Modo Híbrido: Contexto + M365 Graph)

Esta skill define el paquete completo para desplegar un **Agente Declarativo en M365 Copilot (Agent Builder / Copilot Studio)** y operar con una **Suite de 8 Mega-Prompts Maestros Autocontenidos** capaces de transformar contexto disperso —tanto el pegado directamente en el bloque `=== CONTEXTO DEL PROYECTO ===` como el rastreado en tu **Microsoft Graph** (reuniones grabadas/transcritas de Teams, hilos de chat, correos, presentaciones PPT y documentos Word)— en páginas de **Confluence listas para Refinamiento, Desarrollo, UX, QA, Arquitectura y Compliance**.

El Agente y los Mega-Prompts son **agnósticos al dominio (context-agnostic)**: detectan automáticamente la naturaleza de la iniciativa y activan únicamente los módulos funcionales, técnicos y regulatorios pertinentes (UI/Figma, Integración Shell, Operativa Transaccional/SCA, Chatbot/GenAI o APIs/Procesos Batch), evitando plantillas rígidas o relleno genérico.

---

## 1. Inventario de Archivos del Paquete del Agente

Guarda y carga estos archivos en el Agente dentro de tu entorno M365:

| Archivo | Destino en M365 Copilot Agent | Propósito dentro del Agente |
| :--- | :--- | :--- |
| **`SKILL.md`** | Documentación maestra / Referencia | Define la arquitectura híbrida, flujo de uso, conexión al Grafo y *Starter Prompts* extendidos. |
| **`00_INSTRUCCIONES_AGENTE_COPILOT_MAX8000.md`** | Campo **"Instrucciones" (System Prompt)** | Cerebro operativo del Agente (~7.440 caracteres; siempre `< 8.000`). Controla la ingesta híbrida (Contexto Pegado + Grafo M365), el enrutador modular (A–E), el tono anti-IA y el formato sin HTML. |
| **`01_PLANTILLA_UNIVERSAL_MODULAR_CONFLUENCE.md`** | **Base de Conocimiento (Archivo #1)** | Esqueleto modular en Markdown nativo con el Núcleo Universal y los 5 Módulos Especialistas (A–E) adaptables a cualquier producto o plataforma. |
| **`02_CATALOGO_ESTADOS_UX_Y_PATRONES_ASCII.md`** | **Base de Conocimiento (Archivo #2)** | Librería de patrones visuales sin HTML para Confluence: Matriz de los 5 Estados Invisibles sobre Figma, wireframes tácticos en bloques monoespaciados (`text`) y plantillas `mermaid` para Draw.io. |
| **`03_CHECKLIST_REDTEAM_BANCA_TIER1.md`** | **Base de Conocimiento (Archivo #3)** | Matriz de auditoría nivel Banca Tier 1 (idempotencia, pérdida de red, concurrencia multicanal, ventanas batch del Core, *Kill Switch*, auditoría legal, analítica anti-PII y diccionario `i18n`). |
| **`04_PROMPTS_GENERICOS_GRAFO_M365.md`** | **Prompt Book Maestro del PO** | Suite de **8 Mega-Prompts Extensos Autocontenidos** (80–140 líneas de detalle cada uno) preparados para copiar y pegar con bloque estructurado `=== CONTEXTO DEL PROYECTO ===` para inyectar tus notas, actas, Figma o referencias `/archivo`. |

---

## 2. Arquitectura del Flujo Híbrido: Contexto Pegado + Grafo M365 -> Enrutador Modular -> Confluence

```text
  INGESTA HÍBRIDA (1 o ambas fuentes combinadas)
  [Bloque === CONTEXTO DEL PROYECTO === pegado por el PO]
               +
  [MICROSOFT GRAPH: Teams + Chats + Correos + OneDrive / SharePoint / PPT]
                                    |
                                    v
  +-----------------------------------------------------------------------+
  | AGENTE M365 COPILOT: "Confluence PO Architect (Tier 1)"               |
  |  1. Prioriza cronológicamente (lo último en Teams/chat pisa al PPT).  |
  |  2. Separa Decisiones Firmes vs. Descartes vs. Dudas [PENDIENTE].     |
  |  3. Enrutador Dinámico: activa SOLO los módulos que aplican al caso:  |
  |     [Núcleo] + [A: UI/Figma] [B: Shell] [C: SCA] [D: IA] [E: API/Batch]|
  |  4. Consulta Conocimiento interno (Archivos 01, 02 y 03).             |
  +-----------------------------------------------------------------------+
                                    |
                                    v
  SALIDA CONFLUENCE SIN HTML (Markdown nativo copiable en 1 clic)
  [Tablas Semáforo] + [Estados UX sobre Figma] + [ASCII Táctico] + [Mermaid]
```

---

## 3. Guía de Configuración en M365 Copilot Agent Builder / Copilot Studio (5 Minutos)

1. **Crear Agente:** En Microsoft 365 Copilot $\rightarrow$ *Crear un agente* (o en Copilot Studio $\rightarrow$ *Declarative Agent*).
2. **Identidad:**
   - **Nombre:** `Confluence PO Architect (Tier 1)`
   - **Descripción:** *Transforma notas, reuniones de Teams, chats, correos y documentos de M365 en especificaciones funcionales de Confluence nivel Banca Tier 1 sin HTML.*
3. **Instrucciones (`< 8.000` caracteres):**
   - Abre `00_INSTRUCCIONES_AGENTE_COPILOT_MAX8000.md`, copia íntegramente el bloque del Prompt de Sistema (~7.440 caracteres) y pégalo en el cuadro **Instrucciones**.
4. **Conocimiento (Knowledge) y Capacidades:**
   - Sube a SharePoint/OneDrive (o directamente al apartado *Conocimiento* del Agente) los archivos `01_PLANTILLA_UNIVERSAL_MODULAR_CONFLUENCE.md`, `02_CATALOGO_ESTADOS_UX_Y_PATRONES_ASCII.md` y `03_CHECKLIST_REDTEAM_BANCA_TIER1.md`.
   - **Activa los conectores del Grafo M365:** Correos, Reuniones/Transcripciones de Teams, Chats de Teams y Archivos de OneDrive/SharePoint (y **desactiva** la búsqueda web pública si trabajas con iniciativas confidenciales internas).
5. **Starter Prompts (Prompts de inicio rápido):** Configura los 6 inicios extendidos de la Sección 4 (incluyen bloque `[PEGA AQUÍ TU CONTEXTO / NOTAS]`).

---

## 4. Starter Prompts Recomendados (Preparados para Pegar Contexto)

| Título del Botón en Copilot | Texto del Starter Prompt (Con Estructura + Bloque de Contexto) |
| :--- | :--- |
| **1. Auditoría Forense Pre-Refinement (Turno 1)** | *"Actúa como Principal PO en Banca Tier 1 y ejecuta el MODO A (Auditoría Forense Pre-Refinement). Cruza el contexto que te pego abajo con mi Grafo M365 (reuniones Teams, chats, correos y PPTs) aplicando prioridad cronológica estricta (lo más reciente pisa a PPTs previos). NO redactes Confluence aún; entrega en 5 bloques telegráficos: 1) Decisiones Firmes cronológicas (Antes -> Ahora), 2) Descartes Out of Scope + motivo, 3) Restricciones Técnicas/Plataforma (Web, App iOS/Android, Shell, Batch), 4) Riesgos SCA/PII/Custodia/AI Act y 5) Contradicciones y bloqueos `> ⚠️ [PENDIENTE DEFINIR CON <Nombre/Área>]` con impacto en Sprint.\n\n=== CONTEXTO DEL PROYECTO ===\n- Iniciativa / Código: [Nombre del Proyecto]\n- Notas, transcripciones o referencias /archivo: [Pega aquí tus notas, actas, hilos o deja solo el nombre si quieres buscar únicamente en el Grafo]"* |
| **2. Generar Confluence Completo (Turno 2)** | *"Ejecuta el MODO B (Generador Maestro de Confluence) aplicando el Enrutador Dinámico de Arquetipos sobre el contexto validado y mi Grafo M365. Empieza directo en `# [<CODIGO>] <Título>` sin introducciones, CERO HTML (solo Markdown nativo, semáforos Unicode, bloques ASCII y Mermaid Draw.io) y CERO adjetivos vacíos anti-IA. Incluye SIEMPRE el Núcleo Universal (Gobernanza, Scope/Decision Log, Reglas RN-XX, Diagrama Mermaid, Criterios de Aceptación adaptativos y bloque consolidado de [PENDIENTE]) y activa SOLO los módulos que apliquen (A: Figma/5 Estados Invisibles, B: Shell Bridge SH-XX + 409, C: Transaccional/SCA PSD2/Lotes 207/Audit Trail, D: Chatbot RAG/DLP PII/EU AI Act, E: APIs/Batch 503/Kill Switch).\n\n=== CONTEXTO DEL PROYECTO ===\n- Iniciativa y Canales: [Nombre, Web/App/Shell]\n- Decisiones validadas / Figma / Notas: [Pega aquí las correcciones del Turno 1, enlaces Figma y restricciones]"* |
| **3. Puente UX sobre Figma (5 Estados Invisibles)** | *"Actúa como Staff UX Systems Architect para Banca Multicanal. A partir del contexto pegado y tu conocimiento `02_CATALOGO_ESTADOS_UX_Y_PATRONES_ASCII`, documenta exclusivamente la capa funcional invisible que Figma NO muestra (prohibido describir colores o posiciones obvias). Entrega: 1) Tabla de mapeo de datos API, formateo ES y truncado diferencial (1 línea `...` en App 375px vs. 2 líneas + Tooltip en Web), 2) Matriz completa de los 5 Estados Invisibles (Vacío + CTA, Carga >400ms/skeleton/anti-doble clic, Límites/Overflow, Error/Timeout 5xx sin pérdida de datos, Permisos ocultar vs. disabled) con microcopy exacto, 3) Wireframes ASCII únicamente para modales de error no cubiertos en Figma y 4) Gherkin QA.\n\n=== CONTEXTO DEL PROYECTO ===\n- Proyecto y Frames Figma: [Nombre y enlaces/pantallas]\n- Campos, botones, límites y permisos visibles: [Pega aquí el detalle de tus pantallas]"* |
| **4. Contratos Shell Bridge, APIs y Kill Switch** | *"Ejecuta la especificación técnica de Integración en Shell (Módulo B) y Resiliencia Core/APIs (Módulo E) con rigor de Principal Architect. Entrega sin HTML: 1) Responsabilidades Shell vs. Módulo Embebido, 2) Esquema ASCII `[Shell] <===> [Bridge] <===> [Módulo] <===> [BFF]`, 3) Tabla de Contrato `SH-01` a `SH-06` (`context_init`, `silent_refresh` tras 401 sin perder formulario, `badge_sync` <300ms, `intercept_back` con `UINavigationController` swipe back iOS y botón atrás Android, descarga PDF nativa, retorno de segundo plano), 4) Concurrencia multicanal `HTTP 409`, 5) Ventanas Batch `503 CORE_MAINTENANCE` y Kill Switch (`ff_*`) y 6) Sequence Diagram `mermaid`.\n\n=== CONTEXTO DEL PROYECTO ===\n- Proyecto y Versiones Shell Web/iOS/Android: [Escribe aquí]\n- Flujo, endpoints y restricciones conocidas: [Pega aquí notas de Arquitectura/Mobile]"* |
| **5. Auditoría Red Team + Delta Update** | *"Actúa como Comité Red Team (Principal Architect + Riesgos/Fraude/DPO + QA Lead) en MODO C. Audita el borrador de Confluence adjunto contra los 7 vectores críticos Banca Tier 1 (corte 4G tras confirmar/Idempotency-Key, ventanas batch 503, race conditions y HTTP 409, fugas PII en URLs/analítica/LLM, deuda WebView iOS swipe back y visor PDF, errores silenciosos que borran datos, custodia legal SHA-256 y Kill Switch). Devuelve dictamen, tabla de hallazgos con el texto Markdown exacto listo para pegar y, si adjunto nueva acta/reunión, el Delta de Cambios en 3 bloques sin reescribir el documento entero.\n\n=== CONTEXTO DEL PROYECTO ===\n- Borrador Confluence actual: [Pega aquí el Confluence]\n- Nueva reunión / hilo (opcional para Delta): [Pega aquí novedades o deja vacío]"* |
| **6. Anexos Tier 1 + Desglose Jira (Vertical Slicing)** | *"A partir de la especificación validada que te adjunto, genera el Paquete Completo de Cierre Técnico y Entrega Ágil sin HTML: BLOQUE I) 3 Anexos Operativos: A) Plan de Analítica Digital con regla estricta Anti-PII (sin DNI, IBAN, texto libre ni userId en claro), B) Matriz de Audit Trail WORM y Logs N2, C) Diccionario de claves `i18n` con literales ES y límite máximo de caracteres para móvil `375px`; BLOQUE II) Desglose a Historias de Usuario Jira aplicando Vertical Slicing (sin separar artificialmente Front/Back salvo bloqueo de infraestructura), con Valor, Dependencias DoR, Criterios de Aceptación (1 feliz + 1 error + 1 analítica/audit), Explicit Scope Cut y secuenciación de Sprints bajo Feature Flag.\n\n=== CONTEXTO DEL PROYECTO ===\n- Especificación validada y parámetros de Sprint/Analítica: [Pega aquí el Confluence cerrado y datos del equipo]"* |
