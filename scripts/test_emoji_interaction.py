import ctypes
from ctypes import windll, wintypes
import time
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

try:
    windll.shcore.SetProcessDpiAwareness(2)
except Exception:
    try:
        user32.SetProcessDPIAware()
    except Exception:
        pass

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

def find_target_hwnds():
    results = []
    def enum_cb(h, l):
        length = user32.GetWindowTextLengthW(h)
        title = ctypes.create_unicode_buffer(length + 1)
        user32.GetWindowTextW(h, title, length + 1)
        
        cls = ctypes.create_unicode_buffer(256)
        user32.GetClassNameW(h, cls, 256)
        
        rect = wintypes.RECT()
        user32.GetWindowRect(h, ctypes.byref(rect))
        w = rect.right - rect.left
        h_h = rect.bottom - rect.top
        
        if 'Nerd Emoji 3D' in title.value:
            results.append((h, cls.value, title.value, w, h_h))
        return True

    CMPFUNC = ctypes.WINFUNCTYPE(ctypes.c_bool, wintypes.HWND, wintypes.LPARAM)
    user32.EnumChildWindows(user32.GetDesktopWindow(), CMPFUNC(enum_cb), 0)
    return results

def capture_hwnd(hwnd, out_path):
    rect = wintypes.RECT()
    user32.GetWindowRect(hwnd, ctypes.byref(rect))
    w = rect.right - rect.left
    h = rect.bottom - rect.top
    if w <= 0 or h <= 0:
        return False
        
    hwndDC = user32.GetDC(hwnd)
    memDC = gdi32.CreateCompatibleDC(hwndDC)
    bitmap = gdi32.CreateCompatibleBitmap(hwndDC, w, h)
    oldBmp = gdi32.SelectObject(memDC, bitmap)
    
    res = user32.PrintWindow(hwnd, memDC, 2)
    if not res:
        res = user32.PrintWindow(hwnd, memDC, 0)
    if not res:
        gdi32.BitBlt(memDC, 0, 0, w, h, hwndDC, 0, 0, 0x00CC0020)
        
    bmi = BITMAPINFO()
    bmi.bmiHeader.biSize = ctypes.sizeof(BITMAPINFOHEADER)
    bmi.bmiHeader.biWidth = w
    bmi.bmiHeader.biHeight = -h
    bmi.bmiHeader.biPlanes = 1
    bmi.bmiHeader.biBitCount = 32
    bmi.bmiHeader.biCompression = 0
    
    buf = ctypes.create_string_buffer(w * h * 4)
    gdi32.GetDIBits(memDC, bitmap, 0, h, buf, ctypes.byref(bmi), 0)
    
    gdi32.SelectObject(memDC, oldBmp)
    gdi32.DeleteObject(bitmap)
    gdi32.DeleteDC(memDC)
    user32.ReleaseDC(hwnd, hwndDC)
    
    img = Image.frombuffer('RGBA', (w, h), buf, 'raw', 'BGRA', 0, 1)
    img.save(out_path)
    return True

WM_MOUSEMOVE = 0x0200
WM_LBUTTONDOWN = 0x0201
WM_LBUTTONUP = 0x0202
MK_LBUTTON = 0x0001

def make_lparam(x, y):
    return (y << 16) | (x & 0xFFFF)

def main():
    hwnds = find_target_hwnds()
    print("Found Nerd Emoji HWNDs:", hwnds)
    if not hwnds:
        print("No targets found.")
        return

    # Pick the Chrome_WidgetWin_1 or child RenderWidget
    parent_hwnd = None
    for h, cls, title, w, h_h in hwnds:
        if cls == 'Chrome_WidgetWin_1':
            parent_hwnd = h
            break
    if not parent_hwnd:
        parent_hwnd = hwnds[0][0]

    # Find the child Chrome_RenderWidgetHostHWND
    child_hwnds = []
    def enum_child(h, l):
        cls = ctypes.create_unicode_buffer(256)
        user32.GetClassNameW(h, cls, 256)
        child_hwnds.append((h, cls.value))
        return True
    user32.EnumChildWindows(parent_hwnd, ctypes.WINFUNCTYPE(ctypes.c_bool, wintypes.HWND, wintypes.LPARAM)(enum_child), 0)
    print("Children:", child_hwnds)
    
    target = parent_hwnd
    for ch, ccls in child_hwnds:
        if 'Render' in ccls:
            target = ch
            break
            
    print(f"Targeting HWND {target} (Parent {parent_hwnd})")
    
    out_dir = r"C:\Users\Steklish\.gemini\antigravity\brain\6baf7fda-4cc0-46d5-b10e-03e028e5734a"

    # Test 1: Move mouse far right (x=1750, y=540) to test wide gaze range & counter-clockwise roll
    user32.PostMessageW(target, WM_MOUSEMOVE, 0, make_lparam(1750, 540))
    time.sleep(0.4)
    capture_hwnd(parent_hwnd, os.path.join(out_dir, "test_look_right.png"))
    print("Saved test_look_right.png")

    # Test 2: Move mouse far left (x=160, y=540) to test wide gaze range left & clockwise roll
    user32.PostMessageW(target, WM_MOUSEMOVE, 0, make_lparam(160, 540))
    time.sleep(0.4)
    capture_hwnd(parent_hwnd, os.path.join(out_dir, "test_look_left.png"))
    print("Saved test_look_left.png")

    # Test 3: Click directly on the emoji face (x=960, y=620)
    # Move to center
    user32.PostMessageW(target, WM_MOUSEMOVE, 0, make_lparam(960, 620))
    time.sleep(0.15)
    # Click down & up
    user32.PostMessageW(target, WM_LBUTTONDOWN, MK_LBUTTON, make_lparam(960, 620))
    time.sleep(0.05)
    user32.PostMessageW(target, WM_LBUTTONUP, 0, make_lparam(960, 620))
    time.sleep(0.12) # capture mid-squash and confetti burst
    capture_hwnd(parent_hwnd, os.path.join(out_dir, "test_click_poke.png"))
    print("Saved test_click_poke.png")

    # Settle down to center
    time.sleep(1.2)
    user32.PostMessageW(target, WM_MOUSEMOVE, 0, make_lparam(960, 540))
    time.sleep(0.2)
    capture_hwnd(parent_hwnd, os.path.join(out_dir, "test_settled.png"))
    print("Saved test_settled.png")

if __name__ == "__main__":
    main()
