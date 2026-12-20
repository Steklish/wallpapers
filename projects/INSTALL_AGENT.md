# Agent Installation Guide: WH Dual-Light Space Marine (Wallpaper Engine)

This guide is written for an AI agent installing `wh_wallpaper.zip` into **Wallpaper Engine** on a Windows machine.

---

## 1. Prerequisites & Expected Archive Structure

- **Target OS:** Windows 10 / 11 with **Wallpaper Engine** installed.
- **Archive:** `wh_wallpaper.zip` (~16 MB), containing the `wh/` folder (all 30 runtime files: 5 characters, 6 backgrounds, foreground layer, static grain texture, surface grids, and engine code) plus `INSTALL_AGENT.md`:
  - Core: `index.html`, `style.css`, `wallpaper.js`, `surface_grid.js`, `project.json`, `preview.jpg`, `noise.png`
  - Characters (albedo + normal): `marine.png`/`marine_normals.jpg`, `ec.png`/`ec_normals.jpg`, `dt.png`/`dt_normals.jpg`, `hollow.png`/`hollow_normals.jpg`, `cyber.png`/`cyber_normals.jpg`
  - Backgrounds (albedo + normal + fg): `bg.jpg`/`bg_normals.jpg`, `bg_forge.jpg`/`bg_forge_normals.jpg`, `bg_eye.jpg`/`bg_eye_normals.jpg`/`fg_eye.png`, `bg_church.jpg`/`bg_church_normals.jpg`, `bg_fever.jpg`/`bg_fever_normals.jpg`, `bg_cyber.jpg`/`bg_cyber_normals.jpg`

---

## 2. Step 1 — Locate the Wallpaper Engine Directory

Run PowerShell to detect where Wallpaper Engine is installed (checks running process first, then common Steam / custom library paths):

```powershell
$weExe = (Get-Process -Name wallpaper32, wallpaper64, ui32 -ErrorAction SilentlyContinue |
          Select-Object -First 1 -ExpandProperty Path)

if ($weExe) {
    $weDir = Split-Path -Parent $weExe
    if ((Split-Path -Leaf $weDir) -eq "bin") { $weDir = Split-Path -Parent $weDir }
} else {
    $candidates = @(
        "C:\Program Files (x86)\Steam\steamapps\common\wallpaper_engine",
        "C:\Program Files\Steam\steamapps\common\wallpaper_engine",
        "D:\SteamLibrary\steamapps\common\wallpaper_engine",
        "E:\SteamLibrary\steamapps\common\wallpaper_engine"
    )
    $weDir = $candidates | Where-Object { Test-Path (Join-Path $_ "wallpaper32.exe") } | Select-Object -First 1
}

if (-not $weDir) {
    throw "Wallpaper Engine directory not found. Ask the user for their wallpaper_engine install path."
}

$projectsDir = Join-Path $weDir "projects\myprojects"
New-Item -ItemType Directory -Path $projectsDir -Force | Out-Null
Write-Output "Detected Wallpaper Engine projects directory: $projectsDir"
```

---

## 3. Step 2 — Extract `wh_wallpaper.zip`

Replace `$zipPath` with the actual path to `wh_wallpaper.zip`:

```powershell
$zipPath = "<PATH_TO>\wh_wallpaper.zip"
$targetDir = Join-Path $projectsDir "wh"

if (Test-Path $targetDir) {
    Remove-Item -Path $targetDir -Recurse -Force
}

Expand-Archive -Path $zipPath -DestinationPath $projectsDir -Force

# Guard against accidental double-nesting (wh\wh\project.json)
$nested = Join-Path $targetDir "wh\project.json"
if (Test-Path $nested) {
    Get-ChildItem (Join-Path $targetDir "wh") | Move-Item -Destination $targetDir -Force
    Remove-Item (Join-Path $targetDir "wh") -Recurse -Force
}
```

---

## 4. Step 3 — Verify Installed Files

Confirm all 10 required files exist and `project.json` is valid JSON:

```powershell
$required = @(
    "index.html", "style.css", "wallpaper.js", "surface_grid.js",
    "project.json", "preview.jpg", "marine.png", "marine_normals.jpg",
    "bg.jpg", "bg_normals.jpg"
)

$missing = $required | Where-Object { -not (Test-Path (Join-Path $targetDir $_)) }
if ($missing.Count -gt 0) {
    throw "Missing files after extraction: $($missing -join ', ')"
}

# Validate project.json syntax
$proj = Get-Content (Join-Path $targetDir "project.json") -Raw | ConvertFrom-Json
Write-Output "Verified wallpaper: $($proj.title) (type=$($proj.type), file=$($proj.file))"
```

---

## 5. Step 4 — Load the Wallpaper in Wallpaper Engine

### Option A: CLI Activation (when Wallpaper Engine is already running in the user's desktop session)

```powershell
$weCtl = Join-Path $weDir "wallpaper32.exe"
if (-not (Test-Path $weCtl)) { $weCtl = Join-Path $weDir "wallpaper64.exe" }
$projJson = Join-Path $targetDir "project.json"

& $weCtl -control openWallpaper -file $projJson
```

> **Note for headless/sandboxed agents:** If the agent shell runs outside the interactive desktop session (`WinSta0\Default`), `wallpaper32.exe -control openWallpaper` may fail or report a lock file error while the Wallpaper Engine UI is open. In that case, do **not** kill Wallpaper Engine; instruct the user to use Option B below.

### Option B: Manual Activation in Wallpaper Engine UI

Tell the user to:
1. Open **Wallpaper Engine** → **Installed** tab.
2. Search for **WH Dual-Light Space Marine** (or click **Open Wallpaper → Open Offline Wallpaper** and select `<projectsDir>\wh\project.json`).
3. Click the wallpaper to apply it.

---

## 6. Post-Install Notes & Troubleshooting

- **Audio / Bass Reactivity:** Enabled by default (`"supportsaudioprocessing": true`). If bass reactivity does not respond, verify **Settings → General → Audio Recording Device** in Wallpaper Engine matches the active playback device, and tune **Bass Reactivity Sensitivity** and **Bass Impact Thump / Shake** in the wallpaper's properties panel.
- **Settings Panel:** All 45 lighting, eye-glow, particle, atmosphere, and audio controls are exposed natively in Wallpaper Engine's right-hand properties panel (the on-screen gear button is intentionally omitted for a clean desktop; pressing `S` still toggles the built-in HUD when previewed in a browser).
- **Resetting Defaults:** Click **Reset** in Wallpaper Engine's wallpaper properties panel to restore the curated low-key defaults.
- **No External Dependencies:** The wallpaper is 100% offline/self-contained (single-pass WebGL + 2D canvas overlay). Do not modify `project.json` or re-encode `marine.png` (alpha channel is required for silhouette masking).
