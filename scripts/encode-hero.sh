#!/usr/bin/env bash
# Desktop homepage background film, from the owner-supplied wildlife montage "Video Project 33.mp4"
# (1920x1080, 30 fps, 38.5 s, with music). Usage: scripts/encode-hero.sh "path/to/Video Project 33.mp4"
# Crop 1720x968+0+56 keeps 16:9 and removes "The Dreamer" logo (top right, x 1730-1855, y 60-120); scaled back to 1920x1080.
# Source frame rate kept (30 fps). The first 3 s (90 frames) are encoded lighter (zone CRF 30) so the film starts
# after a small download. The bitrate is capped (about 4 Mbit/s) so the film never outruns an ordinary connection:
# at 7 Mbit/s it stopped to buffer on a 5 Mbit/s line. A 1280x720 copy (about 2 Mbit/s) is used on slow connections
# and when the 1080p film stalls (HeroFilm.astro). Budget: 48 MB (scripts/check-budget.mjs).
set -euo pipefail
SRC=${1:?source film}; OUT=site/public/media/hero
tmp=$(mktemp -d)
ffmpeg -v error -y -i "$SRC" -map 0:v:0 -map 0:a:0 \
  -vf "crop=1720:968:0:56,scale=1920:1080:flags=lanczos,format=yuv420p" -c:v libx264 -preset ultrafast -crf 4 \
  -af "afade=t=in:d=0.4,afade=t=out:st=37.5:d=1" -c:a pcm_s16le "$tmp/d.mkv"
ffmpeg -v error -y -i "$tmp/d.mkv" -c:v libx264 -preset slower -crf 20 -maxrate 4200k -bufsize 4200k -profile:v high -g 60 -x264-params zones=0,89,crf=30 \
  -c:a aac -b:a 128k -ac 2 -movflags +faststart $OUT/montage-1920.mp4 &
ffmpeg -v error -y -i "$tmp/d.mkv" -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slower -crf 21 -maxrate 2000k -bufsize 2000k -profile:v high -g 60 \
  -x264-params zones=0,89,crf=30 -c:a aac -b:a 96k -ac 2 -movflags +faststart $OUT/montage-1280.mp4 &
ffmpeg -v error -y -i "$tmp/d.mkv" -c:v libvpx-vp9 -crf 30 -b:v 3600k -maxrate 4200k -row-mt 1 -deadline good -cpu-used 2 -g 60 \
  -c:a libopus -b:a 112k $OUT/montage-1920.webm &
wait
ffmpeg -v error -y -i "$tmp/d.mkv" -frames:v 1 -q:v 2 $OUT/poster-montage.jpg
rm -rf "$tmp"
for f in $OUT/montage-1920.* $OUT/montage-1280.mp4; do echo "$f $(du -k "$f" | cut -f1)K $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")s"; done
