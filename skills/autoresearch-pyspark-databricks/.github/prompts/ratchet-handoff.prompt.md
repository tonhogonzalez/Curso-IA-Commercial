---
agent: agent
description: Genera autoresearch/HANDOFF.md (<20 líneas) para continuar el bucle ratchet en una nueva sesión limpia de VS Code Copilot sin perder memoria de experimentos.
---

# Ratchet Handoff — Relevo Limpio entre Sesiones

Lee `git log -n 10 --oneline`, `results.tsv` y `src/target_pipeline.py` y escribe `autoresearch/HANDOFF.md` con **máximo 20 líneas** estructuradas así:

1. **Estado actual**: rama, commit ganador (`HEAD`), métrica baseline vs. actual y variación porcentual.
2. **Top 3 mejoras consolidadas**: qué cambios funcionaron y cuánto redujeron/mejoraron la métrica.
3. **Callejones sin salida (NO repetir)**: lista breve de hipótesis descartadas o que causaron crash/veto AST.
4. **Próximas 3 hipótesis recomendadas**: ordenadas por impacto esperado en Catalyst/simplicidad.

Al terminar, indica al usuario:
> *"Abre un nuevo chat limpio en Copilot Agent Mode y ejecuta `/ratchet.run` (leerá `autoresearch/HANDOFF.md` automáticamente)."*
