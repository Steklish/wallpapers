import ctypes
from ctypes import windll, wintypes
from PIL import Image
import os

user32 = windll.user32
gdi32 = windll.gdi32

hwinsta = user32.OpenWindowStationW('WinSta0', False, 0x10000000)
if hwinsta:
    user32.SetProcessWindowStation(hwinsta)
hdesk = user32.OpenDesktopW('default', 0, False, 0x10000000)
if hdesk:
    user32.SetThreadDesktop(hdesk)

# Try Per-Monitor DPI
try:
    windll.shcore.SetProcessDpiAwareness(2)
except Exception:
    try:
        user32.SetProcessDPIAware()
    except Exception:
        pass

def capture_hwnd(hwnd, out_path):
    rect = wintypes.RECT()
    user32.GetWindowRect(hwnd, ctypes.byref(rect))
    w = rect.right - rect.left
    h = rect.bottom - rect.top
    if w <= 0 or h <= 0:
        return False
        
    hdc_win = user32.GetDC(hwnd)
    hdc_mem = gdi32.CreateCompatibleDC(hdc_win)
    hbm = gdi32.CreateCompatibleBitmap(hdc_win, w, h)
    old_bm = gdi32.SelectObject(hdc_mem, hbm)
    
    # Try PrintWindow PW_RENDERFULLCONTENT (2)
    res = user32.PrintWindow(hwnd, hdc_mem, 2)
    if not res:
        # Fallback to normal PrintWindow (0)
        res = user32.PrintWindow(hwnd, hdc_mem, 0)
    if not res:
        # Fallback to BitBlt
        res = gdi32.BitBlt(hdc_mem, 0, 0, w, h, hdc_win, 0, 0, 0x00CC0020 | 0x40000000)
        
    class BITMAPINFOHEADER(ctypes.Structure):
        _fields_ = [
            ('biSize', wintypes.DWORD), ('biWidth', wintypes.LONG), ('biHeight', wintypes.LONG),
            ('biPlanes', wintypes.WORD), ('biBitCount', wintypes.WORD), ('biCompression', wintypes.DWORD),
            ('biSizeImage', wintypes.DWORD), ('biXPelsPerMeter', wintypes.LONG),
            ('biYPelsPerMeter', wintypes.LONG), ('biClrUsed', wintypes.DWORD),
            ('biClrImportant', wintypes.DWORD)
        ]
    class BITMAPINFO(ctypes.Structure):
        _fields_ = [('bmiHeader', BITMAPINFOHEADER), ('bmiColors', wintypes.DWORD * 3)]

    bmi = BITMAPINFO()
    bmi.bmiHeader.biSize = ctypes.sizeof(BITMAPINFOHEADER)
    bmi.bmiHeader.biWidth = w
    bmi.bmiHeader.biHeight = -h
    bmi.bmiHeader.biPlanes = 1
    bmi.bmiHeader.biBitCount = 32
    bmi.bmiHeader.biCompression = 0

    buf = ctypes.create_string_buffer(w * h * 4)
    gdi32.GetDIBits(hdc_mem, hbm, 0, h, buf, ctypes.byref(bmi), 0)
    
    gdi32.SelectObject(hdc_mem, old_bm)
    gdi32.DeleteObject(hbm)
    gdi32.DeleteDC(hdc_mem)
    user32.ReleaseDC(hwnd, hdc_win)
    
    img = Image.frombuffer('RGBA', (w, h), buf, 'raw', 'BGRA', 0, 1)
    img.save(out_path)
    print(f"Captured HWND {hwnd} ({w}x{h}) to {out_path}")
    return True

# Enumerate windows to find Lively WebView2 window
target_hwnds = []
def enum_cb(hwnd, lparam):
    cls_buff = ctypes.create_unicode_buffer(256)
    user32.GetClassNameW(hwnd, cls_buff, 256)
    title_buff = ctypes.create_unicode_buffer(256)
    user32.GetWindowTextW(hwnd, title_buff, 256)
    cls = cls_buff.value
    title = title_buff.value
    
    rect = wintypes.RECT()
    user32.GetWindowRect(hwnd, ctypes.byref(rect))
    w = rect.right - rect.left
    h = rect.bottom - rect.top
    
    if ('Chrome_WidgetWin' in cls or 'Chrome_RenderWidgetHostHWND' in cls or 'WindowsForms10' in cls) and w > 800 and h > 500:
        target_hwnds.append((hwnd, cls, title, w, h))
    return True

WNDENUM = ctypes.WINFUNCTYPE(ctypes.c_bool, wintypes.HWND, wintypes.LPARAM)
user32.EnumChildWindows(user32.GetDesktopWindow(), WNDENUM(enum_cb), 0)

print(f"Found {len(target_hwnds)} potential windows: {target_hwnds}")
out_dir = r"C:\Users\Steklish\.gemini\antigravity\brain\6baf7fda-4cc0-46d5-b10e-03e028e5734a"

for i, (hwnd, cls, title, w, h) in enumerate(target_hwnds):
    p = os.path.join(out_dir, f"target_win_{i}.png")
    capture_hwnd(hwnd, p)
