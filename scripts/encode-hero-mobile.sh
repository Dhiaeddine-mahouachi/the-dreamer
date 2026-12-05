#!/usr/bin/env bash
# Phone homepage background film: the same montage as the desktop film ("Video Project 33.mp4", 1920x1080, 30 fps,
# 38.5 s), reframed to 9:16. A 608x1080 strip is taken from each shot, placed on the animal (positions below, one per
# shot, cut times from ffmpeg scene detection), so no animal is lost; every strip ends left of the logo (x 1730).
# Scaled to 720x1280. First 3 s lighter (zone CRF 32) for a fast start. Budget: 8 MB per file (scripts/check-budget.mjs).
# Usage: scripts/encode-hero-mobile.sh "path/to/Video Project 33.mp4"
set -euo pipefail
SRC=${1:?source film}; OUT=site/public/media/hero
# cut time : centre of the animal as a fraction of the frame width
X=$(python3 - <<'PY'
cuts = [1.43, 4.07, 9.37, 11.77, 15.13, 16.4, 18.73, 19.4, 20.47, 21.17, 22.2, 22.9, 23.97, 24.6, 25.57, 26.33, 27.37,
        28.07, 29.07, 29.73, 30.83, 31.53, 32.57, 33.2, 34.17, 34.9, 35.97, 37.6, 38.33]
ctr = [0.38, 0.34, 0.66, 0.45, 0.60, 0.35, 0.60, 0.50, 0.55, 0.45, 0.45, 0.40, 0.48, 0.40, 0.38, 0.50, 0.42, 0.40,
       0.50, 0.27, 0.52, 0.45, 0.35, 0.70, 0.60, 0.45, 0.57, 0.48, 0.55, 0.45]
xs = [max(0, min(1122, round(c * 1920 - 304))) for c in ctr]
e = str(xs[-1])
for t, x in reversed(list(zip(cuts, xs))): e = f"if(lt(t\\,{t})\\,{x}\\,{e})"
print(e)
PY
)
tmp=$(mktemp -d)
ffmpeg -v error -y -i "$SRC" -map 0:v:0 -map 0:a:0 -af "afade=t=in:d=0.4,afade=t=out:st=37.5:d=1" -c:a pcm_s16le \
  -vf "crop=608:1080:x=${X}:y=0,scale=720:1280:flags=lanczos,format=yuv420p" -c:v libx264 -preset ultrafast -crf 4 "$tmp/m.mkv"
ffmpeg -v error -y -i "$tmp/m.mkv" -c:a aac -b:a 96k -ac 2 -c:v libx264 -preset slow -crf 23 -maxrate 1450k -bufsize 2900k -profile:v high -g 60 \
  -x264-params zones=0,89,crf=32 -movflags +faststart $OUT/montage-phone-720.mp4 &
ffmpeg -v error -y -i "$tmp/m.mkv" -c:a libopus -b:a 80k -c:v libvpx-vp9 -crf 33 -b:v 1300k -row-mt 1 -deadline good -cpu-used 2 -g 60 \
  $OUT/montage-phone-720.webm &
wait
ffmpeg -v error -y -i "$tmp/m.mkv" -frames:v 1 -q:v 3 $OUT/poster-montage-phone.jpg
rm -rf "$tmp"
for f in $OUT/montage-phone-720.*; do echo "$f $(du -k "$f" | cut -f1)K $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")s"; done
