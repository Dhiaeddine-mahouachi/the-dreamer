# 02 — Design system

## Colour

| Token | Hex | Use |
|---|---|---|
| `--ink-0` | `#080A09` | Page background (cinema black, slightly green) |
| `--ink-1` | `#111613` | Alternating section background |
| `--ink-2` | `#1D2620` | Hairlines, hover surfaces, input backgrounds |
| `--stone` | `#D9D7CE` | Primary text on dark (not pure white — less glare, more film) |
| `--stone-dim` | `#8E8F87` | Captions, metadata, secondary text |
| `--olive` | `#9DAB8B` | The only accent: links on hover, active nav, focus ring. Max ~5% of any screen |
| `--paper` | `#EFECE4` | Rare light sections (long-form reading, press kit) |

Rules: no gradients except a single black scrim over video for text legibility
(`linear-gradient(to top, rgb(8 10 9 / .75), transparent 55%)`). No gold. Let footage supply colour.
Check contrast: `--stone` on `--ink-0` and `--stone-dim` on `--ink-0` must pass WCAG AA for their size.

## Typography (3 families max)

| Role | Font | Notes |
|---|---|---|
| Display / headlines | **Newsreader** (Google, variable, use display optical size) | Editorial, used by real publications. Light/regular weights, tight tracking at large sizes |
| Interface, labels, credits | **Archivo** (Google, variable width) | Use semi-condensed uppercase with +0.08em tracking for credits/metadata — reads like film titles |
| Long-form body (optional) | Newsreader text optical size | 18–19 px, line-height 1.6, 66–72ch measure |

Why not Instrument Serif / Manrope from the ChatGPT plan: Instrument Serif is currently on a huge share of
AI-generated landing pages — it's part of why drafts "look AI". Plan an Arabic pairing (IBM Plex Sans Arabic)
for v2.

Scale (desktop → mobile, use `clamp()`), revised after the reference study (`references/NOTES.md`):
`display 72→40` (hero + home statement only) · `h1 48→32` · `h2 34→26` · `h3 22→19` · `body 18/1.75→17` · `caption 15→14` · `kicker 12 caps, 0.2em tracking`.

Pros don't shout: Nat Geo's article H1 is 36 px. Size comes from the image, not the type.

**Kicker:** one consistent style (12 px Archivo, uppercase, 0.2em tracking, `--stone-dim`) above headlines — it's the hierarchy tool.
**Film card caption:** `TITLE — PARTNER ……… YEAR` on one line under a 16:9 still (from Sturgefilm).
**Film hero metadata row:** `Documentary · 2025 · 24 min · Arabic, English subtitles` (from Apple TV), credit line bottom-right.

## Grid & space

- 12 columns, max content width 1680 px, outer margin `clamp(20px, 5vw, 96px)`, gutter `clamp(16px, 2vw, 40px)`.
- Media may break the grid to full-bleed; text never does.
- Section spacing `clamp(96px, 12vw, 200px)`. Be generous — empty black is part of the look.
- Corners: 0. Borders: 1 px `--ink-2` hairlines only.

## Media framing

- Wide hero/feature: 16:9, or 2.39:1 letterbox crop via `object-fit: cover` **only when source ≥ 1920 px wide**.
- Vertical (9:16, 4:5) media is never stretched or blurred-filled. Use these patterns instead:
  - **Split frame:** vertical clip in a 5-col column, text in the other 7, on black.
  - **Diptych / triptych:** 2–3 vertical images side by side = a wide composition built from tall pieces.
  - **Contact strip:** horizontal scrolling row of 4:5 frames with captions (photo series).
- Every image gets a caption: a full sentence with place and year (Nat Geo style), 15 px `--stone-dim`, then the credit. E.g. *"Fishermen mend nets at dawn in Houmt Souk, Djerba, 2024. Photo: The Dreamer."*
- Avoid: semi-transparent bands/boxes over images, centred body text, decorative gradient blobs, rounded media corners.

## Motion

