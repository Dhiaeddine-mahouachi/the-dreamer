#!/usr/bin/env bash
# Re-encode the site's short clips from the client's originals at full source width.
# Run from the repo root after `python3 scripts/assemble-media.py` (some sources live in _site/assets).
# Each clip: H.264 (CRF 23, 720 px wide), AAC 96k sound with short fades, +faststart, and a poster frame.
# Sources community-coast.mp4 and rabii-speaking-background.mp4 were removed from the repo (unused by the site) after
# commit 253aa56; restore them from git history to re-run this script.
set -euo pipefail
C=site/public/media/clips; H=site/public/media/hero; A=site/public/media/about
CROP="crop=iw:ih*0.9:0:ih*0.1"

# name source start duration filter poster-time
enc() {
  local out=$1 src=$2 ss=$3 dur=$4 vf=$5 pt=$6
  [ "$dur" = full ] && dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src" | python3 -c "import sys;print(float(sys.stdin.read())-$ss)")
  local fo; fo=$(python3 -c "print(max(0,$dur-0.7))")
  ffmpeg -v error -y -ss "$ss" -t "$dur" -i "$src" -map 0:v:0 -map '0:a:0?' \
    -vf "$vf,scale='min(720,iw)':-2:flags=lanczos,fps=30,format=yuv420p" -c:v libx264 -preset slow -crf 23 -profile:v high \
    -c:a aac -b:a 96k -ac 2 -af "afade=t=in:d=0.4,afade=t=out:st=$fo:d=0.7" -movflags +faststart "$out.mp4"
  ffmpeg -v error -y -ss "$pt" -i "$out.mp4" -frames:v 1 -q:v 2 "$out.jpg"
  echo "$out $(du -k "$out.mp4" | cut -f1)K"
}
# field-life, sea-journey, tunisia-road and defender-bts were re-cut on main (Dec 2026 HD upgrade); not re-encoded here.
enc $C/this-is-tunisia assets/about/tunisia.mp4                3.2 17   "$CROP" 0.8 &
enc $C/talk-01         assets/speaking/clip-01.mp4             0   8    "null" 0.8 &
enc $C/talk-03         assets/speaking/clip-03.mp4             0   8    "null" 0.8 &
enc $C/enda-award      _site/assets/impact/community-coast.mp4 0   full "null" 2 &
wait
enc $C/coastal-voices  assets/projects/coastal-voices.mp4      0   full "null" 0.5 &
enc $C/podcast         _site/assets/speaking/rabii-speaking-background.mp4 0 full "null" 3 &
enc $A/wildlife-720    assets/about/wildlife.mp4               0   full "null" 1 &
wait

# The hero loops (desktop and phone) are encoded separately; see source/CONTENT_SOURCES.md.
