# Download immagini ufficiali Genshin Impact da GitHub API Archive
$imagesDir = ".\public\images"

# Verifica directory
if (-not (Test-Path $imagesDir)) {
    New-Item -ItemType Directory -Path $imagesDir -Force | Out-Null
}

Write-Host "Download immagini ufficiali Genshin Impact..."

# Mappiamo i nomi dei personaggi con il loro ID API
$characters = @(
    @{name="diluc"; apiName="Diluc"},
    @{name="barbara"; apiName="Barbara"},
    @{name="fischl"; apiName="Fischl"},
    @{name="zhongli"; apiName="Zhongli"},
    @{name="venti"; apiName="Venti"},
    @{name="klee"; apiName="Klee"},
    @{name="xiangling"; apiName="Xiangling"},
    @{name="bennett"; apiName="Bennett"},
    @{name="xingqiu"; apiName="Xingqiu"},
    @{name="raiden"; apiName="Raiden Shogun"},
    @{name="hutao"; apiName="Hu Tao"},
    @{name="ganyu"; apiName="Ganyu"},
    @{name="albedo"; apiName="Albedo"},
    @{name="sucrose"; apiName="Sucrose"},
    @{name="mona"; apiName="Mona"},
    @{name="ayaka"; apiName="Kamisato Ayaka"},
    @{name="yoimiya"; apiName="Yoimiya"},
    @{name="xiao"; apiName="Xiao"},
    @{name="eula"; apiName="Eula"},
    @{name="noelle"; apiName="Noelle"},
    @{name="rosaria"; apiName="Rosaria"},
    @{name="keqing"; apiName="Keqing"},
    @{name="beidou"; apiName="Beidou"},
    @{name="ningguang"; apiName="Ningguang"},
    @{name="razor"; apiName="Razor"},
    @{name="lisa"; apiName="Lisa"},
    @{name="kaeya"; apiName="Kaeya"},
    @{name="amber"; apiName="Amber"},
    @{name="diona"; apiName="Diona"}
)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

foreach ($char in $characters) {
    try {
        Write-Host "Scaricando $($char.name)..."
        $url = "https://raw.githubusercontent.com/MoYapro/Genshin-Impact-API-Archives/main/DE/characters/$($char.apiName)/icon.png"
        $filePath = Join-Path $imagesDir "$($char.name).png"
        
        Invoke-WebRequest -Uri $url -OutFile $filePath -ErrorAction Stop -UseBasicParsing
        Write-Host "OK: $($char.name)"
    } catch {
        Write-Host "ERRORE: $($char.name)"
    }
    Start-Sleep -Milliseconds 500
}

Write-Host "Finito! Controlla public/images per le immagini scaricate."
