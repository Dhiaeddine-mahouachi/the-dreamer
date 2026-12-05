#!/usr/bin/env bash
# Phone homepage background loop, from the owner-supplied portrait film "bg phone.mp4" (1080x1920, 89 s).
# Usage: scripts/encode-hero-mobile.sh "path/to/bg phone.mp4"
# Keeps 7.0-73.6 s: after the "The Dreamer" title card, before the closing fieldwork shots with people
# (which show third-party brand logos on clothing). Keeps the film's sound (opt-in on the page), faded in and out. Budget: 8 MB per file (scripts/check-budget.mjs).
set -euo pipefail
SRC=${1:?source film}; OUT=site/public/media/hero
tmp=$(mktemp -d)
ffmpeg -v error -y -ss 7.0 -t 66.6 -i "$SRC" -af "afade=t=in:d=0.5,afade=t=out:st=65.6:d=1" -c:a pcm_s16le -vf "scale=720:1280:flags=lanczos,fps=30,format=yuv420p" \
  -c:v libx264 -preset ultrafast -crf 8 "$tmp/m.mkv"
ffmpeg -v error -y -i "$tmp/m.mkv" -c:a aac -b:a 96k -ac 2 -c:v libx264 -preset slow -crf 27 -maxrate 820k -bufsize 1640k -profile:v high -g 60 \
  -movflags +faststart $OUT/loop-mobile.mp4 &
ffmpeg -v error -y -i "$tmp/m.mkv" -c:a libopus -b:a 80k -c:v libvpx-vp9 -crf 38 -b:v 640k -row-mt 1 -deadline good -cpu-used 2 -g 60 \
  $OUT/loop-mobile.webm &
wait
ffmpeg -v error -y -ss 0.4 -i "$tmp/m.mkv" -frames:v 1 -q:v 3 $OUT/poster-mobile.jpg
rm -rf "$tmp"
for f in $OUT/loop-mobile.*; do echo "$f $(du -k "$f" | cut -f1)K $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")s"; done
