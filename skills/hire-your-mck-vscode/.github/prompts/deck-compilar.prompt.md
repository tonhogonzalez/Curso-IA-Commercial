---
agent: agent
description: Valida con check.py y compila a .pptx y -sources.xlsx un guion JSON existente, corrigiendo cualquier error o aviso de maquetación.
---

Sigue las reglas de [SKILL.md](../skills/hire-your-mck/SKILL.md) y [compile.md](../skills/hire-your-mck/references/compile.md) para validar y compilar el archivo `.json` indicado por el usuario (o el archivo JSON de guion abierto actualmente en el editor).

Pasos obligatorios:
1. Verifica que exista `.venv\Scripts\python.exe`. Si no existe, indica al usuario crear el entorno desde VS Code (`Ctrl+Shift+P` -> `Python: Create Environment...`) o ejecutar `python setup_kit.py` en `cmd.exe` (sin PowerShell).
2. Ejecuta:
   `.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\check.py "<ruta.json>"`
3. Si existen fuentes con `"kind": "web"` y hay acceso a Internet, ejecuta también:
   `.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\verify.py "<ruta.json>"`
4. Compila:
   `.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\render.py "<ruta.json>" --out "<carpeta_salida>"`
5. Si aparecen errores de esquema, avisos `WARN` en `check.py` o avisos `warn:` de desborde/tamaño de fuente en `render.py`, corrige el `.json` respetando todas las cifras originales y vuelve a ejecutar `check.py` + `render.py` hasta lograr 0 fallos y 0 avisos.
6. Muestra el resumen exacto devuelto por ambos scripts y la ubicación del `.pptx` y del `-sources.xlsx`.
