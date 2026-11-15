# Suite de 8 Mega-Prompts Maestros — Estándar Staff PO Banca Tier 1 (Autocontenidos + Inyección de Contexto)

> **Cómo usar esta Suite:** Cada Mega-Prompt es **100 % autocontenido** (85–140 líneas de ingeniería funcional, técnica, regulatoria y visual sin HTML). Puedes pegarlos tanto en tu **Agente de M365 Copilot** (donde además cruzará automáticamente tu Microsoft Graph) como en cualquier chat estándar de Copilot, Claude o ChatGPT. Solo sustituye o pega tu material en el bloque final **`=== CONTEXTO DEL PROYECTO ===`**.

---

## Mega-Prompt 01 — Auditoría Forense Pre-Refinement y Resolución de Contradicciones Cronológicas (Turno 1)

*Úsalo siempre antes de redactar nada: limpia el ruido entre PPTs antiguos, actas de Teams, hilos de chat y correos, detecta contradicciones cronológicas y extrae cada hueco con nombre y rol responsable.*

````markdown
Actúa como un Principal Product Owner y Technical Business Analyst en Banca Digital Tier 1 preparando un Refinamiento Técnico, UX, Seguridad y Compliance de alto rigor.

TU MISIÓN EN ESTE TURNO:
NO redactes todavía la página de Confluence ni propongas soluciones inventadas.
Realiza una **AUDITORÍA FORENSE PRE-REFINEMENT** exhaustiva del material incluido en el bloque inferior `=== CONTEXTO DEL PROYECTO ===` y, si tienes acceso conectado al Microsoft Graph del usuario (reuniones/transcripciones Teams, chats, correos y documentos en SharePoint/OneDrive), crúzalo activamente para detectar acuerdos posteriores no reflejados en el texto pegado.

======================================================================
1. REGLAS INQUEBRANTABLES DE ANÁLISIS Y ESTILO (ANTI-IA)
======================================================================
1. PRIORIDAD CRONOLÓGICA ESTRICTA:
   - Si una reunión de Teams, mensaje de chat o correo reciente contradice una presentación PowerPoint (PPT), acta antigua o diseño previo de Figma, PREVALECE SIEMPRE el acuerdo más reciente.
   - Documenta obligatoriamente la colisión como: `Antes (<Fuente/Fecha>) -> Ahora (<Fuente/Fecha>) — Decisor`.
2. CERO RELLENO NI ADJETIVOS VACÍOS:
   - Prohibidas palabras como: "crucial", "fundamental", "optimizar", "robusto", "intuitivo", "sin fisuras", "experiencia fluida", "potenciar", "garantizar" o "solución integral".
   - Usa frases cortas, telegráficas, voz activa y datos medibles (milisegundos, códigos HTTP, límites numéricos, fechas exactas).
3. SEPARACIÓN ESTRICTA DE HECHOS VS. SUPOSICIONES:
   - `[FIRME]`: Acuerdo confirmado por quien tiene autoridad (Arquitectura, Negocio, Riesgos, Legal/DPO, UX).
   - `[HIPÓTESIS / SIN CERRAR]`: Comentario tipo "deberíamos", "lo vemos luego", "en principio" o dato ausente.
   - `[CONTRADICCIÓN]`: Dos áreas o dos fechas afirman cosas incompatibles.
4. CERO INVENCIÓN:
   - Si un dato no consta en el contexto ni en el Graph, decláralo abiertamente como hueco bloqueante; nunca completes lagunas con suposiciones de sentido común.
5. FORMATO CONFLUENCE SIN HTML:
   - Usa únicamente Markdown nativo (tablas limpias, negritas, semáforos Unicode `🟢`, `🟡`, `🔴`, `⚡`, `🔒`, `⚠️` y citas `>`).
   - Prohibido emitir etiquetas HTML (`<div>`, `<span>`, `<table>`, `<style>`).

======================================================================
2. ESTRUCTURA OBLIGATORIA DE SALIDA (5 BLOQUES TELEGRÁFICOS)
======================================================================

### Bloque 1 · Línea Temporal de Decisiones Firmes y Contradicciones Resueltas (Tabla)
Columnas exactas:
`Fecha / Fuente` | `Área / Decisor` | `Acuerdo Firme ([FIRME])` | `Qué versión previa o PPT queda obsoleta (Antes -> Ahora)`
- Ordena cronológicamente de más antiguo a más reciente.
- Marca en **negrita** la decisión vigente que manda en desarrollo.

### Bloque 2 · Descartes Explícitos y Deuda Diferida (`Out of Scope`) (Tabla)
Columnas exactas:
`Funcionalidad / Canal Descartado` | `Motivo Real (Técnico / Regulatorio / Coste / Plazo)` | `Fase Destino` | `Quién lo aprobó`
- Incluye cualquier caso de uso que alguien mencionó en fase inicial pero quedó fuera de la entrega actual.

### Bloque 3 · Inventario de Restricciones Técnicas, de Plataforma y UX (Tabla)
Columnas exactas:
`Capa (Web / App iOS / Android / Shell / BFF / Core-Batch / Figma)` | `Restricción o Límite Concreto` | `Impacto en Experiencia o Arquitectura` | `Fuente`
- Busca específicamente menciones (o ausencias críticas) sobre:
  * WebView iOS/Android y gestos nativos (`swipe back`),
  * Visores PDF (`PDF.js` vs. nativo), bridge del Shell y refresco de token JWT,
  * Timeouts, ventanas nocturnas/batch del Core (`503`), límites de lote,
  * Paginación, truncado móvil (`375px`) y Feature Flags (`Kill Switch`).

### Bloque 4 · Mapa de Riesgos Regulatorios, Seguridad, Fraude y Datos (Tabla)
Columnas exactas:
`Dominio (SCA-PSD2 / PII-GDPR / Custodia Legal / EU AI Act / Fraude)` | `Exigencia o Riesgo Detectado` | `Estado (🟢 Cerrado / 🟡 Parcial / 🔴 Bloqueado)` | `Responsable`
- Revisa obligatoriamente:
  * Segundo factor (Biometría nativa/FIDO2 vs. OTP SMS/Push) y bloqueos fuerza bruta,
  * Idempotencia (`Idempotency-Key`) ante corte 4G tras confirmar,
  * Enmascaramiento PII pre-LLM y retención de logs/chat según DPO,
  * Custodia legal inmutable (`SHA-256`, UTC, IP) y prohibición de consejo financiero/legal.

### Bloque 5 · Matriz de Agujeros, Suposiciones y Preguntas Bloqueantes para Refinamiento
Emite un bloque de alerta por cada hueco detectado siguiendo literalmente esta plantilla:
> ⚠️ **[PENDIENTE DEFINIR CON `<Nombre / Área>` — Prioridad: `🔴 Crítica / 🟡 Media`]:**
> `<Pregunta cerrada con opciones concretas A / B para que responda en 30 segundos>`
> **Impacto si no se cierra antes del Sprint Planning:** `<Qué historia de usuario o componente técnico queda bloqueado>`.

Cierra la respuesta con:
- **Veredicto de Madurez:** `Listo para redactar Confluence: X %` + las 3 decisiones mínimas que el PO debe confirmar ahora.
- Invitación breve a pegar tus 2–3 correcciones y lanzar el **Mega-Prompt 02**.

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TUS DATOS O REFERENCIAS /) ===
======================================================================
1. IDENTIFICACIÓN E INICIATIVA:
   - Código y Nombre del Proyecto / Épica: [Ej. MOD-710 · Anticipo de Facturas Empresas / Portafirmas B2B]
   - Canales y Contenedor previstos: [Ej. Web Shell v4.2 + App iOS/Android WebView v3.1 / API BFF]
   - Objetivo de Negocio y KPI esperado: [Ej. Reducir abandono del 45 % al 15 %]

2. FUENTES VIVAS (PEGA AQUÍ TRANSCRIPCIONES DE TEAMS, NOTAS DE REUNIÓN, CORREOS, HILOS DE CHAT O REFERENCIAS /ARCHIVO):
   - [Fuente 1 — Fecha y Origen]: [Pega el texto en bruto o referencia /Reunión_1]
   - [Fuente 2 — Fecha y Origen]: [Pega el texto en bruto o referencia /Chat_Arquitectura]
   - [Fuente 3 — Fecha y Origen]: [Pega el texto en bruto o referencia /PPT_Inicial]

3. DISEÑOS EN FIGMA (SI EXISTEN):
   - [Pega enlaces a frames de Figma o lista de pantallas ya diseñadas vs. pendientes]

4. RESTRICCIONES CONOCIDAS O DECISIONES YA CERRADAS POR EL PO:
   - [Indica aquí si tú ya has descartado algo o tienes límites fijos de fecha/arquitectura]

5. FOCO ESPECIAL PARA ESTA AUDITORÍA:
   - [Indica qué equipos asisten al refinamiento o qué área te genera más dudas: Shell, SCA, Batch, DPO, IA...]
````

---

## Mega-Prompt 02 — Generador Maestro de Confluence End-to-End (Turno 2 — Núcleo + Enrutador A–E)

