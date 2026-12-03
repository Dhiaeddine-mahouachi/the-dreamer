# Reference notes (captured 2026-12-03, Phase 0)

Screenshots in this folder: `<site>-desktop-fold.jpg` (1920×1080 viewport), `-full.jpg` (scrolled page),
`-mobile-*` (390×844). Computed type metrics in `metrics.json` and `metrics-article.json`.

## National Geographic — nationalgeographic.com

1. **Type is modest, not shouty.** Lead story headline 24 px bold sans; article H1 only **36 px** (28 px mobile).
   Authority comes from hierarchy and photography, not size.
2. **Kicker system:** category in tracked caps — 13–18 px, **letter-spacing 3 px**, uppercase ("ENVIRONMENT",
   "ANIMALS") — sits directly above every headline. This is the single most "Nat Geo" device and it's free to use.
3. **Two-voice typography:** brand sans for UI/headlines, a bookish serif (Grosvenor) for article body at
   **18 px / 32 px line-height, 718 px measure**.
4. **Captions are full sentences** with place names ("Along the Adelaide River near the city of Darwin, …"),
   16–18 px, set wide (1248 px) under full-width images. Captions are content, not decoration.
5. **Homepage = black field, a left rail of small 1:1 thumbnails + headlines, one big lead image right.**
   Images have no rounded corners and no shadows. The yellow is used only for the logo frame, a 4 px rule and
   underlines — we skip it entirely (brand-owned).
- Article pages are email-walled for automated visits; metrics still captured.

## Silverback Films — silverbackfilms.tv

1. Full-bleed aerial still as hero, centred title in light-weight caps (59 px Work Sans 400) on a grey band.
   **The band/overlay is what makes it feel dated** — avoid semi-transparent boxes over imagery.
2. Credibility comes from **broadcaster key art** (Netflix *Our Planet*, *The Dinosaurs*) shown as posters —
   the work's own artwork does the selling.
3. One-paragraph mission statement, centred, 16 px — short is right, centred body text is not.
4. A full-width carousel feature for the newest production with logline + broadcaster + release date
   ("streaming exclusively on Disney+ on Earth Day 2027") — **concrete metadata = professional**.
5. News list with awards (Jackson Wild, Grierson). Proof via third parties, dated.

## Sturgefilm — sturgefilm.com (closest to The Dreamer's scale)

1. **Showreel is the first thing**, inset (80 px margins) rather than edge-to-edge, with a small outlined
   button "VIEW 2014 REEL →" and a mono micro-caption "2026 REEL COMING SOON" bottom-right.
2. **Film card caption pattern: `TITLE // CLIENT ……… YEAR`** on one line, uppercase, under a 16:9 still.
   Exactly the metadata a commissioner scans for. **Adopt this.**
3. Only two featured films + a client logo marquee. Few items, big — confidence through restraint.
4. Section titles in plain uppercase 64 px (Aeonik 400) — large, but light weight and no decoration.
5. Weak points to avoid: large decorative gradient blob between sections, cream background fights the footage,
   rounded corners on the reel.

## Paul Nicklen — paulnicklen.com

1. Single huge landscape photo as hero (with a book cover inset) — one image, no text over it.
2. "Featured Work" = 4 equal cards (book, prints, masterclass, collector's edition) — commercial, generic.
3. Nav labels describe offers ("LIMITED EDITION PRINTS", "BEHIND THE IMAGE") — clear for buyers.
4. Light grey/white design, thin Oswald headlines — feels dated; the photography carries it.
5. Take: **"Behind the image" as a named section** (story behind each photo). Leave: the grid of equal cards.

## Apple TV — film title page

1. **Key art fills the frame**, title + metadata bottom-left over a bottom scrim, nothing else on the image.
2. **Metadata row:** `Movie · Drama · Action · rating` then `2026 · 1 hr 44 min · 4K · Dolby · CC`.
   Small (13–15 px), muted, dense — reads as "real production".
3. One primary button, one secondary (+). No competing CTAs.
4. **Cast credit bottom-right of the hero** ("Starring …, Director …") in small muted type.
5. Rows below ("Trailers", "Cast & Crew") with a `>` — strict, predictable structure.

## Decisions this changes in our spec

| Area | Before | After (applied to 02-DESIGN-SYSTEM.md) |
|---|---|---|
| Display size | 96 px max | **72 px max**, used only on hero + statement. H1 on inner pages 48 px. Pros don't shout |
| Kicker | "no eyebrows everywhere" | Keep one consistent kicker style: 12 px caps, 0.2em tracking, `--stone-dim`. It's the hierarchy tool, not decoration |
| Film card | open | `TITLE — PARTNER ……… YEAR` single line under a 16:9 still (Sturgefilm) |
| Film page hero | open | Apple TV pattern: key art, bottom-left title + metadata row, bottom-right credit line |
| Captions | 13 px one-liner | Full sentences, 15–16 px, with place + year (Nat Geo) |
| Body | 18 px | 18 px / 1.75, ~70ch (Nat Geo: 18/32, 718 px) |
| Avoid | — | Overlay bands on images, centred body text, gradient blobs, rounded reel corners |
