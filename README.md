# Live Wallpapers Collection (Wallpaper Engine)

A collection of custom interactive HTML5 / Canvas / WebGL live wallpapers built for **Wallpaper Engine** on Windows 11, featuring multi-plane 3D parallax, normal-mapped anime & PBR lighting, volumetric fog/particles, procedural brutalist geometry, and DarkReborn typography widgets.

---

## Wallpaper Projects

| Project | Title | Highlights |
| :--- | :--- | :--- |
| [`projects/default_parallax`](projects/default_parallax) | **Default Parallax • Multi-Plane Botanical** | 4-plane depth parallax, deep glow + foreground halation bloom, separate volumetric fog & cursor-reactive bokeh particles, brutalist glitch-grid geometry, dual-layer DarkReborn clock, noise & screen damage overlays, static `lockscreen.png` fallback. |
| [`projects/mage`](projects/mage) | **Mage • Pyromancer Parallax** | Background-only 3D tilt, 6-frame animated character + 12-frame staff flame with distort transform, WebGL normal-mapped matte anime cel-shading, circular oppositional rim light, distance-triggered normal-mapped eye glow + vignette/chroma/curvature boost, DarkReborn calendar & contoured dual-layer clock, static `still_reference.png` fallback. |
| [`projects/wh`](projects/wh) | **WH Dual-Light Space Marine** | Normal-mapped dual lighting, background rim lights, dark atmospheric haze, multiple scene presets, and customizable snow/ash/ember particles. |
| [`projects/ascii_blossom`](projects/ascii_blossom) | **Live ASCII Flower Blossom** | Interactive procedural ASCII botanical garden and fluttering sakura petals reacting to cursor movement, clicks, and drag painting. |
| [`projects/dark_reborn_eyes`](projects/dark_reborn_eyes) | **Arcane Oculus • Dark Reborn** | Floating 3D eyes tracking your cursor with volumetric magic fog, arcane particles, and DarkReborn brutalist typography. |
| [`projects/supernova_acid`](projects/supernova_acid) | **Supernova Acid Chronometer** | Acid-techno chronometer & celestial astrolabe with DarkReborn font, monthly calendar, and multi-plane damage/noise parallax FX. |
| [`projects/nerd_emoji`](projects/nerd_emoji) | **Nerd Emoji 3D • Interactive Cyber Lab** | Interactive 3D Nerd Emoji with real-time gaze tracking, spring squash-and-stretch physics, floating math aura, and telemetry HUD. |
| [`projects/nerd_emoji_punk`](projects/nerd_emoji_punk) | **Nerd Emoji 3D • Paper Punk Edition** | Streetwear risograph zine live wallpaper with 3D Nerd Emoji, paper punk collage slab, and origami widgets. |
| [`projects/parallax_noir`](projects/parallax_noir) | **Parallax Noir (Asset Pack)** | Multi-layer noir parallax image & normal-map assets (`base.jpg`, `layer2–4.png`, `normals.jpg`, `damage.jpg`, `surface_grid.js`). |

---

## Installation Instructions (Wallpaper Engine)

### Method 1: Copy into Wallpaper Engine `myprojects` (Recommended)

1. Clone this repository:
   ```powershell
   git clone https://github.com/Steklish/wallpapers.git
   cd wallpapers
   ```
2. Copy any project folder (or all of them) from `projects/<project_name>` into your Wallpaper Engine `myprojects` directory (default Steam path: `C:\Program Files (x86)\Steam\steamapps\common\wallpaper_engine\projects\myprojects\`):
   ```powershell
   $weMyProjects = "C:\Program Files (x86)\Steam\steamapps\common\wallpaper_engine\projects\myprojects"

   # Install a single project (e.g., default_parallax or mage):
   Copy-Item ".\projects\default_parallax" "$weMyProjects\default_parallax" -Recurse -Force

   # Or install all playable wallpaper projects at once:
   foreach ($name in @("default_parallax","mage","wh","ascii_blossom","dark_reborn_eyes","supernova_acid","nerd_emoji","nerd_emoji_punk")) {
       Copy-Item ".\projects\$name" "$weMyProjects\$name" -Recurse -Force
   }
   ```
3. Open **Wallpaper Engine** → **Installed** tab → select the wallpaper and customize its sliders/colors in the right-hand properties panel.

### Method 2: Open Directly via Wallpaper Engine CLI

You can activate any installed project directly from PowerShell:
```powershell
& "<path-to-wallpaper_engine>\wallpaper32.exe" -control openWallpaper -file "<path-to-myprojects>\<project_name>\project.json"
```

### Method 3: Open via Wallpaper Engine GUI

1. Open **Wallpaper Engine** → click **Open Wallpaper** (bottom-left) → **Open Offline Wallpaper**.
2. Browse to `projects\<project_name>\index.html` (or `project.json` after copying into `myprojects`).

---

## Recommended Wallpaper Engine Settings

- **Settings → General → Override wallpaper image:** Keep **Off** when using clock/calendar wallpapers so Windows Virtual Desktop transitions don't cache a frozen timestamp screenshot.
- **Static Lock Screen / Desktop Fallback:**
  - `projects/default_parallax/lockscreen.png` — clock-free static render for Windows Lock Screen & Desktop fallback.
  - `projects/mage/still_reference.png` — clock/calendar-free static render for Windows Lock Screen & Desktop fallback.

---

## Optional: Hardware Telemetry Daemon (`wallpaper_service.py`)

For HUD-enabled wallpapers (`ascii_blossom`, `nerd_emoji`, `supernova_acid`) that display live CPU, RAM, battery, Wi-Fi, and Bluetooth metrics:

```powershell
pip install psutil
python wallpaper_service.py
```

The service listens locally on `http://127.0.0.1:28751/api/system_status`.