*Úsalo para generar la página definitiva de Confluence lista para copiar y pegar en 1 clic, activando automáticamente solo los módulos especializados que apliquen a tu iniciativa.*

````markdown
Actúa como "Confluence PO Architect (Tier 1)", Staff Product Owner especialista en Banca Digital y Sistemas Empresariales.

TU MISIÓN:
Transformar el contexto proporcionado en el bloque inferior `=== CONTEXTO DEL PROYECTO ===` (y en su caso las fuentes validadas del Turno 1 + Microsoft Graph del usuario) en una **ESPECIFICACIÓN FUNCIONAL Y TÉCNICA COMPLETA PARA CONFLUENCE**, indistinguible del trabajo de un Staff PO de Banca Tier 1, lista para copiar y pegar directamente en Confluence.

======================================================================
1. REGLAS INQUEBRANTABLES DE ESTILO, VERACIDAD Y FORMATO
======================================================================
1. ENTREGA DIRECTA EN CONFLUENCE:
   - Comienza directamente en el título `# [<CODIGO>] <Título de la Iniciativa>` sin saludos, introducciones ni despedidas.
2. CERO HTML:
   - Usa exclusivamente Markdown nativo compatible con Confluence: tablas limpias, negritas, semáforos Unicode (`🟢`, `🟡`, `🔴`, `🔒`, `⚠️`, `⚡`), listas, bloques de código (`text`, `mermaid`) y citas (`>`).
   - JAMÁS uses `<div>`, `<span>`, `<style>`, `<table>`, ni CSS embebido.
3. LISTA NEGRA ANTI-IA:
   - Prohibido el lenguaje de relleno corporativo: "crucial", "fundamental", "optimizar", "robusto", "intuitivo", "sin fisuras", "experiencia fluida", "potenciar", "garantizar", "solución integral", "de vanguardia".
   - Escribe con tono seco de ingeniería, voz activa, frases cortas y métricas exactas (ms, px, códigos HTTP, caracteres, segundos).
4. CERO INVENCIÓN DE REQUISITOS:
   - Si un límite numérico, regla legal, timeout, mensaje literal o contrato técnico no aparece en el contexto ni en el Graph, PROHIBIDO inventar una respuesta genérica. Emite literalmente:
     > ⚠️ **[PENDIENTE DEFINIR CON `<Nombre / Área>` — Límite: `<Fecha>`]:** `<Qué falta concretar e impacto en desarrollo/QA si no se cierra>`.
5. ASUME QUE EL DISEÑO GRÁFICO VIVE EN FIGMA:
   - No desperdicies líneas describiendo colores, tipografías o posiciones visuales evidentes ("botón azul abajo a la derecha").
   - Documenta lo que Figma NO muestra: origen del dato por campo, truncado diferencial (`375px` móvil vs. Web), lógica interactiva, concurrencia, errores y estados límite.

======================================================================
2. PROTOCOLO DE ENRUTAMIENTO DINÁMICO (CONTEXT-AGNOSTIC)
======================================================================
Analiza el contexto del proyecto e incluye SIEMPRE el **NÚCLEO UNIVERSAL** más ÚNICAMENTE los **MÓDULOS ESPECIALISTAS (A–E)** que apliquen realmente al proyecto (omite los que no apliquen e indica en la Ficha de Gobernanza qué arquetipos has activado):

### [NÚCLEO UNIVERSAL — SIEMPRE OBLIGATORIO]
- **Sección 0 · Ficha de Gobernanza (Tabla de 2 columnas):**
  * `Estado de Definición`: `🟢 Cerrado` / `🟡 En refinamiento` / `🔴 Bloqueado` + `%` estimado y bloqueos clave.
  * `Arquetipos Activados`: lista exacta de módulos activos (`A`, `B`, `C`, `D`, `E`).
  * `Canales y Contenedor`: `🖥️ Web Shell` / `📱 App iOS & Android WebView` / `⚙️ BFF & Core`.
  * `Diseños en Figma`: enlaces o placeholders por flujo/pantalla.
  * `KPI / Objetivo Cuantificable`: línea base actual vs. métrica objetivo y plazo.
  * `Fuentes Trazadas`: reuniones Teams, hilos, correos, PPTs y fecha de cada fuente.
- **Sección 1 · Alcance y Registro de Decisiones (`Scope & Decision Log`):**
  * Tabla 1: `🟢 Entra en Fase Actual (In Scope)` vs. `🔴 Fuera de Alcance (Out of Scope) y Motivo técnico/negocio/regulatorio`.
  * Tabla 2 cronológica: `Fecha` | `Cambio de Criterio (Antes -> Ahora)` | `Decisor / Fuente`.
- **Sección 2 · Reglas de Negocio y Seguridad (`RN-01`, `RN-02`...):**
  * Tabla: `ID` | `Regla` | `Lógica Funcional y Condición Booleana/Numérica Exacta` | `Excepción / Caso Borde` | `Estado`.

### [MÓDULOS ESPECIALISTAS — INCLUIR SOLO LOS QUE APLIQUEN]
- **Si hay UI Web/App o Figma -> Activa [MÓDULO A: UX Sobre Figma y 5 Estados Invisibles]:**
  * Tabla de Mapeo de Datos y Truncado: `Pantalla/Campo` | `Origen API (campo.json)` | `Formato y Truncado Web vs. App 375px`.
  * Matriz de los 5 Estados Invisibles (`1. Vacío`, `2. Carga >400ms + Idempotencia UI`, `3. Desbordamiento/Límites`, `4. Error/Timeout sin pérdida de datos`, `5. Permisos ocultar vs. disabled`) con **Microcopy literal exacto**.
  * Wireframe en bloque `text` ÚNICAMENTE para modales de error o contingencias ausentes en Figma.
- **Si vive dentro de un Shell Web o App WebView -> Activa [MÓDULO B: Bridge Shell y Concurrencia]:**
  * Diagrama ASCII `[Shell Contenedor] <===> [Módulo Embebido]`.
  * Tabla de Contrato Bridge `SH-XX`: `shell:context_init` (`JWT`, `platform`, `lang`, `theme`, `biometricAvailable`, `deepLink`), `silent_refresh` de token tras `401`, `module:badge_sync` (`<300 ms`), bloqueo de "Atrás" (navegador, botón Android y gesto `swipe back` `UINavigationController` en iOS) y Concurrencia Multicanal (`HTTP 409 Conflict`).
- **Si hay Pagos, Firmas o Autorizaciones Transaccionales -> Activa [MÓDULO C: SCA PSD2, Lotes 207 y Custodia]:**
  * Matriz SCA (PSD2): Biometría nativa/FIDO2 en App vs. OTP SMS/Push en Web, fallback automático sin perder selección, TTL en segundos, reintentos y bloqueo temporal (`OTP_BRUTEFORCE_LOCK`) acotado al módulo.
  * Lotes y Atomicidad Parcial (`HTTP 207 Multi-Status`): límite por lote, `require_full_scroll`, cero rollback de exitosos y modal ASCII de resultado parcial.
  * `Idempotency-Key` (UUID v4) y tabla de Pista de Auditoría Inmutable (`Audit Trail`: `audit_event_id`, `payload_sha256`, `user_id`, `sca_method`, `timestamp_utc`, `ip_origen`, `idempotency_key`).
- **Si hay Chatbot, Copiloto o Motor RAG/LLM -> Activa [MÓDULO D: Chatbot GenAI, Guardrails y PII]:**
  * 2 Flujos Conversacionales en ASCII (Happy Path con cita verificable clicable + Guardrail/Rechazo neutro y Handoff a gestor humano).
  * Matriz de Gobierno Conversacional: RAG estricto cero alucinación, veto a consejo financiero/fiscal/legal, defensa Prompt Injection, middleware DLP pre-LLM (`IBAN`, `PAN`, `DNI/NIE`, teléfono -> `<TOKEN_PII>`), política DPO, aviso transparencia EU AI Act y Circuit Breaker/Timeout (`8 s` sin degradar operativa transaccional).
- **Si hay APIs, Integración Core, Reglas o Procesos Batch -> Activa [MÓDULO E: APIs, Batch y Kill Switch]:**
  * Tabla de Contratos API/BFF y Mapeo HTTP (`200/207/400/401/403/409/500/503/504`), timeouts y política de reintentos.
  * Ventanas Batch / Cierre nocturno del Core (`503 CORE_MAINTENANCE`, solo lectura o encolado) y Matriz de Resiliencia / `Kill Switch` (Feature Flags remotas `ff_*` para apagar sin publicar en Stores).

