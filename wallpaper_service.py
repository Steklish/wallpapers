import os
import json
import time
import shutil
import threading
import subprocess
import ctypes
from ctypes import wintypes
import winreg
try:
    import psutil
except ImportError:
    psutil = None
from http.server import HTTPServer, BaseHTTPRequestHandler

# Setup cfgmgr32 for ultra-fast (1ms) native Bluetooth DevNode property inspection
cfgmgr = ctypes.windll.cfgmgr32

class GUID(ctypes.Structure):
    _fields_ = [
        ("Data1", wintypes.DWORD),
        ("Data2", wintypes.WORD),
        ("Data3", wintypes.WORD),
        ("Data4", wintypes.BYTE * 8)
    ]

class DEVPROPKEY(ctypes.Structure):
    _fields_ = [
        ("fmtid", GUID),
        ("pid", wintypes.ULONG)
    ]

# DEVPKEY_Device_IsConnected: {83da6326-97a6-4088-9453-a1923f573b29}, 15
guid_is_connected = GUID(0x83da6326, 0x97a6, 0x4088, (wintypes.BYTE * 8)(0x94, 0x53, 0xa1, 0x92, 0x3f, 0x57, 0x3b, 0x29))
key_is_connected = DEVPROPKEY(guid_is_connected, 15)

def is_bluetooth_radio_enabled():
    try:
        path = r"SYSTEM\CurrentControlSet\Enum\BTH\MS_BTHBRB"
        with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, path) as k:
            n_subs, _, _ = winreg.QueryInfoKey(k)
            for i in range(n_subs):
                sub = winreg.EnumKey(k, i)
                inst = f"BTH\\MS_BTHBRB\\{sub}"
                dn = wintypes.DWORD()
                if cfgmgr.CM_Locate_DevNodeW(ctypes.byref(dn), inst, 0) == 0:
                    status = wintypes.DWORD()
                    problem = wintypes.DWORD()
                    if cfgmgr.CM_Get_DevNode_Status(ctypes.byref(status), ctypes.byref(problem), dn, 0) == 0:
                        if status.value & 0x00000008: # DN_STARTED
                            return True
    except Exception:
        pass
    return False

