#!/usr/bin/env python3
import json, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
from openpyxl import load_workbook

EXCEL_ERRORS = {"#REF!", "#DIV/0!", "#VALUE!", "#NAME?", "#N/A", "#NUM!", "#NULL!"}

def audit_workbook(filepath: Path) -> dict:
    wb_val = load_workbook(filepath, data_only=True)
    wb_f = load_workbook(filepath, data_only=False)
    errors_by_type, warnings, total_formulas = {}, [], 0
    for sheetname in wb_f.sheetnames:
        ws_f, ws_v = wb_f[sheetname], wb_val[sheetname]
        for row in ws_f.iter_rows():
            for cell in row:
                vf, vv = cell.value, ws_v[cell.coordinate].value
                coord = f"{sheetname}!{cell.coordinate}"
                if isinstance(vf, str) and vf.startswith("="):
                    total_formulas += 1
                    cleaned = re.sub(r'"[^"]*"', '', vf)
                    if ";" in cleaned:
                        warnings.append(f"{coord}: ';' detected instead of ',' in {vf}")
                    if vf.count("(") != vf.count(")"):
                        warnings.append(f"{coord}: Unbalanced parentheses in {vf}")
                for cand in (vv, vf):
                    if isinstance(cand, str) and cand.strip() in EXCEL_ERRORS:
                        errors_by_type.setdefault(cand.strip(), []).append(coord)
    total_err = sum(len(v) for v in errors_by_type.values()) + len(warnings)
    return {
        "status": "success" if total_err == 0 else "errors_found",
        "total_formulas": total_formulas,
        "total_errors": total_err,
        "errors": errors_by_type,
        "syntax_warnings": warnings[:25]
    }

if __name__ == "__main__":
    p = Path(sys.argv[1])
    print(json.dumps(audit_workbook(p), indent=2, ensure_ascii=False))
