"""
Generador de datasets 100% sintéticos (RGPD-safe) para el caso Circulante x Rentabilidad.
Crea:
  - fixtures/     (5 escenarios base dentro del repo para iterar con /ratchet.run)
  - ../heldout/   (6 escenarios límite fuera del repo para validar al cierre)
"""

from __future__ import annotations

import json
import random
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
FIXTURES_DIR = ROOT_DIR / "fixtures"
HELDOUT_DIR = ROOT_DIR.parent / "heldout"


def compute_golden(clientes: list[dict], contratos: list[dict], rentabilidad: list[dict]) -> list[dict]:
    agg_con: dict[tuple[str, str], tuple[float, int]] = {}
    for row in contratos:
        key = (row["id_cliente"], row["mes_cierre"])
        prev_saldo, prev_cnt = agg_con.get(key, (0.0, 0))
        val = float(row["saldo_dispuesto"]) if row["saldo_dispuesto"] is not None else 0.0
        agg_con[key] = (prev_saldo + val, prev_cnt + 1)

    agg_ren: dict[tuple[str, str], float] = {}
    for row in rentabilidad:
        key = (row["id_cliente"], row["mes_cierre"])
        val = float(row["margen_ordinario"]) if row["margen_ordinario"] is not None else 0.0
        agg_ren[key] = agg_ren.get(key, 0.0) + val

    out = []
    for c in clientes:
        key = (c["id_cliente"], c["mes_cierre"])
        saldo, n_con = agg_con.get(key, (0.0, 0))
        margen = agg_ren.get(key, 0.0)
        ratio = round((margen / saldo) * 100.0, 4) if saldo > 0.0 else 0.0

        if margen < 0.0 or (saldo >= 500_000.0 and ratio < 1.5):
            sev = "ALTA"
        elif saldo >= 100_000.0 and ratio < 2.5:
            sev = "MEDIA"
        else:
            sev = "BAJA"

        out.append(
            {
                "id_cliente": c["id_cliente"],
                "mes_cierre": c["mes_cierre"],
                "segmento": c["segmento"],
                "saldo_circulante": round(saldo, 4),
                "num_contratos": n_con,
                "margen_ordinario": round(margen, 4),
                "ratio_margen_pct": ratio,
                "severidad_alerta": sev,
            }
        )
    return sorted(out, key=lambda r: (r["id_cliente"], r["mes_cierre"]))


def write_case(base_dir: Path, name: str, clientes: list[dict], contratos: list[dict], rentabilidad: list[dict]) -> None:
    case_dir = base_dir / name
    case_dir.mkdir(parents=True, exist_ok=True)
    golden = compute_golden(clientes, contratos, rentabilidad)
    (case_dir / "clientes.json").write_text(json.dumps(clientes, indent=2), encoding="utf-8")
    (case_dir / "contratos.json").write_text(json.dumps(contratos, indent=2), encoding="utf-8")
    (case_dir / "rentabilidad.json").write_text(json.dumps(rentabilidad, indent=2), encoding="utf-8")
    (case_dir / "golden.json").write_text(json.dumps(golden, indent=2), encoding="utf-8")


def build_random_case(seed: int, n_clients: int, month: str, force_skew: bool = False) -> tuple[list[dict], list[dict], list[dict]]:
    rng = random.Random(seed)
    segments = ["EMPRESAS", "PYMES", "CORPORATE"]
    clientes, contratos, rentabilidad = [], [], []

    for i in range(1, n_clients + 1):
        cid = f"CLI_{seed}_{i:04d}"
        clientes.append({"id_cliente": cid, "mes_cierre": month, "segmento": rng.choice(segments)})

        n_con = 25 if (force_skew and i == 1) else rng.choice([0, 1, 2, 3, 4])
        for j in range(1, n_con + 1):
            saldo = round(rng.uniform(15_000.0, 320_000.0), 2)
            contratos.append(
                {
                    "id_contrato": f"CON_{cid}_{j:02d}",
                    "id_cliente": cid,
                    "mes_cierre": month,
                    "saldo_dispuesto": saldo,
                }
            )

        margen = round(rng.uniform(-4_000.0, 18_000.0), 2)
        rentabilidad.append({"id_cliente": cid, "mes_cierre": month, "margen_ordinario": margen})

    return clientes, contratos, rentabilidad


