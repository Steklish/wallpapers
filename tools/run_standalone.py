import os
import sys
import webview

def run_wallpaper():
    tools_dir = os.path.dirname(os.path.abspath(__file__))
    root_dir = os.path.dirname(tools_dir)
    target = sys.argv[1] if len(sys.argv) > 1 else "ascii_blossom"
    html_file = os.path.join(root_dir, "projects", target, "index.html")

    if not os.path.exists(html_file):
        print(f"Error: Could not find {html_file}")
        sys.exit(1)

    url = f"file:///{html_file.replace(os.sep, '/')}"

    # Create window using native Edge/WebView2
    window = webview.create_window(
        title="Live ASCII Flower Blossom Wallpaper",
        url=url,
        width=1280,
        height=720,
        resizable=True,
        fullscreen=False,
        easy_drag=False,
        background_color="#08090d"
    )

    print("Launching Live ASCII Flower Blossom Wallpaper...")
    print("Controls: Move cursor to stir wind • Click to bloom • 'H' to toggle HUD • F11 for Fullscreen")
    webview.start()

if __name__ == "__main__":
    run_wallpaper()
