#!/usr/bin/env python3
"""
Instalador y verificador sin PowerShell para el kit Hire Your McK (VS Code + Copilot).
Usa únicamente la biblioteca estándar de Python >= 3.10 y ejecuta pip / scripts
directamente con el ejecutable de Python (.venv/Scripts/python.exe o sys.executable).
"""

import argparse
import os
import pathlib
import subprocess
import sys


def parse_args():
    parser = argparse.ArgumentParser(
        description="Configura .venv, instala dependencias y ejecuta el smoke test sin PowerShell."
    )
    parser.add_argument(
        "--proxy",
        default="",
        help="URL del proxy corporativo para pip (ej. http://proxy.empresa:8080).",
    )
    parser.add_argument(
        "--wheelhouse",
        default="",
        help="Carpeta local con archivos .whl para instalación 100%% offline sin PyPI.",
    )
    parser.add_argument(
        "--no-venv",
        action="store_true",
        help="No crear .venv; instalar y ejecutar usando el Python actual (sys.executable).",
    )
    parser.add_argument(
        "--skip-smoke-test",
        action="store_true",
        help="Omitir la prueba de humo final con check.py y render.py.",
    )
    return parser.parse_args()


def run_step(cmd, cwd):
    print("+", " ".join(str(x) for x in cmd))
    subprocess.run([str(x) for x in cmd], cwd=str(cwd), check=True)


def main():
    if sys.version_info < (3, 10):
        print(
            f"ERROR: Se requiere Python >= 3.10 (detectado {sys.version.split()[0]}).",
            file=sys.stderr,
        )
        return 1

    args = parse_args()
    root = pathlib.Path(__file__).resolve().parent
    scripts_dir = root / ".github" / "skills" / "hire-your-mck" / "scripts"
    req_file = scripts_dir / "requirements.txt"
    check_script = scripts_dir / "check.py"
    render_script = scripts_dir / "render.py"
    sample_spec = (
        root / ".github" / "skills" / "hire-your-mck" / "examples" / "iberiatech-copiloto-ia-es.json"
    )
    smoke_out = root / "out-smoke-test"

    if args.no_venv:
        py_exe = pathlib.Path(sys.executable)
        print(f"[1/3] --no-venv activo; usando intérprete actual: {py_exe}")
    else:
        venv_dir = root / ".venv"
        py_exe = venv_dir / ("Scripts" if os.name == "nt" else "bin") / (
            "python.exe" if os.name == "nt" else "python"
        )
        print("[1/3] Preparando entorno virtual .venv...")
        if not py_exe.exists():
            run_step([sys.executable, "-m", "venv", venv_dir], root)
        else:
            print(f"      .venv ya existe; se reutiliza ({py_exe}).")

    print("[2/3] Instalando dependencias desde requirements.txt...")
    pip_extra = []
    if args.proxy:
        pip_extra += ["--proxy", args.proxy]
    if args.wheelhouse:
        pip_extra += ["--no-index", "--find-links", args.wheelhouse]

    run_step([py_exe, "-m", "pip", "install", "-r", req_file, *pip_extra], root)

    if args.skip_smoke_test:
        print("[3/3] Smoke test omitido por --skip-smoke-test.")
        print("Listo. Abre esta carpeta en VS Code y usa /deck-ejecutivo en Copilot.")
        return 0

    print("[3/3] Ejecutando prueba de humo (check.py + render.py)...")
    run_step([py_exe, check_script, sample_spec], root)
    smoke_out.mkdir(parents=True, exist_ok=True)
    run_step([py_exe, render_script, sample_spec, "--out", smoke_out], root)

    print("\nEntorno verificado correctamente (sin PowerShell).")
    print(f"Archivos de prueba generados en: {smoke_out}")
    print("En VS Code (Copilot Chat en modo Agente) ya puedes usar:")
    print("  /deck-ejecutivo  -> Crear una presentación ejecutiva desde tus datos")
    print("  /deck-compilar   -> Validar y compilar un guion JSON existente")
    print("  /deck-auditar    -> Auditar rigor SCQA, cifras y fuentes de un JSON")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
