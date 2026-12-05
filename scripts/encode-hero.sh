#!/usr/bin/env bash
# Homepage background loop, cut from Rabii's film "Tunisia: Like you've never seen before" (YouTube OtJVufo3IrA),
# from the owner-supplied 1920x1080 copy (videoplayback.webm). Usage: scripts/encode-hero.sh path/to/videoplayback.webm
# The film is letterboxed (picture rows 50-1030), carries "The Dreamer" logo top right and place names bottom right.
# Crop 1640x922+10+52 keeps 16:9 and removes all three. The phone loop is a separate portrait film: see encode-hero-mobile.sh.
# No title cards, no end card, no sound. Shots are cut a little inside the film's own cuts.
set -euo pipefail
SRC=${1:?source film}; OUT=site/public/media/hero
# start duration
SHOTS="83.6 5.6
64.0 5.6
54.4 5.6
116.6 3.8
126.0 5.0
153.6 6.0
165.2 5.6
196.4 6.0
219.0 5.6
233.4 4.6
238.8 5.2
260.4 6.0
271.6 4.8
277.2 4.6
289.6 6.0"
args=(); fd=(); i=0
while read -r ss t; do
  args+=(-ss "$ss" -t "$t" -i "$SRC")
  fd+=("[$i:v]crop=1640:922:10:52,scale=1600:900:flags=lanczos,fps=30,setsar=1[d$i];")
  i=$((i + 1))
done <<< "$SHOTS"
cd_=""; for j in $(seq 0 $((i - 1))); do cd_+="[d$j]"; done
FILTER="${fd[*]}${cd_}concat=n=$i:v=1:a=0,format=yuv420p[dv]"
tmp=$(mktemp -d)
ffmpeg -v error -y "${args[@]}" -filter_complex "$FILTER" \
  -map "[dv]" -c:v libx264 -preset ultrafast -crf 8 "$tmp/d.mkv"
x264() { ffmpeg -v error -y -i "$1" -an -c:v libx264 -preset slow -crf "$3" -maxrate "$4" -bufsize "$5" -profile:v high -g 60 -movflags +faststart "$2"; }
vp9() { ffmpeg -v error -y -i "$1" -an -c:v libvpx-vp9 -crf "$3" -b:v "$4" -row-mt 1 -deadline good -cpu-used 2 -g 60 "$2"; }
x264 "$tmp/d.mkv" $OUT/tunisia-1600.mp4   24 2200k 4400k &
vp9  "$tmp/d.mkv" $OUT/tunisia-1600.webm  34 1900k &
wait
ffmpeg -v error -y -ss 0.4 -i "$tmp/d.mkv" -frames:v 1 -q:v 3 $OUT/poster-tunisia.jpg
rm -rf "$tmp"
for f in $OUT/tunisia-1600.*; do echo "$f $(du -k "$f" | cut -f1)K $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")s"; done