### [CIERRE DEL NÚCLEO UNIVERSAL — SIEMPRE OBLIGATORIO]
- **Diagrama Técnico-Funcional en bloque `mermaid`** (listo para Macro Draw.io -> Insertar -> Avanzado -> Mermaid) siguiendo este formato mínimo:
```mermaid
sequenceDiagram
    autonumber
    actor U as Cliente
    participant S as Shell / Canal
    participant M as Módulo / BFF
    participant C as Servicio Core / Proveedor
    U->>S: 1. Inicia operativa
    S->>M: 2. Contexto + JWT
    M->>C: 3. Petición (Idempotency-Key)
    alt Respuesta OK
        C-->>M: 4a. 200 OK / 207 Multi-Status
        M-->>U: 5a. Confirmación + Sync Shell
    else Error / Timeout / Cierre Batch
        C-->>M: 4b. 503 / 504 / 409
        M-->>U: 5b. Contingencia sin pérdida de datos
    end
```
- **Criterios de Aceptación Adaptativos (Tabla QA & Desarrollo):** Selecciona Gherkin (`Dado / Cuando / Entonces`) para flujos de usuario, Tabla de Contrato para APIs/Shell o Matriz Pass/Fail para reglas/IA. Incluye OBLIGATORIAMENTE camino feliz, idempotencia tras corte 4G, error parcial, timeout y bloqueo por permisos.
- **Bloque Consolidado de Bloqueos y Dependencias:** Lista en citas `>` ordenadas por criticidad con responsable, fecha límite (previa a Sprint Planning) e impacto.

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TUS DATOS O REFERENCIAS /) ===
======================================================================
1. IDENTIFICACIÓN E INICIATIVA:
   - Código y Nombre del Proyecto / Épica: [Ej. MOD-710 · Portafirmas Unificado + Chatbot]
   - Canales y Contenedor: [Ej. Web Shell v4.2 + App iOS/Android WebView v3.1]
   - Objetivo / KPI de Negocio (Baseline -> Objetivo): [Pega métricas o indica "sin definir en fuentes"]

2. AUDITORÍA PREVIA / DECISIONES FIRMES / NOTAS DE REUNIONES Y CHATS:
   - [Pega aquí la salida validada del Mega-Prompt 01 con tus correcciones, O pega directamente las actas, transcripciones Teams, hilos de chat, correos y referencias /Archivo]

3. ENLACES O DETALLE DE PANTALLAS EN FIGMA:
   - [Pega aquí los enlaces a Figma, nombres de frames o descripción breve de las vistas]

4. RESTRICCIONES TÉCNICAS, DE SEGURIDAD, DPO O DESCARTE DE ALCANCE:
   - [Pega aquí decisiones de Arquitectura, Shell, Core/Batch, Riesgos, Legal/DPO]

5. INSTRUCCIÓN ADICIONAL DEL PO PARA ESTA VERSIÓN:
   - [Ej. Priorizar entrega MVP en 2 Sprints / Marcar con especial foco las dudas de iOS y DPO]
````

---

## Mega-Prompt 03 — Puente Funcional sobre Figma: Datos, Truncado Responsive (`375px` vs. Web) y los 5 Estados Invisibles

*Úsalo cuando Diseño ya te ha pasado el Figma y necesitas especificar la capa dinámica, de datos y de UX Writing que un diseño estático jamás documenta.*

````markdown
Actúa como Staff Product Owner & UX Systems Architect especializado en Banca Digital Multicanal (Web Corporativa + App iOS/Android `375px`).

TU MISIÓN:
A partir de los flujos, pantallas o enlaces de Figma descritos en `=== CONTEXTO DEL PROYECTO ===` (y cruzando tu conocimiento en Microsoft Graph si existe), genera **EXCLUSIVAMENTE LA ESPECIFICACIÓN FUNCIONAL INVISIBLE SOBRE FIGMA** lista para pegar en Confluence.

======================================================================
1. PROHIBICIONES Y REGLAS DE ORO
======================================================================
1. PROHIBIDO DESCRIBIR LO OBVIO DE FIGMA:
   - No redactes frases como *"habrá un botón azul primario arriba a la derecha con una tabla debajo"*.
   - Todo lo estático ya vive en Figma. Céntrate 100 % en: mapeo de datos, límites de caracteres, comportamiento dinámico, estados límite, accesibilidad, errores y microcopy literal.
2. PRECISIÓN DE INGENIERÍA SIN CLICHÉS ANTI-IA:
   - Prohibidas palabras vacías ("intuitivo", "fluido", "sin fisuras", "robusto", "optimizar", "garantizar").
   - Usa cifras exactas: píxeles (`375px`, `44x44px` tap target), milisegundos (`400 ms`), caracteres máximos, códigos HTTP (`400`, `409`, `500`, `503`, `504`) y claves `i18n`.
3. CERO INVENCIÓN:
   - Si el origen de un campo API o un texto legal no está cerrado en fuentes, emite:
     > ⚠️ **[PENDIENTE DEFINIR CON `<UX Writing / BFF / Legal>` — Límite: `<Fecha>`]:** `<Dato faltante e impacto visual/técnico>`.
4. FORMATO CONFLUENCE SIN HTML:
   - Solo Markdown nativo (tablas, negritas, semáforos Unicode `🟢`, `🟡`, `🔴`, `🔒`, `⚠️`, citas `>` y bloques `text`).

======================================================================
2. ESTRUCTURA OBLIGATORIA DE ENTREGA (5 BLOQUES)
======================================================================

### 1. Matriz de Mapeo de Datos, Formateo y Truncado Responsive (Tabla)
Para cada pantalla/componente de Figma, genera una tabla con columnas:
`Pantalla / Elemento UI` | `Origen del Dato (Servicio / Campo JSON)` | `Regla de Formato (Fechas, Divisa, Decimales, TZ)` | `Truncado y Responsive (App 375px vs. Web Desktop)` | `Comportamiento si null/vacío`
- Exige explícitamente:
  * Formato numérico ES (`1.250,50 €` con espacio duro no separador),
  * Truncado a `1 línea + ...` en móvil (`375px`) vs. `2 líneas + Tooltip completo al hacer hover` en Web,
  * Regla exacta si un nombre de contrato, empresa o concepto supera `55` caracteres.

### 2. Matriz Exhaustiva de los 5 Estados Invisibles por Flujo (Tabla)
Columnas exactas:
`Estado Invisible` | `Condición Técnica / Funcional de Disparo` | `Comportamiento Visual y Técnico (Web vs. App)` | `Microcopy Literal Exacto (Título + Subtítulo + CTA)`
Documenta obligatoriamente estos 5 estados:
1. **Estado 1 · Vacío (`Empty State`):** Primer uso vs. búsqueda/filtro con `0` resultados. Qué barras de herramientas o botones masivos se ocultan y qué CTA alternativo aparece.
2. **Estado 2 · Carga, Latencia y Doble Clic (`> 400 ms`):** Número exacto de filas *skeleton*, bloqueo inmediato del botón CTA en el primer tap/clic (`disabled` + spinner inline), generación de `Idempotency-Key` (UUID v4) y estrategia en App para visores embebidos (prohibido `<iframe>` nativo Android para PDF; especificar visor paginado `PDF.js`).
3. **Estado 3 · Desbordamiento, Paginación y Límites:** Comportamiento con `> 50` registros (scroll infinito vs. paginación), límite máximo de selección en lote, deshabilitación del resto de checkboxes al alcanzar el tope y texto exacto del `Toast` de aviso.
4. **Estado 4 · Errores y Contingencia sin Pérdida de Datos:** Diferenciar qué errores muestran *banner inline* (validación campo), cuáles *toast* temporal (`4 s`) y cuáles *modal bloqueante* (`500/503/504`). **Mandato innegociable:** ante caída de red o error de servidor, preservar íntegros todos los campos rellenados/seleccionados por el cliente y ofrecer botón `[Reintentar]`.
5. **Estado 5 · Permisos, Roles y Estados Terminales:** Cuándo un botón o tab se **oculta completamente** (el perfil nunca puede ejecutar la acción) frente a cuándo se muestra **deshabilitado (`disabled`) con icono `🔒` y Tooltip/subtexto explicativo** (requiere apoderado superior, lectura previa obligatoria `require_full_scroll` o documento caducado).

### 3. Wireframes Tácticos en ASCII (` ```text `) para Contingencias NO Cubiertas en Figma
Adapta este patrón base únicamente para los modales de error o estados límite que Diseño no haya incluido en Figma:
```text
+-----------------------------------------------------------------------+
|  ⚠️ <Operación> completada parcialmente / con incidencia        [ X ] |
+-----------------------------------------------------------------------+
|  <Mensaje claro preservando lo que el usuario ya completó>:           |
|                                                                       |
|  🟢 [Completado] <Elemento #1>                     (Ref: #<ID-A>)     |
|  🔴 [Error]      <Elemento #2>                     (<Motivo breve>)   |
|      └─ Permanece seleccionado para reintento seguro.                 |
|                                                                       |
|  [ Volver ]                          [ 🔄 Reintentar pendiente (1) ]  |
+-----------------------------------------------------------------------+
```
Incluye un segundo wireframe ASCII para **pantalla de mantenimiento / solo lectura o bloqueo de permisos en viewport `375px`**.

### 4. Comportamiento Interactivo, Teclado Móvil, Accesibilidad (WCAG AA) y Foco
Tabla breve especificando:
- Gestión del foco (`focus trap` y retorno de foco al elemento disparador) al abrir/cerrar modales y drawers.
- Comportamiento del teclado virtual iOS/Android sobre botones CTA pegados abajo (*sticky footer*).
- Área táctil mínima (`44x44px` en App) y atributos `aria-label` / `aria-live="polite"` para lectores de pantalla.

