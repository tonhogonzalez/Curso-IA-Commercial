"""
Evaluador Inmutable (4 Capas) para Autoresearch PySpark -> Databricks.
Compatible con Windows PowerShell / macOS / Linux sin dependencias POSIX externas.

Capas:
  1. Anti-Cheat: verifica SHA-256 contra .eval.sha256 y scope de git diff (solo target).
  2. Guardrail AST: analiza src/target_pipeline.py y veta antipatrones de Driver OOM.
  3. Guardrail Funcional: valida esquema exacto y paridad de datos contra golden output.
  4. Métrica Catalyst Determinista: puntúa Exchange (shuffles), PythonUDFs,
     BroadcastNestedLoopJoin/CartesianProduct, scans duplicados y LOC efectivas.

Uso:
  python autoresearch/eval.py             # evalúa fixtures/
  python autoresearch/eval.py --heldout   # evalúa ../heldout/ (cierre)
"""

from __future__ import annotations

import argparse
import ast
import hashlib
import importlib.util
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
AUTORESEARCH_DIR = Path(__file__).resolve().parent
TARGET_REL_PATH = "src/target_pipeline.py"
TARGET_PATH = ROOT_DIR / TARGET_REL_PATH
SHA_PATH = AUTORESEARCH_DIR / ".eval.sha256"
FIXTURES_DIR = ROOT_DIR / "fixtures"
HELDOUT_DIR = ROOT_DIR.parent / "heldout"

FORBIDDEN_CALLS = {
    "collect",
    "toPandas",
    "take",
    "toLocalIterator",
}


def compute_sha256(file_path: Path) -> str:
    h = hashlib.sha256()
    with file_path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def verify_lock(skip_lock: bool) -> None:
    if skip_lock:
        return
    if not SHA_PATH.exists():
        print("EVAL_LOCK_VIOLATION: falta autoresearch/.eval.sha256. Ejecuta python autoresearch/lock_eval.py")
        sys.exit(2)
    expected = SHA_PATH.read_text(encoding="utf-8").strip().split()[0].lower()
    actual = compute_sha256(Path(__file__).resolve()).lower()
    if expected != actual:
        print(f"EVAL_LOCK_VIOLATION: eval.py fue modificado (esperado {expected[:12]}..., actual {actual[:12]}...).")
        sys.exit(2)


def verify_git_diff_scope() -> None:
    try:
        inside = subprocess.run(
            ["git", "rev-parse", "--is-inside-work-tree"],
            cwd=ROOT_DIR,
            capture_output=True,
            text=True,
            timeout=5,
        )
        if inside.returncode != 0:
            return
        has_parent = subprocess.run(
            ["git", "rev-parse", "--verify", "HEAD~1"],
            cwd=ROOT_DIR,
            capture_output=True,
            text=True,
            timeout=5,
        )
        if has_parent.returncode != 0:
            return
        diff = subprocess.run(
            ["git", "diff", "--name-only", "HEAD~1", "HEAD"],
            cwd=ROOT_DIR,
            capture_output=True,
            text=True,
            timeout=5,
        )
        if diff.returncode != 0:
            return
        changed = [line.strip().replace("\\", "/") for line in diff.stdout.splitlines() if line.strip()]
        outside = [p for p in changed if p != TARGET_REL_PATH]
        if outside:
            print(f"DIFF_SCOPE_VIOLATION: el último commit tocó archivos fuera de {TARGET_REL_PATH}: {outside}")
            sys.exit(3)
    except Exception:
        # Si no hay git inicializado o falla la consulta auxiliar, no bloquea pruebas locales aisladas
        return


