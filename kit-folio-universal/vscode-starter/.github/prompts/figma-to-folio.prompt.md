---
name: figma-to-folio
description: Traduce un recorte Figma PNG 2x (Copilot Vision) o un nodo vía Figma MCP Server a una sección HTML/CSS/JS fiel al sistema editorial «Folio» y conectada a AppState.
argument-hint: "[URL de nodo Figma o 'captura-adjunta'] [archivo destino, ej. index.html] [capítulo o sección a construir]"
agent: agent
---

# Misión: Traducción Quirúrgica Figma → Sección Editorial «Folio»

Vas a construir o refinar la sección `${input:section:Capítulo o sección a construir (ej. 02 Análisis Regional y Tabla)}` en `${input:targetFile:Archivo destino (ej. index.html)}` tomando como referencia `${input:figmaSource:URL del nodo Figma o escribe 'captura-adjunta' si pegaste una imagen 2x}`.

## Paso 1 — Extracción de Contexto (Sin Fabricación)
1. Lee `DESIGN.md` y `tokens.css`. Mapea todos los colores, tipografías, radios y espaciados a las variables CSS de `tokens.css` (compatible con los 5 temas `newsprint`, `lavender`, `night`, `swiss`, `forest`). Si Figma aporta una variable legítima nueva, añádela de forma coherente a los 5 temas en `tokens.css` en vez de incrustar colores hexadecimales sueltos.
2. Si `${input:figmaSource}` es una URL de Figma y tienes el servidor **Figma MCP** activo:
   - Invoca `get_variable_defs` para leer los design tokens reales del nodo.
   - Invoca `get_design_context` para obtener la jerarquía Auto-Layout, proporciones de columnas y tipografía.
   - Invoca `get_screenshot` para contrastar el equilibrio visual.
3. Si adjuntaste un recorte PNG 2x mediante **Copilot Vision**:
   - Analiza primero la estructura de cuadrícula (sobre 12 columnas), alineaciones, densidad de texto y jerarquía visual antes de escribir código.

## Paso 2 — Traducción al Estándar «Folio» (Sin Código Desechable)
1. No generes JSX ni clases desechables que rompan el prototipo standalone: traduce el diseño a **HTML semántico + CSS sobre `tokens.css` + JavaScript conectado a `AppState`**.
2. Elimina cualquier rastro de *AI Design Slop* o cajas innecesarias: esquinas afiladas (`0px–2px`), cero sombras difusas, separadores `1px solid var(--rule)`, tipografía `Geist` + `Geist Mono` con `tabular-nums` en todas las cifras.
3. Sustituye cualquier gráfico estático del diseño por una visualización interactiva real en **Apache ECharts 5** (con `containLabel: true`, tooltip HTML tabular y **fallback SVG offline**) o **SVG nativo** con etiqueta `FIG. XX`, `Fuente:` y botón **`Ver tabla de datos ↓`**.
4. Sustituye cualquier icono de Figma por SVG inline limpio estilo Lucide (`stroke="currentColor"`, `stroke-width="1.65"`). Cero emojis.

## Paso 3 — Validación Inmediata
- Comprueba que no exista ningún ID del DOM faltante entre el HTML nuevo y los listeners JS.
- Valida la sintaxis JS con `node --check`.
- Confirma comportamiento limpio en `1440px`, `1280px` y `390px` y sugiere ejecutar `/visual-audit-folio` para validar el render real.