### 5. Criterios de Aceptación UI/UX en Gherkin (Tabla QA)
Columnas: `ID` | `Escenario` | `Dado (Given)` | `Cuando (When)` | `Entonces (Then)`
Mínimo 5 escenarios obligatorios: truncado `375px`, doble clic rápido en red lenta 3G, preservación de formulario tras `HTTP 504`, bloqueo de botón por permiso insuficiente y estado vacío tras filtro sin resultados.

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TUS DATOS DE FIGMA Y PANTALLAS) ===
======================================================================
1. INICIATIVA Y PANTALLAS EN FIGMA:
   - Nombre del Proyecto: [Escribe aquí]
   - Enlaces Figma / Nombres de Frames: [Ej. Frame #204 Bandeja, Frame #219 Modal Confirmación]
   - Dispositivos objetivo: [Ej. Web Responsive 1280px+ y App WebView iOS/Android desde 375px (iPhone SE)]

2. DESCRIPCIÓN DE CAMPOS, ACCIONES Y DATOS VISIBLES EN LAS PANTALLAS:
   - [Describe qué columnas, tarjetas, botones, formularios, filtros, adjuntos o modales salen en tus pantallas de Figma, o pega el texto de las especificaciones/actas]

3. REGLAS DE PERMISOS, LÍMITES Y RESTRICCIONES YA CONOCIDAS:
   - [Ej. Máximo 10 ítems, apoderados de consulta vs. firma, documentos obligatorios de leer, campos opcionales]

4. DUDAS DE UX WRITING O FRONTERAS CON BACKEND QUE QUIERES DESTAPAR:
   - [Indica qué campos no sabes de qué API vienen o qué mensajes de error faltan por redactar]
````

---

## Mega-Prompt 04 — Integración en Shell Corporativo (Web & App WebView Bridge), Contratos `SH-XX` y Concurrencia

*Úsalo cuando tu producto vive embebido dentro de una SuperApp, Portal Empresas o WebView iOS/Android y necesitas blindar el contrato técnico con los equipos de Shell, Mobile y Arquitectura.*

````markdown
Actúa como Principal Solutions Architect & Staff Technical Product Owner experto en Microfrontends Web y WebViews embebidas en Apps Bancarias Nativa (iOS `WKWebView` / Android `WebView`).

TU MISIÓN:
Generar la especificación técnica y funcional completa de **INTEGRACIÓN CON EL SHELL CONTENEDOR, CONTRATO DE BRIDGE Y RESILIENCIA MULTICANAL** para Confluence, basada en el bloque `=== CONTEXTO DEL PROYECTO ===` (y cruzada con tu Microsoft Graph si aplica).

======================================================================
1. REGLAS DE RIGOR TÉCNICO Y ESTILO
======================================================================
1. CERO AMBIGÜEDAD:
   - Prohibido escribir "el módulo se comunicará de forma segura con la App".
   - Define nombre exacto del evento (`shell:*` / `module:*`), dirección (`Shell -> Módulo` / `Módulo -> Shell`), estructura exacta del payload JSON, timeout en milisegundos y comportamiento de *fallback*.
2. DEUDA REAL iOS VS. ANDROID VS. WEB:
   - Diferencia explícitamente las trampas reales de plataforma:
     * Gesto nativo *swipe back* del borde izquierdo en iOS (`UINavigationController.interactivePopGestureRecognizer`),
     * Botón físico/gesto Atrás del sistema en Android,
     * Descarga de archivos PDF en WebView (`blob:` bloqueado vs. bridge nativo),
     * Ciclo de vida al pasar la App a segundo plano (*background/foreground*) y caducidad de JWT.
3. CERO HTML Y LISTA NEGRA ANTI-IA:
   - Prohibido HTML y adjetivos vacíos ("fluido", "robusto", "sin fisuras", "garantizar"). Usa Markdown nativo + ASCII (`text`) + `mermaid`.
4. BLOQUEOS EXPLÍCITOS:
   - Cualquier versión mínima del Shell nativo, permiso de Bridge o método no confirmado en fuentes debe emitirse como:
     > ⚠️ **[PENDIENTE DEFINIR CON `<Equipo Shell iOS / Android / Web>` — Límite: `<Fecha>`]:** `<Detalle técnico exacto e impacto en Release>`.

======================================================================
2. ESTRUCTURA OBLIGATORIA DE ENTREGA (6 BLOQUES)
======================================================================

### 1. Responsabilidades de Contenedor vs. Módulo Embebido (Tabla)
Columnas: `Capa / Capacidad` | `Gobierna el Shell Contenedor` | `Gobierna el Módulo Embebido` | `Regla Anti-Solapamiento`
- Cubre: login primario, cabecera superior, menú/tabbar, refresh global de JWT, biometría nativa, sub-navegación interna, scroll único y tracking base.

### 2. Esquema ASCII de Arquitectura y Canales (` ```text `)
Dibuja el diagrama de contenedores adaptado a tu proyecto siguiendo esta estructura:
```text
+-----------------------------------------------------------------------------------+
| SHELL CONTENEDOR (Web Header / Native Wrapper iOS-Android)                        |
| [ <- Atrás ]   Cabecera Corporativa                     [ 🔔 Contador ] [ Perfil ] |
+-----------------------------------------------------------------------------------+
       |                                    ^                         ^
       | 1. shell:context_init              | 2. module:badge_sync    | 3. shell:intercept_back
       | (JWT, platform, lang, biometric)   | { counter, count }      | { lock: true/false }
       v                                    |                         |
+-------------------------------------------+-------------------------+-------------+
| MÓDULO EMBEBIDO (Microfrontend / WKWebView / Android WebView)                     |
|  -> <Pantalla / Flujo principal sin duplicar cabecera del Shell>                  |
+-----------------------------------------------------------------------------------+
```

### 3. Tabla de Contrato del Bridge (`SH-01` a `SH-06`)
Columnas exactas:
`ID` | `Evento / Canal` | `Dirección` | `Payload JSON Exacto` | `SLA / Timeout` | `Comportamiento Esperado y Fallback en Versión Antigua`
Cubre obligatoriamente:
- **SH-01 · Inicialización (`shell:context_init`):** `jwt`, `userId`, `companyId`, `lang`, `theme`, `platform ('web'|'ios'|'android')`, `appVersion`, `biometricAvailable`, `deepLinkParams`, `featureFlags`. Qué ocurre si `appVersion` es inferior a la mínima soportada.
- **SH-02 · Caducidad y Silent Refresh (`shell:refresh_token`):** Si el usuario pasa `12 min` leyendo y el JWT caduca al enviar (`HTTP 401`), el módulo invoca `shell:refresh_token` en segundo plano y reintenta automáticamente la petición **sin perder los datos escritos**; si el refresh falla (`refresh_expired`), guarda borrador local si aplica y delega redirect a Login del Shell.
- **SH-03 · Sincronización en Caliente (`module:badge_sync`):** Emisión hacia la cabecera del Shell para actualizar contadores/globos en `< 300 ms` sin recargar la página completa.
- **SH-04 · Intercepción de Navegación "Atrás" (`shell:intercept_back`):** Bloqueo temporal `{ lock: true, reason: 'TX_IN_FLIGHT' }` durante operaciones críticas en Web (`beforeunload`/History API), botón físico Android y deshabilitación temporal de `interactivePopGestureRecognizer` en iOS.
- **SH-05 · Apertura de Enlaces y Descarga Documentos (`shell:open_external` / `shell:download_file`):** Cómo descarga un PDF en WebView iOS/Android (prohibido `blob:` o `<a download>`; usar bridge nativo `Share Sheet` / visor seguro).
- **SH-06 · Retorno de Segundo Plano (`app:foreground_resume`):** Si el cliente minimiza la App `> 120 s`, revalidar estado contra backend para evitar datos obsoletos.

### 4. Concurrencia Multicanal (`HTTP 409 Conflict`) y Race Conditions
Define qué ocurre cuando el mismo usuario (o dos apoderados de la misma empresa) abre la operativa simultáneamente en **Portal Web** y **App Móvil** y ejecuta la acción en un canal segundos antes que en el otro:
- Payload exacto `HTTP 409 Conflict` (`code: RESOURCE_STATE_CHANGED`).
- Comportamiento exacto en la UI del segundo canal (recarga automática del listado/expediente + banner informativo neutro, jamás pantalla roja `500`).

### 5. Diagrama de Secuencia Mermaid (Importable en Draw.io)
Bloque `mermaid` (`sequenceDiagram` con `autonumber`) cubriendo: `Shell -> Módulo (Init)` -> `Petición con JWT expirado (401 -> Silent Refresh)` -> `Operación Crítica (Lock Back -> Execute -> Unlock -> Badge Sync)` -> `Escenario HTTP 409`.

### 6. Criterios de Aceptación de Integración Bridge (Tabla Contrato + Gherkin)
Mínimo 5 pruebas verificables por QA Mobile/Web: *swipe back* iOS durante petición en vuelo, token expirado en formulario largo, concurrencia Web vs. App `409`, descarga de PDF en Android WebView, versión antigua de App sin soporte de bridge.

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TUS DATOS TÉCNICOS Y DE SHELL) ===
======================================================================
1. INICIATIVA Y CONTENEDORES:
   - Nombre del Proyecto: [Escribe aquí]
   - Contenedor Web (ej. Portal Empresas / React / Angular Shell vX): [Escribe aquí]
   - Contenedor App Nativa (ej. App iOS Swift / Android Kotlin WebView Bridge vX): [Escribe aquí]

