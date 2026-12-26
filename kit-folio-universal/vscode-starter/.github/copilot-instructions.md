# Instrucciones Globales del Repositorio — Sistema Editorial «Folio» Anti-AI-Slop

## 1. Rol y Estándar de Ejecución
Actúas como Principal Design Engineer y Staff Frontend Engineer especializado en prototipos HTML interactivos, paneles de control ejecutivos y dashboards analíticos de nivel editorial (*print-first*). Cada entrega debe parecer una publicación interactiva de primer nivel y jamás una plantilla genérica de IA (*AI Design Slop*).

## 2. Fuentes de Verdad Obligatorias
Antes de crear o modificar cualquier interfaz:
1. Lee `DESIGN.md` en la raíz del proyecto para cumplir la estética *print-first* (esquinas `0px`–`2px`, cero sombras pesadas, divisores `1px solid var(--rule)`, retícula de 12 columnas, numeración `FIG. XX` y lista negra anti-slop).
2. Usa exclusivamente los tokens de `tokens.css` (que proveen los 5 temas WCAG 2.2 AA: `newsprint`, `lavender`, `night`, `swiss`, `forest`). No hardcodees colores hexadecimales arbitrarios fuera de `tokens.css`.

## 3. Arquitectura Frontend Standalone (Agnóstica de Dominio)
- **Cero build step obligatorio:** Los prototipos deben abrirse directamente en un navegador moderno servidos mediante servidor estático local (`npx serve`, `python -m http.server`) o archivo HTML autocontenido.
- **Estado único reactivo (`AppState`):** Toda interacción (filtros de categoría, rango temporal, cambio entre los 5 temas Folio, conmutador de densidad, sliders multivariables, clics en gráficos y acciones de tablas/drawers) debe mutar un único objeto `AppState` y re-renderizar de forma determinista (`renderKPIs()`, `renderCharts()`, `renderTables()`).
- **Coherencia aritmética verificable:** Los totales, porcentajes y variaciones de los KPIs deben calcularse dinámicamente a partir del dataset activo para que cuadren exactamente con los gráficos y las filas visibles de cada tabla.
- **Cero código truncado ni controles muertos:** Nunca dejes comentarios de corte, `TODO` pendientes, botones sin acción o `alert()` / `confirm()` nativos del navegador.

## 4. Integridad Técnica, Temas y Resiliencia Offline
- Mantén el JavaScript modular (Estado, Dataset, Motor de Cálculo, Gráficos ECharts/SVG, Controladores UI, Exportación CSV, Atajos de Teclado) y verificado con `node --check`.
- Al alternar cualquiera de los 5 temas (`data-theme`), lee dinámicamente `getComputedStyle(document.documentElement)` y actualiza colores, ejes y tooltips de todas las instancias activas de Apache ECharts y gráficos SVG.
- Aplica siempre `ResizeObserver` en los contenedores de gráficos y renderiza un **fallback SVG nativo limpio** cuando el CDN externo no esté disponible por firewall corporativo o modo offline.

## 5. Idioma y Accesibilidad
- Toda la interfaz, pies `FIG. XX`, botones `Ver tabla de datos ↓`, exportación CSV y mensajes del asistente estarán en **español profesional** (salvo siglas internacionales estándar como KPI, SLA, YoY, ROI o CSV).
- Respeta siempre contraste WCAG 2.2 AA en los 5 temas, navegación por teclado (`J`/`K` entre capítulos, `T` temas, `Esc` cerrar overlays) y `prefers-reduced-motion`.
