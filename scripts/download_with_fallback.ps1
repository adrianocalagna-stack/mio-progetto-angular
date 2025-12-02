# Download con fallback per immagini personaggi
param(
    [string]$ImagesDir = ".\public\images",
    [int]$MinSizeBytes = 10240, # se il file è più piccolo di 10KB lo consideriamo non valido
    [int]$DelayMs = 800
)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

if (-not (Test-Path $ImagesDir)) { New-Item -ItemType Directory -Path $ImagesDir -Force | Out-Null }

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$sourcesFile = Join-Path $scriptDir 'image_sources.json'
if (-not (Test-Path $sourcesFile)) { Write-Error "File sources non trovato: $sourcesFile"; exit 1 }

$sources = Get-Content $sourcesFile -Raw | ConvertFrom-Json

Write-Host "Inizio download immagini con fallback -> $ImagesDir"

foreach ($key in $sources.psobject.Properties.Name) {
    $target = Join-Path $ImagesDir ("$key.png")

    # caching: se esiste e ha dimensione sufficiente, salta
    if (Test-Path $target) {
        try {
            $fi = Get-Item $target
            if ($fi.Length -ge $MinSizeBytes) {
                Write-Host "SKIP (cached): $key -> $(($fi.Length/1KB) -as [int]) KB"
                continue
            } else {
                Write-Host "CACHE TOO SMALL, riscarico: $key ($($fi.Length) bytes)"
            }
        } catch { }
    }

    $urls = $sources.$key
    $downloaded = $false

    foreach ($url in $urls) {
        Write-Host "Provo $key <- $url"
        $tmp = [System.IO.Path]::GetTempFileName()
        try {
            Invoke-WebRequest -Uri $url -OutFile $tmp -UseBasicParsing -TimeoutSec 20 -ErrorAction Stop
            $len = (Get-Item $tmp).Length
            if ($len -ge $MinSizeBytes) {
                Move-Item -Path $tmp -Destination $target -Force
                Write-Host "OK: $key ($($len/1KB) KB)"
                $downloaded = $true
                break
            } else {
                Write-Host "FILE TROPPO PICCOLO ($len bytes). Provo prossimo fallback."
                Remove-Item $tmp -Force -ErrorAction SilentlyContinue
            }
        } catch {
            Write-Host ("ERRORE su " + $url + ": " + $_.Exception.Message)
            Remove-Item $tmp -Force -ErrorAction SilentlyContinue
        }
        Start-Sleep -Milliseconds $DelayMs
    }

    if (-not $downloaded) {
        Write-Host "FALLITO: nessun fallback valido per $key"
    }
}

Write-Host "Fine processo download. Controlla $ImagesDir"
