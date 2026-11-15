---
name: xlsx
description: "Use this skill any time a spreadsheet file is the primary input or output (.xlsx, .xlsm, .csv, .tsv). Trigger for financial modeling, P&L, KPI trackers, and openpyxl/xlsxwriter automation. Do NOT trigger when the primary deliverable is a Word document, HTML report, or standalone database pipeline."
license: Apache-2.0
compatibility: "Python 3.10+ with openpyxl, pandas, lxml, defusedxml."
---

# XLSX Creation, Editing, and Financial Modeling Standard

## 1. Zero-Tolerance Requirements
- Zero formula evaluation errors (#REF!, #DIV/0!, #VALUE!, #NAME?, #N/A, #NUM!).
- Never hardcode calculated totals or ratios; always inject canonical English Excel formulas (`=SUM(...)`, `=INDEX(..., MATCH(...))`).
- Hide native gridlines (`ws.views.sheetView[0].showGridLines = False`) and apply explicit thin borders and auto-fitted column widths (`max_len + 5`, min `12`).

## 2. Institutional Financial Color Coding
- Blue (`#0000FF`): Hardcoded inputs, assumptions, scenario drivers.
- Black (`#000000`): Same-sheet dynamic formulas.
- Green (`#008000`): Cross-sheet links (`='Assumptions'!$B$5`).
- Red (`#FF0000`): External workbook links or critical alerts.

## 3. Critical openpyxl Gotchas
1. `data_only=True` Trap: Saving a workbook opened with `data_only=True` permanently destroys all formulas. Open twice if reading both formulas and cached values.
2. Canonical Formula Syntax: Always use English names (`SUM`, `IFERROR`) and commas (`,`), never semicolons (`;`).
3. Merged Cells: Only the top-left cell of a merged range is writable; others are read-only `MergedCell` objects.
4. `openpyxl.chart` Corruption Prevention:
   - `chart.roundedCorners = False`
   - `chart.legend.overlay = False`
   - Set `.overlay = False` on `chart.title`, `chart.x_axis.title`, `chart.y_axis.title`
   - `chart.x_axis.delete = False` and `chart.y_axis.delete = False`
   - For `DateAxis`, set `chart.y_axis.crossAx = 500`.
