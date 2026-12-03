# 03 — Page blueprints (with the actual assets in this repo)

Assets marked **[NEED]** don't exist yet at the right size — see `05-CLIENT-REQUEST.md`.
Until they arrive, use the fallback listed; never a stock image.

## Home

| # | Section | Layout | Content / asset |
|---|---|---|---|
| 1 | **Opening** | 100vh full-bleed video, scrim bottom-left. Logo + 5-item nav top. Headline bottom-left at col 1–7. One button "Watch the showreel" (opens fullscreen player with sound). Tiny credit bottom-right: "From *The Dreamer: Tunisia* (2024)" — verify title/year | Video: `assets/hero-full/*` (1600×900) / hero WebM parts. Poster: `assets/hero-new/poster.webp`. **[NEED]** 4K/1080p master showreel 60–90 s |
| 2 | **Statement** | Black, single sentence in display serif across cols 2–10, then 2-line dek + "About Rabii" link | Copy draft: *"I film the places I grew up loving, so others will want to protect them."* — must be approved/rephrased by Rabii |
| 3 | **Selected films** | 1 feature (16:9, cols 1–12) + 2 medium (cols 1–7 / 8–12) + text list of the rest (title · year · partner) | Feature: Wildlife Wonders (2025). Medium: Blue Future (WWF), Land Rover Defender (YKONE). List: Djerba, Bizerte, El Kef, Sadeem, Radio Cap FM, Where is Diana?. Posters: `documentaries-poster.jpg`, `frames/*`, `projects/cinemajet.jpg` **[NEED]** 16:9 key art per film |
| 4 | **In the field** | SplitFrame: vertical clip left, short field story right (3–4 sentences, real place, real situation) | `assets/story/desert-road.mp4`, `field-life.mp4`, `sea-journey.mp4` (720×1280) — rotate or pick one |
| 5 | **Photography excerpt** | Triptych of 4:5 images + one-line series title + "All photography" | 3 strongest from `assets/photography/` (only 900 px wide → OK for triptych, not full-bleed) |
| 6 | **Impact** | Two columns: CinémaJet / community screenings + workshops. Real photos, real one-liners | `assets/impact/*.webp`, `projects/community-field.mp4` (1920×1080 — usable wide!) |
| 7 | **Worked with** | LogoRow, monochrome, only with permission | WWF, COGITO, YKONE/Land Rover, TEDxDjerba… **[NEED]** logo files + permission |
| 8 | **Work with us** | Big line "Have a story that needs telling?" + 4 services + email + button | Services: documentary production, wildlife cinematography, brand films, talks |
| 9 | Footer | Minimal: nav, socials, © , "Made by AuraDigital" | — |

Mobile: opening video swaps to a **vertical cut** (9:16) — the client has lots of vertical footage; this is
an advantage. Sections stack; triptych becomes swipe strip.

## Films index

Header: title "Films" + one line. Then **list view with large hover previews** (desktop) — rows of
`Title — Year — Type — Partner`, hovering shows a muted 16:9 preview pinned right. Mobile: stacked cards.
Filter chips: All · Documentary · Commissioned · Short. No pagination.

## Film detail (template, one per production)

1. **Title page** — full-bleed key art / loop, title, logline (1 sentence), metadata row: `YEAR · RUNTIME · ROLE · PARTNER`.
2. **Watch** — YouTube facade (poster + play) → loads privacy-enhanced embed. Fullscreen-capable.
3. **The story** — 300–700 words, max 72ch, 1–3 inline stills with captions.
4. **Stills** — diptychs / strip, lightbox on click.
5. **Behind the lens** — optional, vertical BTS clip in SplitFrame.
6. **Credits** — `CreditBlock` two-column (Role / Name), partners, source link.
7. **Next film** — full-width teaser of the next production.

Content lives in `src/content/films/<slug>.md` with frontmatter:
`title, year, runtime, type, role, partners[], logline, youtubeId, hero, stills[], credits[{role,name}], sources[], status (draft|published)`.

## Photography

Not one 52-image grid. **Series** of 6–12 images each (e.g. *Wildlife*, *Coast*, *Djerba: between sea & stone*,
*The road*). Each series: title, 2-line intro, contact strip / masonry of 4:5 images, lightbox with caption.
Prints: short section at the bottom — "Selected images are available as fine-art prints. Ask us." (no shop in v1).

## About

Portrait (**[NEED]** approved portrait, landscape + vertical) · biography in 3 short chapters (childhood
& family, the camera, the mission) · TEDxDjerba 2017 embed · speaking topics · press mentions (Arab News,
Discover Tunisia) as quote cards with links · download press kit (**[NEED]**).
Assets: `assets/about/01–13.jpg`, `about/tunisia.mp4`, `about/wildlife.mp4`, `speaking/clip-01/03.mp4`.

## Impact

Only documented work: Wildlife Wonders community screening, CinémaJet programme, photography workshops,
field mentoring, Blue Future (WWF). Each: photo, 2–3 sentences, link to source. No numbers unless sourced.

## Contact / Work with us

Services (4) · selected clients · form (name, organisation, email, project type, budget range, timeline,
message) → **[NEED]** receiving email + form handler (Formspree / Cloudflare Worker) · direct email · socials.