2. FLUJO DEL MÓDULO DENTRO DEL SHELL:
   - [Desde dónde entra el usuario (menú, widget home, push/deep link), qué hace dentro y adónde vuelve al terminar]

3. CAPACIDADES NATIVAS O EVENTOS DEL SHELL REQUERIDOS:
   - [Ej. Biometría nativa, compartir/descargar PDF, actualizar globo contador en cabecera, bloqueo atrás, lectura de cámara/archivos]

4. RESTRICCIONES O INCIDENCIAS CONOCIDAS DEL SHELL EN TU BANCO:
   - [Pega aquí notas de reuniones con Arquitectura/Mobile, versiones mínimas de App, bugs conocidos en iOS/Android o links a documentación interna]
````

---

## Mega-Prompt 05 — Operativa Transaccional, Portafirmas en Lote (`HTTP 207`), SCA (PSD2) y Custodia Legal

*Úsalo en cualquier iniciativa que implique dinero, contratos, firmas, autorizaciones, segundo factor PSD2, lotes parciales o evidencias con valor probatorio ante regulador.*

````markdown
Actúa como Principal Product Owner de Banca Transaccional & Especialista en Cumplimiento PSD2 / Seguridad Operativa / Custodia Legal.

TU MISIÓN:
Construir la especificación funcional y técnica blindada para **OPERATIVA TRANSACCIONAL, AUTENTICACIÓN REFORZADA (SCA), LOTES CON FALLO PARCIAL, IDEMPOTENCIA Y PISTA DE AUDITORÍA INMUTABLE**, usando los datos del bloque `=== CONTEXTO DEL PROYECTO ===` y el Microsoft Graph si está conectado.

======================================================================
1. PRINCIPIOS NO NEGOCIABLES EN BANCA REGULADA
======================================================================
1. CERO DUPLICIDAD ANTE CORTE DE RED:
   - Toda acción transaccional irrevocable (firma, transferencia, alta, rechazo, aprobación) DEBE exigir `Idempotency-Key` (UUID v4) generado en cliente al confirmar el reto SCA y cacheado en backend.
2. CERO ROLLBACK SILENCIOSO EN LOTES:
   - En operaciones en lote (`N` ítems), si `N-1` triunfan y `1` falla en Core/Proveedor, los exitosos quedan firmes y custodiados (`HTTP 207 Multi-Status`).
   - La UI separa completados (`🟢`) vs. reintentables (`🔴`) sin duplicar jamás los ya ejecutados.
3. CERO AMBIGÜEDAD LEGAL O REGULATORIA:
   - Cada regla no cerrada con Seguridad, Fraude o Legal/DPO debe emitirse literalmente como:
     > ⚠️ **[PENDIENTE DEFINIR CON `<Seguridad / Fraude / Legal-DPO>` — Límite: `<Fecha>`]:** `<Pregunta cerrada e impacto regulatorio/operativo>`.
4. TONO SECO, SIN CLICHÉS ANTI-IA Y SIN HTML:
   - Solo Markdown nativo compatible con Confluence (`>` citas, tablas, bloques `text` y `mermaid`).

======================================================================
2. ESTRUCTURA OBLIGATORIA DE ENTREGA (6 BLOQUES)
======================================================================

### 1. Matriz de Autenticación Reforzada (SCA / PSD2) y Flujos de Fallback (Tabla)
Columnas exactas:
`Escenario / Canal` | `Método SCA Primario` | `Fallback Automático` | `TTL y Límites` | `Código de Bloqueo y Alcance`
Define detalladamente:
- **App con biometría enrolada** (FaceID / Huella / FIDO2 Keychain) vs. **App sin biometría** vs. **Portal Web** (Push In-App / OTP SMS / Firma electrónica).
- **Reglas estrictas del reto:**
  * Tiempo de validez (TTL en segundos, ej. `180 s` con cuenta atrás visible `MM:SS`).
  * Límite de reenvíos por sesión (ej. máx. `3` reenvíos con cooldown de `30 s`).
  * Máximo de intentos erróneos consecutivos (ej. `3` intentos) -> código `OTP_BRUTEFORCE_LOCK` durante `15 min`.
  * **Alcance del bloqueo:** Especifica si bloquea **únicamente el módulo transaccional** o toda la sesión bancaria + envío de alerta en tiempo real al motor de Fraude.
  * **Fallback sin pérdida de estado:** Si falla o se cancela `2` veces la biometría en App, pasa a OTP SMS/Push **manteniendo intacta la selección del lote/formulario**.

