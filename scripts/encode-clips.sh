#!/usr/bin/env bash
# Re-encode the site's short clips and the phone hero loop from the client's originals at full source width.
# Run from the repo root after `python3 scripts/assemble-media.py` (some sources live in _site/assets).
# Each clip: H.264 (CRF 23, 720 px wide), AAC 96k sound with short fades, +faststart, and a poster frame.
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
enc $C/field-life      assets/story/field-life.mp4             0   9    "$CROP" 0.8 &
enc $C/sea-journey     assets/story/sea-journey.mp4            0   17   "$CROP" 10 &
enc $C/tunisia-road    assets/projects/road-expedition.mp4     3   24   "$CROP" 0.8 &
enc $C/defender-bts    assets/projects/defender-field.mp4      0   20   "$CROP" 12.3 &
wait
enc $C/this-is-tunisia assets/about/tunisia.mp4                3.2 17   "$CROP" 0.8 &
enc $C/talk-01         assets/speaking/clip-01.mp4             0   8    "null" 0.8 &
enc $C/talk-03         assets/speaking/clip-03.mp4             0   8    "null" 0.8 &
enc $C/enda-award      _site/assets/impact/community-coast.mp4 0   full "null" 2 &
wait
enc $C/coastal-voices  assets/projects/coastal-voices.mp4      0   full "null" 0.5 &
enc $C/podcast         _site/assets/speaking/rabii-speaking-background.mp4 0 full "null" 3 &
enc $A/wildlife-720    assets/about/wildlife.mp4               0   full "null" 1 &
wait

# Phone hero loop (the homepage background on phones): same 30 s from the 720x1280 original, lighter compression.
ffmpeg -v error -y -ss 11 -t 30 -i _site/assets/hero-new/landing-bg-mobile.mp4 -i _site/assets/hero-new/landing-bg.mp4 \
  -map 0:v:0 -map 1:a:0 -vf "fade=in:st=0:d=1.2,fade=out:st=28.8:d=1.2,format=yuv420p" -c:v libx264 -preset slow -crf 20 -profile:v high \
  -c:a aac -b:a 96k -ac 2 -af "afade=t=in:d=0.4,afade=t=out:st=29.4:d=0.6" -movflags +faststart $H/loop-mobile.mp4
ffmpeg -v error -y -i $H/loop-mobile.mp4 -c:v libvpx-vp9 -b:v 0 -crf 30 -row-mt 1 -deadline good -cpu-used 3 -c:a libopus -b:a 80k $H/loop-mobile.webm
ffmpeg -v error -y -ss 12.5 -i _site/assets/hero-new/landing-bg-mobile.mp4 -frames:v 1 -q:v 2 $H/poster-mobile.jpg
echo "hero $(du -k $H/loop-mobile.mp4 | cut -f1)K / webm $(du -k $H/loop-mobile.webm | cut -f1)K"
