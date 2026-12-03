# fifty.ink: full audit and 100 steps (3 Dec 2026)

**Scope.** I read every live page (home, films index, 8 film pages, photography, impact, about, contact, 404), every image and
video on them, and every line of copy. I looked at full-page screenshots at 1440 and 390, and checked word counts, captions,
kickers and meta tags on the built pages.

**The goal.** An editorial site in the Nat Geo sense: every picture says *what, where, when*, every film has a real fact
sheet, and there is a body of writing behind the images. That is *structure and tone*, not branding (CLAUDE.md rule 2).

**The constraint.** "Full of data" can only mean *true* data (rule 1). Most of what is missing is facts that only the client
has. Each step is tagged:

- **[US]**: AuraDigital can do it now with what we have.
- **[CLIENT]**: needs material or answers from Rabii. Until we have them the site keeps a `TODO(client)` and says less.
- **[BOTH]**: we build the structure, the client fills it.

Priority: **P1** = this month and visibly changes the site; **P2** = next; **P3** = when there is time or material.

---

## Where the site stands today

| Measure | Now | Target |
|---|---|---|
| Lighthouse mobile (home, about, impact, films) | 99 / 100 | Keep ≥ 95 / 100 |
| Photographs with species, place and year | 0 of 44 | 44 of 44 |
| Film pages with year | 1 of 8 (Blue Future) | 8 of 8 |
| Film pages under 50 words | 3 (Bizerte 38, El Kef 36, Torda 37) | 0 |
| Film pages with no stills | Bizerte, El Kef, Torda, Defender (0 captions) | 0 |
| Long-form stories / field notes | 0 | 6 in the first year |
| Contact form that sends | No (points to Instagram) | Yes, plus a public email |
| Language | English only | EN + FR (AR to discuss) |
| Films indexed by Google | 0 (all drafts, `noindex`) | All approved films |

**Biggest single problem.** The images are strong but they are *silent*. "A lioness." / "An elephant on the plain." tells the
reader nothing a Nat Geo caption would: species, place, season, behaviour, the photographer's note. Fixing captions
(steps 21–30) does more for the "pro" feel than any design change.

**Visible bug found in this pass.** On `/films/torda/` the player is an empty grey box, because `torda.md` has
`poster: none` (step 41).

---

## 1. Content and data foundation (1–10)

1. **[BOTH] P1. One fact sheet per film.** Make a single spreadsheet (one row per film) with: title, year, runtime, role,
   commissioner, partners, region(s), species, language, festivals, screenings, YouTube ID and publish date. Send it to
   Rabii to fill in. It becomes the source for `src/content/films/*.md`.
2. **[CLIENT] P1. Answer the 7 dossier questions** in `LAUNCH-CHECKLIST.md` §A "Raised by the research dossier"
   (Wildlife Wonders runtime, El Kef / Tounes Lik, Blue Future credit, Tunisie Télécom, Torda, Nat Geo wording, other films).
3. **[CLIENT] P1. National Geographic.** Ask for written confirmation and the exact wording of the Explorer Project link on
   Wildlife Wonders. Without it, nothing appears (rule 2). With it: one factual line on the film page only. No logo, no yellow.
4. **[BOTH] P1. A photo metadata sheet** for all 44 photographs: species (common and Latin), country, region, year, camera
   note (optional), one-sentence story. Pre-fill it with the current file names and our draft "what is in the frame" lines.
5. **[US] P1. Extend the content schema** (`src/content.config.ts` and `src/data/photography.ts`) with typed fields:
   `species`, `latin`, `region`, `country`, `year`, `story`, `sensitive: boolean`. Sensitive species show region only (rule 4).
6. **[BOTH] P2. A dated timeline 2014 → today** for About: first film, TEDxTBS 2015, TV series 2015, TEDxDjerba 2017,
   Blue Future 2021, Arab Tourism Media Award 2023, CinémaJet 2026. Only entries with a source in `CONTENT_SOURCES.md`.
