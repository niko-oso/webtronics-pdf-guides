#!/bin/sh
# печатает переполнение листов: отрицательное = есть запас
cd "$(dirname "$0")/.."
for f in seo-ili-direkt.html kak-vybrat-seo-podryadchika.html; do
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --window-size=794,3000 --virtual-time-budget=5000 --dump-dom "file:///$(pwd -W | sed 's/ /%20/g')/$f" 2>/dev/null | grep -o 'data-overflow="[^"]*"' | sed "s/^/$f /"
done
