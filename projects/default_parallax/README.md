# 🌿 Default Parallax • Multi-Plane Live Wallpaper

High-performance GPU-accelerated multi-plane parallax live wallpaper for **Lively Wallpaper** on Windows 11. Built with pure CSS3 hardware transforms, sub-pixel exponential lerp physics, tactile noise film grain, and realistic glass screen damage textures.

---

## 🎨 Layer Hierarchy & Architecture

```text
[ Viewport (100vw x 100vh) • Perspective: 1200px ]
  └── [ 3D Scene Container (Subtle 3D Perspective Tilt) ]
        ├── [ Layer 0: base.png ]        - Deep background plane (moves with subtle counter-parallax)
        ├── [ Layer 1: 2nd.png ]         - First depth plane
        ├── [ Layer 2: 3rd.png ]         - Second depth plane
        └── [ Layer 3: 4th.png ]         - Foreground framing vignette & ambient occlusion
  └── [ Layer 4: Cursor Specular Glow ]  - Reactive cursor illumination (soft-light)
  └── [ Layer 5: Edge Chroma Dispersion ]- Optical radial chromatic aberration & lens prism
  └── [ Layer 6: noise.png ]             - Tactile film grain overlay (mix-blend-mode: overlay)
  └── [ Layer 7: screen_damage.jpg/png ] - Monitor surface scratches & cracks (mix-blend-mode: screen)
  └── [ Layer 8: Frosted Glass HUD ]     - Settings Deck (toggled via 'S' key)
```

---

## 📐 Strict 1:1 Central Alignment Math

- **The Geometry**: All source assets (`base.png`, `2nd.png`, `3rd.png`, `4th.png`) are native $1920 \times 1080$.
- **The Central Position**: At rest/center position $(X=0, Y=0)$, all layer translation offsets are exactly $0\text{px}$. Every layer is centered at $(50\%, 50\%)$ with the identical zoom scale factor ($S = 1.15$).
- **Zero Seam Discrepancy**: Because `base.png` is the merged composite of all layers, at $(0, 0)$ every single pixel of `2nd.png`, `3rd.png`, and `4th.png` sits in exact 1:1 mathematical alignment with `base.png`.
- **Zoom Bleed Buffer**: Scaling by $1.15$ creates an overflow safety margin of $\pm 144\text{px}$ horizontally and $\pm 81\text{px}$ vertically, allowing smooth continuous parallax movement without ever clipping or showing empty screen borders.

---

## ⚡ Controls & Hotkeys

| Input | Action |
| :--- | :--- |
| **Mouse Move / Touch** | Smooth camera tracking & multi-plane parallax |
| <kbd>S</kbd> | Toggle Settings HUD Deck (when desktop is focused) |
| <kbd>Space</kbd> | Snap camera back to exact center $(0, 0)$ |
| <kbd>C</kbd> | Toggle Alignment Calibration Crosshairs & Center Marker |
| **Idle (2.5s)** | Activates gentle living harmonic breathing drift (if enabled) |

---

## 🚀 Installation & Deployment

### 1. One-Click Apply via PowerShell
Inside `d:\Duty\walpappers\projects\default_parallax`:
```powershell
.\apply.ps1
```

### 2. Switch via Unified Workspace CLI
From `d:\Duty\walpappers`:
```powershell
python tools\switch_wallpaper.py default_parallax
```

### 3. Standalone Preview Window
```powershell
.\launch.bat
# or
python tools\run_standalone.py default_parallax
```
