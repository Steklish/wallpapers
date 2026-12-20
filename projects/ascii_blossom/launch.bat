@echo off
title Live ASCII Flower Blossom Wallpaper
echo ===================================================
echo     Starting Live ASCII Flower Blossom Wallpaper
echo ===================================================
echo.
echo Controls:
echo  - Move cursor to stir wind and ambient sakura petals
echo  - Click to bloom instant multi-petaled flowers
echo  - Click & drag to paint living vines and blossoms
echo  - Press 'H' to toggle HUD / Settings Menu
echo  - Press 'Space' to burst flowers into petal storms
echo  - Press 'C' to clear and re-sprout
echo  - Press 'F11' for Fullscreen
echo.

set TARGET="%~dp0index.html"

:: Check for Google Chrome
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="file:///%TARGET:\=/%"
    exit /b
)

:: Check for Microsoft Edge
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="file:///%TARGET:\=/%"
    exit /b
)

:: Fallback to default browser
start "" %TARGET%
exit /b
