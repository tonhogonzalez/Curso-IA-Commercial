---
name: hire-your-mck
description: >-
  Crea presentaciones ejecutivas de nivel consultoría (.pptx) y un libro Excel
  de trazabilidad (-sources.xlsx) con fórmulas vivas a partir de datos, notas o
  informes en español y euros (€) o dólares ($). Úsalo cuando el usuario pida
  preparar un deck ejecutivo, presentación para Comité de Dirección o Consejo,
  storyline SCQA, validar un guion JSON o compilar diapositivas desde VS Code.
license: MIT
---

# Hire Your McK — Edición VS Code + GitHub Copilot (ES / €)

Esta skill guía a GitHub Copilot en modo Agente dentro de VS Code para producir
dos entregables sincronizados a partir de un único archivo `<nombre>.json`:

1. **`<nombre>.pptx`**: presentación ejecutiva en formato 16:9 con títulos de
   acción, gráficos nativos editables y maquetación verificada sin desbordes.
2. **`<nombre>-sources.xlsx`**: libro Excel de auditoría con pestañas por
   diapositiva, calificación de fuentes (`A`–`D`), extractos literales y una
   hoja **`Calculations`** con fórmulas `=...` en vivo.

> **Entorno por defecto:** Windows corporativo offline en español (`es-ES`),
> importes en euros (`€M`, `€K`, `€B`) o dólares (`$M`, `$K`), e intérprete
> local `.venv\Scripts\python.exe` (en macOS/Linux: `.venv/bin/python`).

---

## Principios irrenunciables (por orden de prioridad: `B > A > G`)

1. **B — Base analítica (`references/principles.md`, reglas `B-*`)**:
   - Estructura piramidal **SCQA** (*Situación, Complicación, Pregunta,
     Respuesta*), con un `governing_thought` claro que responde primero.
   - Si no tienes un dato, **no lo inventes ni lo estimes a ojo**: marca
     `placeholder: true` y registra qué dato falta en `data_requirements`.
   - Toda cifra derivada debe incluir `derived_from`, `formula` y `calc` en
     `data_points` para que `check.py` recalcule el valor y `render.py` cree
     la fórmula viva en Excel.
   - Nunca menciones nombres de consultoras externas en el texto visible de las
     diapositivas.

2. **A — Asertividad y guion (`references/archetypes.md`, reglas `A-*`)**:
   - Cada diapositiva de contenido responde **una sola idea** mediante un título
     de acción completo (máximo ~90 caracteres para que quepa en 2 líneas).
   - Selecciona el arquetipo según la relación lógica real (`bar-ranking`,
     `line-trend`, `waterfall-bridge`, `calculation-bridge`, `estimate-model`,
     `harvey-ball-table`, `timeline-roadmap`, etc.) consultando
     `references/archetypes.md`.

3. **V — Veracidad y fuentes (`references/spec-guide.md`, reglas `V-*`)**:
   - Cada dato externo lleva su `source_id`, `excerpt` literal (en el mismo
     idioma y divisa que el `data_point`) y `locator` (página, fila o sección).
   - En entornos corporativos sin acceso web o con documentos internos, usa
     `inputs[].kind = "pasted_research"` o `"file"` y `sources[].kind = "user_provided"`.

4. **G — Gramática visual y maquetación (`references/style.md`, `compile.md`)**:
   - Estilo conciso y cuantitativo: el texto acompaña al gráfico, nunca compite
     con él. El bucle con `render.py` exige **0 avisos de maquetación**.

---

## Flujo de trabajo en 3 puntos de control

> **Nota de entorno sin PowerShell:** Invoca siempre `.venv\Scripts\python.exe` directamente desde Command Prompt (`cmd.exe`) o el terminal configurado por `.vscode/settings.json`; no hace falta activar el entorno con `Activate.ps1`. Si `.venv` aún no existe, el usuario puede crearlo desde VS Code (`Ctrl+Shift+P` -> `Python: Create Environment...`) o ejecutando `python setup_kit.py` en `cmd.exe`.