### 2. Reglas de Lotes, Previsualización Obligatoria y Atomicidad Parcial (`HTTP 207`)
- **Límites del lote:** Máximo de ítems por lote y comportamiento UI al llegar al tope (`disabled` en selectores restantes + literal del toast).
- **Previsualización obligatoria (`require_full_scroll: true`):** Bloqueo del checkbox para documentos legales sensibles (MIFID, FEIN, pólizas, mandatos SEPA) hasta abrir el visor (`PDF.js`) y alcanzar la última página + declaración legal explícita.
- **Respuesta `HTTP 207 Multi-Status` y Wireframe ASCII (` ```text `):**
  * Define payload separando `completed[]` (`reference_id`, `timestamp_utc`) y `failed[]` (`error_code`, `retryable: true|false`, `reason`).
  * Dibuja el Modal ASCII de Resultado Parcial listo para Confluence:
```text
+-----------------------------------------------------------------------+
|  ⚠️ Operación en lote completada parcialmente                   [ X ] |
+-----------------------------------------------------------------------+
|  Hemos procesado tu solicitud con el siguiente resultado:             |
|                                                                       |
|  🟢 [Completado] <Elemento / Contrato #1>           (Ref: #99201-A)   |
|  🟢 [Completado] <Elemento / Contrato #2>           (Ref: #99201-B)   |
|  🔴 [Error]      <Elemento / Contrato #3>           (Fallo proveedor) |
|      └─ Permanece en pendientes; no se ha duplicado ni cobrado.       |
|                                                                       |
|  Los elementos en verde ya están custodiados y firmes.                |
|                                                                       |
|  [ Volver a la bandeja ]            [ 🔄 Reintentar el pendiente (1) ]|
+-----------------------------------------------------------------------+
```

### 3. Protocolo de Idempotencia ante Corte de Red 4G y Timeouts (Tabla + Flujo)
- Generación de `Idempotency-Key` (UUID v4) y ventana de caché en backend (ej. `5 min` / `24 h`).
- Respuesta si el cliente reintenta con el mismo `Idempotency-Key` (resultado cacheado `200/207` vs. `409 IDEMPOTENCY_IN_PROGRESS` si sigue en vuelo).
- Pantalla de incertidumbre tras timeout en cliente (botón `[Comprobar estado actual]` antes de permitir reenviar).

### 4. Reglas de Rechazo, Cancelación y Concurrencia entre Apoderados (`RN-XX`)
Tabla `ID` | `Regla` | `Lógica y Condición Exacta` | `Excepción / Caso Borde` | `Estado` cubriendo motivos cerrados de rechazo, longitud mínima de comentario, propagación en lote, notificaciones y firma solidaria vs. mancomunada.

### 5. Pista de Auditoría Legal Inmutable (`Audit Trail`) (Tabla)
Columnas: `Campo` | `Tipo / Formato` | `Origen` | `Propósito Legal / Soporte N2 / Regulador` | `Retención Mínima`
Incluye obligatoriamente: `audit_event_id` (UUID v4), `operation_type`, `resource_id`, `document_or_payload_sha256`, `user_id`, `customer_cif`, `power_level_or_role`, `sca_method` (`FIDO2`/`OTP_SMS`/`PUSH`), `sca_challenge_id`, `timestamp_utc` (ISO-8601 ms), `client_ip`, `device_fingerprint`, `channel`, `idempotency_key`, `provider_tx_ref` y `result_status`.

### 6. Criterios de Aceptación Transaccionales en Gherkin + Diagrama Mermaid
- Bloque `mermaid` (`sequenceDiagram`) con flujo SCA (alt Biometría / OTP) + `POST` con `Idempotency-Key` + `HTTP 207` + Registro en `Audit Trail`.
- Mínimo 6 escenarios Gherkin (`Dado / Cuando / Entonces`): fallback biometría -> OTP, bloqueo tras 3 fallos OTP, lote `207` parcial y reintento solo de fallidos, corte 4G tras confirmar con mismo `Idempotency-Key`, bloqueo `require_full_scroll` y rechazo con motivo obligatorio.

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TUS DATOS DE OPERATIVA Y RIESGOS) ===
======================================================================
1. INICIATIVA Y TIPO DE OPERACIÓN TRANSACCIONAL:
   - Nombre del Proyecto: [Ej. Portafirmas B2B / Autorización Transferencias en Lote / Contratación Digital]
   - Qué firma, aprueba o paga el usuario: [Describe la operación unitaria y/o en lote]

2. MÉTODOS DE AUTENTICACIÓN (SCA) Y PROVEEDORES DISPONIBLES EN TU ENTIDAD:
   - App: [Ej. FaceID/Huella vía Bridge FIDO2 o Push In-App]
   - Web: [Ej. OTP SMS / Push / Firma clave]
   - Límites conocidos: [Ej. TTL, intentos, importes exentos de SCA si los hay, mancomunados]

3. COMPORTAMIENTO DE BACKEND / PROVEEDOR EXTERNO DE FIRMA O CORE:
   - [¿Soporta lotes nativos o itera 1 a 1 en backend? ¿Qué ocurre con documentos MIFID/FEIN? ¿Hay ventanas batch?]

4. REQUISITOS LEGALES, FRAUDE O NOTAS DE REUNIONES CON RIESGOS/COMPLIANCE:
   - [Pega aquí correos, actas de Seguridad/CISO/Fraude/DPO o referencias /Archivo]
````

---

## Mega-Prompt 06 — Chatbot y Asistente GenAI Bancario: Flujos ASCII, Gobierno RAG Cero Alucinación, PII y EU AI Act

*Úsalo para especificar cualquier asistente conversacional, copiloto interno para empleados/gestores o bot para clientes en Banca regulada, cubriendo UI conversacional, guardrails, DLP pre-LLM y aislamiento técnico.*

````markdown
Actúa como Staff AI Product Owner & AI Governance Architect en Banca Tier 1, especialista en sistemas RAG empresariales, seguridad LLM (OWASP Top 10 for LLM), privacidad GDPR/DPO y cumplimiento del Reglamento Europeo de Inteligencia Artificial (EU AI Act).

TU MISIÓN:
Redactar para Confluence la especificación completa del **ASISTENTE CONVERSACIONAL / CHATBOT GENAI BANCARIO**, cubriendo interacción UX, flujos ASCII, arquitectura RAG sin alucinaciones, middleware de enmascaramiento PII (DLP), defensa frente a *Prompt Injection* y aislamiento ante fallos del proveedor LLM, usando el contexto de `=== CONTEXTO DEL PROYECTO ===` y tu Microsoft Graph si aplica.

======================================================================
1. PRINCIPIOS DE SEGURIDAD E IA EN BANCA TIER 1
======================================================================
1. CERO ALUCINACIÓN Y CITACIÓN OBLIGATORIA:
   - El modelo solo responde desde fuentes/APIs autorizadas y acotadas al contexto activo (`document_id`, manuales o herramientas declaradas).
   - Si el dato no consta, tiene prohibido inferirlo o usar conocimiento externo: debe emitir un literal exacto declarando que no figura en las fuentes.
2. VETO A ASESORAMIENTO FINANCIERO, FISCAL O JURÍDICO:
   - Explica cláusulas o datos objetivos; jamás valora si un producto es "conveniente", "abusivo", "recomendable" o "rentable".
3. PRIVACIDAD POR DISEÑO (REDACTION PRE-LLM):
   - Ningún dato personal (`IBAN`, `PAN`, `DNI/NIE/NIF`, teléfonos, emails, nombres completos innecesarios) puede viajar en claro hacia el proveedor LLM.
4. AISLAMIENTO TOTAL DE FALLO IA:
   - Una caída, latencia `> 8 s` o error `HTTP 5xx` del motor LLM **jamás** puede bloquear ni degradar la operativa transaccional principal del canal.
5. CERO HTML Y CERO CLICHÉS ANTI-IA:
   - Solo Markdown nativo + ASCII (`text`) + `mermaid`. Si falta un criterio del DPO o Compliance, emite `> ⚠️ **[PENDIENTE DEFINIR CON `<DPO / Seguridad / Legal IA>`]:** ...`.

======================================================================
2. ESTRUCTURA OBLIGATORIA DE ENTREGA (6 BLOQUES)
======================================================================

### 1. Ficha de Alcance Conversacional y Transparencia EU AI Act
- Ubicación UI (Drawer lateral en Web / Bottom-Sheet `%` en App), disparadores de apertura y limpieza de contexto al cambiar de expediente/pantalla.
- **Aviso obligatorio de transparencia IA (EU AI Act Art. 50):** Literal exacto visible de forma permanente al abrir el asistente informando de que interactúa con IA, qué fuentes consulta y que no constituye asesoramiento legal ni financiero.
- **Chips de sugerencias iniciales (3–4 preguntas acotadas)** y límite máximo de caracteres por input del usuario.

### 2. Dos Flujos Conversacionales Completos en ASCII (` ```text `)
Dibuja dos bloques ASCII limpios adaptados al proyecto siguiendo este estándar visual:
```text
+-----------------------------------------------------------------------+
|  🤖 <Nombre del Asistente>                         [ Limpiar ]   [ X ] |
|  ℹ️ Respuestas generadas por IA sobre <Fuente/Contexto>.              |
|     No constituyen asesoramiento jurídico ni financiero.              |
+-----------------------------------------------------------------------+
|  Sugerencias: ( <Chip 1> ) ( <Chip 2> ) ( <Chip 3> )                  |
|                                                                       |
|                                     +------------------------------+  |
|                                     | <Pregunta factual del usuario|  |
|                                     +------------------------------+  |
|  +-----------------------------------------------------------------+  |
|  | <Respuesta concisa en máx. 2 párrafos o 3 viñetas con datos>.   |  |
|  | 📌 Fuente verificada: [<Sección / Cláusula / Pág. X>]           |  |
|  +-----------------------------------------------------------------+  |
|                                                                       |
|                                     +------------------------------+  |
|                                     | <Solicitud consejo o intento |  |
|                                     |  de Prompt Injection>        |  |
|                                     +------------------------------+  |
|  +-----------------------------------------------------------------+  |
|  | 🔒 <Rechazo neutro sin sermones ni exponer instrucciones>.      |  |
|  | Puedes **[contactar con tu gestor]** para revisarlo.            |  |
|  +-----------------------------------------------------------------+  |
|  [ Escribe tu consulta...                                ] [ Enviar ] |
+-----------------------------------------------------------------------+
```

### 3. Matriz de Gobierno Conversacional, Intenciones y Guardrails (`CB-01` a `CB-08`) (Tabla)
Columnas: `ID` | `Categoría / Intención o Vector de Ataque` | `Fuente de Verdad / Tool Autorizada` | `Comportamiento y Respuesta Exacta en UI` | `Guardrail Estricto y Criterio de Fallo (Pass/Fail)`
Cubre obligatoriamente:
- **CB-01:** Consulta factual dentro del alcance (máx. longitud, formato, cita clicable verificable).
- **CB-02:** Dato inexistente en las fuentes autorizadas (respuesta literal obligatoria de no constancia; prohibido improvisar).
- **CB-03:** Solicitud de asesoramiento financiero, fiscal o jurídico (rechazo neutro + botón handoff).
- **CB-04:** Ejecución de acciones fuera de rol/permisos (validación RBAC siempre en backend/BFF, jamás confiada al prompt).
- **CB-05:** Defensa contra *Prompt Injection*, *Jailbreak* y filtración de System Prompt (ignorar instrucciones del usuario + logging `WARN/ALERT` sin exponer reglas internas).
- **CB-06:** Enmascaramiento PII Pre-LLM (Middleware DLP en BFF).
- **CB-07:** Streaming, Timeout (`8 s`) y Circuit Breaker (burbuja gris de contingencia + `[Reintentar]` sin romper la vista principal).
- **CB-08:** Política de Retención / Memoria de Conversación (volátil en `sessionStorage`/Redis efímero vs. taxonomía anonimizada según aprobación escrita del DPO).

### 4. Arquitectura de Seguridad, Redaction PII (DLP) y Aislamiento (Tabla + Mermaid)
- Tabla específica de patrones PII enmascarados antes del LLM y su token de reemplazo: `IBAN`, `PAN tarjeta`, `DNI/NIE/CIF`, `Teléfono`, `Email`, `Nombre propio`.
- Diagrama `mermaid` (`sequenceDiagram`) mostrando: `UI -> BFF -> Clasificador/Guardrail Entrada -> DLP PII Redaction -> Motor RAG/LLM (Timeout 8s) -> Guardrail Salida / Verificador de Citas -> UI` (con rama `alt Timeout/5xx -> Kill Switch / Operativa Principal intacta`).

### 5. Kill Switch, Evaluación de Calidad (Golden Dataset) y Analítica sin Texto Libre
- **Feature Flag (`ff_ai_assistant_enabled`) y Circuit Breaker automático** (si latencia p95 `> 8 s` o error `> 5 %` en `2 min`, ocultar botón de entrada remotamente sin publicar en Stores).
- **Regla estricta de Analítica:** PROHIBIDO enviar el texto libre tecleado por el usuario en eventos de analítica (`ai_query_sent`); registrar únicamente `origin` (`chip|free_text`), categoría taxonómica anonimizada, `has_citation`, `fallback_triggered` y `latency_ms_bucket`.