def audit_ast_and_loc(target_file: Path) -> tuple[list[str], int]:
    source = target_file.read_text(encoding="utf-8")
    tree = ast.parse(source, filename=str(target_file))
    violations: list[str] = []

    for node in ast.walk(tree):
        if isinstance(node, ast.Call):
            if isinstance(node.func, ast.Attribute):
                attr = node.func.attr
                if attr in FORBIDDEN_CALLS:
                    violations.append(f"L{node.lineno}: llamada prohibida .{attr}() (riesgo OOM Driver)")
                if attr in {"repartition", "coalesce"} and node.args:
                    arg0 = node.args[0]
                    if isinstance(arg0, ast.Constant) and arg0.value == 1:
                        violations.append(f"L{node.lineno}: .{attr}(1) prohibido (cuello de botella en 1 partición)")
            elif isinstance(node.func, ast.Name):
                if node.func.id == "exec" or node.func.id == "eval":
                    violations.append(f"L{node.lineno}: llamada dinámica insegura {node.func.id}()")
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            val = node.value
            if "dbfs:/" in val.lower():
                violations.append(f"L{node.lineno}: ruta dbfs:/ hardcodeada detectada")

    effective_loc = sum(
        1
        for line in source.splitlines()
        if line.strip() and not line.strip().startswith("#")
    )
    return violations, effective_loc


