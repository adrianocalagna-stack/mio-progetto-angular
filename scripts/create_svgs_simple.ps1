$basePath = "C:\Users\adric\genshin-library\public\images"

$elementColors = @{
    'Pyro'    = '#FF6B3D'
    'Hydro'   = '#4499FF'
    'Electro' = '#B366FF'
    'Cryo'    = '#99CCFF'
    'Geo'     = '#FFD700'
    'Anemo'   = '#66FF99'
}

$characters = @(
    'diluc,Diluc,Pyro,5',
    'barbara,Barbara,Hydro,4',
    'fischl,Fischl,Electro,4',
    'zhongli,Zhongli,Geo,5',
    'venti,Venti,Anemo,5',
    'klee,Klee,Pyro,5',
    'xiangling,Xiangling,Pyro,4',
    'bennett,Bennett,Pyro,4',
    'xingqiu,Xingqiu,Hydro,4',
    'raiden,Raiden,Electro,5',
    'hutao,HuTao,Pyro,5',
    'ganyu,Ganyu,Cryo,5',
    'albedo,Albedo,Geo,5',
    'sucrose,Sucrose,Anemo,4',
    'mona,Mona,Hydro,5',
    'ayaka,Ayaka,Cryo,5',
    'yoimiya,Yoimiya,Pyro,5',
    'xiao,Xiao,Anemo,5',
    'eula,Eula,Cryo,5',
    'noelle,Noelle,Geo,4',
    'rosaria,Rosaria,Cryo,4',
    'keqing,Keqing,Electro,5',
    'beidou,Beidou,Electro,4',
    'ningguang,Ningguang,Geo,4',
    'razor,Razor,Electro,4',
    'lisa,Lisa,Electro,4',
    'kaeya,Kaeya,Cryo,4',
    'amber,Amber,Pyro,4',
    'diona,Diona,Cryo,4'
)

foreach ($charData in $characters) {
    $parts = $charData.Split(',')
    $filename = $parts[0]
    $displayName = $parts[1]
    $element = $parts[2]
    $rarity = [int]$parts[3]
    
    $color = $elementColors[$element]
    $filePath = "$basePath\$filename.svg"
    
    $svg = "<svg xmlns=`"http://www.w3.org/2000/svg`" viewBox=`"0 0 200 240`" width=`"200`" height=`"240`"><rect width=`"200`" height=`"240`" fill=`"$color`"/><circle cx=`"100`" cy=`"80`" r=`"35`" fill=`"#F5DEB3`"/><rect x=`"75`" y=`"120`" width=`"50`" height=`"60`" fill=`"#333333`" rx=`"5`"/><text x=`"100`" y=`"220`" font-family=`"Arial`" font-size=`"14`" font-weight=`"bold`" text-anchor=`"middle`" fill=`"white`">$displayName</text></svg>"
    
    $svg | Out-File -FilePath $filePath -Encoding UTF8
    Write-Host "Creato $filename.svg"
}

Write-Host "Finito! Creati 29 file SVG"
