---
name: folio-qa-and-export
description: Procedimiento operativo de verificación automática con scripts/verify-folio.mjs, inspección local en navegador, exportación CSV UTF-8 BOM, preparación offline de archivo único y guía práctica para compartir el informe Folio por correo/ZIP, SharePoint/OneDrive, Teams o impresión PDF. Úsala al cerrar, verificar o empaquetar cualquier informe HTML Folio.
---

# Skill: Verificación QA, Exportación y Compartición («Folio Completo»)

Esta skill estandariza el cierre técnico de cualquier informe HTML Folio generado en VS Code local para garantizar cero fallos en entrega y compartición fluida por el canal que elija el usuario.

## 1. Puerta Automática en 1 Segundo (`verify-folio.mjs`)
Ejecuta siempre el validador local sin dependencias externas:

```bash
node scripts/verify-folio.mjs <ruta-al-archivo.html>
```

### Qué verifica automáticamente
1. **Estructura HTML5 base (`01`):** existencia, `<!DOCTYPE html>`, `lang`, `charset="UTF-8"`, `viewport`.
2. **Cero librerías CDN de gráficos (`02`):** falla si detecta `echarts`, `chart.js`, `plotly`, `highcharts` o `d3.min.js` en `<script src>`.
3. **Cero emojis decorativos (`03`):** escanea el contenido visible (excluyendo `<style>`/`<script>`) con Unicode `Extended_Pictographic` reportando línea exacta y permitiendo flechas/símbolos tipográficos (`↑ ↓ → ← ↕ ✓ × ! — ·`).
4. **Sintaxis JavaScript (`04`):** compila cada bloque `<script>` inline con `node:vm` (`new vm.Script`).
5. **Balance de llaves CSS (`05`):** comprueba `{` / `}` en todos los bloques `<style>` ignorando comentarios y cadenas.
6. **7 temas WCAG 2.2 AA + reduced-motion (`06`):** verifica `lavender-press`, `newsprint`, `night-edition`, `gazette-mono`, `swiss-poster`, `forest-ochre`, `riso-pastel` y `prefers-reduced-motion`.
7. **Integridad de IDs DOM (`07`):** valida que todo ID referenciado por `getElementById('...')` o `$('...')` exista en el documento.
8. **SVG, accesibilidad, tablas y soporte print/numérico (`08a–08d`):** comprueba `<svg>`, `role="tooltip"`, `aria-live`, `<table>` y `@media print` / `tabular-nums`.

**Regla de salida:** solo se entrega un HTML cuando `verify-folio.mjs` termina con **`exit code 0` (0 FAIL)**.

## 2. Inspección Rápida en Navegador Local (60 segundos)
Abre el HTML directamente con doble clic en Edge/Chrome (o mediante servidor local `npx serve .` / `python -m http.server 4173`) y valida:
- **3 anchos:** `1440px` (escritorio), `1280px` (portátil) y `390px` (móvil) sin barra de scroll horizontal.
- **Atajos:** `G` (retícula 12 columnas), `J` / `K` (navegación entre capítulos), `T` (panel de 7 temas + botón `Restablecer defecto`), `⌘F` / `/` (buscador) y `Esc`.
- **Consola del navegador:** `0` errores en DevTools.
- **Tablas y SVG:** pulsa `Ver tabla de datos ↓` en al menos 2 figuras y comprueba que los totales coinciden con los KPIs.

## 3. Exportación CSV UTF-8 BOM (Compatible con Excel en Español)
Toda función de descarga CSV en un tablero Folio debe anteponer el BOM UTF-8 (`\uFEFF`) y escapar comillas dobles para que Excel abra acentos y eñes correctamente:

```js
function downloadCsv(filename, headers, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))];
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
```

## 4. Preparación para Impresión a PDF (`@media print`)
Incluye un bloque `@media print` mínimo en todo informe destinado a comité o distribución ejecutiva:
- Oculta chrome fijo y controles interactivos no imprimibles (`header.band`, `.grid-overlay`, `.bulk-bar`, `dialog`, `.copilot-drawer`, botones de filtro).
- Fuerza fondo blanco y tinta negra legible (`--paper: #ffffff; --paper-raised: #f7f7f7; --ink: #111111;`) con `print-color-adjust: exact`.
- Aplica `break-inside: avoid` en figuras, bloques KPI y tablas cortas para evitar cortes a mitad de un gráfico SVG.

## 5. Guía Práctica para Compartir el Archivo Final
Antes de enviar el archivo fuera de tu equipo, ejecuta `/folio-share-pack` para revisar la anonimización del JSON embebido. Después elige el canal más conveniente:

| Canal | Cómo compartirlo sin fricción | Nota importante |
| :--- | :--- | :--- |
| **Correo electrónico** | Adjunta el `.html` único o comprímelo en `.zip` (`informe-folio.zip`). | Muchos filtros corporativos (Exchange/Outlook) bloquean adjuntos `.html` directos; empaquetar en `.zip` o compartir enlace de SharePoint/OneDrive lo resuelve al instante. |
| **SharePoint / OneDrive** | Sube el `.html` a la biblioteca del equipo y comparte el enlace. | La vista previa web de SharePoint/OneDrive desactiva JavaScript en archivos `.html` por seguridad; indica al destinatario **«Descargar y abrir con doble clic en Edge/Chrome»**. |
| **Microsoft Teams** | Sube el archivo a la pestaña *Archivos* del canal o adjúntalo en el chat con el mensaje ejecutivo. | Igual que en SharePoint, el receptor debe hacer clic en **Descargar** para interactuar con los filtros y temas en su navegador. |
| **PDF estático (Comité / Móvil)** | Cambia al tema `gazette-mono` o `newsprint`, pulsa **`Ctrl+P` → Guardar como PDF** (activar *Gráficos de fondo*). | Ideal para lectura rápida en móvil o adjunto en presentaciones donde no se necesite interactividad. |
