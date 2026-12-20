# ❀ Live ASCII Botanical Lens Wallpaper (High-Resolution & Grand Blooms)

An interactive, procedural ASCII botanical live wallpaper for Windows featuring **high-resolution 11px monospace typography**, **rich multi-tone color gradients**, **grand multi-ring flower blossoms at vine crossings**, and **real-time hardware telemetry HUD**.

![Thumbnail Preview](thumbnail.png)

---

## ✨ Features & Visual FX

1. **📐 High Resolution (11px Font Grid)**:
   - Font size configured at **11px**, multiplying character grid density by ~2.5x.
   - Fine, smooth ink-brush vine curvature recording nodes every 14px.

2. **🎨 Rich Color Variations Within One Palette**:
   - **Multi-tone stems**: Vines transition through a 10-tier gradient from deep root jade (`#132a13`) through emerald and willow lime up to golden tips.
   - **Gradated foliage**: Leaves unfurl from tender chartreuse sprouts through vibrant mint into rich forest emerald.
   - **Individual flower variations**: Each flower spawned at a crossing randomly selects from distinct flower color schemes within the active palette.

3. **🌸 Majestic ASCII Flower Blossoms**:
   - Concentric ASCII art blossoms spanning up to **9 rows and 15 columns**:
     ```text
                  .    ❀    .
             . - ~     ^     ~ - .
           /   ✿    (  ✦  )    ✿   \
         < ───  (  ✦   ❂   ✦  )  ─── >
           \   ✿    (  ✦  )    ✿   /
             ' - ~     v     ~ - '
                 🌿  ' ❀ '  🌿
                  ☘        ☘
     ```
   - Glowing central stamens (`✺`, `❂`, `✦`), layered fanning petals, and supporting calyx leaves.

4. **🛰️ Live System Telemetry HUD**:
   - Real-time Wi-Fi SSID, connection status, and signal strength.
   - Native Bluetooth device connectivity detection.
   - CPU, RAM, and battery state monitoring via `http://127.0.0.1:28751`.

---

## ⌨️ Controls & Interaction

| Action | Result |
| :--- | :--- |
| **Draw Loops / Cross Vines** | **Grand multi-ring flower blossoms immediately unfold at crossings!** |
| **Move Cursor** | Weave high-resolution vines that sprout and unfurl leaves along their stems |
| **Left Click** | Plant a grand flower and cross-weave 2 leafy vines |
| <kbd>H</kbd> | Toggle Settings HUD Menu |
| <kbd>C</kbd> | **Clear Vines**: Fade out existing trails and refresh canvas |
| <kbd>1</kbd> – <kbd>6</kbd> | Quick switch color themes |
| <kbd>F11</kbd> | Toggle Fullscreen |

---

## 🚀 How to Install / Apply

Run the PowerShell installer script directly from this directory:
```powershell
.\apply.ps1
```
Or use the launcher tool from workspace root:
```powershell
python ..\..\tools\switch_wallpaper.py ascii_blossom
```
