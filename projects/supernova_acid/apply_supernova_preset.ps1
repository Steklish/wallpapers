param(
    [switch]$ApplyNow
)

$src = $PSScriptRoot
$dest = Join-Path $env:LOCALAPPDATA "Lively Wallpaper\Library\wallpapers\supernova_acid"

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " Supernova Acid Chronometer • Lively Wallpaper Installer" -ForegroundColor Yellow
Write-Host " Destination: $dest" -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan

if (!(Test-Path $dest)) {
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
}

# Copy files
Copy-Item (Join-Path $src "*") $dest -Recurse -Force
Write-Host "[+] All preset files, textures, and Dark Reborn fonts copied to Lively Library!" -ForegroundColor Green

# Also ensure LivelyProperties.json is copied to SaveData if needed
$saveDataProps = Join-Path $env:LOCALAPPDATA "Lively Wallpaper\Library\SaveData\wpdata\supernova_acid\1\LivelyProperties.json"
if (Test-Path (Split-Path $saveDataProps)) {
    Copy-Item (Join-Path $src "LivelyProperties.json") $saveDataProps -Force
}

$livelyExe = "C:\Program Files\Lively Wallpaper\Lively.exe"
if (Test-Path $livelyExe) {
    Write-Host "[+] Registering & applying preset in Lively Wallpaper..." -ForegroundColor Cyan
    & $livelyExe setwp --file $dest
    Start-Sleep -Seconds 2
    Write-Host "[✔] Supernova Acid preset is now live on your desktop!" -ForegroundColor Green
    Write-Host "[i] Note: Your previous 'ascii_blossom' wallpaper is safely preserved in your Lively library." -ForegroundColor Yellow
} else {
    Write-Warning "Could not find Lively.exe at standard location: $livelyExe"
}