### Punto de control 1 — Briefing y recopilación de datos
Antes de escribir el guion, verifica que dispones de:
- **Audiencia y decisión concreta** (ej. Comité de Dirección, aprobar inversión).
- **Datos base disponibles** (texto pegado, CSV/Excel/PDF o notas del usuario).
- **Idioma, divisa y tema**: por defecto `meta.language = "es-ES"`, unidades
  `"€M"` / `"€K"` (o `"$M"` si los datos vienen en USD) y `meta.theme = "corporate"`
  (o `"navy"`, `"slate"`, `"forest"`, `"crimson"`, `"mono"`, `"vivid"`, `"terracotta"`).
- **Alcance**: `deck_fast` (4–7 págs.), `deck_detailed` (8–15 págs.) o `deck_deep`
  (16+ págs., consultar `references/deep-deck.md`).

Si falta información clave, haz **como máximo 3 preguntas breves** al usuario y
acuerda qué se dejará como `placeholder` si aún no existe el dato.

### Punto de control 2 — Guion SCQA, `decision_audit` y especificación JSON
1. Consulta `references/spec-guide.md`, `references/archetypes.md` y el ejemplo
   de referencia en `.github/skills/hire-your-mck/examples/iberiatech-copiloto-ia-es.json`.
2. **Paso 2b — Auditoría de decisión (`decision_audit`)**: cuando el deck recomiende
   una acción o inversión, completa `decision_audit` en el JSON antes de aprobar el
   guion: restricciones (`constraints`), alternativas evaluadas (`alternatives`),
   umbral de fracaso (`failure_threshold`), consistencia con el titular
   (`consistency`), caso base vs. estrés (`cases`) y puertas de decisión (`gates`).
3. Presenta al usuario el resumen del guion (pensamiento rector + tabla página a
   página con arquetipo y datos clave) para confirmar antes de compilar.

### Punto de control 3 — Validación, compilación y revisión visual
Ejecuta siempre los scripts invocando directamente el Python del entorno virtual (compatible con `cmd.exe`, sin depender de `Activate.ps1` ni PowerShell):

```bat
:: 1. Validar esquema, matemáticas, citas y consistencia (objetivo: 0 fail · 0 warn)
.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\check.py "<ruta\spec.json>"

:: 2. (Solo si hay fuentes kind: "web" con URL pública y acceso a red)
.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\verify.py "<ruta\spec.json>"

:: 3. Compilar .pptx y -sources.xlsx (objetivo: 0 avisos de maquetación)
.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\render.py "<ruta\spec.json>" --out "<carpeta_salida>"
```

Si `check.py` reporta cualquier `FAIL` o `WARN`, o si `render.py` imprime avisos
(`warn:`), ajusta el JSON (acortar títulos a <= 2 líneas, recortar `caption` o
`so_what`, corregir referencias o fórmulas) y vuelve a ejecutar `check.py` +
`render.py` hasta lograr **0 errores y 0 avisos**.

> **Nota en Windows:** Si PowerPoint o Excel tienen abierto el `.pptx` o
> `.xlsx` de salida, `render.py` fallará con `PermissionError`. Pide al usuario
> cerrar los archivos o compila en una carpeta nueva antes de reemplazarlos.

---

## Referencias incluidas en esta skill

| Archivo | Contenido |
|---|---|
| `references/spec-guide.md` | Estructura exacta del JSON y catálogo de campos |
| `references/archetypes.md` | Tabla de enrutamiento mensaje -> arquetipo visual |
| `references/principles.md` | Reglas de rigor analítico (`B-01` a `B-13`) |
| `references/style.md` | Estilo de redacción, cifras y formato |
| `references/compile.md` | Detalles de compilación y resolución de avisos |
| `references/deep-deck.md` | Reglas adicionales para `deck_deep` (>15 diapositivas) |
| `examples/iberiatech-copiloto-ia-es.json` | Ejemplo completo validado en español y euros (`es-ES`, `€M`) |
| `examples/freshcart.json` | Ejemplo completo de referencia en inglés (`en-US`, `$M`) |
