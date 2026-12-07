"""
Bloqueo y verificación SHA-256 multiplataforma para autoresearch/eval.py.
Sustituye a `chmod 444` y `shasum -a 256` en Windows y POSIX.

Uso:
  python autoresearch/lock_eval.py          # bloquea y guarda .eval.sha256
  python autoresearch/lock_eval.py --unlock # desbloquea para mantenimiento humano
"""

from __future__ import annotations

import argparse
import hashlib
import os
import stat
from pathlib import Path

AUTORESEARCH_DIR = Path(__file__).resolve().parent
EVAL_PATH = AUTORESEARCH_DIR / "eval.py"
SHA_PATH = AUTORESEARCH_DIR / ".eval.sha256"


def compute_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def set_readonly(path: Path, readonly: bool) -> None:
    mode = path.stat().st_mode
    if readonly:
        os.chmod(path, mode & ~(stat.S_IWUSR | stat.S_IWGRP | stat.S_IWOTH))
    else:
        os.chmod(path, mode | stat.S_IWUSR)


def main() -> None:
    parser = argparse.ArgumentParser(description="Bloquea o desbloquea autoresearch/eval.py")
    parser.add_argument("--unlock", action="store_true", help="Permite editar eval.py temporalmente")
    args = parser.parse_args()

    if not EVAL_PATH.exists():
        raise FileNotFoundError(f"No existe {EVAL_PATH}")

    if args.unlock:
        set_readonly(EVAL_PATH, False)
        print(f"[UNLOCK] {EVAL_PATH} marcado como editable. Recuerda ejecutar lock_eval.py tras editarlo.")
        return

    digest = compute_sha256(EVAL_PATH)
    SHA_PATH.write_text(f"{digest}  eval.py\n", encoding="utf-8")
    set_readonly(EVAL_PATH, True)
    print(f"[LOCKED] eval.py -> SHA-256 {digest}")
    print(f"[OK] Hash guardado en {SHA_PATH} y archivo en modo solo-lectura.")


if __name__ == "__main__":
    main()
