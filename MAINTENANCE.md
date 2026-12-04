# Keeping fifty.ink alive — monthly routine

A site like this stays good when something new and true goes up every few weeks. Nothing here needs code
beyond editing Markdown and running the build. `main` is the live site: work on a branch, open a PR, merge.

## Every month (about one hour)

1. **One new thing from the field.** A field note in `site/src/content/stories/` (copy an existing one), or new
   photographs added to a series in `site/src/data/photography.ts`. Dateline, real place (region level only for
   sensitive species), real caption. Source the facts in `source/CONTENT_SOURCES.md`.
2. **New YouTube film?** Add it to `site/src/content/films/` with its YouTube id. Set `status: published` only
   after Rabii approves the page; published films enter `sitemap.xml` with a video entry automatically.
3. **Images:** put originals in `site/public/...`, then run `python3 scripts/build-images.py` to make the WebP sizes.
4. **Check:** `cd site && npx astro check && npx astro build && node ../scripts/check-links.mjs ../_site && node ../scripts/check-budget.mjs ../_site`.
   The deploy runs the same checks and stops on a broken link or an oversized file.

## Every quarter

- Lighthouse on mobile for `/`, `/films/`, `/photography/`: Performance ≥ 85, Accessibility ≥ 95, homepage LCP < 2.5 s.
- Re-read the press list on `/press/` and `/speaking/`, and the partner list in `site/src/data/site.ts`.
- Look at the French and Arabic pages (`/fr/`, `/ar/`): they stay `noindex` until Rabii approves the wording.

## Rules that never change

See `CLAUDE.md`: truth first (`TODO(client):` for anything unknown), only Rabii’s own media, no Nat Geo branding,
region-level places only, muted autoplay only, and nothing over 50 MB committed directly (use `.media-parts/`).
