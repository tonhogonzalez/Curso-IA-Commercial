# Kit VS Code + GitHub Copilot — Hire Your McK (ES / €)

Paquete listo para usar en **Visual Studio Code + GitHub Copilot (modo Agente)** en Windows corporativo (incluido trabajo offline y equipos con **PowerShell bloqueado por política GPO**), adaptado al español (`es-ES`) y a euros (`€`) manteniendo compatibilidad total con `en-US` y `$` / `£`.

---

## 1. Requisitos previos

- **Visual Studio Code** con la extensión **GitHub Copilot Chat** activa (y extensión Python oficial de Microsoft para crear `.venv` desde interfaz gráfica si prefieres no abrir terminal).
- **Python 3.10 o superior** (instalación oficial, `py -3`, Anaconda o portátil; el alias de Microsoft Store en `WindowsApps` no es válido).

---

## 2. Instalación sin PowerShell (recomendada en Windows corporativo)

> Por diseño, `.vscode/settings.json` fija `"python.terminal.activateEnvironment": false` y `"terminal.integrated.defaultProfile.windows": "Command Prompt"` para que VS Code **no intente ejecutar `Activate.ps1`** cuando PowerShell está en modo `Restricted`. No necesitas activar el entorno en el terminal: basta con invocar directamente `.venv\Scripts\python.exe`.

### Método A (sin terminal — 100% interfaz gráfica de VS Code)

1. Descomprime el archivo ZIP y abre la carpeta en **VS Code** (`File -> Open Folder`).
2. Pulsa `Ctrl+Shift+P` y ejecuta **`Python: Create Environment...`**.
3. Elige **`Venv`**, selecciona tu intérprete **Python 3.10+** y marca `.github\skills\hire-your-mck\scripts\requirements.txt` cuando VS Code pregunte por las dependencias.
4. Abre Copilot Chat en modo **Agent** y prueba `/deck-compilar` sobre `.github/skills/hire-your-mck/examples/iberiatech-copiloto-ia-es.json`.

### Método B (desde Símbolo del sistema / `cmd.exe`, cero PowerShell)

Abre `cmd.exe` (o el terminal integrado **Command Prompt** de VS Code) en la carpeta descomprimida y ejecuta:

```bat
python setup_kit.py
```

El script `setup_kit.py` (Python puro de biblioteca estándar) crea `.venv`, instala `python-pptx`, `openpyxl`, `jsonschema` y `pillow`, y compila el ejemplo `iberiatech-copiloto-ia-es.json` en `out-smoke-test\` para confirmar que todo funciona.

#### Opciones de `setup_kit.py` para entornos corporativos

```bat
:: Con proxy corporativo
python setup_kit.py --proxy http://usuario:clave@proxy.empresa:8080

:: Completamente offline desde carpeta local de ruedas (.whl)
python setup_kit.py --wheelhouse C:\ti\python-wheels

:: Usar un Python ya configurado sin crear .venv
python setup_kit.py --no-venv

:: Instalar sin generar archivos de prueba
python setup_kit.py --skip-smoke-test
```

#### Equivalente manual en 3 comandos planos (`cmd.exe`)

```bat
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r .github\skills\hire-your-mck\scripts\requirements.txt
.venv\Scripts\python.exe .github\skills\hire-your-mck\scripts\check.py .github\skills\hire-your-mck\examples\iberiatech-copiloto-ia-es.json
```

### Alternativa opcional (PowerShell clásico)

Si tu equipo sí permite scripts locales `.ps1` y prefieres PowerShell, se incluye de forma opcional `setup-hire-your-mck.ps1`:

```powershell
.\setup-hire-your-mck.ps1
```

*(Admite `-PythonPath`, `-Proxy`, `-Wheelhouse` y `-SkipSmokeTest`.)*

---

## 3. Cómo usarlo en VS Code (GitHub Copilot)

1. Abre la carpeta descomprimida en **VS Code** (`File -> Open Folder`).
2. Abre el panel de **Copilot Chat** y selecciona el modo **Agent** (Agente).
3. La configuración `.vscode/settings.json` activa automáticamente la skill en `.github/skills/hire-your-mck/SKILL.md` y los tres comandos slash en `.github/prompts/`:

| Comando en Copilot Chat | Para qué sirve |
|---|---|
| `/deck-ejecutivo` | Guiarte paso a paso desde tus notas o tablas hasta `.json` + `.pptx` + `-sources.xlsx` |
| `/deck-compilar` | Validar un `.json` existente con `check.py` y compilarlo con `render.py` hasta lograr 0 avisos |
| `/deck-auditar` | Auditar un `.json` (reglas `B/A/V/D`, fórmulas y `decision_audit`) sin sobrescribir archivos |

---

## 4. Qué genera cada ejecución

A partir de `<tu-caso>.json`, `render.py` genera en la carpeta elegida:

- **`<tu-caso>.pptx`**: presentación panorámica 16:9 con gráficos editables, portada, resumen ejecutivo, separadores de sección, anexo y próximos pasos en español (cuando `meta.language` es `"es-ES"`).
- **`<tu-caso>-sources.xlsx`**: libro Excel auditable con índice por diapositiva, extractos literales, calificación de fuentes y la pestaña **`Calculations`** con fórmulas `=...` en vivo.

### Temas visuales disponibles (`meta.theme` o `--theme`)

`corporate` (nuevo: azul marino corporativo + Arial), `navy`, `slate`, `forest`, `crimson`, `mono`, `vivid`, `terracotta`.

---

## 5. Adaptaciones sobre el proyecto original

Basado en [hire-your-mck](https://github.com/brianlee0113/hire-your-mck) bajo licencia MIT (`LICENSE`), con parches retrocompatibles:
- Soporte `language: "es-ES"` en esquema y diccionario `I18N` de `pptx_render.py` (mantiene `en-US` intacto).
- Soporte de divisas en `€` (`€M`, `€K`, `€B`) y `£` en `check.py` y `pptx_render.py`.
- Corrección de indentación en la regla `A-13` de `check.py` para evitar el error `NameError` en decks largos.
- Nuevo tema `"corporate"` (`arial`) en `templates/themes.json`.
- Instalador `setup_kit.py` 100% Python estándar y perfil `Command Prompt` sin `Activate.ps1` para evitar bloqueos GPO de PowerShell.