7. **[CLIENT] P2. Numbers he can stand behind.** For example, films made, countries filmed, screenings held,
   people reached at screenings, YouTube subscribers (with the date). Only numbers he can document; no rounding up.
   Show them only if there are at least three real ones.
8. **[BOTH] P2. A species list** built from the confirmed photo and film metadata: a page or section listing every species
   he has filmed, each linked to the photographs and films it appears in. This is "data" that is entirely true and grows by itself.
9. **[BOTH] P2. A places list.** The same idea for regions (Cap Bon, Cap Negro, Zembra, Djerba, Bizerte, El Kef…), region level only.
10. **[US] P3. Keep `source/CONTENT_SOURCES.md` the single register.** Every new fact gets a line with its source
    and date, so the site's claims stay auditable.

## 2. Homepage (11–20)

11. **[US] P1. Put the latest work above the fold.** Under the hero, add a "Now" line naming the newest real thing
    (today: the CinémaJet workshop, Zaghouan, September 2026), linked to Impact.
12. **[CLIENT] P1. A clean showreel master** without burned-in text, to replace the hero loop (checklist B, item 1).
13. **[US] P2. Caption the hero clip** with what is on screen and which film it comes from, as soon as the client confirms
    (`index.astro:59`). Right now it only says it is a film frame.
14. **[US] P2. One featured story module.** When the first field story exists (step 61), give it a full-width image
    and a two-line dek on the homepage. This is the Nat Geo pattern: one story leads.
15. **[US] P2. Photograph of the week.** A single large photograph with its full caption (species, place, year, story),
    rotated by hand from the photo sheet. It shows the caption quality off.
16. **[US] P2. Make the film list tell you something.** Each row shows year, runtime and region once the facts exist;
    today only Bizerte has a note.
17. **[US] P2. Recognition line.** Under the statement quote, one line naming the 2023 Arab Tourism Media Award with a link
    to the source. Keep it a sentence, not a badge.
18. **[CLIENT] P2. A portrait of Rabii in the field**, credited, for the "who" moment on the homepage.
19. **[US] P3. Cut anything that repeats.** Review the order: hero, now, featured film, statement, more films, photograph,
    impact, CTA. Remove any section that says less than the one before it.
20. **[US] P3. Homepage meta description** rewritten around the nouns people search for: wildlife, documentary,
    Tunisia, drone, Rabii Ben Brahim.

## 3. Photography captions and layout (21–30)

21. **[CLIENT→US] P1. Real captions on all 44 photographs**, in the form
    *"Lioness, Panthera leo. Amboseli region, Kenya, 2019."* plus a one-line story in the lightbox. Every word comes from the
    photo sheet (step 4). Until we have it, the current neutral lines stay; do **not** guess the country from the background.
22. **[US] P1. Show the caption in the lightbox, not only under the thumbnail:** title line, Latin name in italics,
    place and year, story, and "Photograph by Rabii Ben Brahim".
23. **[US] P1. A deep link for every photograph** (`/photography/#lioness-2019` or `/photography/lioness-2019/`) so one
    image can be shared and indexed. Add `ImageObject` JSON-LD with `creator`, `creditText` and `copyrightNotice`.
24. **[US] P2. A short intro for each series**, two or three sentences in his voice: where, why, how long. Today each
    series has one generic line.
25. **[CLIENT] P2. Confirm the series names.** "Big animals of the savannah" and "Small lives" are our working titles.
26. **[US] P2. Vary the rhythm.** Each series uses the same "1 big + 2×2" grid. Give each a different lead layout:
    one full-bleed image, one diptych, one vertical pair, so the page does not read as a template.
27. **[US] P2. Captions above 12 px.** The thumbnail captions are about 11 px grey on black at 1440. Raise to the
    `--fs-caption` token and AA contrast.
