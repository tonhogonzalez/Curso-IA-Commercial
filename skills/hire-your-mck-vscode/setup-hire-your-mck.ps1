<#
.SYNOPSIS
    Configura el entorno local Python (.venv) para Hire Your McK en VS Code (Windows).
.DESCRIPTION
    Crea o reutiliza .venv en la raíz del kit, instala python-pptx, openpyxl,
    jsonschema y pillow desde requirements.txt (con soporte para proxy o
    wheelhouse offline), y ejecuta una prueba de humo con check.py y render.py.
.EXAMPLE
    .\setup-hire-your-mck.ps1
.EXAMPLE
    .\setup-hire-your-mck.ps1 -Wheelhouse "C:\paquetes\wheels" -SkipSmokeTest
.EXAMPLE
    .\setup-hire-your-mck.ps1 -PythonPath "C:\Python312\python.exe" -Proxy "http://proxy.empresa:8080"
#>
[CmdletBinding()]
param(
    [string]$PythonPath = "",
    [string]$Proxy = "",
    [string]$Wheelhouse = "",
    [switch]$SkipSmokeTest
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

$ReqFile = Join-Path $Root ".github\skills\hire-your-mck\scripts\requirements.txt"
$CheckScript = Join-Path $Root ".github\skills\hire-your-mck\scripts\check.py"
$RenderScript = Join-Path $Root ".github\skills\hire-your-mck\scripts\render.py"
$SampleSpec = Join-Path $Root ".github\skills\hire-your-mck\examples\iberiatech-copiloto-ia-es.json"
$VenvDir = Join-Path $Root ".venv"
$VenvPython = Join-Path $VenvDir "Scripts\python.exe"

function Test-RealPython {
    param([string]$ExePath, [string[]]$PrefixArgs = @())
    if (-not $ExePath) { return $false }
    if ($ExePath -like "*\WindowsApps\python*") { return $false }
    try {
        $ver = & $ExePath @PrefixArgs -c "import sys; print(f'{sys.version_info.major}.{sys.version_info.minor}')" 2>$null
        if ($LASTEXITCODE -ne 0 -or -not $ver) { return $false }
        $parts = $ver.Trim().Split(".")
        $major = [int]$parts[0]
        $minor = [int]$parts[1]
        return ($major -gt 3) -or ($major -eq 3 -and $minor -ge 10)
    } catch {
        return $false
    }
}

Write-Host "[1/4] Buscando intérprete de Python >= 3.10..." -ForegroundColor Cyan
$ResolvedExe = $null
$ResolvedArgs = @()

if ($PythonPath) {
    if (Test-RealPython -ExePath $PythonPath) {
        $ResolvedExe = $PythonPath
    } else {
        throw "El Python indicado en -PythonPath ('$PythonPath') no es válido o es inferior a 3.10."
    }
}

if (-not $ResolvedExe) {
    $pyLauncher = Get-Command py -ErrorAction SilentlyContinue
    if ($pyLauncher -and (Test-RealPython -ExePath $pyLauncher.Source -PrefixArgs @("-3"))) {
        $ResolvedExe = $pyLauncher.Source
        $ResolvedArgs = @("-3")
    }
}

if (-not $ResolvedExe) {
    foreach ($cmdName in @("python", "python3")) {
        $cmds = Get-Command $cmdName -All -ErrorAction SilentlyContinue
        foreach ($c in $cmds) {
            if ($c.Source -and (Test-RealPython -ExePath $c.Source)) {
                $ResolvedExe = $c.Source
                break
            }
        }
        if ($ResolvedExe) { break }
    }
}

if (-not $ResolvedExe) {
    throw "No se encontró Python >= 3.10 (el alias de Microsoft Store en WindowsApps no sirve). Instala Python 3.11+ o pásalo con -PythonPath."
}

$pyVer = & $ResolvedExe @ResolvedArgs -c "import sys; print(sys.version.split()[0])"
Write-Host "      Usando: $ResolvedExe $($ResolvedArgs -join ' ') (Python $pyVer)" -ForegroundColor Green

Write-Host "[2/4] Preparando entorno virtual .venv..." -ForegroundColor Cyan
if (-not (Test-Path $VenvPython)) {
    & $ResolvedExe @ResolvedArgs -m venv $VenvDir
    if ($LASTEXITCODE -ne 0) { throw "Error al crear .venv" }
} else {
    Write-Host "      .venv ya existe; se reutiliza." -ForegroundColor DarkGray
}

Write-Host "[3/4] Instalando dependencias desde requirements.txt..." -ForegroundColor Cyan
$pipArgs = @("-m", "pip", "install", "--upgrade", "pip")
if ($Proxy) { $pipArgs += @("--proxy", $Proxy) }
if ($Wheelhouse) { $pipArgs += @("--no-index", "--find-links", $Wheelhouse) }
& $VenvPython @pipArgs | Out-Null

$installArgs = @("-m", "pip", "install", "-r", $ReqFile)
if ($Proxy) { $installArgs += @("--proxy", $Proxy) }
if ($Wheelhouse) { $installArgs += @("--no-index", "--find-links", $Wheelhouse) }
& $VenvPython @installArgs
if ($LASTEXITCODE -ne 0) { throw "Error instalando dependencias de requirements.txt" }

if ($SkipSmokeTest) {
    Write-Host "[4/4] Smoke test omitido por -SkipSmokeTest." -ForegroundColor Yellow
    Write-Host "Listo. Abre esta carpeta en VS Code y usa /deck-ejecutivo en Copilot." -ForegroundColor Green
    exit 0
}

Write-Host "[4/4] Ejecutando prueba de humo (check.py + render.py)..." -ForegroundColor Cyan
& $VenvPython $CheckScript $SampleSpec
if ($LASTEXITCODE -ne 0) { throw "check.py falló en la prueba de humo" }

$SmokeOut = Join-Path $Root "out-smoke-test"
& $VenvPython $RenderScript $SampleSpec --out $SmokeOut
if ($LASTEXITCODE -ne 0) { throw "render.py falló en la prueba de humo" }

Write-Host "`nEntorno verificado correctamente." -ForegroundColor Green
Write-Host "Archivos de prueba generados en: $SmokeOut" -ForegroundColor Gray
Write-Host "En VS Code (Copilot Chat en modo Agente) ya puedes usar:" -ForegroundColor Cyan
Write-Host "  /deck-ejecutivo  -> Crear una presentación ejecutiva desde tus datos"
Write-Host "  /deck-compilar   -> Validar y compilar un guion JSON existente"
Write-Host "  /deck-auditar    -> Auditar rigor SCQA, cifras y fuentes de un JSON"