def query_bluetooth_status_native():
    enabled = is_bluetooth_radio_enabled()
    if not enabled:
        return {
            'enabled': False,
            'device': 'Bluetooth Off',
            'status': 'OFF',
            'connected_devices': []
        }

    # Fetch device names from BTHPORT registry
    device_names = {}
    try:
        key_path = r"SYSTEM\CurrentControlSet\Services\BTHPORT\Parameters\Devices"
        with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, key_path) as k:
            n_subs, _, _ = winreg.QueryInfoKey(k)
            for i in range(n_subs):
                addr = winreg.EnumKey(k, i)
                try:
                    with winreg.OpenKey(k, addr) as sk:
                        val, _ = winreg.QueryValueEx(sk, "Name")
                        name = val.decode('utf-8', errors='ignore').rstrip('\x00') if isinstance(val, bytes) else str(val)
                        if name:
                            device_names[addr.upper()] = name
                except Exception:
                    pass
    except Exception:
        pass

    connected_list = []
    for bus_name in ("BTHENUM", "BTHLE"):
        try:
            enum_path = rf"SYSTEM\CurrentControlSet\Enum\{bus_name}"
            with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, enum_path) as k:
                n_subs, _, _ = winreg.QueryInfoKey(k)
                for i in range(n_subs):
                    dev_key = winreg.EnumKey(k, i)
                    if not dev_key.upper().startswith("DEV_"):
                        continue
                    addr = dev_key[4:].upper()
                    with winreg.OpenKey(k, dev_key) as dk:
                        d_subs, _, _ = winreg.QueryInfoKey(dk)
                        for j in range(d_subs):
                            inst_name = winreg.EnumKey(dk, j)
                            inst_path = f"{bus_name}\\{dev_key}\\{inst_name}"

                            fname = device_names.get(addr)
                            if not fname:
                                try:
                                    with winreg.OpenKey(dk, inst_name) as ik:
                                        fn_val, _ = winreg.QueryValueEx(ik, "FriendlyName")
                                        if fn_val:
                                            fname = str(fn_val)
                                except Exception:
                                    pass

                            dn = wintypes.DWORD()
                            if cfgmgr.CM_Locate_DevNodeW(ctypes.byref(dn), inst_path, 0) == 0:
                                prop_type = wintypes.ULONG()
                                prop_buf = (wintypes.BYTE * 16)()
                                prop_size = wintypes.ULONG(ctypes.sizeof(prop_buf))
                                ret = cfgmgr.CM_Get_DevNode_PropertyW(
                                    dn, ctypes.byref(key_is_connected), ctypes.byref(prop_type),
                                    prop_buf, ctypes.byref(prop_size), 0
                                )
                                if ret == 0 and prop_size.value > 0 and prop_buf[0] != 0:
                                    final_name = fname or f"Device {addr}"
                                    connected_list.append({
                                        'name': final_name,
                                        'addr': addr,
                                        'is_audio': any(w in final_name.lower() for w in ('bud', 'headset', 'headphone', 'audio', 'ear', 'speaker', 'sound', 'airpod', 'tune', 'jbl', 'лайт', 'яндекс'))
                                    })
        except Exception:
            pass

    if connected_list:
        audio_devs = [d for d in connected_list if d['is_audio']]
        primary_dev = audio_devs[0] if audio_devs else connected_list[0]
        dev_name = primary_dev['name']

        status_text = 'CONNECTED'
        if len(connected_list) > 1:
            status_text = f"{len(connected_list)} CONNECTED"
            if len(dev_name) <= 18:
                dev_name = f"{dev_name} (+{len(connected_list) - 1})"

        return {
            'enabled': True,
            'device': dev_name,
            'status': status_text,
            'connected_devices': [d['name'] for d in connected_list]
        }
    else:
        return {
            'enabled': True,
            'device': 'No Device',
            'status': 'STANDBY',
            'connected_devices': []
        }

PORT = 28751
SRC_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECTS_DIR = os.path.join(SRC_DIR, 'projects')
ASCII_DIR = os.path.join(PROJECTS_DIR, 'ascii_blossom') if os.path.exists(os.path.join(PROJECTS_DIR, 'ascii_blossom')) else SRC_DIR

SETTINGS_FILE = os.path.join(ASCII_DIR, 'settings.json')
SETTINGS_JS = os.path.join(ASCII_DIR, 'settings.js')
STATUS_FILE = os.path.join(SRC_DIR, 'system_status.json')
LIB_DIR = os.path.expandvars(r'%LOCALAPPDATA%\Lively Wallpaper\Library\wallpapers\ascii_blossom')
LIB_SETTINGS_FILE = os.path.join(LIB_DIR, 'settings.json')
LIB_SETTINGS_JS = os.path.join(LIB_DIR, 'settings.js')
LIB_STATUS_FILE = os.path.join(LIB_DIR, 'system_status.json')
SAVE_DATA_PROPS = os.path.expandvars(r'%LOCALAPPDATA%\Lively Wallpaper\Library\SaveData\wpdata\ascii_blossom\1\LivelyProperties.json')

THEME_KEYS = ["sakura", "cyber", "matrix", "lotus", "sunset", "zen", "vaporwave", "nebula", "emerald", "crimson", "amber"]
SHAPE_KEYS = ["all", "sakura", "daisy", "peony", "lotus", "sunburst", "camellia", "carnation", "orchid"]
CLOCK_FONT_KEYS = ["banner", "gothic", "cyber", "digital", "runic"]