def main() -> None:
    # 1. Fixtures base (5 escenarios dentro del repo)
    for idx in range(1, 6):
        cli, con, ren = build_random_case(seed=100 + idx, n_clients=20 + idx * 5, month=f"20260{idx}")
        write_case(FIXTURES_DIR, f"case_0{idx}_base", cli, con, ren)

    # 2. Held-out (6 escenarios borde fuera del repo Git)
    # H1: Clientes sin contratos y saldos nulos
    write_case(
        HELDOUT_DIR,
        "heldout_01_sin_contratos_y_nulos",
        [
            {"id_cliente": "H1_01", "mes_cierre": "202609", "segmento": "EMPRESAS"},
            {"id_cliente": "H1_02", "mes_cierre": "202609", "segmento": "PYMES"},
        ],
        [
            {"id_contrato": "C_H1_02", "id_cliente": "H1_02", "mes_cierre": "202609", "saldo_dispuesto": None},
        ],
        [
            {"id_cliente": "H1_01", "mes_cierre": "202609", "margen_ordinario": 3200.0},
            {"id_cliente": "H1_02", "mes_cierre": "202609", "margen_ordinario": None},
        ],
    )

    # H2: Riesgo extremo de fan-out (mismo cliente con 8 contratos y 2 registros de rentabilidad)
    write_case(
        HELDOUT_DIR,
        "heldout_02_fanout_extremo",
        [{"id_cliente": "H2_01", "mes_cierre": "202609", "segmento": "CORPORATE"}],
        [{"id_contrato": f"C_H2_{k}", "id_cliente": "H2_01", "mes_cierre": "202609", "saldo_dispuesto": 80_000.0} for k in range(1, 9)],
        [
            {"id_cliente": "H2_01", "mes_cierre": "202609", "margen_ordinario": 5000.0},
            {"id_cliente": "H2_01", "mes_cierre": "202609", "margen_ordinario": 2500.0},
        ],
    )

    # H3: Umbrales exactos de severidad (500k / 1.5%, 100k / 2.5%, margen negativo)
    write_case(
        HELDOUT_DIR,
        "heldout_03_umbrales_severidad",
        [
            {"id_cliente": "H3_ALTA_SALDO", "mes_cierre": "202609", "segmento": "CORPORATE"},
            {"id_cliente": "H3_MEDIA_LIM", "mes_cierre": "202609", "segmento": "EMPRESAS"},
            {"id_cliente": "H3_BAJA_NEG", "mes_cierre": "202609", "segmento": "PYMES"},
        ],
        [
            {"id_contrato": "C1", "id_cliente": "H3_ALTA_SALDO", "mes_cierre": "202609", "saldo_dispuesto": 500_000.0},
            {"id_contrato": "C2", "id_cliente": "H3_MEDIA_LIM", "mes_cierre": "202609", "saldo_dispuesto": 100_000.0},
            {"id_contrato": "C3", "id_cliente": "H3_BAJA_NEG", "mes_cierre": "202609", "saldo_dispuesto": 10_000.0},
        ],
        [
            {"id_cliente": "H3_ALTA_SALDO", "mes_cierre": "202609", "margen_ordinario": 7_499.0},
            {"id_cliente": "H3_MEDIA_LIM", "mes_cierre": "202609", "margen_ordinario": 2_499.0},
            {"id_cliente": "H3_BAJA_NEG", "mes_cierre": "202609", "margen_ordinario": -1.0},
        ],
    )

    # H4-H6: Skew y múltiples meses
    for idx in range(4, 7):
        cli, con, ren = build_random_case(seed=900 + idx, n_clients=35, month=f"20261{idx - 4}", force_skew=True)
        write_case(HELDOUT_DIR, f"heldout_0{idx}_skew_sintetico", cli, con, ren)

    print(f"[OK] Generados 5 casos sintéticos en {FIXTURES_DIR}")
    print(f"[OK] Generados 6 casos held-out en {HELDOUT_DIR}")


if __name__ == "__main__":
    main()
