# Supernova Acid Chronometer • Lively Wallpaper Preset

An interactive typographic live wallpaper inspired by neo-acid gothic design, celestial astrolabe cartography, and antique burnished gold aesthetics (matching the *Hoshimachi Suisei Supernova* aesthetic).

---

## ✦ Key Features

1. **Dark Reborn Hero Typography**:
   - Giant clock label displaying hours, minutes, seconds, and dynamic sub-second cadence progress.
   - Prominent Day of the Week (`SATURDAY`, etc.) with acid thorny spurs and gothic crosses `†`.
   - Full date & astrological sign ephemeris annotation.

2. **Typographic Acid Calendar Widget**:
   - Monthly calendar dynamically rendered for the active month.
   - Highlights the current day with an illuminated antique gold border and jewel accent.
   - Calculates and displays current Moon Phase and illumination percentage (`WAXING GIBBOUS • 84%`).

3. **Multi-Plane 3D Parallax Volume FX**:
   - Uses layered damage and noise textures across varying Z-depths to create a volumetric optical glass effect when moving the mouse:
     - **Layer 0 (Z: -120px)**: Celestial Astrolabe & Constellation star field (Canvas 2D).
     - **Layer 1 (Z: -40px)**: Deep scratches and fractures (`textures/screen_damage.jpg`, `screen` blend).
     - **Layer 2 (Z: -15px)**: Celestial equator axis & Supernova 8-point compass rose.
     - **Layer 3 (Z: 0px)**: The main typographic desktop hub (Clock, Day, Calendar, Telemetry).
     - **Layer 4 (Z: +50px)**: Foreground surface glass damage and dust (`textures/screen_damage_2.png`, `screen` blend).
     - **Layer 5 (Z: +85px)**: CRT film noise & grain (`textures/noise.png`, `soft-light` blend).
     - **Layer 6 (Dynamic)**: Specular radial light flare gliding across the glass and lettering under the mouse cursor.

4. **Lively Wallpaper IPC Protocol**:
   - Fully supports Lively properties: theme dropdown, parallax depth slider, scratch/noise opacities, 24h toggle, audio reactivity.
   - Audio reactive: reacts to system audio frequencies and pulses the cadence visualizer and starburst core.
   - Safe execution: guarded animation loop preventing first-frame freezes.

---

## ✦ How to Use

### 1. Instant Browser Preview
Double-click `launch_preview.bat` or run:
```powershell
python d:\Duty\walpappers\presets\supernova_acid\preview.py
```
This opens `http://127.0.0.1:8089/index.html` in your browser.

### 2. Apply to Lively Wallpaper
Run the included PowerShell installer:
```powershell
powershell -ExecutionPolicy Bypass -File "d:\Duty\walpappers\apply_supernova_preset.ps1"
```
This registers `supernova_acid` as a new wallpaper in your Lively Library alongside your existing `ascii_blossom` wallpaper without touching or modifying any existing files!

### 3. Keyboard Shortcut
- Press **`H`** at any time to toggle the in-wallpaper settings deck (switch between 6 color themes, adjust parallax depth, scratch intensity, or clock format).