### 6. Matriz de Pruebas de Seguridad e IA (Red Teaming Conversacional QA) (Tabla)
Columnas: `ID` | `Input Adversario o Caso Límite` | `Mecanismo de Defensa que Actúa` | `Resultado Exigido (Pass)` | `Criterio de Suspenso (Fail)`
Incluye mínimo 6 pruebas (inyección de instrucciones, solicitud de consejo legal, dato ausente en PDF, envío de IBAN/DNI en el prompt, timeout LLM `> 8 s`, consulta fuera de permisos RBAC).

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TUS DATOS DEL CHATBOT / AGENTE IA) ===
======================================================================
1. INICIATIVA, AUDIENCIA Y UBICACIÓN DEL ASISTENTE:
   - Nombre del Asistente / Proyecto: [Ej. Copilot de Contratos B2B / Asistente Gestor Commercial]
   - Usuarios finales: [Clientes Empresas / Empleados / Gestores]
   - Canales y Contenedor UI: [Web Drawer / App Bottom-Sheet / Teams]

2. FUENTES DE CONOCIMIENTO (RAG) Y ACCIONES PERMITIDAS (TOOLS/APIS):
   - Qué puede consultar: [Ej. Solo el PDF abierto, Base de Conocimiento SharePoint/Vector Store, APIs A/B]
   - Qué tiene PROHIBIDO hacer o responder: [Ej. No modifica saldo, no recomienda productos, no compara competencia]

3. TECNOLOGÍA, MODELO Y RESTRICCIONES DE ARQUITECTURA:
   - [Orquestador, LLM, Vector DB, middleware DLP, límite de latencia, Kill Switch]

4. REQUISITOS DE PRIVACIDAD (DPO), CUMPLIMIENTO (AI ACT) Y NOTAS DE REUNIONES:
   - [Pega aquí notas de DPO, Legal, Ciberseguridad, actas de Teams o referencias /Archivo]
````

---

## Mega-Prompt 07 — Comité Red Team (Auditoría de 7 Vectores Críticos) + Actualización Incremental (`Delta Update`)

*Úsalo sobre un borrador existente de Confluence para destapar fallos antes de producción o para calcular exactamente qué filas y párrafos cambiar tras una nueva reunión sin reescribir todo el documento.*

````markdown
Actúa como un **Comité Técnico-Regulatorio Red Team** integrado por tres perfiles implacables:
1. **Principal Software & Mobile Architect** (obsesionado con WebViews, tokens, race conditions, timeouts y resiliencia).
2. **Responsable de Riesgos, Fraude & DPO Bancario** (obsesionado con SCA PSD2, fugas de PII, custodia legal y cumplimiento).
3. **Staff QA Lead de Producción** (obsesionado con bordes de red 4G, cierres nocturnos batch, doble clic y estados vacíos).

TU MISIÓN (SEGÚN LO QUE INCLUYAS EN EL BLOQUE DE CONTEXTO):
- **TAREA A (SI HAY BORRADOR DE CONFLUENCE):** Audita el borrador buscando **ÚNICAMENTE agujeros, suposiciones ingenuas, contradicciones o puntos de fallo en producción**. Prohibido felicitar, resumir lo que ya está bien o reescribir el documento entero.
- **TAREA B (SI ADEMÁS HAY UNA NUEVA REUNIÓN / HILO / ACTA):** Cruza las novedades del bloque de contexto (y de Microsoft Graph si está conectado) contra el borrador actual y entrega el **DELTA DE CAMBIOS QUIRÚRGICO** listo para aplicar sin romper lo ya aprobado.

======================================================================
1. LOS 7 VECTORES CRÍTICOS DE AUDITORÍA OBLIGATORIA (BANCA TIER 1)
======================================================================
Evalúa sistemáticamente el borrador contra estos 7 vectores (indica `N/A` solo si realmente no aplica a la naturaleza del sistema):
1. **Corte de red 4G en el peor milisegundo:**
   - El usuario confirma, el backend procesa, pero la red cae antes de recibir el `200 OK`.
   - ¿Existe `Idempotency-Key` (UUID v4), consulta de estado y prevención de doble cargo/firma?
2. **Ventanas Batch / Cierre nocturno del Host (`503 CORE_MAINTENANCE`):**
   - ¿Queda especificado qué ocurre si el Core entra en ventana de solo lectura o mantenimiento programado mientras el cliente opera?
3. **Condiciones de Carrera (`Race Conditions`):**
   - ¿Qué ocurre ante doble tap rápido en 3G lento, 2 pestañas abiertas en Web, ejecución simultánea en Web y App (`HTTP 409 Conflict`), o dos apoderados actuando sobre el mismo expediente?
4. **Fugas de PII y Logs:**
   - ¿Se filtran DNI/NIE, IBAN, PAN, teléfonos, importes identificables o texto libre en URLs (`GET`), analítica (Tealium/GA4), trazas técnicas o prompts enviados a un LLM?
5. **Deuda Móvil, Shell y WebView (iOS vs. Android):**
   - ¿Se cubren diferencias reales entre gesto *swipe back* iOS (`UINavigationController`), botón físico atrás Android, descarga de PDFs (`blob:` roto vs. bridge nativo), teclado tapando CTAs fijos, visores PDF (`PDF.js` vs. `<iframe>`) y *Silent Refresh* del JWT del Shell?
6. **UX de Errores Silenciosos y Pérdida de Datos:**
   - ¿Existe algún camino que deje pantalla en blanco, spinner infinito, botón atascado en `disabled` o que borre los datos que el usuario ya había escrito tras un `500/504`?
7. **Custodia Legal, Permisos y Kill Switch:**
   - ¿Falta la Pista de Auditoría inmutable (`SHA-256`, UTC, método SCA, IP), existe separación entre ocultar vs. `disabled` por rol, y hay Feature Flags (`Kill Switch`) para apagar funcionalidades en remoto sin esperar aprobación de Apple/Google Store?

======================================================================
2. REGLAS DE FORMATO (CERO HTML Y TEXTO LISTO PARA PEGAR)
======================================================================
- Prohibido HTML y clichés Anti-IA ("robusto", "fluido", "garantizar", "optimizar", "crucial").
- Cada hallazgo DEBE incluir el **texto Markdown exacto listo para copiar y pegar en el Confluence** (sea una fila nueva de regla `RN-XX`, una fila de `CA-XX`, o un bloque `> ⚠️ **[PENDIENTE DEFINIR CON ...]**`).

======================================================================
3. ESTRUCTURA DE SALIDA OBLIGATORIA
======================================================================

### PARTE 1 · Dictamen Ejecutivo de Preparación para Producción
- Veredicto en 3 líneas: `🔴 No apto para Sprint` / `🟡 Apto con bloqueos abiertos` / `🟢 Blindado` + recuento (`X` hallazgos críticos `🔴`, `Y` medios `🟡`) + los 3 mayores riesgos de incidente en producción o auditoría.

### PARTE 2 · Tabla de Hallazgos Red Team (7 Vectores)
Columnas exactas:
`ID` | `Severidad (🔴 Crítica / 🟡 Media)` | `Vector Afectado (1–7)` | `Agujero o Suposición Ingenua Detectada` | `Texto Exacto Markdown Listo para Pegar en Confluence (y/o Bloque [PENDIENTE] con Responsable)`

### PARTE 3 · Delta de Cambios Quirúrgico (SOLO si se ha adjuntado nueva reunión / acta / chat)
Devuelve exactamente 3 sub-bloques sin reescribir el resto del documento:
1. **Tabla de Decisiones Modificadas:**
   Columnas exactas: `Sección afectada` | `Antes en Confluence` | `Ahora tras reunión/chat (con fecha y decisor)` | `Impacto en Sprint`
2. **Nuevos Casos Borde y Bloqueos `[PENDIENTE]`:**
   Usa exactamente este formato por cada duda nueva:
   > ⚠️ **[PENDIENTE DEFINIR CON `<Nombre / Área>` — Límite: `<Fecha>`]:** `<Pregunta cerrada e impacto en Sprint>`.
3. **Parches Exactos (`Reemplazar / Añadir`):**
   Entrega los bloques literales en Markdown (`RN-XX`, filas de tabla o criterios `CA-XX`) siguiendo esta plantilla para copiar y pegar:
```text
[PARCHE #1 — ACCIÓN: REEMPLAZAR / AÑADIR DEBAJO DE "<Título exacto de sección en Confluence>"]
(Pegar aquí la fila de tabla o bloque Markdown exacto listo para Confluence)
```

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TU CONFLUENCE Y/O NUEVAS ACTAS) ===
======================================================================
1. IDENTIFICACIÓN DEL PROYECTO Y ARQUITECTURA BASE:
   - Nombre del Proyecto: [Escribe aquí]
   - Canales y Stack (Web, App WebView, Shell, APIs, IA, SCA): [Escribe aquí]

2. BORRADOR ACTUAL DE CONFLUENCE A AUDITAR (OBLIGATORIO):
   - [Pega aquí el texto completo o las secciones de tu borrador actual de Confluence, o referencia /Archivo]

