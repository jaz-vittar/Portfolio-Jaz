# Convierte las capturas de esta carpeta en versiones livianas para el portfolio.
#
# Cómo usarlo:
#   1. Guardá la captura original (.png o .jpg) en esta carpeta, ej: mi-proyecto.png
#   2. Clic derecho sobre este archivo → "Ejecutar con PowerShell"
#      (o en la terminal de VS Code:  .\capturas-originales\optimizar.ps1)
#   3. Se crea public/mi-proyecto.jpg (1400 px de ancho, ~100-200 KB)
#   4. En src/data/portfolio.js usala así:  image: '/mi-proyecto.jpg'
#
# Solo convierte las que todavía no tienen su versión en /public.
# Para volver a generar una, borrá su .jpg de /public y ejecutalo de nuevo.

Add-Type -AssemblyName System.Drawing

$origen  = $PSScriptRoot
$destino = Join-Path (Split-Path $PSScriptRoot -Parent) 'public'
$ancho   = 1400   # el doble de lo que se ve en pantalla, para que se vea nítida
$calidad = 84     # calidad del JPG (0-100)

$codec  = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]$calidad)

$archivos = Get-ChildItem $origen -File | Where-Object { $_.Extension -in '.png', '.jpg', '.jpeg' }

foreach ($archivo in $archivos) {
    $salida = Join-Path $destino ($archivo.BaseName + '.jpg')
    if (Test-Path $salida) {
        Write-Host "Ya existe: $($archivo.BaseName).jpg (se saltea)"
        continue
    }

    $img = [System.Drawing.Image]::FromFile($archivo.FullName)
    $w = [Math]::Min($ancho, $img.Width)
    $h = [int]($img.Height * $w / $img.Width)

    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode     = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode   = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::White)
    $g.DrawImage($img, 0, 0, $w, $h)
    $bmp.Save($salida, $codec, $params)

    $g.Dispose(); $bmp.Dispose(); $img.Dispose()

    $kb = [Math]::Round((Get-Item $salida).Length / 1KB)
    Write-Host "Lista: public/$($archivo.BaseName).jpg  ($w x $h, $kb KB)"
}

Write-Host ""
Write-Host "Terminado. Presioná Enter para cerrar."
Read-Host | Out-Null
