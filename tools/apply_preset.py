import os
import sys

tools_dir = os.path.dirname(os.path.abspath(__file__))
if tools_dir not in sys.path:
    sys.path.insert(0, tools_dir)

from switch_wallpaper import switch_wallpaper

if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "supernova_acid"
    switch_wallpaper(target)