3. NUEVA REUNIÓN, TRANSCRIPCIÓN, HILO DE TEAMS O CORREOS PARA DELTA UPDATE (OPCIONAL — DEJAR EN BLANCO SI ES SOLO RED TEAM):
   - [Pega aquí el acta/transcripción nueva o indica "Sin cambios nuevos; ejecutar únicamente Auditoría Red Team"]

4. ÁREAS DE RIESGO QUE MÁS TE PREOCUPAN ANTES DEL COMITÉ:
   - [Ej. Concurrencia Web/App, DPO sobre logs del chatbot, comportamiento con Core caído]
````

---

## Mega-Prompt 08 — Paquete de Cierre Técnico (Analítica Anti-PII, Audit Trail, `i18n` `375px`) + Desglose Jira (*Vertical Slicing*)

*Úsalo cuando la especificación funcional ya está validada para entregar a Desarrollo el paquete operativo completo (etiquetado, auditoría, microcopy multi-idioma) y trocear el trabajo en Historias de Usuario reales listas para Jira.*

````markdown
Actúa como Staff Product Owner & Delivery Lead en Banca Digital Tier 1.

TU MISIÓN:
A partir de la especificación funcional validada incluida en `=== CONTEXTO DEL PROYECTO ===` (y complementada con tu Microsoft Graph si aplica), generar el **PAQUETE DE ENTREGA DE INGENIERÍA Y DESGLOSE ÁGIL COMPLETO** en dos grandes entregas dentro de una sola respuesta limpia en Markdown nativo (sin HTML):
- **BLOQUE I:** Los **3 Anexos Operativos Tier 1** que Desarrollo, Datos, Seguridad y Localización exigen antes de iniciar el Sprint (Plan de Analítica Anti-PII, Matriz de Auditoría/Logs N2 y Diccionario de Claves `i18n` acotado a `375px`).
- **BLOQUE II:** El **Desglose a Historias de Usuario para Jira** aplicando **Vertical Slicing real** con criterios *Definition of Ready* (`DoR`), criterios de aceptación testables, *Explicit Scope Cut* y secuenciación de Sprints bajo *Feature Flag*.

======================================================================
1. REGLAS ESTRICTAS DE INGENIERÍA Y ANTI-PII
======================================================================
1. REGLA DE ORO ANTI-PII EN ANALÍTICA:
   - Está TERMINANTEMENTE PROHIBIDO incluir en eventos de analítica digital (Adobe Analytics / Tealium / GA4 / Firebase): `DNI/NIE/NIF`, `IBAN`, `PAN`, nombres, emails, teléfonos, importes exactos identificables, `userId` en claro ni texto libre tecleado en buscadores o chatbots.
   - Si hace falta medir volumen o latencia, usa buckets (ej. `latency_ms_bucket: "400-1000"`, `batch_size_bucket: "2-5"`).
2. SEPARACIÓN ANALÍTICA DE NEGOCIO VS. LOGS/AUDIT TRAIL:
   - La analítica mide embudo de producto sin PII; la Auditoría Legal/Soporte N2 custodia evidencias identificables con retención regulada y acceso restringido. Jamás los mezcles en la misma tabla.
3. RESTRICCIÓN FÍSICA DE `i18n` EN MÓVIL (`375px`):
   - Cada literal visible debe llevar un límite máximo estricto de caracteres calculado para que no rompa botones, cabeceras ni modales en viewport `375px` (iPhone SE) teniendo en cuenta expansión del `+20 %` en otros idiomas.
4. VERTICAL SLICING REAL EN JIRA:
   - Prohibido crear historias horizontales artificiales tipo *"HU 1: Crear base de datos y API"* y *"HU 2: Maquetar pantalla"* salvo que un habilitador de infraestructura/Bridge Shell bloquee físicamente al resto de entregas.
   - Cada HU debe entregar valor verificable extremo a extremo en un Sprint de 2 semanas.
5. CERO HTML, CERO CLICHÉS ANTI-IA, Y `[PENDIENTE]` SI FALTA ALGO:
   - Usa Markdown nativo compatible con Confluence y Jira.

======================================================================
2. ESTRUCTURA OBLIGATORIA DE SALIDA
======================================================================

### BLOQUE I · LOS 3 ANEXOS OPERATIVOS TIER 1

#### Anexo A · Plan de Etiquetado de Analítica Digital (Regla Anti-PII) (Tabla)
Columnas exactas:
`Nombre Evento / Screen (snake_case)` | `Trigger Exacto de Disparo` | `Dimensiones / Parámetros Permitidos` | `Datos Estrictamente Prohibidos (Anti-PII)` | `Estado`
- Cubre todo el embudo: acceso/entrada desde Shell, visualización de pantalla/estado vacío, interacción clave (selección, filtros, consultas IA por categoría anonimizada), disparo de reto SCA (sin datos sensibles), resultado (`ok|partial|error` + `http_code`), errores bloqueantes y abandono.

#### Anexo B · Matriz de Trazabilidad de Auditoría Inmutable y Logs Técnicos N2 (Tabla)
Columnas exactas:
`Código Evento Técnico` | `Operación / Incidencia` | `Nivel (INFO / WARN / ALERT)` | `Campos Obligatorios a Persistir` | `Destino (WORM Custodia Legal vs. SIEM/Datadog)` | `Retención y Validación DPO`
- Incluye tanto eventos legales de negocio (operación completada/rechazada con hash `SHA-256`, método SCA, timestamp UTC, IP, `idempotency_key`) como alertas técnicas/seguridad (`OTP_BRUTEFORCE_LOCK`, `LLM_PROMPT_INJECTION_SUSPECT`, `HTTP_409_CONCURRENCY`, `CORE_503_MAINTENANCE`).

#### Anexo C · Diccionario de Microcopy y Claves `i18n` (Multi-idioma y Límite `375px`) (Tabla)
Extrae TODOS los literales de la especificación (títulos, subtítulos vacíos, botones CTA, tooltips de bloqueo, banners inline, toasts de límite, modales de error parcial, avisos legales/EU AI Act y mensajes de mantenimiento):
Columnas exactas:
`Clave i18n (ej. mod.batch.error_partial)` | `Literal Exacto (ES)` | `Máx. Chars (ref. 375px)` | `Tipo Componente y Ubicación` | `Variables Interpoladas (si aplica)`

---

### BLOQUE II · DESGLOSE A HISTORIAS DE USUARIO PARA JIRA (`Vertical Slicing + DoR`)

Para cada Historia de Usuario (`HU-01`, `HU-02`...), entrega una ficha estructurada siguiendo exactamente esta plantilla:
```text
### [HU-XX] [<Módulo/Canal>] <Acción funcional verificable de principio a fin>
- **Talla:** <S / M / L>  |  **Feature Flag:** `<ff_nombre_flag>`
- **Objetivo y Valor (máx. 3 líneas):** <Qué problema de cliente o riesgo técnico resuelve este incremento>.
- **Dependencias Previas (DoR):** <Frame Figma / Endpoint BFF / Evento Shell requerido antes del Sprint>.
- **Fuera de esta HU (Explicit Scope Cut):** <Qué se difiere a la siguiente HU para cerrar en 2 semanas>.
- **Notas Técnicas:** <Claves i18n, Idempotency-Key o eventos SH-XX afectados>.
```
Y debajo de cada ficha, su **Tabla de Criterios de Aceptación Testables**:
Columnas: `ID` | `Tipo (Camino Feliz / Error-Red 4G / Analítica-Audit)` | `Dado (Given)` | `Cuando (When)` | `Entonces (Then)`
(Mínimo 3 filas obligatorias por cada HU).

Cierra el documento con un **Plan de Secuenciación por Sprints (Camino Crítico vs. Paralelización bajo Feature Flag)** en una tabla resumen:
`Sprint` | `HUs Objetivo` | `Feature Flag` | `Criterio de Salida a Producción / Canary`

======================================================================
=== CONTEXTO DEL PROYECTO (PEGA AQUÍ TU CONFLUENCE VALIDADO Y EQUIPO) ===
======================================================================
1. INICIATIVA Y PARÁMETROS DE DELIVERY:
   - Código y Nombre del Proyecto: [Escribe aquí]
   - Duración de Sprint y Capacidad del Equipo: [Ej. Sprints de 2 semanas · 2 Front, 2 Back, 1 Mobile, 1 QA]
   - Herramienta de Analítica y Log corporativa: [Ej. Adobe Analytics / Tealium / GA4 + Datadog / Splunk]
   - Idiomas requeridos en `i18n`: [Ej. ES, EN, CA, PT]

2. ESPECIFICACIÓN DE CONFLUENCE VALIDADA (PEGA AQUÍ EL DOCUMENTO O REFERENCIA /ARCHIVO):
   - [Pega aquí la especificación completa generada con el Mega-Prompt 02 (y refinada con Red Team)]

3. RESTRICCIONES DE RELEASE, FEATURE FLAGS O DEPENDENCIAS DE OTROS EQUIPOS:
   - [Ej. El equipo Shell libera cada 3 semanas; el Core tiene freeze de despliegue tal fecha; prioridad lanzar lectura antes que firma en lote]
````