cached_status = {
    'wifi': {
        'ssid': 'Wi-Fi',
        'status': 'ONLINE',
        'signal': 85,
        'bars': '[████]'
    },
    'bluetooth': {
        'enabled': True,
        'device': 'No Device',
        'status': 'STANDBY'
    },
    'battery': {
        'percent': 100,
        'charging': True,
        'status': 'CHARGED',
        'bars': '[████]'
    },
    'storage': {
        'drives': [
            {'drive': 'C:', 'used_gb': 262.8, 'total_gb': 292.0, 'percent': 90},
            {'drive': 'D:', 'used_gb': 877.3, 'total_gb': 931.5, 'percent': 94}
        ],
        'total_used_gb': 1140.1,
        'total_cap_gb': 1223.5,
        'total_percent': 93
    },
    'performance': {
        'cpu': {'percent': 15, 'threads': 12, 'cores': 6, 'freq_ghz': 3.0},
        'memory': {'used_gb': 7.7, 'total_gb': 15.4, 'free_gb': 7.7, 'percent': 50},
        'swap': {'used_gb': 0.1, 'total_gb': 10.0, 'free_gb': 9.9, 'percent': 1},
        'gpu': {'available': True, 'name': 'GTX 1650 Ti', 'percent': 0, 'used_gb': 0.0, 'total_gb': 4.0, 'temp_c': 55}
    },
    'timestamp': int(time.time() * 1000)
}
last_status_time = 0
status_lock = threading.Lock()
gpu_lock = threading.Lock()

cached_gpu_info = {
    'available': False,
    'name': 'GPU',
    'percent': 0,
    'used_gb': 0.0,
    'total_gb': 4.0,
    'temp_c': 50
}

def background_gpu_worker():
    global cached_gpu_info
    has_nvidia = shutil.which('nvidia-smi') is not None
    if not has_nvidia:
        return
    while True:
        try:
            res = subprocess.run(
                ['nvidia-smi', '--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu', '--format=csv,noheader,nounits'],
                capture_output=True, text=True, timeout=3
            )
            if res.returncode == 0 and res.stdout.strip():
                parts = [p.strip() for p in res.stdout.strip().split(',')]
                if len(parts) >= 5:
                    raw_name = parts[0]
                    short_name = raw_name.replace('NVIDIA GeForce ', '').replace('NVIDIA ', '')
                    gpu_util = int(round(float(parts[1])))
                    gpu_used_mb = float(parts[2])
                    gpu_tot_mb = float(parts[3])
                    gpu_temp = int(round(float(parts[4])))
                    with gpu_lock:
                        cached_gpu_info = {
                            'available': True,
                            'name': short_name,
                            'percent': gpu_util,
                            'used_gb': round(gpu_used_mb / 1024.0, 1),
                            'total_gb': round(gpu_tot_mb / 1024.0, 1),
                            'temp_c': gpu_temp
                        }
        except Exception:
            pass
        time.sleep(3.5)

