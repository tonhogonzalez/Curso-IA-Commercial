---
agent: agent
description: Audita un guion JSON existente (reglas B, A, V, D, fórmulas y decision_audit) y entrega un informe de mejoras sin alterar archivos hasta confirmar.
---

Audita el guion `.json` indicado por el usuario (o el archivo JSON abierto en el editor) usando [SKILL.md](../skills/hire-your-mck/SKILL.md), [principles.md](../skills/hire-your-mck/references/principles.md) y [archetypes.md](../skills/hire-your-mck/references/archetypes.md).

**Regla de seguridad:** no modifiques el JSON ni recompiles el `.pptx` hasta que el usuario apruebe los cambios propuestos.

1. Ejecuta en solo lectura:
   `.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\check.py "<ruta.json>"`
2. Revisa manualmente:
   - **Coherencia SCQA y `decision_audit`**: ¿responde el `governing_thought` la pregunta principal?, ¿están reflejados los topes, alternativas y umbrales de fallo en el cuerpo de las diapositivas?
   - **Trazabilidad y fórmulas (`V-01`, `B-08`)**: ¿tienen todas las cifras externas su `excerpt` y `locator`?, ¿tienen las cifras calculadas su `derived_from` y `calc`?
   - **Selección de arquetipo (`A-*`)**: ¿coincide cada gráfico/tabla con la relación lógica del título?
   - **Idioma y divisas**: ¿coincide `meta.language` (`es-ES` / `en-US`) con el texto y las unidades (`€M`, `$M`, `pp`, `%`)?
3. Entrega un informe conciso agrupado por **Críticos (FAIL)**, **Mejoras recomendadas (WARN)** y **Sugerencias editoriales**, indicando los IDs concretos de diapositiva y `data_point`, y pregunta al usuario si desea que apliques las correcciones.
