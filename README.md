# Live Wallpapers Collection (Wallpaper Engine)

A collection of custom interactive HTML5 / Canvas / WebGL live wallpapers built for **Wallpaper Engine** on Windows 11, featuring multi-plane 3D parallax, normal-mapped anime & PBR lighting, volumetric fog/particles, brutalist geometry, and DarkReborn typography widgets.

---

## Previews & Projects

### 1. [Default Parallax • Multi-Plane Botanical](projects/default_parallax)
![Default Parallax Preview](previews/default_parallax.jpg)
- 4-plane depth parallax with deep glow + foreground halation bloom, separate volumetric fog & cursor-reactive bokeh particles, brutalist glitch-grid geometry, dual-layer DarkReborn clock, noise & screen damage overlays, and static `lockscreen.png` fallback.

---

### 2. [Mage • Pyromancer Parallax](projects/mage)
![Mage Preview](previews/mage.jpg)
- Background-only 3D perspective tilt, 6-frame animated character + 12-frame staff flame with distort transform, WebGL normal-mapped matte anime cel-shading, circular oppositional rim light, distance-triggered normal-mapped eye glow + vignette/chroma/curvature boost, DarkReborn calendar & contoured dual-layer clock, and static `still_reference.png` fallback.

---

### 3. [WH Dual-Light Space Marine](projects/wh)
![WH Space Marine Preview](previews/wh.jpg)
- Normal-mapped dual lighting, background rim lights, dark atmospheric haze, multiple scene presets, and customizable snow/ash/ember particles.

---

### 4. [Live ASCII Flower Blossom](projects/ascii_blossom)
![ASCII Blossom Preview](previews/ascii_blossom.jpg)
- Interactive procedural ASCII botanical garden and fluttering sakura petals reacting to cursor movement, clicks, and drag painting, with system telemetry HUD.

---

### 5. [Arcane Oculus • Dark Reborn](projects/dark_reborn_eyes)
![Dark Reborn Eyes Preview](previews/dark_reborn_eyes.jpg)
- Floating 3D eyes tracking your cursor with volumetric magic fog, arcane particles, and DarkReborn brutalist typography.

---

### 6. [Supernova Acid Chronometer](projects/supernova_acid)
![Supernova Acid Preview](previews/supernova_acid.jpg)
- Acid-techno chronometer & celestial astrolabe with DarkReborn font, monthly calendar, and multi-plane damage/noise parallax FX.

---

### 7. [Nerd Emoji 3D • Interactive Cyber Lab](projects/nerd_emoji)
![Nerd Emoji Preview](previews/nerd_emoji.jpg)
- Interactive 3D Nerd Emoji with real-time gaze tracking, spring squash-and-stretch physics, floating math aura, and telemetry HUD.

---

### 8. [Nerd Emoji 3D • Paper Punk Edition](projects/nerd_emoji_punk)
![Nerd Emoji Punk Preview](previews/nerd_emoji_punk.jpg)
- Streetwear risograph zine live wallpaper with 3D Nerd Emoji, paper punk collage slab, and origami widgets.

---

### 9. [Parallax Noir (Asset Pack)](projects/parallax_noir)
![Parallax Noir Preview](previews/parallax_noir.jpg)
- Multi-layer noir parallax image & normal-map assets (`base.jpg`, `layer2–4.png`, `normals.jpg`, `damage.jpg`, `surface_grid.js`).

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
