---
name: folio-design-system
description: 'Contrato visual completo del sistema editorial print-first «Folio Completo»: los 7 temas WCAG 2.2 AA con valores hex exactos y rampa --ramp-100..600, escala tipográfica fluida, retícula de 12 columnas (tecla G), pliegos .spread--spined, <dialog id="themePanel">, colofón y prohibiciones Anti-Slop. Úsala siempre que diseñes, maquetes o revises CSS/HTML Folio.'
---

# Skill: Sistema Editorial Print-First «Folio Completo»

Esta skill define la identidad visual innegociable del sistema **Folio Completo** para cualquier proyecto o sector. Toda interfaz generada debe sentirse como una publicación editorial de datos impresa sobre papel vivo, nunca como un dashboard genérico de IA.

## 1. Geometría, Retícula y Chrome Global
- **Esquinas y sombras:** `border-radius: 0px` en paneles, gráficos, tablas, popovers (`.saved-views-popover`) y barra en lote (`.bulk-bar`); máximo `2px` en botones, inputs y chips. **`box-shadow: none`** en todas las superficies.
- **Separadores:** exclusivamente líneas *hairline* de `1px solid var(--rule)` y `1px solid var(--rule-strong)`. Prohibido encerrar KPIs o bloques en tarjetas repetitivas (*Card Soup*).
- **Retícula 12 columnas:** `--container-max: 1440px`, `--gutter: 24px` (`16px` en `< 640px`), `--outer-margin: clamp(20px, 4vw, 64px)`. Todos los hijos Grid/Flex deben declarar `min-width: 0`.
- **Pliegos con Lomo Central (`.spread--spined`):** cada capítulo vive en `<section class="spread">` con `border-bottom: 1px solid var(--rule)`. En `>= 1024px`, `.spread--spined::before` dibuja un lomo vertical central (`left: 50%`, `1px solid var(--rule)`) separando `.page-left` (`grid-column: 1 / 7`) y `.page-right` (`grid-column: 7 / 13`).
- **Retícula Intercambiable (`.grid-overlay`, tecla `G`):** capa fija `pointer-events: none` de 12 columnas alineada a `--container-max`, activada mediante `body.show-grid`.
- **Cabecera fija (`header.band`, `40px`):** fondo `var(--band)`, texto `var(--band-ink)`, doble folio (`#bandFolioLeft` / `#bandFolioRight`: `002/003`..`106/107`), título vivo del capítulo, barra `.scroll-progress` (`2px`, `transform: scaleX(...)`), paginador `nav.pager-nav` con indicador circular deslizante `.pager-circle` (y `.pager-mobile` `< 900px`), botón `Temas` y botón `AI Copilot`.
- **Footer Colofón (`footer.colophon`):** bloque final de 4 columnas (edición, metodología/fuentes, tipografía/atajos y privacidad/kit) + barra inferior con botón **`Volver arriba ↑`**.

## 2. Los 7 Temas Editoriales WCAG 2.2 AA (Hex Exactos + Rampa `--ramp-100..600`)

Todos los estilos y gráficos SVG leen exclusivamente variables CSS de `tokens.css`. El selector vive en `<dialog id="themePanel" class="theme-panel">` (`400px` desktop / `100vw` móvil) con mini-swatches en vivo, botón **`Restablecer defecto` (`Reset`)**, persistencia pre-paint en `localStorage('folio.theme.v1')`, View Transitions API (`document.startViewTransition` con fallback `html.theme-fading` `180ms`) y desactivación limpia con `@media (prefers-reduced-motion: reduce)`.

