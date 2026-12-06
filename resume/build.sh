#!/bin/sh
# Builds public/resume-{zh,en}.pdf. Needs TeX Live (lualatex) and macOS fonts 儷宋 (LiSong Pro) + 標楷體 (BiauKai).
set -e
cd "$(dirname "$0")"
# Neither font can be found by name (Word's bundle / macOS asset folder), so link them here.
ln -sf "$(fc-list :family='LiSong Pro' file | cut -d: -f1 | head -1)" LiSong.ttf
ln -sf "$(fc-list :family=BiauKaiTC file | cut -d: -f1 | head -1)" BiauKai.ttc
for l in zh en; do
  lualatex -interaction=nonstopmode -halt-on-error "resume-$l.tex" >/dev/null || { grep -A4 '^!' "resume-$l.log"; exit 1; }
  cp "resume-$l.pdf" ../public/
done
echo "built public/resume-zh.pdf public/resume-en.pdf"
