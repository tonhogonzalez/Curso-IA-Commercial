# Guía Práctica: Maquetas HTML de Alta Calidad con Copilot 365, VS Code y Figma

Cómo pasar de diseños planos y genéricos (*AI Design Slop*) a maquetas interactivas con acabado de producto real para demos comerciales, dashboards multivariables y paneles de control 365.

---

## 1. Diagnóstico: por qué los LLMs generan diseños "planos"

Cuando le pides a un LLM *"hazme un dashboard moderno y limpio"*, el modelo devuelve el **promedio probabilístico** de miles de plantillas básicas en internet. Los síntomas típicos son:

| Síntoma habitual | Por qué ocurre | Qué hace un producto real (nivel Ebury / Kantox / Linear) |
|---|---|---|
| Tipografía plana (`Arial`, `Inter`, `Roboto`) sin contraste | Son las fuentes más frecuentes en datasets | Emparejar una fuente geométrica/humana de UI (`Plus Jakarta Sans`) + una monoespaciada (`JetBrains Mono`) con `tabular-nums` para cifras |
| Degradados morados/azules y fondos `#000` o `#FFF` puros | Es el "look demo AI" por defecto | Neutros ligeramente tintados (p. ej. `#F4F6F9` lienzo vs. `#FFFFFF` superficie; `#070B14` obsidiana vs. `#0F172A` panel) |
| "Tarjeta dentro de tarjeta" (todo con `border-radius` y sombra) | Los LLMs envuelven cada bloque en un `<div class="card">` | Mezclar tiras KPI separadas por líneas finas (`1px`), paneles asimétricos, tablas densas *full-bleed* y espacio negativo |
| Datos de relleno irreales (`Producto A`, `$12,345`) | Sin contexto de negocio, el modelo inventa lo mínimo | Datos creíbles del sector (`EUR/USD 1.0842`, `+18.4 bps`, `SAP S/4HANA`, `IBAN`, `Maker-Checker`) |
| Pantallas estáticas (botones que no hacen nada) | El prompt solo pide "la visual" | Estado compartido en JS: un filtro, slider o botón recalcula KPIs, gráficos, tablas y abre modales/drawers |
| Ausencia de micro-interacciones | Faltan transiciones, `hover`, estados activos | Destellos sutiles en precios, barras de cuenta atrás, transiciones limpias y *toasts* de confirmación |

---

## 2. Reparto inteligente del flujo: Copilot 365 vs. VS Code

No uses una sola herramienta para todo. Divide **negocio** y **construcción visual**:

```text
[1] Copilot 365 (Word / Excel / Loop / Chat)
      ↓  Define pantallas, variables, reglas de negocio, KPIs y dataset realista (JSON/CSV)
[2] Figma (opcional: capturas recortadas en alta resolución)
      ↓  Aporta la composición visual, jerarquía y proporciones
[3] VS Code + GitHub Copilot (Agent Mode + Vision)
      ↓  Aplica design tokens + reglas anti-slop → genera HTML/CSS/JS interactivo
[4] Segunda pasada de crítica visual en VS Code
      ↓  Pule jerarquía, espaciado, estados y contrastes
```

### Qué hacer en Copilot 365
- **Especificación funcional breve** (no párrafos largos): lista de vistas, quién las usa (CFO, tesorero, comercial), decisiones que toma en cada pantalla.
- **Matriz de variables y fórmulas**: si es un panel multivariable, define aquí qué sliders/filtros existen, sus rangos y la fórmula exacta que actualiza los KPIs.
- **Generación de datos realistas**: pídele una tabla de 15–20 registros reales del sector (sin nombres tipo *John Doe* ni *Acme Corp*) y expórtala como JSON para pegarla en tu maqueta.

### Qué hacer en VS Code con GitHub Copilot
- Mantener **un sistema de tokens** (variables CSS) que se reutiliza en todas las pantallas.
- Pasar **capturas de Figma recortadas** en el chat de Copilot (Vision) para clavar proporciones, alineaciones y estilo.
- Trabajar en **modo Agent** con instrucciones de repositorio (`.github/copilot-instructions.md`) para que no vuelva a caer en estilos planos.

---

## 3. Las 6 técnicas que multiplican la calidad visual

