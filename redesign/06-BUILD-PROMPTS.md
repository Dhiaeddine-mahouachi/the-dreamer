# 06 — Build prompts (paste one phase at a time into Claude Code)

Why phases: asking an AI for "the whole Nat Geo site" in one go is exactly what produces the generic
"AI look". One phase, review screenshots, give feedback, then the next.

General tips:
- Start each session with: *"Read CLAUDE.md and everything in redesign/ before doing anything."*
- Always ask for **screenshots** at the end of a phase and look at them yourself.
- Give feedback with specifics: "the headline is too big, the gap above the films is too small, the
  second card feels like a template" — not "make it more pro".
- Attach reference screenshots (`redesign/references/`) when you want a specific feel.

---

## Phase 0 — References & setup

```
Read CLAUDE.md and all files in redesign/. Then:
1. Create branch redesign/v2 from main. Don't touch main.
2. Take desktop (1920x1080) and mobile (390x844) screenshots of the homepage and one film/project page of:
   nationalgeographic.com, silverbackfilms.tv, sturgefilm.com, paulnicklen.com, tv.apple.com (any film page).
   Save them in redesign/references/ and write redesign/references/NOTES.md with 5 concrete observations per
   site (spacing, type sizes in px, how captions are written, how video is presented).
3. Scaffold an Astro (static) + TypeScript project in a new folder site/ with content collections for
   films, photoSeries and pages, wired into the existing GitHub Pages workflow (keep assemble-media.py).
Show me the notes and the folder structure. Don't design anything yet.
```

## Phase 1 — Design system only

```
Implement redesign/02-DESIGN-SYSTEM.md as site/src/styles/tokens.css + base.css and build a /styleguide
page showing: colours, the type scale with real Dreamer copy, the grid with overlay (?grid), and every
component from the list using real assets from assets/. Follow the anti-template rules strictly.
Screenshot /styleguide at 1920 and 390 and show me. No pages yet.
```

## Phase 2 — Homepage

```
Build the homepage exactly per redesign/03-PAGE-BLUEPRINTS.md "Home", using only the assets listed.
Where an asset is marked [NEED], use the stated fallback and add a TODO(client) comment.
Write the copy in concrete language (no banned words). Run the anti-template checklist on your result
and list which rules each section passes. Screenshot at 1920x1080, 1440x900, 390x844, full-page, and
compare side by side with the Nat Geo and Sturgefilm reference screenshots. Tell me honestly what still
looks template-like.
```

## Phase 3 — Films index + film detail template

```
Create content entries in site/src/content/films/ for every production in source/CONTENT_SOURCES.md
(facts only from that file; unknown fields = TODO(client)). Build /films and the film detail template per
the blueprint, with a YouTube click-to-load facade. Fully populate Wildlife Wonders and Blue Future first.
Screenshots of /films and /films/wildlife-wonders at 1920 and 390.
```

## Phase 4 — Photography, About, Impact, Contact

```
Build Photography (series, not one grid), About, Impact and Contact per the blueprints.
Group assets/photography into 4–5 series by visual subject; show me the grouping as a table for
approval BEFORE building the page. Contact form posts to a TODO endpoint for now.
```

## Phase 5 — Media pipeline & performance

```
Add an image pipeline (astro:assets or a sharp script) producing AVIF/WebP at 640/1280/1920/2560 with
srcset. Re-encode hero and preview loops per redesign/04-MEDIA-AUDIT.md targets. Add posters, lazy
loading, reduced-motion fallbacks. Run Lighthouse mobile on every page and fix until Performance ≥ 85,
Accessibility ≥ 95. Report the scores.
```

## Phase 6 — Polish & launch prep

```
Full QA: broken links, alt text, focus states, keyboard nav, 404 page, SEO meta + Open Graph images per
film, sitemap, JSON-LD (Person + VideoObject per film), redirects from old URLs (/collaborations/,
/conservation/, /speaking/, /prints/) to their new homes. Produce a launch checklist with every remaining
TODO(client). Don't merge to main — I'll review the preview first.
```

## When the client's originals arrive

```
New media is in <folder>. Audit it like redesign/04-MEDIA-AUDIT.md (sizes, ratios, durations), propose
where each piece replaces a fallback, encode per the targets, then swap them in. Screenshot before/after.
```
