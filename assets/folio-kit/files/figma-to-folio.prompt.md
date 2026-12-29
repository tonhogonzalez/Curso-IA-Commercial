---
name: figma-to-folio
description: Traduce un recorte Figma PNG 2x (Copilot Vision) o un nodo vía Figma MCP Server a una sección HTML/CSS/JS fiel al sistema editorial «Folio Completo» (100 % SVG nativo, 7 temas WCAG AA, 14 capítulos / 21 figuras y patrones) y valida con scripts/verify-folio.mjs.
argument-hint: "[URL de nodo Figma o 'captura-adjunta'] [archivo destino, ej. index.html] [capítulo o sección a construir]"
agent: folio-ui-builder
---

# Misión: Traducción Quirúrgica Figma → Sección Editorial «Folio Completo»

Vas a construir o refinar la sección `${input:section:Capítulo o sección a construir (ej. 12 Scoring Ponderado y Doble Eje)}` en `${input:targetFile:Archivo destino (ej. index.html)}` tomando como referencia `${input:figmaSource:URL del nodo Figma o escribe 'captura-adjunta' si pegaste una imagen 2x}`.

## Paso 1 — Extracción de Contexto (Sin Fabricación)
1. Lee `DESIGN.md`, `tokens.css` y aplica las skills **`folio-design-system`** y **`folio-svg-charts`**. Mapea todos los colores, tipografías, radios y espaciados a las variables CSS de `tokens.css` (compatible con los **7 temas WCAG 2.2 AA**: `lavender-press`, `newsprint`, `night-edition`, `gazette-mono`, `swiss-poster`, `forest-ochre`, `riso-pastel`, rampa `--ramp-100..600` y primitivas `.bulk-bar`, `.saved-views-popover`, `.facet-rail`, `.risk-gauge`, `.delta-rank`, `.enrichment-cell-empty`, `.playbook-rail`, `.compliance-grid`). Si Figma aporta una variable legítima nueva, añádela de forma coherente a los 7 temas en vez de incrustar hexadecimales sueltos.
2. Si `${input:figmaSource}` es una URL de Figma y tienes el servidor **Figma MCP** activo:
   - Invoca `get_variable_defs` para leer los design tokens reales del nodo.
   - Invoca `get_design_context` para obtener la jerarquía Auto-Layout, proporciones de columnas y tipografía.
   - Invoca `get_screenshot` para contrastar el equilibrio visual.
3. Si adjuntaste un recorte PNG 2x mediante **Copilot Vision**:
   - Analiza primero la estructura de cuadrícula (sobre 12 columnas `--container-max: 1440px`, oportunidad de `.spread--spined`), alineaciones, densidad de texto y jerarquía visual antes de escribir código.

## Paso 2 — Traducción al Estándar «Folio Completo» (Sin Código Desechable)
1. No generes JSX ni clases desechables que rompan el prototipo standalone: traduce el diseño a **HTML semántico + CSS sobre `tokens.css` + JavaScript conectado a `AppState`**.
2. Elimina cualquier rastro de *AI Design Slop* o cajas innecesarias: esquinas afiladas (`0px–2px`), cero sombras difusas, separadores `1px solid var(--rule)`, tipografía `Geist` (`300..700`, `ss01 0`) + `Geist Mono` con `tabular-nums` en todas las cifras.
3. Sustituye cualquier gráfico o módulo estático del diseño por una visualización/patrón vivo del catálogo **14 capítulos / 21 figuras (`FIG. 01`–`FIG. 14B`)** en **100 % SVG nativo responsivo** (con `ResizeObserver`, cero dependencias CDN externas, `role="tooltip"` y `#liveRegion`) con etiqueta `FIG. XX`, `Fuente:` y botón **`Ver tabla de datos ↓`**.
4. Sustituye cualquier icono de Figma por SVG inline limpio (`stroke="currentColor"`, `stroke-width="1.65"`). Cero emojis.

## Paso 3 — Validación Inmediata (`verify-folio.mjs`)
1. Ejecuta en terminal:
   ```bash
   node scripts/verify-folio.mjs ${input:targetFile}
   ```
   Corrige cualquier `FAIL` (IDs faltantes, sintaxis JS, balance CSS, emojis o dependencias externas) hasta confirmar **`0 FAIL (exit code 0)`**.
2. Confirma comportamiento limpio en `1440px`, `1280px` y `390px` (incluyendo retícula con tecla `G`, los 7 temas y `@media print`) y recomienda lanzar el handoff a **`folio-critic`** (`/visual-audit-folio`) para la auditoría independiente.
