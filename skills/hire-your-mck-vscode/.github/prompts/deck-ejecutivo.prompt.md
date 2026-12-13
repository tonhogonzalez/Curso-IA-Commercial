---
agent: agent
description: Crea desde cero una presentación ejecutiva (.pptx) y un Excel de trazabilidad (-sources.xlsx) en español y euros usando la metodología Hire Your McK.
---

Actúa siguiendo estrictamente la skill [SKILL.md](../skills/hire-your-mck/SKILL.md) y sus referencias en `.github/skills/hire-your-mck/references/`.

Tu objetivo es acompañar al usuario paso a paso para construir un `<nombre>.json`, validarlo y compilar `<nombre>.pptx` + `<nombre>-sources.xlsx`:

1. **Punto de control 1 (Datos y contexto):**
   - Si el usuario ya adjuntó notas, tablas o archivos, extrae los hechos clave sin inventar cifras.
   - Si faltan la audiencia, la decisión a tomar o los datos principales, haz como máximo 3 preguntas breves.
   - Usa por defecto `meta.language: "es-ES"`, divisas en euros (`"€M"`, `"€K"`) salvo que los datos vengan en `"$"` o `"£"`, tema `"corporate"` (o el que prefiera el usuario) y fuentes `user_provided` cuando trabajes offline con documentos internos.

2. **Punto de control 2 (Guion SCQA + Auditoría de decisión):**
   - Propón la estructura SCQA (`governing_thought`, `exec_summary`, `sections`, `slides`, `decision_audit`) y pide confirmación rápida al usuario antes de generar el JSON completo.
   - Usa `.github/skills/hire-your-mck/examples/iberiatech-copiloto-ia-es.json` como plantilla estructural de referencia.

3. **Punto de control 3 (Validación y compilación sin avisos):**
   - Escribe el archivo `<nombre>.json`.
   - Ejecuta `.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\check.py "<archivo.json>"`.
   - Ejecuta `verify.py` únicamente si el JSON contiene fuentes `kind: "web"`.
   - Ejecuta `.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\render.py "<archivo.json>" --out "<carpeta>"`.
   - Itera hasta obtener **0 `FAIL` / `0 WARN` en `check.py`** y **0 avisos de maquetación en `render.py`**.
   - Informa al usuario de la ruta exacta del `.pptx`, del `-sources.xlsx` y de cualquier `placeholder` pendiente.
