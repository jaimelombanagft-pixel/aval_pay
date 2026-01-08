$ErrorActionPreference = "Stop"

# Ruta absoluta detectada para npm en el entorno Trae
$npmPath = "c:\Users\jmle\.trae\sdks\versions\node\current\npm.cmd"

Write-Host "Iniciando pruebas E2E usando npm en: $npmPath" -ForegroundColor Cyan

if (-not (Test-Path $npmPath)) {
    Write-Host "Error: No se encontró npm en la ruta esperada: $npmPath" -ForegroundColor Red
    Write-Host "Intentando buscar 'npm' en el PATH..."
    try {
        $npmPath = (Get-Command npm).Source
    } catch {
        Write-Host "No se pudo encontrar npm en el sistema." -ForegroundColor Red
        exit 1
    }
}

$env:ANDROID_HOME = "c:\Users\jmle\AppData\Local\Android\Sdk"
$env:ANDROID_SDK_ROOT = "c:\Users\jmle\AppData\Local\Android\Sdk"

# Ejecutar el comando y redirigir salida
& $npmPath run e2e $args | Tee-Object -FilePath "e2e_output.log"
