import os
import sys

root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tools_dir = os.path.join(root_dir, "tools")
if tools_dir not in sys.path:
    sys.path.insert(0, tools_dir)

from switch_wallpaper import switch_wallpaper

if __name__ == "__main__":
    switch_wallpaper("nerd_emoji_punk")
