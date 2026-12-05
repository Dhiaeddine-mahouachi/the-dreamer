#!/usr/bin/env bash
# Desktop homepage background loop, from the owner-supplied teaser "Wildlife Wonders (coming soon).mp4"
# (1920x1080, 59.94 fps, 84 s, with sound). Usage: scripts/encode-hero.sh "path/to/Wildlife Wonders (coming soon).mp4"
# Keeps 0-58.6 s: the wildlife, ending on the octopus; leaves out the closing fieldwork shots with people (brand
# logos on clothing) and the "Wildlife Wonders" end card, as the phone loop does (encode-hero-mobile.sh).
# Crop 1720x968+0+56 keeps 16:9 and removes "The Dreamer" logo (top right, from x=1730); scaled back to 1920x1080.
# The first 3 s (180 frames) are encoded lighter (zone CRF 31) so the film can start after a small download;
# the rest is high quality on purpose: H.264 CRF 21 (about the source bitrate) / VP9 CRF 27, at the source frame rate (59.94 fps: converting to 30 fps dropped frames unevenly and the
# pans juddered). Budget: 36 MB (scripts/check-budget.mjs).
set -euo pipefail
SRC=${1:?source film}; OUT=site/public/media/hero
tmp=$(mktemp -d)
ffmpeg -v error -y -t 58.6 -i "$SRC" -map 0:v:0 -map 0:a:0 \
  -vf "crop=1720:968:0:56,scale=1920:1080:flags=lanczos,format=yuv420p" -c:v libx264 -preset ultrafast -crf 6 \
  -af "afade=t=in:d=0.5,afade=t=out:st=57.6:d=1" -c:a pcm_s16le "$tmp/d.mkv"
ffmpeg -v error -y -i "$tmp/d.mkv" -c:v libx264 -preset slow -crf 21 -maxrate 4500k -bufsize 9000k -profile:v high -g 120 -x264-params zones=0,179,crf=31 \
  -c:a aac -b:a 128k -ac 2 -movflags +faststart $OUT/wildlife-1920.mp4 &
ffmpeg -v error -y -i "$tmp/d.mkv" -c:v libvpx-vp9 -crf 27 -b:v 4800k -row-mt 1 -deadline good -cpu-used 2 -g 120 \
  -c:a libopus -b:a 112k $OUT/wildlife-1920.webm &
wait
ffmpeg -v error -y -ss 0.4 -i "$tmp/d.mkv" -frames:v 1 -q:v 2 $OUT/poster-wildlife.jpg
rm -rf "$tmp"
for f in $OUT/wildlife-1920.*; do echo "$f $(du -k "$f" | cut -f1)K $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")s"; done