28. **[US] P2. Black-and-white and colour.** "Lioness, in black and white" is the only mono image in that set. Either pair it
    with a second, or move it to a lead slot so it reads as intentional.
29. **[CLIENT] P3. Prints.** Formats, papers, edition sizes and prices (checklist A). Until then, keep "ask us".
30. **[US] P3. Filter by place and species** once the metadata exists (no JS frameworks: a small `<select>` and CSS).

## 4. Film pages (31–45)

31. **[US] P1. A real fact panel on every film**: Year · Runtime · Role · Commissioned by · Partners · Filmed in · Species ·
    Language · Available on. Hide any empty row (we already hide the panel when there is only one fact).
32. **[CLIENT] P1. Years for 7 films.** Only Blue Future (2021) has one.
33. **[CLIENT] P1. A description of 120–250 words per film** in Rabii's words: what it is about, how it was made,
    what happened after. Bizerte, El Kef and Torda are under 40 words today.
34. **[CLIENT] P1. 4–6 stills per film** exported from the masters (not YouTube screenshots). Tunisia and Wildlife Wonders have
    frames; Bizerte, El Kef, Torda and Defender have none. Caption each as a *film frame*.
35. **[US] P1. Tunisia page: the thumbnail has burned-in text** ("TUNISIA, LIKE YOU'VE NEVER SEEN BEFORE"). Use a clean frame as
    the player poster instead, and leave the title to the page.
36. **[CLIENT] P1. Confirm "A city from the air"** on the Tunisia page. If he confirms the place, name it; until then keep it neutral.
37. **[US] P2. "How it was made" block** per film: kit (drone, underwater, long lens), crew size, days in the field, season.
    Only with client answers. This is the strongest Nat Geo signal on a film page.
38. **[US] P2. Credits block** at the end of each film page (director, camera, edit, music, partners) as a plain two-column list.
39. **[US] P2. Screenings and press per film**: where the film has been shown and written about, with dates and links.
    Blue Future and Wildlife Wonders already have sources for this.
40. **[US] P2. `uploadDate` on every VideoObject**, taken from the YouTube publish date (needed for video rich results).
41. **[US] P1. Fix the empty player on Torda.** `torda.md` has `poster: none`, so the hero shows a blank grey box. Use the
    YouTube thumbnail if it is his own image, or a frame from the film once the client confirms (checklist item 18).
42. **[CLIENT] P1. Torda's identity.** Title, year, species (the razorbill, *Alca torda*?) and region. Until then the page
    is one sentence long.
43. **[US] P2. "Next film" should carry a fact**, for example "Djerba, field story, 2024", not only "Field story".
44. **[US] P2. Add the three films on his channel not yet on the site** (South Tunisia 2021, Mazel el kheir fi Tounes 2020,
    the 2015 TV series) once he says yes (dossier item).
45. **[US] P3. Flip films to `published`** one by one as their facts are approved, so they enter the sitemap and Google.

## 5. Films index (46–50)

46. **[US] P2. Add a sortable list view** under the cards: title, year, runtime, type, region. Tables are what make
    an editorial archive look serious.
47. **[US] P2. Group by type**: documentaries, commissioned films, short films, field stories, with a line each.
48. **[US] P2. Show runtime and year on every card** once known (FilmCard already supports `year`).
49. **[US] P3. A "watch order" for first-time visitors**: three films, why each matters, one line each.
50. **[US] P3. Index meta description** listing the films by name.

## 6. Writing: field stories and editorial voice (51–62)

51. **[CLIENT] P1. Interview Rabii for 60 minutes** (recorded, with consent). One conversation will provide the descriptions,
    "how it was made" notes and quotes for steps 33, 37 and 61. It is the cheapest way to get true, rich content.
52. **[US] P1. A "Field notes" section** (`/stories/`): long-form pieces of 800–1,500 words with photographs and film frames,
    datelined ("Cap Negro, March 2024"). This is the core of the Nat Geo format and what the site lacks most.
