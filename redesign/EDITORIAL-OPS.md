# Keeping the site alive (AUDIT steps 62, 99, 100)

## Publishing rhythm (step 62)
- **One field note every two months.** Template: `site/src/content/stories/*.md` (see the three existing notes).
  Every fact gets a source in `sources:` and a line in `source/CONTENT_SOURCES.md`. New notes start as `status: draft`
  (live but `noindex`) and become `published` once Rabii approves the text.
- **Photograph of the week**: change `weekId` in `site/src/pages/index.astro` to another file name from
  `src/data/photography.ts`. The caption is built from the photo data.
- **"Now" line** on the homepage: update `now` in `index.astro` whenever something real happens (a screening, a release).

## Monthly review with Rabii, 30 minutes (step 99)
1. One new film fact (from `client-packet/film-fact-sheet.csv`).
2. Ten new rows in `client-packet/photo-sheet.csv`.
3. One field note in progress: what it is, what is still missing.
4. Any new screening, talk or press article for the Impact record, the timeline and the press list.

## Quarterly re-audit (step 100)
Re-run the measures in the table at the top of `AUDIT-100-STEPS.md` ("Where the site stands today") and record the
new values. The checks in CLAUDE.md ("Verify before calling anything done") apply to every release.
`node scripts/check-links.mjs _site` runs automatically in CI on every push and before every deploy (step 97).
