#!/bin/bash
# Redraws logo.png and the app icons. Needs Chrome and Node. Run from Git Bash: bash tools/logo/make.sh [temp folder]
cd "$(dirname "$0")/../.." && T="${1:-$(mktemp -d)}" && mkdir -p "$T" && CH="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
npx esbuild tools/logo/logo.src.js --bundle --outfile="$(cygpath -m "$T")/l.js" --log-level=error || exit 1
echo "<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:Baloo;font-weight:800;src:url(data:font/woff2;base64,$(base64 -w0 tools/logo/baloo2-800.woff2))}</style><body><script src=l.js></script>" > "$T/l.html"
U="file:///$(cygpath -m "$T")/l.html"
shot() { "$CH" --headless=new --user-data-dir="$(cygpath -w "$T/chrome-$1")" --enable-unsafe-swiftshader --hide-scrollbars --default-background-color=00000000 --window-size=$2 --virtual-time-budget=20000 --screenshot="$(cygpath -w "$T/$1-full.png")" "$U#$1" >/dev/null 2>&1; }
shot wide 1600,1080; shot icon 1024,1024
powershell -NoProfile -ExecutionPolicy Bypass -File tools/logo/resize.ps1 "$(cygpath -w "$T")" "$(cygpath -w "$PWD")"
[ -z "$1" ] && rm -rf "$T"; true