53. **[US] P1. A story template** in Astro: headline, dek, dateline, byline, lead image with caption, body with pull quote,
    inline images, "about the species" box, related film, sources.
54. **[US] P2. Write captions in Nat Geo order**: what, who, where, when, then one sentence of why. Put it in
    `02-DESIGN-SYSTEM.md` as a rule with three examples.
55. **[US] P2. A house style sheet**: Oxford comma or not, numerals, dates ("3 December 2026"), species capitalisation,
    Latin names in italics, French titles in « » with narrow spaces (already used).
56. **[US] P2. A "species box" component**: common name, Latin name, IUCN status (with link to the IUCN Red List page),
    where it lives in Tunisia at region level. IUCN status is public data, so we can fill it ourselves once the species is confirmed.
57. **[US] P2. Fewer kickers.** About still has 14 small uppercase labels and Blue Future has 8. Keep one per screen at most;
    let the headline do the work (anti-template rule).
58. **[US] P2. Replace generic labels** ("About the film", "Film frames") with sentences that say something true about that film.
59. **[US] P3. A glossary of the places** (one line each), linked from captions.
60. **[CLIENT] P3. A short letter from Rabii** ("Why I film Tunisia") for About, in his words, signed.
61. **[BOTH] P2. First three field stories.** Suggested from what we already have: the Blue Future shoot, the CinémaJet
    workshop in Zaghouan, and a story behind one photo series. He supplies the facts; we edit.
62. **[US] P3. A publishing rhythm.** One story every two months is enough to keep the site alive and indexed.

## 7. About, Impact and Contact (63–75)

63. **[CLIENT] P1. Approved portrait with photographer credit** to replace the About clip (checklist A).
64. **[US] P2. About as a profile, not a CV**: open with a scene (a place, a moment), then the timeline (step 6),
    then talks and press.
65. **[US] P2. Press as a real list**: outlet, headline, date, language, link. It is 3 columns now; add the date and language to each.
66. **[CLIENT] P2. Press kit** (PDF bio, 3 portraits, 6 stills, logo, contact) for About (checklist B).
67. **[CLIENT] P1. Impact photo consent.** Written consent for the photos that show children, or we swap them (checklist A).
68. **[CLIENT] P2. Impact numbers**: number of screenings, places, audiences, with dates. Shown only if documented.
69. **[US] P2. Impact as a dated log**: one row per screening or workshop (date, place, partner, audience, link). Real entries only.
70. **[CLIENT] P2. Photos of the community and garden screenings** (checklist B).
71. **[CLIENT] P1. A public inquiry email and a form handler** (Formspree or similar) and a privacy notice. Today the form
    cannot send. This is the biggest commercial gap.
72. **[US] P1. Contact page: fill the empty right column** below "Direct" (there is about 250 px of nothing at 1440) or tighten the
    layout once the email exists.
73. **[US] P2. Contact: say what happens next** ("We answer within N working days", only once the client sets N).
74. **[CLIENT] P2. Confirm the four services and their wording** (checklist A).
75. **[US] P3. "Films and talks with" row**: the names are set as text. If partners send logo files *and* permission,
    use monochrome logos; otherwise keep text.

## 8. Design and typography (76–85)

76. **[US] P2. A caption style that looks deliberate**: serif italic for the "what", sans for place and date, one weight lighter.
    Today all captions are the same small grey sans.
77. **[US] P2. Use the light ("paper") theme for long reading.** Stories and About body text read better on paper than on
    near-black. Keep the dark theme for galleries and films.
78. **[US] P2. A data style**: tabular figures (`font-variant-numeric: tabular-nums`) for years, runtimes and the films table.
79. **[US] P2. Maps at region level.** A simple SVG outline of Tunisia with the regions he has filmed, no coordinates
    (rule 4), drawn once and reused on stories and the places list.
80. **[US] P2. Full-bleed moments.** Each film and story page gets one edge-to-edge image between text blocks. That is the
    Nat Geo pacing; the current pages are all contained in the grid.