def query_system_status():
    global cached_status, last_status_time
    now = time.time()

    wifi_name = 'Wi-Fi'
    wifi_status = 'ONLINE'
    signal_pct = 85
    bars = '[████]'
    bt_enabled = True
    bt_device = 'No Device'
    bt_status = 'STANDBY'
    batt_percent = 100
    batt_charging = True
    batt_status = 'CHARGED'
    batt_bars = '[████]'

    # 1. Query Battery Status via psutil
    if psutil:
        try:
            batt = psutil.sensors_battery()
            if batt is not None:
                batt_percent = max(0, min(100, int(round(batt.percent))))
                batt_charging = bool(batt.power_plugged)
                if batt_charging:
                    batt_status = 'CHARGED' if batt_percent >= 98 else 'CHARGING'
                else:
                    batt_status = 'BATTERY'
                if batt_percent >= 80:
                    batt_bars = '[████]'
                elif batt_percent >= 60:
                    batt_bars = '[███░]'
                elif batt_percent >= 40:
                    batt_bars = '[██░░]'
                elif batt_percent >= 20:
                    batt_bars = '[█░░░]'
                else:
                    batt_bars = '[░░░░]'
        except Exception:
            pass

    # 2. Query Bluetooth Status via fast native DevNode inspection
    try:
        bt_info = query_bluetooth_status_native()
        bt_enabled = bt_info.get('enabled', True)
        bt_device = bt_info.get('device', 'No Device')
        bt_status = bt_info.get('status', 'STANDBY')
    except Exception:
        pass

    # 3. Query Wi-Fi Interface Status via fast PowerShell
    try:
        wifi_script = (
            "$wifi = Get-NetConnectionProfile -ErrorAction SilentlyContinue | Where-Object { $_.InterfaceAlias -match 'Wi-Fi|Wireless|WLAN' } | Select-Object -First 1; "
            "if (-not $wifi) { "
            "  $wAdapter = Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object { ($_.PhysicalMediaType -match '802\\.11' -or $_.MediaType -match 'Wireless|Native 802.11' -or $_.Name -like '*Wi-Fi*') -and $_.Status -eq 'Up' } | Select-Object -First 1; "
            "  if ($wAdapter) { "
            "    $wifi = Get-NetConnectionProfile -InterfaceIndex $wAdapter.ifIndex -ErrorAction SilentlyContinue | Select-Object -First 1; "
            "  } "
            "} "
            "if (-not $wifi) { "
            "  $wifi = Get-NetConnectionProfile -ErrorAction SilentlyContinue | Select-Object -First 1; "
            "} "
            "$rawName = if ($wifi) { $wifi.Name } else { '' }; "
            "$wifiName = if ($rawName) { $rawName -replace '\\s+\\d+$', '' } else { 'Wi-Fi' }; "
            "$wifiConn = if ($wifi) { [string]$wifi.IPv4Connectivity } else { '' }; "
            "$wifiOnline = ($wifiConn -match 'Internet|LocalNetwork|1|4') -or ($wifi -ne $null); "
            "[PSCustomObject]@{ "
            "  WifiName = $wifiName; "
            "  WifiOnline = $wifiOnline "
            "} | ConvertTo-Json -Compress"
        )
        res = subprocess.run(['powershell', '-NoProfile', '-Command', wifi_script], capture_output=True, text=True, timeout=4)
        if res.returncode == 0 and res.stdout.strip():
            wdata = json.loads(res.stdout.strip())
            wifi_name = wdata.get('WifiName', 'Wi-Fi') or 'Wi-Fi'
            wifi_status = 'ONLINE' if wdata.get('WifiOnline', True) else 'DISCONNECTED'
    except Exception:
        pass

    # 3. Query Storage / Disks via psutil
    storage_drives = []
    total_disk_used = 0
    total_disk_cap = 0
    if psutil:
        try:
            for p in psutil.disk_partitions(all=False):
                if 'cdrom' in p.opts or not p.fstype:
                    continue
                try:
                    usage = psutil.disk_usage(p.mountpoint)
                    tot_g = round(usage.total / (1024**3), 1)
                    usd_g = round(usage.used / (1024**3), 1)
                    pct_d = max(0, min(100, int(round(usage.percent))))
                    d_name = p.device.rstrip('\\').rstrip('/')
                    if not d_name:
                        d_name = p.mountpoint.rstrip('\\').rstrip('/')
                    storage_drives.append({
                        'drive': d_name,
                        'mount': p.mountpoint,
                        'fstype': p.fstype,
                        'total_gb': tot_g,
                        'used_gb': usd_g,
                        'percent': pct_d
                    })
                    total_disk_used += usage.used
                    total_disk_cap += usage.total
                except Exception:
                    continue
        except Exception:
            pass

    if not storage_drives:
        storage_drives = [
            {'drive': 'C:', 'used_gb': 262.8, 'total_gb': 292.0, 'percent': 90},
            {'drive': 'D:', 'used_gb': 877.3, 'total_gb': 931.5, 'percent': 94}
        ]
        total_used_gb = 1140.1
        total_cap_gb = 1223.5
        total_storage_pct = 93
    else:
        total_used_gb = round(total_disk_used / (1024**3), 1)
        total_cap_gb = round(total_disk_cap / (1024**3), 1)
        total_storage_pct = int(round((total_disk_used / total_disk_cap * 100))) if total_disk_cap > 0 else 0

    # 4. Query Performance (CPU, RAM, Swap) via psutil
    perf_data = {
        'cpu': {'percent': 15, 'threads': 12, 'cores': 6, 'freq_ghz': 3.0},
        'memory': {'used_gb': 7.7, 'total_gb': 15.4, 'free_gb': 7.7, 'percent': 50},
        'swap': {'used_gb': 0.1, 'total_gb': 10.0, 'free_gb': 9.9, 'percent': 1},
        'gpu': {'available': False, 'name': 'GPU', 'percent': 0, 'used_gb': 0.0, 'total_gb': 4.0, 'temp_c': 50}
    }
    if psutil:
        try:
            c_pct = int(round(psutil.cpu_percent(interval=None)))
            c_threads = psutil.cpu_count(logical=True) or 8
            c_cores = psutil.cpu_count(logical=False) or 4
            c_freq = psutil.cpu_freq()
            c_ghz = round(c_freq.current / 1000.0, 2) if c_freq else 3.0
            perf_data['cpu'] = {
                'percent': c_pct,
                'threads': c_threads,
                'cores': c_cores,
                'freq_ghz': c_ghz
            }

            vm = psutil.virtual_memory()
            perf_data['memory'] = {
                'used_gb': round(vm.used / (1024**3), 1),
                'total_gb': round(vm.total / (1024**3), 1),
                'free_gb': round(vm.available / (1024**3), 1),
                'percent': int(round(vm.percent))
            }

            sm = psutil.swap_memory()
            perf_data['swap'] = {
                'used_gb': round(sm.used / (1024**3), 1),
                'total_gb': round(sm.total / (1024**3), 1),
                'free_gb': round(sm.free / (1024**3), 1),
                'percent': int(round(sm.percent))
            }
        except Exception:
            pass

    with gpu_lock:
        perf_data['gpu'] = dict(cached_gpu_info)

    with status_lock:
        cached_status = {
            'wifi': {
                'ssid': wifi_name,
                'status': wifi_status,
                'signal': signal_pct,
                'bars': bars
            },
            'bluetooth': {
                'enabled': bt_enabled,
                'device': bt_device,
                'status': bt_status
            },
            'battery': {
                'percent': batt_percent,
                'charging': batt_charging,
                'status': batt_status,
                'bars': batt_bars
            },
            'storage': {
                'drives': storage_drives,
                'total_used_gb': total_used_gb,
                'total_cap_gb': total_cap_gb,
                'total_percent': total_storage_pct
            },
            'performance': perf_data,
            'timestamp': int(now * 1000)
        }
        last_status_time = now

    # Write status to files
    try:
        with open(STATUS_FILE, 'w', encoding='utf-8') as f:
            json.dump(cached_status, f, indent=2)
    except Exception:
        pass
    try:
        if os.path.exists(LIB_DIR):
            with open(LIB_STATUS_FILE, 'w', encoding='utf-8') as f:
                json.dump(cached_status, f, indent=2)
    except Exception:
        pass

    return cached_status

