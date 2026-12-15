# Genera public/CV-Jazmin-Vittar-EN.pdf a partir de cv-en.html usando Microsoft Edge.
# Uso: clic derecho → "Ejecutar con PowerShell", o en la terminal de VS Code:
#   powershell -ExecutionPolicy Bypass -File .\cv-fuente\generar-pdf.ps1

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

$html   = Join-Path $PSScriptRoot 'cv-en.html'
$salida = Join-Path (Split-Path $PSScriptRoot -Parent) 'public\CV-Jazmin-Vittar-EN.pdf'
$perfil = Join-Path $env:TEMP 'cv-edge-profile'
$url    = 'file:///' + ($html -replace '\\', '/')

& $edge --headless=new --disable-gpu --no-pdf-header-footer "--user-data-dir=$perfil" "--print-to-pdf=$salida" $url | Out-Null
Start-Sleep -Seconds 3

if (Test-Path $salida) { Write-Host "Listo: public/CV-Jazmin-Vittar-EN.pdf" } else { Write-Host "No se pudo generar el PDF." }