| Tema (`data-theme`) | `--paper` / `--paper-raised` | `--ink` / `--band` | Series (`--violet` / `--vermilion` / `--magenta`) | Rampa 6 pasos (`--ramp-100` → `--ramp-600`) |
| :--- | :--- | :--- | :--- | :--- |
| **`lavender-press`** *(Defecto)* | `#e8e6ef` / `#f4f3f8` | `#121116` / `#6c50f6` | `#7c63ff` · `#e2492c` · `#c04bd9` | `#eeecfa` · `#d8d2f7` · `#b5a9f2` · `#8f7dec` · `#6c50f6` · `#492ec4` |
| **`newsprint`** | `#f0eadb` / `#f8f4ea` | `#1a1714` / `#1a1714` | `#2c4f8c` · `#b23a1e` · `#8c6a1c` | `#e8e5dc` · `#cfd6e0` · `#9eb3cc` · `#6283ad` · `#2c4f8c` · `#1b3460` |
| **`night-edition`** *(Dark)* | `#121318` / `#1c1e25` | `#eceaf2` / `#f2b84b` | `#8fa2ff` · `#ff7a59` · `#e58af0` | `#1b1e29` · `#262c42` · `#38446b` · `#5568a6` · `#768be0` · `#9eb0ff` |
| **`gazette-mono`** | `#ffffff` / `#f4f4f4` | `#0a0a0a` / `#0a0a0a` | `#4a4a4a` · `#8c8c8c` · `#6b6b6b` | `#f2f2f2` · `#dcdcdc` · `#b8b8b8` · `#858585` · `#4a4a4a` · `#1a1a1a` |
| **`swiss-poster`** | `#f3f1ec` / `#fbfaf7` | `#111111` / `#d7141a` | `#d7141a` · `#1e4fd6` · `#808080` | `#f5e6e4` · `#ecc2be` · `#e28f89` · `#db5650` · `#d7141a` · `#990c11` |
| **`forest-ochre`** | `#eae6d6` / `#f4f1e6` | `#18201a` / `#24432e` | `#3b7a4b` · `#8f5b06` · `#a5432a` | `#e4e8dc` · `#c6d6c4` · `#95b89a` · `#61966d` · `#3b7a4b` · `#24432e` |
| **`riso-pastel`** | `#f7f2e8` / `#fdfaf4` | `#22203a` / `#d6246e` | `#0074be` · `#d6246e` · `#007f78` | `#e7eef4` · `#c2dcf0` · `#87bce3` · `#4298d1` · `#0074be` · `#004e85` |

### Presupuesto Cromático 90 / 8 / 2
- **90 %** papel (`--paper`, `--paper-raised`) y tinta (`--ink`, `--ink-2`, `--ink-3`).
- **8 %** tintes suaves de apoyo (`--accent-soft`, `--pos-soft`, `--warn-soft`, `--neg-soft`).
- **2 %** acento editorial protagonista (`--accent`, `--band`, serie destacada).

## 3. Tipografía, Escala Fluida y Disciplina Numérica
- **Display/UI:** `'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (`300..700`, `font-feature-settings: "ss01" 0`).
- **Datos/Folios/Tablas:** `'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` (`400;500`).
- **Escala fluida exacta:**
  - `--t-numeral: clamp(96px, 13vw, 232px)`
  - `--t-display: clamp(44px, 5.2vw, 84px)` *(tracking `-0.035em`)*
  - `--t-h2: clamp(32px, 3.4vw, 54px)` *(tracking `-0.025em`)*
  - `--t-kpi: clamp(44px, 4.6vw, 76px)` *(tracking `-0.03em`)*
  - `--t-h3: 24px` · `--t-lede: clamp(18px, 1.5vw, 21px)` · `--t-body: 15px` · `--t-label: 13px` · `--t-micro: 11px`.
- **Regla tabular:** `font-variant-numeric: lining-nums tabular-nums` en TODAS las cifras; alineación derecha (`text-align: right`) en tablas; signo negativo siempre antes del símbolo monetario (`-€120k`, **nunca** `€-120k`).

## 4. Prohibiciones Absolutas (Lista Negra Anti-AI-Slop)
1. **Cero librerías CDN externas de gráficos** (`echarts`, `chart.js`, `plotly`, `highcharts`, `d3`).
2. **Cero emojis Unicode decorativos** en botones, títulos, KPIs, badges o tablas; usar exclusivamente SVG inline minimalista (`stroke-width="1.5"`–`"1.75"`) o flechas/símbolos tipográficos (`↑ ↓ → ← ↕ ✓ × — ·`).
3. **Cero gradientes violeta-azul-cian genéricos**, *glassmorphism*, texto degradado (`bg-clip-text`), bordes `> 2px` en paneles o `box-shadow` difusos.
4. **Cero `Lorem ipsum`**, nombres genéricos (`Item 1`, `Acme Corp`), botones muertos, `alert()`/`confirm()` o animaciones desde `scale(0)`.