### Técnica 1 — Define Design Tokens antes de maquetar
Antes de pedir ninguna pantalla, exige una jerarquía de **3 niveles de superficie**, bordes sutiles (`1px` con baja opacidad) y **dos tipografías** (UI + Monoespaciada tabular):
- En modo claro: fondo gris-azulado suave (`#F4F6F9`), paneles blancos (`#FFFFFF`), barra lateral oscura de alto contraste (`#0A101F`).
- En modo oscuro: fondo obsidiana (`#070B14`), paneles pizarra (`#0F172A`), bordes de cristal (`rgba(148,163,184,0.12)`).
- **Regla de oro financiera/analítica**: todas las cifras llevan `font-variant-numeric: tabular-nums` para que al cambiar o actualizarse en vivo no "bailen" horizontalmente.

### Técnica 2 — Restricciones negativas (*Anti-Slop Rules*)
Los LLMs obedecen mucho mejor lo que les **prohíbes explícitamente** que adjetivos vagos como *"elegante"* o *"premium"*. Coloca un archivo `.github/copilot-instructions.md` en tu carpeta de prototipos (plantilla en la sección 4).

### Técnica 3 — Flujo óptimo Figma → HTML con Vision
1. **Recorta por bloques**: en lugar de pasar una captura gigante de 4000px de alto, recorta primero el header/sidebar, luego la fila de KPIs y luego la zona principal. El modelo lee mucho mejor paddings, radios y jerarquía de fuente.
2. **Abre tus tokens en una pestaña del editor**: GitHub Copilot usa automáticamente los archivos abiertos como contexto. Mantén abierta la maqueta base o tu hoja de tokens CSS.
3. **Usa archivos `.prompt.md`**: guarda tu plantilla en `.github/prompts/` e invócala en el chat con `/` para no repetir instrucciones cada vez.

### Técnica 4 — Separa Arquitectura, Implementación y Pulido (3 pasos)
Nunca pidas *"hazme la app completa perfecta con 5 vistas y gráficos"* en un único prompt. Funciona muchísimo mejor en 3 iteraciones:
1. **Esqueleto + Tokens + Navegación**: layout base, tema claro/oscuro, tipografías y estado global en JS.
2. **Vistas y Lógica interactiva**: añade una vista compleja cada vez (por ejemplo, primero Mesa de Divisas, luego Simulador Multivariable).
3. **Auditoría Visual ("Segunda Pasada")**: pídele que critique su propio HTML buscando exceso de tarjetas, falta de aire, contraste pobre o estados interactivos ausentes y que lo refactorice sin añadir gráficos innecesarios.

### Técnica 5 — Elige el modelo adecuado en VS Code Copilot
No todos los modelos disponibles en Copilot rinden igual para UI:
- **Modelos frontier de razonamiento y visión** (p. ej., Claude Sonnet / Opus o Gemini Pro según los que tengas habilitados en tu licencia corporativa): úsalos para definir la arquitectura CSS, interpretar capturas de Figma, diseñar gráficos Canvas/SVG y hacer la pasada de pulido visual.
- **Modelos rápidos / mini**: resérvalos para tareas mecánicas (ampliar datos simulados, traducir etiquetas, ajustar un breakpoint o exportar un CSV).

### Técnica 6 — Interactividad de "clase demo" y cero dependencias frágiles
Para demos corporativas en entornos con firewall/proxy:
- **Un único HTML autocontenido**: CSS + JS en el mismo archivo; se envía por Teams o correo y se abre con doble clic.
- **Gráficos Canvas/SVG propios en alta densidad (`devicePixelRatio`)**: nítidos en pantallas Retina/4K, con *crosshair* y *tooltip* al pasar el ratón, sin depender de que un CDN externo cargue.
- **Cero botones muertos**: cada alerta navega a la pantalla correcta pre-rellenando el formulario, cada toggle recalcula KPIs reales, y los botones de acción muestran confirmación visual (*modal* o *toast*).

---

## 4. Kit listo para copiar en tu espacio de trabajo

### A. `.github/copilot-instructions.md` (Reglas Anti-Slop)

