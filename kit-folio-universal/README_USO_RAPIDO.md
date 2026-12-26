# Kit Universal «Folio» — Guía Rápida (Método Exprés en 3 Pasos)

> **La idea clave:** No necesitas saber CSS ni explicar reglas de diseño a la IA. Solo entrega **`folio-plantilla-maestra.html`** como referencia visual (ya trae los **5 temas editoriales**, las **9 visualizaciones interactivas**, las tablas descargables en CSV y el panel **AI Copilot**) junto con tus instrucciones y tus datos. Funciona en cualquier proyecto: dirección general, ventas, operaciones, finanzas, producto o RR. HH.

---

## 1. Método Exprés: Tu Nueva Demo «Folio» en 3 Pasos (2 Minutos)

Funciona exactamente igual tanto en **Microsoft Copilot 365** como en **VS Code + GitHub Copilot**:

### Paso 1 · Reúne tus 2 ingredientes
1. **`folio-plantilla-maestra.html`** (está en esta misma carpeta; puedes abrirla con doble clic en tu navegador para ver la demo completa antes de empezar).
2. **Tu contenido:** un párrafo con el objetivo de tu proyecto + tus datos (tabla de Excel, CSV, JSON o resumen en Word) + capturas de Figma si las tienes.

### Paso 2 · Adjunta la plantilla y pega el Prompt Invocador
- **En Microsoft Copilot 365:** abre Copilot Chat (activa *Think Deeper* si está disponible), adjunta `folio-plantilla-maestra.html` y tu archivo de datos (Excel/CSV/Word), y pega el prompt de abajo.
- **En VS Code + GitHub Copilot:** abre tu carpeta en VS Code, cambia el chat a **Agent Mode**, adjunta `#file:folio-plantilla-maestra.html` y tus datos, y pega el mismo prompt.

````text
Usa el archivo adjunto `folio-plantilla-maestra.html` como plantilla visual y estructural EXACTA.
Mantén intactos:
- El estilo editorial «Folio» (esquinas afiladas, líneas finas de 1px, cero tarjetas con sombras, sin emojis).
- La barra superior con paginador (teclas J/K), los 5 temas (Newsprint, Lavender, Night, Swiss, Forest) y el panel AI Copilot.
- Los textos editoriales claros (titulares, entradillas, pies FIG. XX con Fuente y el botón «Ver tabla de datos ↓» bajo cada gráfico).
- El respaldo automático en SVG si algún gráfico externo no carga.

Sustituye el contenido de ejemplo por mi proyecto y elige de la plantilla solo los gráficos que mejor encajen con mis datos (sin inventar cifras y asegurándote de que los totales de los KPIs cuadren exactamente con las tablas):

[PEGA AQUÍ TUS INSTRUCCIONES Y OBJETIVO DEL PROYECTO]

[PEGA AQUÍ TUS DATOS CSV / JSON / TABLA DE EXCEL]
````

### Paso 3 · Abre el resultado y haz una Revisión Rápida (30 segundos)
Guarda el HTML resultante (o ábrelo en **Copilot Pages → Vista previa** / doble clic en Edge/Chrome). Prueba cambiar de tema, mover un slider y pulsar `Ver tabla de datos ↓`. Si ves algún texto cortado, una suma que no cuadra o un gráfico vacío, pega este segundo prompt corto:

````text
Revisa el HTML anterior con ojo crítico antes de presentarlo a Dirección:
1. Comprueba que las sumas de los KPIs cuadran al 100 % con las filas de las tablas.
2. Corrige cualquier etiqueta cortada en los gráficos, signos mal puestos (usa `-€120k`, nunca `€-120k`) o textos difíciles de leer al cambiar entre los 5 temas.
3. Elimina cualquier emoji, botón sin función o dato inventado.
Devuélveme el archivo corregido completo.
````

---

## 2. Qué incluye `folio-plantilla-maestra.html` (9 Visualizaciones Listas)