81. **[US] P2. Bigger captions on mobile.** At 390 the captions shrink to unreadable; set a minimum of 14 px.
82. **[US] P3. Torda / Djerba layout**: when a film page has one sentence, the hero leaves a large empty left column.
    Until content arrives, use the stacked layout for short pages.
83. **[US] P3. A footer with substance**: latest story, latest film, newsletter (step 92), languages.
84. **[US] P3. Logo treatment approval** (checklist B).
85. **[US] P3. Check every page against the anti-template list** after each phase: no gradients, glass, glow, emoji,
    fake stats, identical card grids, numbered sections.

## 9. SEO, structured data and languages (86–93)

86. **[US] P1. Publish approved films** so they are indexed (they are all `noindex` today).
87. **[US] P1. Submit the sitemap** in Google Search Console and check the old URLs redirect (checklist D).
88. **[US] P2. JSON-LD per content type**: `Movie` or `VideoObject` (films), `ImageObject` (photographs), `Article` (stories),
    `Event` (screenings), `Person` with `award` (already in place).
89. **[CLIENT→US] P2. French version** (`/fr/`). His press coverage is French; Tunisian partners read French. Add
    `hreflang`. Translations to be approved by him.
90. **[CLIENT] P3. Arabic** for the impact and screening pages, if he wants it (RTL layout check needed).
91. **[US] P2. Meta descriptions of 140–160 characters** on every page. Bizerte (32) and El Kef (40) are too short; they follow
    once the descriptions exist.
92. **[US] P3. A newsletter** (Buttondown or similar) for new films and screenings. Only with the client's consent and a privacy notice.
93. **[US] P3. Open Graph images per story and per photograph** (we already have them per page and per film).

## 10. Performance, accessibility and operations (94–100)

94. **[US] P1. Keep the scores.** After each change: Lighthouse mobile Performance ≥ 85 (now 99), Accessibility ≥ 95 (now 100),
    LCP < 2.5 s on the homepage (now 2.3 s).
95. **[US] P2. Subtitles on every film**: ask for `.srt` files and upload them to YouTube; add captions to the on-site clips.
96. **[US] P2. Image alt text that matches the new captions**: species and action, not "image of".
97. **[US] P2. A broken-link check in CI** (`v2-check.yml`), so a dead press link fails the build.
98. **[US] P2. Privacy-friendly analytics** (Plausible or GoatCounter, no cookies) so we can see which films and photos
    people open. Needs the client's agreement.
99. **[US] P3. A monthly content review** with Rabii: one new film fact, one new photo sheet row, one story in progress.
100. **[US] P3. Re-run this audit in three months** against the "Where the site stands today" table above.

---

## Order of work

1. **This week [US]**: 41 (Torda poster), 35 (Tunisia poster), 5 (schema), 22–23 (lightbox captions and deep links),
   27 and 81 (caption size), 57 (fewer kickers), 72 (contact layout).
2. **Send to the client**: the film fact sheet (1), photo sheet (4), the 7 dossier questions (2), the Nat Geo question (3),
   portrait (63), consent (67), email and form handler (71), and a request for a 60-minute interview (51).
3. **When the answers come back**: captions (21), fact panels (31), descriptions (33), stills (34), publish films (86).
4. **Then the editorial layer**: field stories (52–53, 61), species and places lists (8–9), timeline (6), French (89).

---

## Status after Phase 8 (3 December 2026)

**Done** = built and live on the branch. **Built, waiting** = the structure is in place and fills itself when the
client's data arrives. **Client** = only Rabii can do it; it is in `redesign/client-packet/`. **Not done** = needs
an account or consent we do not have.

