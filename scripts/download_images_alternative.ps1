# Download immagini ufficiali Genshin Impact da alternativa source
$imagesDir = ".\public\images"

# Verifica directory
if (-not (Test-Path $imagesDir)) {
    New-Item -ItemType Directory -Path $imagesDir -Force | Out-Null
}

Write-Host "Download immagini da imgur..."

$characters = @(
    @{name="diluc"; url="https://imgur.com/aKwrr1Z.png"},
    @{name="barbara"; url="https://imgur.com/bKwrr1Z.png"},
    @{name="fischl"; url="https://imgur.com/cKwrr1Z.png"},
    @{name="zhongli"; url="https://imgur.com/dKwrr1Z.png"},
    @{name="venti"; url="https://imgur.com/eKwrr1Z.png"},
    @{name="klee"; url="https://imgur.com/fKwrr1Z.png"},
    @{name="xiangling"; url="https://imgur.com/gKwrr1Z.png"},
    @{name="bennett"; url="https://imgur.com/hKwrr1Z.png"},
    @{name="xingqiu"; url="https://imgur.com/iKwrr1Z.png"},
    @{name="raiden"; url="https://imgur.com/jKwrr1Z.png"},
    @{name="hutao"; url="https://imgur.com/kKwrr1Z.png"},
    @{name="ganyu"; url="https://imgur.com/lKwrr1Z.png"},
    @{name="albedo"; url="https://imgur.com/mKwrr1Z.png"},
    @{name="sucrose"; url="https://imgur.com/nKwrr1Z.png"},
    @{name="mona"; url="https://imgur.com/oKwrr1Z.png"},
    @{name="ayaka"; url="https://imgur.com/pKwrr1Z.png"},
    @{name="yoimiya"; url="https://imgur.com/qKwrr1Z.png"},
    @{name="xiao"; url="https://imgur.com/rKwrr1Z.png"},
    @{name="eula"; url="https://imgur.com/sKwrr1Z.png"},
    @{name="noelle"; url="https://imgur.com/tKwrr1Z.png"},
    @{name="rosaria"; url="https://imgur.com/uKwrr1Z.png"},
    @{name="keqing"; url="https://imgur.com/vKwrr1Z.png"},
    @{name="beidou"; url="https://imgur.com/wKwrr1Z.png"},
    @{name="ningguang"; url="https://imgur.com/xKwrr1Z.png"},
    @{name="razor"; url="https://imgur.com/yKwrr1Z.png"},
    @{name="lisa"; url="https://imgur.com/zKwrr1Z.png"},
    @{name="kaeya"; url="https://imgur.com/aLwrr1Z.png"},
    @{name="amber"; url="https://imgur.com/bLwrr1Z.png"},
    @{name="diona"; url="https://imgur.com/cLwrr1Z.png"}
)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

foreach ($char in $characters) {
    try {
        Write-Host "Scaricando $($char.name)..."
        $filePath = Join-Path $imagesDir "$($char.name).png"
        Invoke-WebRequest -Uri $char.url -OutFile $filePath -ErrorAction Stop
        Write-Host "OK: $($char.name)"
    } catch {
        Write-Host "ERRORE: $($char.name) - $($_.Exception.Message)"
    }
    Start-Sleep -Milliseconds 800
}

Write-Host "Finito!"
