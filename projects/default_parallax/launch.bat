@echo off
title Default Parallax Standalone Preview
echo Launching Default Parallax Wallpaper in WebView2 / Browser...
cd /d "%~dp0..\.."
python tools\run_standalone.py default_parallax
pause
