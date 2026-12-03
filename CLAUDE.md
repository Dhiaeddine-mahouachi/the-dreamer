# The Dreamer — rules for any AI/dev session on this repo

Client: The Dreamer — Wild & Free (Rabii Ben Brahim), independent wildlife & documentary filmmaker, Tunisia.
Built by: AuraDigital. Live: https://fifty.ink (GitHub Pages, deploys from `main`).

**Before any redesign work, read `redesign/` in this order:**
`01-CREATIVE-BRIEF.md` → `02-DESIGN-SYSTEM.md` → `03-PAGE-BLUEPRINTS.md` → `04-MEDIA-AUDIT.md`.
Build phase by phase with the prompts in `06-BUILD-PROMPTS.md`. Do not skip ahead.

## Hard rules (never break)

1. **Truth first.** Never invent credits, awards, partners, statistics, species, locations, dates or quotes.
   Every factual claim must trace to `source/CONTENT_SOURCES.md` or to material the client supplied.
   If something is unknown, leave a visible `TODO(client):` in the source, not a plausible guess.
2. **No National Geographic branding.** No yellow rectangle, no "Nat Geo" logo, no use of the name as an
   endorsement unless the client provides written confirmation and the exact wording. Nat Geo is a
   reference for *structure and editorial tone*, not for look.
3. **Only the client's media** for photographs and film. No stock, no AI-generated images, no
   Wikimedia fillers on the new site. Film frames must be labelled as film frames, not photographs.
4. **Protect wildlife.** Never show exact coordinates for sensitive species habitats. Region-level only.
5. **Don't break production.** Work on a branch. `main` = live site. Large media keeps going through
   `.media-parts/` + `scripts/assemble-media.py` (checksummed) — don't commit >50 MB files directly.
6. **No autoplay sound.** Muted autoplay only; sound always opt-in. Respect `prefers-reduced-motion`.

## Quality bar ("doesn't look AI-made")

See the "Anti-template rules" in `redesign/02-DESIGN-SYSTEM.md`. Short version: one idea per screen,
real captions with real nouns, restrained type, no decorative numbering on every section, no gradients,
glass, glow, emoji, fake stats or identical card grids. If a section has nothing true to say, cut it.

## Verify before calling anything done

- Screenshot every changed page at 1920×1080, 1440×900 and 390×844 (Playwright is pre-installed)
  and actually look at them.
- Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95. LCP < 2.5 s on the homepage.
- No console errors, no broken links, every image has meaningful alt text.
