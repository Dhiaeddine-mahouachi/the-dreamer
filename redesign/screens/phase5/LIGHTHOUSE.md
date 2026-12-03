# Phase 5 — Lighthouse (mobile, simulated slow 4G), 2026-12-03

Local static build (`_site`). SEO 63 on film pages = draft pages carry noindex on purpose.

| Page | Perf | A11y | Best pr. | SEO | LCP | CLS | Weight |
|---|---|---|---|---|---|---|---|
| / | 95 | 100 | 100 | 100 | 2.1 s | 0 | 2165 KB |
| /films/ | 98 | 100 | 100 | 100 | 2.3 s | 0 | 507 KB |
| /films/tunisia/ | 99 | 100 | 100 | 63 | 2.2 s | 0 | 1319 KB |
| /films/defender/ | 100 | 100 | 100 | 63 | 1.7 s | 0 | 1235 KB |
| /films/wildlife-wonders/ | 99 | 100 | 100 | 63 | 2.0 s | 0 | 408 KB |
| /films/djerba/ | 97 | 100 | 100 | 63 | 2.6 s | 0 | 1051 KB |
| /photography/ | 100 | 100 | 100 | 100 | 1.7 s | 0 | 559 KB |
| /about/ | 99 | 100 | 100 | 100 | 2.0 s | 0 | 2640 KB |
| /impact/ | 99 | 100 | 100 | 100 | 2.0 s | 0 | 251 KB |
| /contact/ | 100 | 100 | 100 | 100 | 1.7 s | 0 | 122 KB |

Before Phase 5: homepage Performance 92, LCP 3.5 s; films/film pages LCP 3.5–3.6 s; photography LCP 3.3 s.

## What changed
- Fonts: Newsreader pinned to weight 400 (opsz 16–72) and Archivo to weight 400–600 / width 80–100%, subset to
  Latin + typographic punctuation: 222 KB → 82 KB. Rebuild with `scripts/build-fonts.sh`.
- Hero posters get responsive WebP `srcset` (phones no longer download the 1600 px JPEG).
- Films index: first visible card loads eagerly with high priority; the desktop-only preview stack is lazy.
- Photography: off-screen series use `content-visibility: auto`, so their images wait until the reader nears them.
- Muted clips start only after the page has loaded and fade in when playing; none under reduced motion or Save-Data/2G/3G.
- Homepage hero: VP9 WebM (4.1 MB desktop / 1.8 MB mobile) with H.264 MP4 fallback.
- Wildlife hover preview cut to 6 s / 0.43 MB (target ≤ 6 s, ≤ 1 MB).

## Deviations from the build prompt (on purpose)
- Image widths stay 480/960/1600/2400 WebP rather than 640/1280/1920/2560 + AVIF. WebP already passes
  "modern image formats" on every page; AVIF would add a <picture> per image for a small saving. Revisit when
  the client's full-resolution originals arrive.
- /films/djerba/ LCP 2.6 s is the field clip's first frame (decorative video over its poster). The poster itself
  paints at ~1.7 s and Speed Index is 0.8 s.
