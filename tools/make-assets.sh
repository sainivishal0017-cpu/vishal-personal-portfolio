#!/usr/bin/env bash
# Regenerates resume PDF, social preview image and app icon using Google Chrome (headless).
# Run from the project folder:  bash tools/make-assets.sh
set -e
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
ROOT="$(cd "$(dirname "$0")/.." && pwd -W 2>/dev/null || pwd)"
F="--headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=4000"
"$CHROME" $F --no-pdf-header-footer --print-to-pdf="$ROOT/resume/Vishal_Saini_Resume.pdf" "file:///$ROOT/resume/resume.html"
"$CHROME" $F --window-size=1200,630 --screenshot="$ROOT/assets/img/og-image.png" "file:///$ROOT/tools/og.html"
"$CHROME" $F --window-size=180,180 --screenshot="$ROOT/assets/img/apple-touch-icon.png" "file:///$ROOT/tools/icon.html"
echo "assets updated"
