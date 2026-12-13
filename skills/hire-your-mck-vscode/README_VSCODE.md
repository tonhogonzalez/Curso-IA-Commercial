# Kit VS Code + GitHub Copilot — Hire Your McK (ES / €)

Paquete listo para usar en **Visual Studio Code + GitHub Copilot (modo Agente)** en Windows corporativo (incluido trabajo offline con datos internos), adaptado al español (`es-ES`) y a euros (`€`) manteniendo compatibilidad total con `en-US` y `$` / `£`.

---

## 1. Requisitos previos

- **Visual Studio Code** con la extensión **GitHub Copilot Chat** activa.
- **Python 3.10 o superior** (instalación oficial, `py -3`, Anaconda o portátil; el acceso directo de Windows Store en `WindowsApps` no es válido).

---

## 2. Instalación en 1 comando (PowerShell)

Descomprime el archivo ZIP en una carpeta de trabajo, ábrela en PowerShell y ejecuta:

```powershell
.\setup-hire-your-mck.ps1
```

El script crea el entorno virtual `.venv`, instala `python-pptx`, `openpyxl`, `jsonschema` y `pillow`, y compila el caso de ejemplo `iberiatech-copiloto-ia-es.json` en `out-smoke-test\` para confirmar que todo funciona.

### Opciones para entornos corporativos

```powershell
# Con proxy corporativo
.\setup-hire-your-mck.ps1 -Proxy "http://usuario:clave@proxy.empresa:8080"

# Completamente offline desde carpeta local de ruedas (.whl)
.\setup-hire-your-mck.ps1 -Wheelhouse "C:\ti\python-wheels"

# Indicando un ejecutable concreto de Python y sin generar archivos de prueba
.\setup-hire-your-mck.ps1 -PythonPath "C:\Python312\python.exe" -SkipSmokeTest
```

> Si PowerShell bloquea la ejecución de scripts locales en tu equipo, ejecuta primero en esa ventana:
> `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`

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