| Thing | Spec |
|---|---|
| Page transition | 300 ms fade through black |
| Reveals | opacity 0→1 + translateY 12px→0, 700 ms, `cubic-bezier(.2,.7,.2,1)`, once only |
| Image reveal | clip-path inset 6% → 0 over 900 ms, only for feature images |
| Hover on film card | muted preview loop starts after 250 ms; poster crossfades out |
| Hero | video starts muted; sound toggle bottom-right; poster shown until `canplay` |
| Reduced motion | all of the above off; posters instead of autoplay video |

Forbidden: scroll hijacking, parallax on text, custom cursors, 3D, particle effects, typing effects,
marquee tickers, counters that count up.

## Anti-template rules (the "doesn't look AI-made" checklist)

1. **No "kicker + giant headline + paragraph + arrow link" formula repeated on every section.** Vary the section shapes; the kicker style itself is fine and consistent.
2. **No `01 / 02 / 03` numbering** except where order is real (chapters of a film page).
3. **No identical card grids.** Feature one item big; others smaller and asymmetric.
4. **Copy uses concrete nouns.** "Three days waiting for a fox above Aïn Draham" beats "Discover breathtaking wildlife moments."
   Ban list: *breathtaking, stunning, immersive, journey (as filler), unveil, discover the magic, passion*.
5. **No ↗ on every link.** Arrows only on external links.
6. **No stats** unless sourced (and then with the source).
7. **Real alignment.** Everything snaps to the grid; check with a grid overlay toggle (`?grid`).
8. **One accent colour, used sparingly.**
9. **The photo is the design.** If a section needs decoration to look good, the content is wrong.
10. **Check against a real reference screenshot side by side** before calling a section done.

## Components (build these, nothing else, in v1)

`SiteHeader` (transparent over hero → solid on scroll) · `HeroFilm` · `SectionIntro` · `FeatureFilm`
· `FilmCard` (lg / md / sm) · `SplitFrame` · `Diptych` · `PhotoSeriesStrip` · `Lightbox` · `CreditBlock`
· `QuoteBlock` · `LogoRow` · `InquiryForm` · `SiteFooter` · `YouTubeFacade`.

## Editorial style (Phase 8, AUDIT steps 54–55, 76–78)

### Captions: what, who, where, when, then why
Write captions in this order, and only with facts from `source/CONTENT_SOURCES.md` or the client's sheets:
1. **What** (serif, `.cap-what`): the animal, person or place, as a short sentence.
2. **Latin name** (serif italic, `.cap-latin`): only when the species is certain.
3. **Where and when** (sans, `.cap-meta`): region, country, year. Sensitive species: country only.
4. **Why** (serif, `.cap-story`, lightbox only): one sentence in Rabii's words.

Examples:
- *Lion.* · *Panthera leo* · [region], [country], [year] · "[his sentence]"
- *Cap Negro. Film frame.* (film frames always say so)
- *The Ciné-Balade, Zaghouan. CinémaJet, second edition.*

### House style
- **Spelling:** British English (colour, programme, organiser).
- **Commas:** the serial comma is used only when a list would be ambiguous without it.
- **Dates:** "3 December 2026"; "September 2026"; years alone as "2021". Never "Dec. 3rd".
- **Numbers:** words for one to nine in prose, numerals from 10; always numerals for runtimes ("6 min"),
  counts in data ("44 photographs") and money. Tabular figures (`.num`) in tables and lists.
- **Species:** common names in lower case in prose ("a little owl"), capitalised in headings and tables; Latin names
  in italics with a capital genus (*Lutra lutra*).
- **French titles** in « » with narrow no-break spaces (U+202F) inside; quotes from French sources are translated and
  marked "translated from French".
- **Names:** "Rabii Ben Brahim" on first mention, then "Rabii"; "The Dreamer" for the company and the channel.
- **Kickers:** at most one small uppercase label per screen. A heading that says something true is better than a label.
- **Long reading** (field notes) uses the paper theme (`--paper`, `--paper-ink`). Galleries and films stay dark.
