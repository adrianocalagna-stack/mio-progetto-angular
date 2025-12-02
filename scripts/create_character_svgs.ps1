# Definisco i colori per elemento
$elementColors = @{
  'Pyro'    = @{bg='#FF6B3D'; accent='#EE3A24'}
  'Hydro'   = @{bg='#4499FF'; accent='#2B5FB8'}
  'Electro' = @{bg='#B366FF'; accent='#7A2FB8'}
  'Cryo'    = @{bg='#99CCFF'; accent='#5599DD'}
  'Geo'     = @{bg='#FFD700'; accent='#CCAA00'}
  'Anemo'   = @{bg='#66FF99'; accent='#33CC66'}
}

# Dati dei personaggi
# Script per creare SVG dei personaggi Genshin Impact

$basePath = "C:\Users\adric\genshin-library\public\images"

# Definisco i template SVG per elemento
function New-CharacterSVG {
    param([string]$name, [string]$element, [int]$rarity)
    
    $elementColors = @{
        'Pyro'    = @{bg='#FF6B3D'; accent='#EE3A24'; light='#FF8856'}
        'Hydro'   = @{bg='#4499FF'; accent='#2B5FB8'; light='#66B2FF'}
        'Electro' = @{bg='#B366FF'; accent='#7A2FB8'; light='#D699FF'}
        'Cryo'    = @{bg='#99CCFF'; accent='#5599DD'; light='#BBDDFF'}
        'Geo'     = @{bg='#FFD700'; accent='#CCAA00'; light='#FFEE55'}
        'Anemo'   = @{bg='#66FF99'; accent='#33CC66'; light='#99FFBB'}
    }
    
    $colors = $elementColors[$element]
    $rarityStars = "★" * $rarity + "☆" * (5 - $rarity)
    
    $svg = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280" width="200" height="280">
  <defs>
    <linearGradient id="bg_$($name)" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:$($colors.bg);stop-opacity:1" />
      <stop offset="100%" style="stop-color:$($colors.accent);stop-opacity:1" />
    </linearGradient>
    <radialGradient id="skin_$($name)">
      <stop offset="0%" style="stop-color:#F5DEB3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#D2B48C;stop-opacity:1" />
    </radialGradient>
  </defs>
  
  <!-- Background -->
  <rect width="200" height="280" fill="url(#bg_$($name))"/>
  
  <!-- Character illustration -->
  <g transform="translate(100, 70)">
    <!-- Head -->
    <circle cx="0" cy="-20" r="24" fill="url(#skin_$($name))"/>
    
    <!-- Body -->
    <ellipse cx="0" cy="15" rx="20" ry="30" fill="$($colors.accent)" opacity="0.9"/>
    
    <!-- Arms -->
    <ellipse cx="-24" cy="10" rx="8" ry="28" fill="url(#skin_$($name))" transform="rotate(-20 -24 10)"/>
    <ellipse cx="24" cy="10" rx="8" ry="28" fill="url(#skin_$($name))" transform="rotate(20 24 10)"/>
    
    <!-- Element indicator in center -->
    <circle cx="0" cy="15" r="12" fill="$($colors.light)" opacity="0.7"/>
    <text x="0" y="20" font-family="Arial" font-size="20" font-weight="bold" text-anchor="middle" fill="white">✦</text>
    
    <!-- Legs -->
    <rect x="-8" y="45" width="6" height="22" fill="$($colors.accent)" rx="3"/>
    <rect x="2" y="45" width="6" height="22" fill="$($colors.accent)" rx="3"/>
  </g>
  
  <!-- Name plate -->
  <rect x="10" y="225" width="180" height="50" fill="rgba(0,0,0,0.7)" rx="8"/>
  <text x="100" y="245" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle" fill="white">$name</text>
  <text x="100" y="265" font-family="Arial, sans-serif" font-size="11" text-anchor="middle" fill="$($colors.light)">$element • $rarityStars</text>
</svg>
"@
    
    return $svg
}

# Dati dei personaggi
$characters = @(
    @{name='Diluc'; element='Pyro'; rarity=5},
    @{name='Barbara'; element='Hydro'; rarity=4},
    @{name='Fischl'; element='Electro'; rarity=4},
    @{name='Zhongli'; element='Geo'; rarity=5},
    @{name='Venti'; element='Anemo'; rarity=5},
    @{name='Klee'; element='Pyro'; rarity=5},
    @{name='Xiangling'; element='Pyro'; rarity=4},
    @{name='Bennett'; element='Pyro'; rarity=4},
    @{name='Xingqiu'; element='Hydro'; rarity=4},
    @{name='Raiden'; element='Electro'; rarity=5},
    @{name='HuTao'; element='Pyro'; rarity=5},
    @{name='Ganyu'; element='Cryo'; rarity=5},
    @{name='Albedo'; element='Geo'; rarity=5},
    @{name='Sucrose'; element='Anemo'; rarity=4},
    @{name='Mona'; element='Hydro'; rarity=5},
    @{name='Ayaka'; element='Cryo'; rarity=5},
    @{name='Yoimiya'; element='Pyro'; rarity=5},
    @{name='Xiao'; element='Anemo'; rarity=5},
    @{name='Eula'; element='Cryo'; rarity=5},
    @{name='Noelle'; element='Geo'; rarity=4},
    @{name='Rosaria'; element='Cryo'; rarity=4},
    @{name='Keqing'; element='Electro'; rarity=5},
    @{name='Beidou'; element='Electro'; rarity=4},
    @{name='Ningguang'; element='Geo'; rarity=4},
    @{name='Razor'; element='Electro'; rarity=4},
    @{name='Lisa'; element='Electro'; rarity=4},
    @{name='Kaeya'; element='Cryo'; rarity=4},
    @{name='Amber'; element='Pyro'; rarity=4},
    @{name='Diona'; element='Cryo'; rarity=4}
)

# Creo gli SVG
foreach ($char in $characters) {
    $svg = New-CharacterSVG -name $char.name -element $char.element -rarity $char.rarity
    $filename = $basePath + '\' + ($char.name.ToLower()) + '.svg'
    $svg | Out-File -FilePath $filename -Encoding UTF8
    Write-Host "✓ Creato $($char.name).svg"
}

Write-Host "`nTutti gli SVG sono stati creati in $basePath"
