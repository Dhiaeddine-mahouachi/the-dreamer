#!/usr/bin/env bash
# Owner-supplied films and clips of 5 Dec 2026 (see source/CONTENT_SOURCES.md, "2026-12-05, second batch").
# Usage: scripts/encode-dec05-media.sh <uploads-dir> <shitana> <mejerda> <gokova>
set -euo pipefail
U=${1:?uploads dir}; SH=${2:?}; MJ=${3:?}; GK=${4:?}
P=site/public/media
mkdir -p $P/about $P/clips $P/films/shitana $P/films/mejerda $P/films/gokova
v() { # src out crf maxrate
  ffmpeg -v error -y -i "$1" -vf "scale=720:1280:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf $3 -maxrate $4 -bufsize $((${4%k}*2))k \
    -profile:v high -g 60 -c:a aac -b:a 96k -ac 2 -movflags +faststart "$2"; }
v "$(ls $U/6d2a6b75-*)" $P/about/this-is-tunisia-720.mp4 22 2600k &
v "$(ls $U/5f49d36a-*)" $P/clips/kids-walk.mp4 25 1400k &
v "$(ls $U/99df7fcd-*)" $P/clips/fish-eagle.mp4 23 2200k &
v "$(ls $U/064100f2-*)" $P/clips/burnt-forest.mp4 25 1400k &
wait
v "$(ls $U/7377ad29-*)" $P/clips/radio-interview.mp4 26 1100k &
v "$(ls $U/15be9442-*)" $P/clips/podcast-tunisia.mp4 26 1000k &
ffmpeg -v error -y -i "$SH" -c:v libx264 -preset slow -crf 23 -maxrate 2500k -bufsize 5000k -profile:v high -c:a aac -b:a 128k -movflags +faststart $P/films/shitana/film-720.mp4 &
ffmpeg -v error -y -i "$GK" -vf "scale=1280:720:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 22 -maxrate 3500k -bufsize 7000k -profile:v high -c:a aac -b:a 128k -movflags +faststart $P/films/gokova/film-720.mp4 &
ffmpeg -v error -y -i "$MJ" -c copy -movflags +faststart $P/films/mejerda/film-720.mp4 &
wait
for f in $P/about/this-is-tunisia-720 $P/clips/kids-walk $P/clips/fish-eagle $P/clips/burnt-forest $P/clips/radio-interview $P/clips/podcast-tunisia; do
  ffmpeg -v error -y -ss 1.2 -i $f.mp4 -frames:v 1 -vf scale=540:960 -q:v 3 $f.jpg; done
ls -la $P/about/this-is-tunisia-720.* $P/clips/{kids-walk,fish-eagle,burnt-forest,radio-interview,podcast-tunisia}.* $P/films/{shitana,mejerda,gokova}/