```markdown
# Estándares de Prototipos HTML Interactivos

## Objetivo
Construir maquetas HTML autocontenidas con acabado de producto fintech/enterprise real, listas para demos ejecutivas.

## Prohibiciones explícitas (NO HACER)
- NO usar degradados morados/índigo genéricos ni sombras negras pesadas.
- NO usar `#000000` ni `#FFFFFF` como fondo general de página.
- NO envolver cada dato en una tarjeta redondeada independiente ("card-in-card"). Combinar tiras divididas por líneas de 1px, layouts asimétricos y tablas densas.
- NO usar datos de ejemplo genéricos ("Lorem ipsum", "User 1", "$12,345", "Company A").
- NO dejar botones, filtros ni pestañas sin comportamiento funcional.
- NO depender de librerías JS externas por CDN para gráficos o lógica (usar Canvas/SVG nativo y Vanilla JS).

## Obligatorio
- Definir variables CSS (`:root`) para 3 niveles de superficie, bordes sutiles, tipografía y acentos semánticos (primario, positivo, alerta, riesgo).
- Soportar cambio de tema (Claro institucional / Oscuro) si aplica al tipo de demo.
- Tipografía dual: UI moderna (`Plus Jakarta Sans` con fallback del sistema) + Monoespaciada (`JetBrains Mono`) para cifras, ratios e IDs con `font-variant-numeric: tabular-nums`.
- Todas las interacciones deben reflejarse en un estado JS compartido (KPIs, badges, gráficos y tabla se actualizan entre sí).
- Incluir micro-interacciones sobrias: estados `hover`/`focus-visible`, transiciones de 150–220ms, tooltips en gráficos y notificaciones toast.
```

### B. `.github/prompts/figma-to-mockup.prompt.md` (Prompt reutilizable para capturas)

```markdown
---
description: Convierte una captura de Figma en un bloque HTML/CSS/JS interactivo fiel al sistema de diseño.
---

Actúa como Principal Product Designer y Frontend Architect especializado en software financiero/analítico B2B.

Analiza la captura de Figma adjunta y construye su versión HTML/CSS/JS interactiva respetando estas reglas:
1. **Estructura y proporción**: Respeta el ritmo de columnas, alineación, jerarquía visual y espacio negativo de la imagen. Traduce los contenedores a Flexbox/CSS Grid limpio.
2. **Tokens y color**: Usa las variables CSS del archivo abierto en el editor (o crea un bloque `:root` coherente). Evita clonar píxeles muertos; usa escalas consistentes de espaciado (4/8px).
3. **Interactividad real**: Identifica qué elementos sugieren interacción (filtros, pestañas, sliders, filas de tabla, CTAs) e impleméntalos con estado reactivo en JS y datos realistas en español.
4. **Gráficos**: Si la captura muestra un gráfico, impleméntalo en `<canvas>` con `devicePixelRatio` nítido o `<svg>` limpio, incluyendo hover/tooltip.
5. **Salida**: Código limpio, sin placeholders ni comentarios tipo `// TODO`.
```

### C. Prompt de Segunda Pasada (Auditoría de Calidad Visual)

Úsalo siempre cuando la maqueta ya funciona pero todavía la ves "plana":

```text
Actúa como Director de Diseño de Producto revisando esta maqueta antes de una demo con Dirección.
Haz una crítica directa identificando síntomas de "diseño plano / AI slop":
- Exceso de bordes o tarjetas innecesarias
- Falta de jerarquía entre el dato principal y el contexto secundario
- Alineación o contraste mejorables en cifras y tablas
- Estados interactivos ausentes (hover, activo, vacío, confirmación)
- Gráficos poco legibles o sin feedback al pasar el ratón

Después, aplica directamente las mejoras en el código SIN añadir secciones nuevas ni recargar la pantalla: prioriza precisión, aire, contraste tipográfico y fluidez.
```

---

## 5. Checklist rápido antes de enseñar una demo

- [ ] ¿Se entiende la pantalla principal en **3 segundos** sin que tengas que explicarla?
- [ ] ¿Las cifras clave alinean bien verticalmente (`tabular-nums`) y tienen contexto (variación, objetivo o unidad)?
- [ ] ¿Hay **al menos un flujo completo** de extremo a extremo (ej. detectar alerta → operar → confirmar → ver en tabla → aprobar)?
- [ ] ¿Funciona un **simulador multivariable** o filtro que recalcula KPIs y gráfico en directo?
- [ ] ¿Se abre bien en **1080p y portátil 1440px** sin texto cortado ni solapamientos?
- [ ] ¿Se puede abrir con doble clic sin conexión a internet ni errores en consola?
