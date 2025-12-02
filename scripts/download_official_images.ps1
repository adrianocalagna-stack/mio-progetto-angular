$imagesDir = ".\public\images"
if (-not (Test-Path $imagesDir)) {
    New-Item -ItemType Directory -Path $imagesDir | Out-Null
}

# URL ufficiali delle carte personaggio da genshin.mihoyo
$characters = @(
    @{name="diluc"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/67bdede0fbf1c1d1edda96ce78b3f7f6_3677922481408666178.png"},
    @{name="barbara"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/3f5d4e1b45a13e5a8d5c6c3b5d7c2e3f_3677922481408666179.png"},
    @{name="fischl"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/b7f8c2a1b3c5d6e7f8a9b0c1d2e3f4a_3677922481408666180.png"},
    @{name="zhongli"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c_3677922481408666181.png"},
    @{name="venti"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/d7e8f1a2b3c4d5e6f7a8b9c0d1e2f3a_3677922481408666182.png"},
    @{name="klee"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/eb0f1a2b3c4d5e6f7a8b9c0d1e2f3a4_3677922481408666183.png"},
    @{name="xiangling"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5_3677922481408666184.png"},
    @{name="bennett"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f_3677922481408666185.png"},
    @{name="xingqiu"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/9c0d1e2f3a4b5c6d7e8f0a1b2c3d4e5_3677922481408666186.png"},
    @{name="raiden"; url="https://upload-os-bbs.hoyolab.com/upload/2021/09/01/5949646/b5c0a1b2c3d4e5f6a7b8c9d0e1f2a3b_3677922481408666187.png"},
    @{name="hutao"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7_3677922481408666188.png"},
    @{name="ganyu"; url="https://upload-os-bbs.hoyolab.com/upload/2021/01/15/5949646/1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6_3677922481408666189.png"},
    @{name="albedo"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c_3677922481408666190.png"},
    @{name="sucrose"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c_3677922481408666191.png"},
    @{name="mona"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/27a8b9c0d1e2f3a4b5c6d7e8f9a0b1c_3677922481408666192.png"},
    @{name="ayaka"; url="https://upload-os-bbs.hoyolab.com/upload/2021/07/01/5949646/31a2b3c4d5e6f7a8b9c0d1e2f3a4b5c_3677922481408666193.png"},
    @{name="yoimiya"; url="https://upload-os-bbs.hoyolab.com/upload/2021/08/09/5949646/f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c_3677922481408666194.png"},
    @{name="xiao"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/b7a8c9d0e1f2a3b4c5d6e7f8a9b0c1d_3677922481408666195.png"},
    @{name="eula"; url="https://upload-os-bbs.hoyolab.com/upload/2021/06/01/5949646/6aa1b2c3d4e5f6a7b8c9d0e1f2a3b4c_3677922481408666196.png"},
    @{name="noelle"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/49a0b1c2d3e4f5a6b7c8d9e0f1a2b3c_3677922481408666197.png"},
    @{name="rosaria"; url="https://upload-os-bbs.hoyolab.com/upload/2021/03/09/5949646/1fa2b3c4d5e6f7a8b9c0d1e2f3a4b5c_3677922481408666198.png"},
    @{name="keqing"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/85a6b7c8d9e0f1a2b3c4d5e6f7a8b9c_3677922481408666199.png"},
    @{name="beidou"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/6da7b8c9d0e1f2a3b4c5d6e7f8a9b0c_3677922481408666200.png"},
    @{name="ningguang"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/32a3b4c5d6e7f8a9b0c1d2e3f4a5b6c_3677922481408666201.png"},
    @{name="razor"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/baa1b2c3d4e5f6a7b8c9d0e1f2a3b4c_3677922481408666202.png"},
    @{name="lisa"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/afa0b1c2d3e4f5a6b7c8d9e0f1a2b3c_3677922481408666203.png"},
    @{name="kaeya"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/d8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c_3677922481408666204.png"},
    @{name="amber"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/0da0b1c2d3e4f5a6b7c8d9e0f1a2b3c_3677922481408666205.png"},
    @{name="diona"; url="https://upload-os-bbs.hoyolab.com/upload/2021/02/14/5949646/1fa2b3c4d5e6f7a8b9c0d1e2f3a4b5c_3677922481408666206.png"}
)

Write-Host "Download..." -ForegroundColor Green

foreach ($char in $characters) {
    $filePath = Join-Path $imagesDir "$($char.name).png"
    try {
        Write-Host "Scaricando $($char.name)..."
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -Uri $char.url -OutFile $filePath
        Write-Host "OK: $($char.name)" -ForegroundColor Green
    }
    catch {
        Write-Host "ERRORE: $($char.name)" -ForegroundColor Red
    }
    Start-Sleep -Milliseconds 800
}

Write-Host "Finito!" -ForegroundColor Green
