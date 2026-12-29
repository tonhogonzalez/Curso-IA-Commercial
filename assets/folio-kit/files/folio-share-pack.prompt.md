---
name: folio-share-pack
description: 'Prepara un informe HTML Folio para compartirlo sin riesgos: audita anonimización de datos embebidos, ejecuta scripts/verify-folio.mjs, comprueba vista de impresión PDF (@media print) y redacta un mensaje ejecutivo listo para correo, Teams o SharePoint.'
argument-hint: "[archivo HTML, ej. informe-folio.html] [canal: correo | teams | sharepoint | pdf] [anonimizar: si | no]"
agent: folio-ui-builder
---

# Misión: Auditoría de Privacidad, Validación QA y Paquete para Compartir («Folio Completo»)

Prepara el archivo `${input:htmlFile:Ruta del informe HTML a preparar (ej. informe-folio.html)}` para distribuirlo por `${input:channel:Canal principal (correo, teams, sharepoint o pdf)}` (anonimización requerida: `${input:anonymize:Escribe 'si' para anonimizar datos sensibles o 'no' si es uso interno controlado}`).

Aplica la skill **`folio-qa-and-export`** (`.github/skills/folio-qa-and-export/SKILL.md`) y la sección de privacidad de **`folio-data-reconciliation`**.

## Paso 1 — Auditoría de Privacidad y Datos Embebidos
Recuerda que un archivo HTML autocontenido incluye su dataset en el código fuente (`<script>` y tablas).
1. Escanea `${input:htmlFile}` buscando posibles datos sensibles sin proteger:
   - Correos electrónicos reales, teléfonos, DNI/NIF/NIE, cuentas IBAN o códigos internos confidenciales.
   - Nombres reales de clientes, proveedores o empleados.
2. Si `${input:anonymize}` es `si` y detectas datos sensibles:
   - Crea una copia limpia **`${input:htmlFile}` → `<nombre>-compartir.html`** (preservando intacto el original) con alias realistas de dominio y proporciones matemáticas idénticas.
   - Añade en el pie `Fuente:` y en `footer.colophon` la nota explícita: `Datos anonimizados para distribución externa`.
3. Si `${input:anonymize}` es `no`, igualmente informa al usuario de cualquier dato sensible presente para que confirme que el canal es interno y autorizado.

## Paso 2 — Puerta Automática `verify-folio.mjs`
1. Ejecuta en terminal sobre el archivo final a compartir:
   ```bash
   node scripts/verify-folio.mjs <archivo-final.html>
   ```
2. Corrige cualquier **`FAIL`** detectado (sintaxis JS, balance CSS, IDs faltantes, emojis o dependencias externas) y vuelve a ejecutar el script hasta confirmar **`0 FAIL (exit code 0)`**.

## Paso 3 — Verificación Offline e Impresión PDF (`@media print`)
1. Confirma que el archivo no requiere conexión a internet ni servidor para funcionar (0 `<script src>` de librerías de gráficos, fallbacks tipográficos de sistema activos).
2. Comprueba si existe bloque **`@media print`**. Si falta y el canal incluye `pdf` o comité ejecutivo, añade un bloque `@media print` limpio que oculte controles flotantes (`header.band`, `.grid-overlay`, `.bulk-bar`, `dialog`, `.copilot-drawer`), ajuste tinta negra sobre fondo blanco y aplique `break-inside: avoid` en figuras SVG.
3. Si modificaste el archivo en este paso, re-ejecuta `node scripts/verify-folio.mjs` para confirmar `exit code 0`.

## Paso 4 — Entrega y Mensaje Ejecutivo Listo para Enviar
Entrega un resumen claro con:
1. **Semáforo de salida:** Privacidad (`Limpio / Anonimizado / Revisar`), `verify-folio.mjs` (`exit 0`), Offline (`OK`) y PDF (`Ctrl+P` en tema `gazette-mono` o `newsprint`).
2. **Instrucciones exactas para el canal elegido (`${input:channel}`):**
   - **Correo:** recomendar comprimir en `.zip` si el filtro corporativo bloquea adjuntos `.html`.
   - **SharePoint / OneDrive / Teams:** incluir aviso breve de **«Descargar y abrir en Edge/Chrome»** (porque la vista previa web de M365 bloquea JavaScript en HTML).
   - **PDF:** pasos rápidos con `Ctrl+P` + activar *Gráficos de fondo*.
3. **Mensaje ejecutivo listo para copiar y pegar** (asunto + 4–6 líneas claras en español con los KPIs clave reales del informe y la instrucción de apertura para el destinatario).