| Si tus datos son… | La plantilla ya trae… | Ejemplo de uso |
| :--- | :--- | :--- |
| **Lista de proyectos, cuentas o incidencias** | `FIG. 01` · Matriz de Unidades clicable | Cartera de 60 iniciativas por región y estado |
| **Evolución en el tiempo con fechas clave** | `FIG. 02` · Serie temporal + hitos clicables | Adopción o ventas 2021–2026 con lanzamientos |
| **Comparativa Antes vs. Después (o Meta vs. Real)** | `FIG. 03` · Gráfico Dumbbell ordenable | Evolución 2024 → 2026 por área |
| **Simulación de «qué pasa si…» (escenarios)** | `FIG. 04` · Simulador con 6 sliders y corredor P10–P90 | Escenarios Conservador / Base / Crecimiento |
| **Tabla cruzada de porcentajes o intensidad** | `FIG. 05` · Mapa de Calor + slider de umbral | Cumplimiento SLA por departamento × trimestre |
| **Relación entre 2 variables numéricas** | `FIG. 06` · Dispersión multi-forma + tendencia ($R^2$) | Inversión vs. retorno por equipo |
| **Resultados de encuesta o porcentajes** | `FIG. 07` · Waffle 10×10 + barras de acuerdo Likert | Clima laboral o satisfacción de clientes |
| **Cómo se llega de un dato inicial a uno final** | `FIG. 08` · Gráfico Cascada (Waterfall) con sliders | Puente de ingresos o presupuesto Base → Neto |
| **Ranking detallado exportable y aprobable** | `FIG. 09` · Tabla + minigráficos + `Descargar CSV ↓` | Listado operativo con panel de aprobación |

---

## 3. Selector Rápido de los 5 Temas Editoriales (WCAG 2.2 AA)

| Tema | Estilo | Ideal para… |
| :--- | :--- | :--- |
| **`newsprint`** *(por defecto)* | Papel prensa cálido y tinta oscura | Informes de dirección, comités ejecutivos, finanzas corporativas |
| **`lavender`** | Editorial contemporáneo en lavanda y tinta profunda | Producto digital, tecnología, analítica moderna |
| **`night`** | Edición nocturna oscura con acento ámbar | Salas de control, seguimiento continuo, pantallas en sala |
| **`swiss`** | Cartel suizo de alto contraste (rojo y azul cobalto) | Presentaciones de alto impacto y claridad máxima |
| **`forest`** | Papel marfil con verde bosque y ocre | Estrategia, sostenibilidad (ESG), operaciones y patrimonio |

---

## 4. Opción Avanzada (solo si haces demos «Folio» cada semana)

Si solo necesitas resultados rápidos, el **Método Exprés de la Sección 1** es todo lo que necesitas. Cuando quieras automatizar el estilo de forma permanente en proyectos repetitivos, tienes el resto del kit listo en esta misma carpeta:

```text
kit-folio-universal/
├── folio-plantilla-maestra.html        ← Demo completa y plantilla visual clonable (empieza aquí)
├── README_USO_RAPIDO.md                ← Esta guía exprés de 3 pasos
├── PROJECT_BRIEF_Y_DATOS_TEMPLATE.md   ← Plantilla opcional para ordenar tu brief y datos
├── COPILOT_365_AGENTE_Y_PROMPTS.md     ← Avanzado: Agente Declarativo permanente en Copilot 365
└── vscode-starter/                     ← Avanzado: carpeta .github/ + DESIGN.md + tokens.css para VS Code
```

- **Automatización en Microsoft Copilot 365:** copia el Agente Declarativo **«Arquitecto Editorial Folio»** desde `COPILOT_365_AGENTE_Y_PROMPTS.md` en Agent Builder para no tener que explicar las reglas en cada chat.
- **Automatización en VS Code + GitHub Copilot:** copia el contenido de `vscode-starter/` a la raíz de tu proyecto y usa los comandos `/build-folio-from-data`, `/figma-to-folio` y `/visual-audit-folio` en Agent Mode (compatible con Figma MCP y Playwright MCP).

> **Recordatorio de privacidad:** En una demo HTML autocontenida los datos viajan dentro del propio archivo. Anonimiza nombres reales de clientes, empleados o cifras confidenciales antes de compartir el `.html` fuera de tu equipo.
