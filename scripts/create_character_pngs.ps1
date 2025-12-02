# Crea PNG raster per ogni personaggio usando System.Drawing (PowerShell 5.1)
Add-Type -AssemblyName System.Drawing

$basePath = "C:\Users\adric\genshin-library\public\images"
if (-not (Test-Path $basePath)) { New-Item -ItemType Directory -Path $basePath -Force | Out-Null }

$elementColors = @{ Pyro = '#FF6B3D'; Hydro = '#4499FF'; Electro = '#B366FF'; Cryo = '#99CCFF'; Geo = '#FFD700'; Anemo = '#66FF99' }

$characters = @(
    @{file='diluc'; name='Diluc'; element='Pyro'; rarity=5},
    @{file='barbara'; name='Barbara'; element='Hydro'; rarity=4},
    @{file='fischl'; name='Fischl'; element='Electro'; rarity=4},
    @{file='zhongli'; name='Zhongli'; element='Geo'; rarity=5},
    @{file='venti'; name='Venti'; element='Anemo'; rarity=5},
    @{file='klee'; name='Klee'; element='Pyro'; rarity=5},
    @{file='xiangling'; name='Xiangling'; element='Pyro'; rarity=4},
    @{file='bennett'; name='Bennett'; element='Pyro'; rarity=4},
    @{file='xingqiu'; name='Xingqiu'; element='Hydro'; rarity=4},
    @{file='raiden'; name='Raiden'; element='Electro'; rarity=5},
    @{file='hutao'; name='HuTao'; element='Pyro'; rarity=5},
    @{file='ganyu'; name='Ganyu'; element='Cryo'; rarity=5},
    @{file='albedo'; name='Albedo'; element='Geo'; rarity=5},
    @{file='sucrose'; name='Sucrose'; element='Anemo'; rarity=4},
    @{file='mona'; name='Mona'; element='Hydro'; rarity=5},
    @{file='ayaka'; name='Ayaka'; element='Cryo'; rarity=5},
    @{file='yoimiya'; name='Yoimiya'; element='Pyro'; rarity=5},
    @{file='xiao'; name='Xiao'; element='Anemo'; rarity=5},
    @{file='eula'; name='Eula'; element='Cryo'; rarity=5},
    @{file='noelle'; name='Noelle'; element='Geo'; rarity=4},
    @{file='rosaria'; name='Rosaria'; element='Cryo'; rarity=4},
    @{file='keqing'; name='Keqing'; element='Electro'; rarity=5},
    @{file='beidou'; name='Beidou'; element='Electro'; rarity=4},
    @{file='ningguang'; name='Ningguang'; element='Geo'; rarity=4},
    @{file='razor'; name='Razor'; element='Electro'; rarity=4},
    @{file='lisa'; name='Lisa'; element='Electro'; rarity=4},
    @{file='kaeya'; name='Kaeya'; element='Cryo'; rarity=4},
    @{file='amber'; name='Amber'; element='Pyro'; rarity=4},
    @{file='diona'; name='Diona'; element='Cryo'; rarity=4}
)

foreach ($c in $characters) {
    $width = 400; $height = 560
    $bmp = New-Object System.Drawing.Bitmap $width, $height
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

    # background
    $bgColor = [System.Drawing.ColorTranslator]::FromHtml($elementColors[$c.element])
    $g.Clear($bgColor)

    # head (ellipse)
    $skinBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(245,222,179))
    $g.FillEllipse($skinBrush, [int]($width*0.25), [int]($height*0.12), [int]($width*0.5), [int]($width*0.5))

    # body rectangle
    $bodyBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(51,51,51))
    $g.FillRoundedRectangle = $null # ensure method not missing
    $g.FillRectangle($bodyBrush, [int]($width*0.25), [int]($height*0.45), [int]($width*0.5), [int]($height*0.28))

    # element circle
    $elemBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255,255,255))
    $g.FillEllipse($elemBrush, [int]($width*0.4), [int]($height*0.55), [int]($width*0.2), [int]($width*0.2))

    # name text
    $font = New-Object System.Drawing.Font('Arial',24,[System.Drawing.FontStyle]::Bold)
    $textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString($c.name, $font, $textBrush, [System.Drawing.RectangleF]::new(0,$height*0.8,$width,60), $sf)

    # save PNG
    $out = Join-Path $basePath ($c.file + '.png')
    $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose(); $skinBrush.Dispose(); $bodyBrush.Dispose(); $elemBrush.Dispose(); $textBrush.Dispose(); $font.Dispose(); $sf.Dispose()

    Write-Host "Creato $out"
}
Write-Host 'Finito: creati PNG per tutti i personaggi.'