| # | Status | What was done |
|---|---|---|
| 1 | Client | `client-packet/film-fact-sheet.csv`, 8 films, pre-filled |
| 2 | Client | The 7 dossier questions, packet §2 |
| 3 | Client | Packet question 8; nothing about Nat Geo on the site |
| 4 | Client | `client-packet/photo-sheet.csv`, 44 photos, our identification pre-filled |
| 5 | Done | Schema: films (commissioner, filmedIn, species, language, uploadDate, making, screenings, press); photos (species, region, country, year, story, sensitive); stories collection |
| 6 | Done | About: "Since 2014" timeline, 9 dated entries, each linked to its source |
| 7 | Client | Packet question 12 |
| 8 | Done | `/species/`: 16 kinds of animal, 5 named to species with IUCN Red List status |
| 9 | Done | `/places/`: 7 places with the films and events made there |
| 10 | Done | `source/CONTENT_SOURCES.md`, Phase 8 |
| 11 | Done | Homepage "Now" line (CinémaJet, September 2026) |
| 12 | Client | Packet §3 |
| 13 | Client | Packet question 9 |
| 14 | Done | Homepage featured field note, on the road footage |
| 15 | Done | Homepage photograph of the week, caption built from the photo data |
| 16 | Done | Homepage film cards read year and runtime from the data; "More films" notes |
| 17 | Done | Award stated in the homepage statement, linked from the About timeline |
| 18 | Client | Packet §3 |
| 19 | Done | Homepage order: hero, now, statement, films, field note, photograph, impact, partners, work |
| 20 | Done | Homepage meta description |
| 21 | Built, waiting | Caption structure (what · Latin name · place, year · story); fills from the photo sheet |
| 22 | Done | Lightbox: structured caption, credit, previous/next, arrow keys |
| 23 | Done | Every photo has an address (`/photography/#p-<file>`); 44 `ImageObject`s with creator and copyright |
| 24 | Client | Packet question 16 |
| 25 | Client | Packet question 16 |
| 26 | Done | Five layouts: lead, pair, lead-right, wide, rows of five |
| 27 | Done | New caption style, at least 14 px |
| 28 | Done | The black-and-white lioness now sits beside the lead portrait |
| 29 | Client | Packet question 11; print copy improved |
| 30 | Done | Species filter on Photography. A place filter can follow once regions are filled in |
| 31 | Done | Film fact panel: type, year, runtime, role, commissioned by, with, filmed in, language, available on |
| 32 | Client | Film sheet |
| 33 | Partly | Blue Future description rewritten from the WWF and WebManagerCenter sources (about 150 words); the rest need the client |
| 34 | Client | Packet §3 |
| 35 | Done | Tunisia player uses a clean frame, not the thumbnail with burned-in text |
| 36 | Client | Packet question 9 |
| 37 | Built, waiting | "How it was made" block appears when `making:` is filled |
| 38 | Done | Credits block (already in place) |
| 39 | Done | Wildlife Wonders: 2 screenings. Blue Future: 2 press articles, dates checked |
| 40 | Built, waiting | `uploadDate` field goes into the VideoObject when filled |
| 41 | Done | Torda: a title card instead of an empty box |
| 42 | Client | Packet question 5 |
| 43 | Done | "Next" shows type, year and runtime |
| 44 | Client | Packet question 6 |
| 45 | Client | Needs his approval per film |
| 46 | Done | Films: sortable archive table |
| 47 | Done | Films list grouped by type |
| 48 | Done | Cards and list read year and runtime from the data |
| 49 | Done | "If you watch three" on Films |
| 50 | Done | Films meta description names every film |
| 51 | Client | `client-packet/interview-guide.md` |
| 52 | Done | `/stories/` field notes section, in the main navigation |
| 53 | Done | Story template: dateline, byline, lead image, paper body, pull quotes, related film, map, sources, `Article` data |
| 54 | Done | Caption rules in `02-DESIGN-SYSTEM.md` |
| 55 | Done | House style in `02-DESIGN-SYSTEM.md` |
| 56 | Done | Species box (Wildlife Wonders: Eurasian otter, Near Threatened) |
| 57 | Done | Kickers removed on Photography, Films, Contact and About (14 → 1), and on film pages |
| 58 | Done | "About the film" replaced by a fact sidebar; "Film frames" by "6 frames from the film" |
| 59 | Done | The places page is the glossary |
| 60 | Client | Packet §4 |
| 61 | Done, waiting | 3 field notes written from published sources only; `noindex` until Rabii approves (packet question 17) |
| 62 | Done | `EDITORIAL-OPS.md` |
| 63 | Client | Packet §3 |
| 64 | Partly | Timeline and field-note link on About. The opening scene needs the portrait and the interview |
| 65 | Done | Press list with date and language; WebManagerCenter added |
| 66 | Client | Packet §3 |
| 67 | Client | Packet §3 |
| 68 | Client | Packet question 12 |
| 69 | Done | Impact: "The record", a dated table, real entries only |
| 70 | Client | Packet §3 |
| 71 | Client | Packet §3 |
| 72 | Done | Contact: "Recent commissions and collaborations" fills the column; tighter spacing |
| 73 | Client | Packet question 14 |
| 74 | Client | Packet question 10 |
| 75 | Client | Kept as text until there are logo files and permission (packet question 15) |
| 76 | Done | Serif caption, italic Latin name (Newsreader italic subset, 46 KB, loaded only where used), sans place and year |
| 77 | Done | Field notes use the paper theme |
| 78 | Done | Tabular figures in tables, dates and counts |
| 79 | Done | SVG map of Tunisia (Natural Earth), town-level dots, on Places, film pages and field notes |
| 80 | Done | Full-bleed frame on film pages with 4+ frames (Tunisia, Defender) |
| 81 | Done | Captions at least 14 px at 390 wide |
| 82 | Done | Stacked hero for short film pages (Torda, Bizerte, El Kef) |
| 83 | Done | Footer: Index column (places, species, archive, French) and Latest (field note, film) |
| 84 | Client | Logo approval |
| 85 | Done | Checked in the Phase 8 screenshots: no gradients, glass, emoji, fake numbers or numbered sections |
| 86 | Client | Needs his approval per film |
| 87 | Partly | Sitemap now lists Species and Places. Submitting to Search Console needs the owner's Google account |
| 88 | Done | JSON-LD: Person, VideoObject, ImageObject ×44, Article, ScreeningEvent (exact dates only) |
| 89 | Built, waiting | `/fr/` French page (draft, `noindex`, hreflang); full translation after his approval |
| 90 | Client | Packet question 18 |
| 91 | Done | Film descriptions built from their facts; every page is at least 104 characters |
| 92 | Not done | Needs his consent and a newsletter account |
| 93 | Done | Open Graph images for each field note, Species, Places and Field notes |
| 94 | Done | Lighthouse below |
| 95 | Client | Packet §3 |
| 96 | Done | Alt text checked; updates with the captions |
| 97 | Done | `scripts/check-links.mjs` in both workflows; the deploy fails on a broken internal link |
| 98 | Not done | Needs his consent and an analytics account |
| 99 | Done | Monthly review in `EDITORIAL-OPS.md` |
| 100 | Done | Quarterly re-audit in `EDITORIAL-OPS.md` |

**Totals:**
- Done: 58 steps, plus 1 written and waiting for his approval (step 61).
- Built, waiting for data: 4.
- Partly done: 3.
- Client only: 32.
- Not done (account or consent needed): 2.

**Lighthouse, mobile, local preview (Phase 8):**

| Page | Perf | A11y | LCP |
|---|---|---|---|
| Home | 99 | 100 | 2.2 s |
| Photography | 98 | 100 | 2.3 s |
| Films | 98 | 100 | 2.4 s |
| Blue Future | 99 | 100 | 2.0 s |
| Field note | 99 | 100 | 2.1 s |
| Species | 98 | 100 | 2.3 s |

All 27 pages: 0 broken internal links and no console errors at 390, 1440 and 1920.