def get_system_status():
    with status_lock:
        return cached_status

def background_status_worker():
    while True:
        try:
            query_system_status()
        except Exception:
            pass
        time.sleep(2.0)

def save_settings_to_disk(data):
    if not isinstance(data, dict):
        return False

    existing_data = {}
    if os.path.exists(SETTINGS_FILE):
        try:
            with open(SETTINGS_FILE, 'r', encoding='utf-8') as f:
                existing_data = json.load(f)
        except Exception:
            pass

    save_data = dict(existing_data)
    save_data.update(data)
    # Ensure startup safety: never persist open HUD or unlocked dragging
    save_data['hudVisible'] = False
    save_data['allowWidgetDragging'] = False

    # 1. Save to repo settings.json and settings.js
    try:
        with open(SETTINGS_FILE, 'w', encoding='utf-8') as f:
            json.dump(save_data, f, indent=2)
        with open(SETTINGS_JS, 'w', encoding='utf-8') as f:
            f.write("window.__SAVED_SETTINGS__ = " + json.dumps(save_data, indent=2) + ";\n")
    except Exception as e:
        print(f"Error saving {SETTINGS_FILE}: {e}")

    # 2. Save to Lively Library settings.json and settings.js
    try:
        if os.path.exists(LIB_DIR):
            with open(LIB_SETTINGS_FILE, 'w', encoding='utf-8') as f:
                json.dump(save_data, f, indent=2)
            with open(LIB_SETTINGS_JS, 'w', encoding='utf-8') as f:
                f.write("window.__SAVED_SETTINGS__ = " + json.dumps(save_data, indent=2) + ";\n")
    except Exception as e:
        print(f"Error saving {LIB_SETTINGS_FILE}: {e}")

    # 3. Synchronize matching properties into Lively SaveData LivelyProperties.json
    # and local/library property files (handles checkboxes, sliders, and dropdowns like themeKey!)
    prop_files = [
        os.path.join(ASCII_DIR, 'LivelyProperties.json'),
        os.path.join(LIB_DIR, 'LivelyProperties.json')
    ]
    save_base = os.path.expandvars(r'%LOCALAPPDATA%\Lively Wallpaper\Library\SaveData\wpdata\ascii_blossom')
    if os.path.exists(save_base):
        for root, _, files in os.walk(save_base):
            for file in files:
                if file.lower() == 'livelyproperties.json':
                    full_p = os.path.join(root, file)
                    if full_p not in prop_files:
                        prop_files.append(full_p)
    elif os.path.exists(SAVE_DATA_PROPS) and SAVE_DATA_PROPS not in prop_files:
        prop_files.append(SAVE_DATA_PROPS)

    for p_path in prop_files:
        try:
            if not os.path.exists(p_path):
                continue
            with open(p_path, 'r', encoding='utf-8') as f:
                props = json.load(f)
            updated = False
            for k, v in save_data.items():
                if k in props and isinstance(props[k], dict) and 'value' in props[k]:
                    p_type = props[k].get('type')
                    if p_type == 'checkbox':
                        props[k]['value'] = bool(v)
                        updated = True
                    elif p_type == 'slider':
                        slider_max = props[k].get('max', 100)
                        if k in ('chromaIntensity', 'audioSensitivity', 'flowerGlowIntensity', 'glowNoiseIntensity', 'noiseRoughness') and isinstance(v, (int, float)):
                            props[k]['value'] = round(v * 100) if v <= 2.5 else int(v)
                        elif k in ('curvature', 'lensZoom', 'godRaysIntensity', 'screenDamageOpacity', 'noiseOverlayOpacity') and isinstance(v, (int, float)):
                            props[k]['value'] = round(v * 100) if v <= 1.0 else int(v)
                        elif k in ('noiseDistortion', 'noiseSpeed') and isinstance(v, (int, float)):
                            props[k]['value'] = round(v * 100) if v <= 2.0 else int(v)
                        elif k == 'noiseScale' and isinstance(v, (int, float)) and abs(v) <= 3.5 and slider_max >= 200:
                            props[k]['value'] = round(v * 100)
                        elif k == 'noiseAspect' and isinstance(v, (int, float)) and abs(v) <= 1.0 and slider_max >= 100:
                            props[k]['value'] = round(v * 100)
                        elif slider_max > 10 and isinstance(v, float) and v <= 1.0:
                            props[k]['value'] = round(v * 100)
                        elif isinstance(v, (int, float)):
                            props[k]['value'] = int(v) if isinstance(v, int) else v
                        else:
                            props[k]['value'] = v
                        updated = True
                    elif p_type == 'dropdown':
                        items = props[k].get('items', [])
                        if isinstance(v, str):
                            v_lower = v.lower().strip()
                            idx = -1
                            for i, it in enumerate(items):
                                if str(it).lower().strip() == v_lower or str(it).lower().strip().startswith(v_lower):
                                    idx = i
                                    break
                            if idx == -1 and k == 'themeKey' and v_lower in THEME_KEYS:
                                idx = THEME_KEYS.index(v_lower)
                            elif idx == -1 and k == 'flowerShapePreset' and v_lower in SHAPE_KEYS:
                                idx = SHAPE_KEYS.index(v_lower)
                            elif idx == -1 and k == 'clockFontPreset' and v_lower in CLOCK_FONT_KEYS:
                                idx = CLOCK_FONT_KEYS.index(v_lower)
                            if idx >= 0:
                                props[k]['value'] = idx
                                updated = True
                        elif isinstance(v, (int, float)):
                            props[k]['value'] = int(v)
                            updated = True
            if updated:
                with open(p_path, 'w', encoding='utf-8') as f:
                    json.dump(props, f, indent=2)
        except Exception:
            pass

    return True

