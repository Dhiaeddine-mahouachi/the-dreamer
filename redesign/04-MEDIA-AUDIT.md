# 04 — Media audit (measured from the repo, 2026-12-03)

## The main problem: almost everything is vertical and small

The client wants **wide and cinematic**, but most media in the repo is phone/Instagram format.
This — not the CSS — is the biggest reason earlier versions couldn't look like a real film studio.

| Group | Count | Size | Ratio | Wide-hero usable? |
|---|---|---|---|---|
| `assets/photography/*.jpg` | 52 | 843–900 × 1125 (one 1170×1462) | 4:5 portrait | **No** — Instagram exports, too small for full-bleed |
| `assets/about/01–13.jpg` | 13 | 1170 × 1463 | 4:5 | No (OK in grids/diptychs) |
| `assets/projects/djerba/*.webp` | 8 | 1170 × 1463 | 4:5 | No |
| Vertical videos (story, about, speaking, projects, impact) | 12 | 540–720 × 960–1280 | 9:16 | No — use SplitFrame / mobile hero |
| Hero film parts (`hero-full`, `.media-parts`) | 8+ | 1600×900 / 1920×1080 | 16:9 | **Yes** |
| `assets/frames/tunisia-*.jpg` (film frames) | 6 | 1600 × 900 | 16:9 | Yes (label as film frames) |
| `documentaries-poster.jpg`, `hero-new/poster.webp`, `impact/impact-opening.jpg` | 3 | 1920 × 1080 | 16:9 | Yes |
| `projects/community-field.mp4/.jpg` | 1 | 1920 × 1080 | 16:9 | Yes |
| `projects/cinemajet.jpg` | 1 | 1536 × 864 | 16:9 | Borderline |

**Wide-usable assets in total: ~12.** That's enough for Home hero + 3–4 film posters, not for a whole
cinematic site.

## What to do about it

1. **Ask the client for originals** (see `05-CLIENT-REQUEST.md`). Rabii shoots films — the 4K/1080p masters
   and RAW/full-res photos exist on his drives. One message solves 80% of the "not pro enough" feeling.
2. **Meanwhile, design for vertical on purpose**: SplitFrame, diptych/triptych, contact strips.
   Never blur-fill or upscale 900 px images to 1920.
3. **Pull more 16:9 stills from the films** already on YouTube that Rabii owns (Wildlife Wonders, Defender,
   Bizerte, El Kef, Torda) — with his OK, export frames from the masters, not from YouTube re-encodes.
4. **Colour consistency:** grade the hero stills/loops lightly toward one look (lifted blacks, slightly
   muted greens, warm highlights). Never alter documentary content. Do this in Resolve/Lightroom on the
   originals, not with CSS filters.

## Encoding targets for the new site

| Use | Spec |
|---|---|
| Hero loop desktop | 1920×1080, H.264 MP4 ≤ 6 MB for 15–25 s + AV1/VP9 WebM, no audio track |
| Hero loop mobile | 720×1280 vertical cut, ≤ 3 MB |
| Hover previews | 960×540, 4–6 s, ≤ 1 MB, no audio |
| Photos | AVIF + WebP at 640 / 1280 / 1920 / 2560 widths, `srcset` + `sizes`, lazy except LCP image |
| Posters | Every video has a poster (first good frame), used for LCP and reduced motion |
| Full films | YouTube privacy-enhanced (`youtube-nocookie.com`) behind a click-to-load facade |
