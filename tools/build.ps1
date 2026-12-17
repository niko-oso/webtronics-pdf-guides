# Сборка PDF-гайдов (A4) и превью страниц через headless Edge
# Запуск: powershell -ExecutionPolicy Bypass -File tools\build.ps1
param([switch]$NoShots)
$root = Split-Path $PSScriptRoot -Parent
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$out = Join-Path $root 'out'; $prev = Join-Path $out 'preview'
New-Item -ItemType Directory -Force $prev | Out-Null
$docs = @(
  @{ html = 'seo-ili-direkt.html';     pdf = 'Webtronics_SEO_ili_Direkt.pdf';             pages = 2 },
  @{ html = 'kak-vybrat-seo-podryadchika.html'; pdf = 'Webtronics_Kak_vybrat_SEO-podryadchika.pdf'; pages = 5 }
)
Add-Type -AssemblyName System.Drawing
foreach ($d in $docs) {
  $src = Join-Path $root $d.html
  if (-not (Test-Path $src)) { continue }
  $url = 'file:///' + ($src -replace '\\', '/' -replace ' ', '%20')
  $pdf = Join-Path $out $d.pdf
  Start-Process -FilePath $edge -ArgumentList @('--headless=new','--disable-gpu','--allow-file-access-from-files','--no-pdf-header-footer','--virtual-time-budget=6000',"--print-to-pdf=`"$pdf`"","`"$url`"") -Wait -WindowStyle Hidden
  "PDF: $pdf"
  if ($NoShots) { continue }
  $png = Join-Path $prev 'tmp.png'
  $h = 24 + $d.pages * (1123 + 24)
  Start-Process -FilePath $edge -ArgumentList @('--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1',"--window-size=794,$h",'--allow-file-access-from-files','--virtual-time-budget=6000',"--screenshot=`"$png`"","`"$url`"") -Wait -WindowStyle Hidden
  $img = [System.Drawing.Image]::FromFile($png)
  for ($i = 0; $i -lt $d.pages; $i++) {
    $bmp = New-Object System.Drawing.Bitmap 794, 1123
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, 794, 1123), (New-Object System.Drawing.Rectangle 0, (24 + $i * 1147), 794, 1123), [System.Drawing.GraphicsUnit]::Pixel)
    $name = [IO.Path]::GetFileNameWithoutExtension($d.html) + ('-p{0}.png' -f ($i + 1))
    $bmp.Save((Join-Path $prev $name)); $g.Dispose(); $bmp.Dispose()
  }
  $img.Dispose(); Remove-Item $png
}