class WallpaperRequestHandler(BaseHTTPRequestHandler):
    def _send_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Accept')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')

    def do_OPTIONS(self):
        self.send_response(200)
        self._send_cors_headers()
        self.end_headers()

    def do_GET(self):
        path = self.path.split('?')[0]
        if path == '/api/settings':
            data = {}
            if os.path.exists(SETTINGS_FILE):
                try:
                    with open(SETTINGS_FILE, 'r', encoding='utf-8') as f:
                        data = json.load(f)
                except Exception:
                    pass
            body = json.dumps(data).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self._send_cors_headers()
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        elif path == '/api/system_status':
            status = get_system_status()
            body = json.dumps(status).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self._send_cors_headers()
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        elif path == '/ping':
            body = b'pong'
            self.send_response(200)
            self._send_cors_headers()
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        else:
            self.send_response(404)
            self._send_cors_headers()
            self.end_headers()

    def do_POST(self):
        path = self.path.split('?')[0]
        if path == '/api/settings':
            content_len = int(self.headers.get('Content-Length', 0))
            post_body = self.rfile.read(content_len)
            try:
                data = json.loads(post_body.decode('utf-8'))
                save_settings_to_disk(data)
                resp = json.dumps({'success': True, 'saved': len(data)}).encode('utf-8')
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self._send_cors_headers()
                self.send_header('Content-Length', str(len(resp)))
                self.end_headers()
                self.wfile.write(resp)
            except Exception as e:
                resp = json.dumps({'success': False, 'error': str(e)}).encode('utf-8')
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self._send_cors_headers()
                self.send_header('Content-Length', str(len(resp)))
                self.end_headers()
                self.wfile.write(resp)
        else:
            self.send_response(404)
            self._send_cors_headers()
            self.end_headers()

    def log_message(self, format, *args):
        # Silent logger to prevent console spam
        pass

def run_server():
    server = HTTPServer(('127.0.0.1', PORT), WallpaperRequestHandler)
    print(f"Wallpaper persistence service listening on http://127.0.0.1:{PORT}")
    server.serve_forever()

if __name__ == '__main__':
    # Initial status query
    query_system_status()
    # Start background polling thread
    poll_thread = threading.Thread(target=background_status_worker, daemon=True)
    poll_thread.start()
    gpu_thread = threading.Thread(target=background_gpu_worker, daemon=True)
    gpu_thread.start()
    run_server()
