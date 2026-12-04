#!/usr/bin/env bash
# Rebuild the trimmed web fonts in site/public/fonts from @fontsource-variable (needs: pip install fonttools brotli).
# Newsreader: weight pinned to 400, opsz 16–72. Archivo: weight 400–600, width 80–100%. Latin + typographic punctuation.
set -euo pipefail
cd "$(dirname "$0")/../site"
F=node_modules/@fontsource-variable; T=$(mktemp -d)
U="U+0020-007E,U+00A0-00FF,U+0152-0153,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2032-2033,U+2039-203A,U+2009,U+202F,U+20AC,U+2190-2193,U+2197,U+00D7"
fonttools varLib.instancer $F/newsreader/files/newsreader-latin-opsz-normal.woff2 wght=400 opsz=16:72 -o "$T/serif.ttf" -q
fonttools varLib.instancer $F/archivo/files/archivo-latin-wdth-normal.woff2 wght=400:600 wdth=80:100 -o "$T/sans.ttf" -q
pyftsubset "$T/serif.ttf" --unicodes="$U" --layout-features='kern,liga,onum,lnum,pnum,tnum' --flavor=woff2 --output-file=public/fonts/newsreader-sub.woff2
# Italic (Phase 8): captions, Latin names and pull quotes only, so opsz is pinned low to keep it small.
fonttools varLib.instancer $F/newsreader/files/newsreader-latin-opsz-italic.woff2 wght=400 opsz=16:36 -o "$T/serif-i.ttf" -q
pyftsubset "$T/serif-i.ttf" --unicodes="$U" --layout-features='kern,liga,onum,lnum' --flavor=woff2 --output-file=public/fonts/newsreader-italic-sub.woff2
pyftsubset "$T/sans.ttf" --unicodes="$U" --layout-features='kern,liga,tnum,lnum' --flavor=woff2 --output-file=public/fonts/archivo-sub.woff2
ls -la public/fonts
# Arabic (Phase 11): Noto Naskh Arabic, Arabic subset only, loaded on Arabic pages only (src/styles/tokens.css :lang(ar)).
cp $F/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2 public/fonts/naskh-arabic.woff2