def load_target_module(target_file: Path):
    spec = importlib.util.spec_from_file_location("target_pipeline", str(target_file))
    if spec is None or spec.loader is None:
        raise RuntimeError(f"No se pudo cargar {target_file}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    if not hasattr(module, "transform_cartera"):
        raise AttributeError("src/target_pipeline.py debe definir la función transform_cartera(df_clientes, df_contratos, df_rentabilidad)")
    return module


def load_cases(cases_dir: Path) -> list[Path]:
    if not cases_dir.exists():
        raise FileNotFoundError(
            f"No existe el directorio de casos {cases_dir}. Ejecuta primero: python autoresearch/generate_synthetic_data.py"
        )
    cases = sorted(p for p in cases_dir.iterdir() if p.is_dir() and (p / "golden.json").exists())
    if not cases:
        raise RuntimeError(f"No se encontraron casos con golden.json en {cases_dir}")
    return cases


def assert_case_parity(actual_df, golden_records: list[dict[str, Any]], case_name: str) -> None:
    expected_cols = [
        "id_cliente",
        "mes_cierre",
        "segmento",
        "saldo_circulante",
        "num_contratos",
        "margen_ordinario",
        "ratio_margen_pct",
        "severidad_alerta",
    ]
    if actual_df.columns != expected_cols:
        raise AssertionError(
            f"[{case_name}] Esquema/orden de columnas distinto. Esperado={expected_cols}, Actual={actual_df.columns}"
        )

    actual_rows = [row.asDict(recursive=True) for row in actual_df.orderBy("id_cliente", "mes_cierre").collect()]
    expected_sorted = sorted(golden_records, key=lambda r: (r["id_cliente"], r["mes_cierre"]))

    if len(actual_rows) != len(expected_sorted):
        raise AssertionError(
            f"[{case_name}] Conteo de filas distinto (¿fan-out en JOIN?). Esperado={len(expected_sorted)}, Actual={len(actual_rows)}"
        )

    float_cols = {"saldo_circulante", "margen_ordinario", "ratio_margen_pct"}
    for idx, (act, exp) in enumerate(zip(actual_rows, expected_sorted)):
        for col in expected_cols:
            av, ev = act[col], exp[col]
            if col in float_cols:
                if abs(float(av) - float(ev)) > 1e-4:
                    raise AssertionError(
                        f"[{case_name}] Fila {idx} col '{col}': esperado={ev}, actual={av} (id={exp['id_cliente']})"
                    )
            else:
                if av != ev:
                    raise AssertionError(
                        f"[{case_name}] Fila {idx} col '{col}': esperado={ev!r}, actual={av!r} (id={exp['id_cliente']})"
                    )


def inspect_catalyst_plan(df) -> dict[str, int]:
    # Materializar el plan físico ejecutado (si ya está en memoria o tras acción ligera)
    plan_str = df._jdf.queryExecution().executedPlan().toString()
    shuffles = len(re.findall(r"\bExchange\b", plan_str))
    udfs = len(re.findall(r"\b(BatchEvalPython|ArrowEvalPython|PythonUDF)\b", plan_str))
    cartesian = len(re.findall(r"\b(BroadcastNestedLoopJoin|CartesianProduct)\b", plan_str))
    scans = len(re.findall(r"\b(Scan |LocalTableScan|InMemoryTableScan)\b", plan_str))
    extra_scans = max(0, scans - 3)  # 3 datasets de entrada esperados
    return {
        "shuffles": shuffles,
        "udfs": udfs,
        "cartesian": cartesian,
        "extra_scans": extra_scans,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Evaluador Catalyst Inmutable para PySpark")
    parser.add_argument("--heldout", action="store_true", help="Evaluar sobre ../heldout/ (casos no vistos)")
    parser.add_argument("--skip-lock-check", action="store_true", help="Solo para pruebas iniciales antes de lock_eval.py")
    args = parser.parse_args()

    verify_lock(args.skip_lock_check)
    verify_git_diff_scope()

    if not TARGET_PATH.exists():
        print(f"ERROR: No existe {TARGET_PATH}")
        sys.exit(1)

    violations, effective_loc = audit_ast_and_loc(TARGET_PATH)
    if violations:
        for v in violations:
            print(f"AST_VIOLATION: {v}")
        sys.exit(4)

    cases_dir = HELDOUT_DIR if args.heldout else FIXTURES_DIR
    cases = load_cases(cases_dir)
    target_mod = load_target_module(TARGET_PATH)

    os.environ.setdefault("PYSPARK_PYTHON", sys.executable)
    os.environ.setdefault("PYSPARK_DRIVER_PYTHON", sys.executable)

    from pyspark.sql import SparkSession

    spark = (
        SparkSession.builder.master("local[2]")
        .appName("AutoresearchCatalystEval")
        .config("spark.ui.enabled", "false")
        .config("spark.sql.shuffle.partitions", "4")
        .config("spark.sql.adaptive.enabled", "false")
        .getOrCreate()
    )
    spark.sparkContext.setLogLevel("ERROR")

    total_shuffles = 0
    total_udfs = 0
    total_cartesian = 0
    total_extra_scans = 0
    total_rows = 0

    try:
        for case_dir in cases:
            clientes = json.loads((case_dir / "clientes.json").read_text(encoding="utf-8"))
            contratos = json.loads((case_dir / "contratos.json").read_text(encoding="utf-8"))
            rentabilidad = json.loads((case_dir / "rentabilidad.json").read_text(encoding="utf-8"))
            golden = json.loads((case_dir / "golden.json").read_text(encoding="utf-8"))

            df_cli = spark.createDataFrame(clientes) if clientes else spark.createDataFrame([], "id_cliente string, mes_cierre string, segmento string")
            df_con = spark.createDataFrame(contratos) if contratos else spark.createDataFrame([], "id_contrato string, id_cliente string, mes_cierre string, saldo_dispuesto double")
            df_ren = spark.createDataFrame(rentabilidad) if rentabilidad else spark.createDataFrame([], "id_cliente string, mes_cierre string, margen_ordinario double")

            out_df = target_mod.transform_cartera(df_cli, df_con, df_ren)
            assert_case_parity(out_df, golden, case_dir.name)

            stats = inspect_catalyst_plan(out_df)
            total_shuffles += stats["shuffles"]
            total_udfs += stats["udfs"]
            total_cartesian += stats["cartesian"]
            total_extra_scans += stats["extra_scans"]
            total_rows += len(golden)
    except AssertionError as exc:
        print(f"PARITY_ERROR: {exc}")
        spark.stop()
        sys.exit(5)
    except Exception as exc:
        print(f"RUNTIME_ERROR: {type(exc).__name__}: {exc}")
        spark.stop()
        sys.exit(6)

    spark.stop()

    n = len(cases)
    avg_shuffles = total_shuffles / n
    avg_udfs = total_udfs / n
    avg_cartesian = total_cartesian / n
    avg_extra_scans = total_extra_scans / n

    # Coste estructural determinista Catalyst (menor = mejor)
    metric = (
        avg_shuffles * 10.0
        + avg_udfs * 15.0
        + avg_cartesian * 25.0
        + avg_extra_scans * 4.0
        + effective_loc * 0.05
    )

    suite_name = "heldout" if args.heldout else "fixtures"
    print(f"SUITE: {suite_name} ({n} casos, 100% paridad OK)")
    print(f"metric: {metric:.4f}")
    print(
        f"secondary: shuffles={avg_shuffles:.2f} udfs={avg_udfs:.2f} "
        f"cartesian={avg_cartesian:.2f} extra_scans={avg_extra_scans:.2f} loc={effective_loc} rows={total_rows}"
    )


if __name__ == "__main__":
    main()
