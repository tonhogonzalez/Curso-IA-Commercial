---
name: folio-data-reconciliation
description: Protocolo agnóstico de ingesta de CSV, JSON, extractos Excel y notas Markdown, esquema canónico de folio-spec.json, verificación matemática obligatoria con tolerancia 0 (KPIs === SVG === tablas) y checklist de anonimización previa a compartir. Úsala al analizar datos o construir folio-spec.json.
---

# Skill: Ingesta, Conciliación Matemática y Privacidad (`folio-spec.json`)

Esta skill garantiza que ningún informe **Folio Completo** contenga cifras inventadas, totales descuadrados o fugas de datos confidenciales.

## 1. Protocolo de Ingesta (CSV / JSON / Excel / Markdown)
1. **Inspección de cabecera y tipos:** detecta delimitador (`,` / `;` / `\t`), separador decimal (`.` europeo vs. anglosajón), símbolos de divisa (`€`, `$`, `%`, `k`, `M`), formatos de fecha y filas de resumen ya presentes en el archivo (excluye filas `"Total"` del cálculo base para no duplicar sumas).
2. **Normalización interna:** convierte todas las magnitudes numéricas a números puros en `folio-spec.json`, manteniendo aparte `unit`, `currency` y `decimals` para el formateo en UI.
3. **Trazabilidad de vacíos:** si falta una celda o columna, consérvala como `null` y documéntala en `dataQuality.warnings`; jamás rellenes huecos con cifras inventadas.

## 2. Verificación Matemática Obligatoria (Tolerancia 0)
Antes de emitir `folio-spec.json`, verifica explícitamente las 5 reglas siguientes:
1. **Identidad de KPIs:** cada KPI de la banda superior debe ser reproducible con una operación determinista sobre `datasets` (`sum`, `weighted_avg`, `count`, `ratio`, `delta`).
2. **Cierre de porcentajes:** en toda barra 100 %, Waffle o reparto por categorías, `Σ(pct) === 100.0 %` (si el redondeo a 1 decimal produce `99.9` o `100.1`, aplica el método del mayor resto y documenta la nota de redondeo).
3. **Puente Waterfall (`FIG. 10B`):** `valor_base + Σ(variaciones_positivas) + Σ(variaciones_negativas) === valor_neto`.
4. **Simetría y coherencia en tablas (`<tfoot>`):** cada fila de totales en `FIG. 02B`, `FIG. 11B` y tablas desplegables coincide exactamente con los valores pintados en los SVG.
5. **Formato de signo:** toda variación o importe negativo se representa como `-€120k`, `-$45.2k`, `-4.2 pp` (nunca `€-120k`).

## 3. Esquema Canónico de `folio-spec.json`
Estructura recomendada para el contrato entre `folio-data-architect` y `folio-ui-builder`:

```json
{
  "meta": {
    "title": "Título editorial con tesis cuantificada",
    "subtitle": "Entradilla ejecutiva de 1–2 frases",
    "organization": "Unidad o departamento",
    "audience": "Audiencia destinataria",
    "period": "Ej. Q3 2026",
    "defaultTheme": "lavender-press",
    "currency": "EUR",
    "locale": "es-ES",
    "targetHtml": "informe-folio.html"
  },
  "privacy": {
    "shareExternally": false,
    "anonymized": false,
    "sensitiveFieldsDetected": [],
    "notes": "Confirmar anonimización antes de compartir fuera del equipo."
  },
  "kpis": [
    {
      "id": "kpi-1",
      "label": "NOMBRE CORTO EN MAYÚSCULAS",
      "value": 7900,
      "formatted": "€7,90M",
      "delta": "+1,28 % vs. objetivo",
      "tone": "pos",
      "formula": "sum(records.ingresos_k)"
    }
  ],
  "chapters": [
    {
      "index": "01",
      "shortTitle": "Resumen",
      "headline": "Titular con hallazgo real",
      "lede": "Frase de contexto cuantificada.",
      "layout": "spread--spined",
      "figures": [
        {
          "figCode": "FIG. 01",
          "archetype": "unit-matrix",
          "title": "Título de la figura",
          "source": "Fuente y fecha de corte",
          "datasetRef": "records"
        }
      ]
    }
  ],
  "datasets": {
    "records": []
  },
  "reconciliation": {
    "recordCount": 0,
    "checksums": [
      { "metric": "total_ingresos_k", "expected": 7900, "computed": 7900, "status": "OK" }
    ],
    "warnings": []
  }
}
```

## 4. Protocolo de Anonimización Previo a Compartir
Recuerda que un informe Folio autocontenido **incrusta los datos directamente dentro del archivo `.html`**. Si el informe saldrá del equipo o se compartirá fuera del tenant interno:
- **Reemplaza identificadores directos (PII):** nombres de personas, correos electrónicos, teléfonos, DNI/NIF/SSN, direcciones, números de cuenta/IBAN o códigos de contrato reales.
- **Usa alias realistas de dominio** (ej. `"Cuenta Norte-01"`, `"Segmento Retail A"`, `"Unidad Industrial B"` — jamás `"Item 1"` ni `"Acme Corp"`).
- **Preserva proporciones matemáticas:** si aplicas un factor de escala confidencial a importes monetarios, aplica el **mismo factor constante** a todas las series y anota `"Cifras indexadas / anonimizadas"` en el colofón (`footer.colophon`) y en el pie `Fuente:`.
- **Audita el HTML final** buscando `@`, teléfonos, IBAN o nombres reales en el bloque `<script>` antes de distribuirlo.
