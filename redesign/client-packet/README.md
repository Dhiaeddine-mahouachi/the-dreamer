# Client packet for Rabii Ben Brahim (December 2026)

Everything below is something only Rabii can answer or supply. Until he does, the site shows less rather than guess
(CLAUDE.md rule 1), and each gap has a `TODO(client)` in the source. Step numbers refer to `redesign/AUDIT-100-STEPS.md`.

**What to send him:** this file, `film-fact-sheet.csv`, `photo-sheet.csv` and `interview-guide.md`.
The two sheets open in Excel or Google Sheets. One row per film or photograph; empty cells are fine.

---

## 1. Two sheets to fill in

- **`film-fact-sheet.csv`** (steps 1, 31–34, 37, 40, 42): one row per film. What we already have is pre-filled;
  please correct anything wrong. The most useful columns are **year**, **runtime**, **description** and **stills**.
- **`photo-sheet.csv`** (steps 4, 21, 24, 25, 29): one row per photograph (44). Column E is our identification from
  the picture alone; please confirm or correct it. Then add the region, country, year and one sentence.
  For sensitive species, write "yes" in the *sensitive* column: we will show the country only, never the place.

## 2. Questions (one line each is enough)

**From the research dossier (step 2)**
1. **Wildlife Wonders runtime.** 30 minutes (the CinémaJet listing) or 26:44 (the YouTube upload)?
2. **El Kef.** Was it made for the 2022 "Tounes Lik" campaign (USAID Visit Tunisia, ONTT)? May we say so?
3. **Blue Future.** Runtime (35 or 36 min)? Your exact credit: co-director, or one of four filmmakers? Did you film
   Rania’s story? Can the full film be embedded, or only the trailer?
4. **Tunisie Télécom.** Were they the client for the "like you’ve never seen before" series (Bizerte, South Tunisia)?
   May we name them?
5. **Torda.** What is the film (the razorbill, *Alca torda*?), which title ("Torda" or "Lost in the Med"), the year and
   the region? Is the YouTube thumbnail your own image?
6. **More films.** Should we add *South Tunisia: Like you’ve never seen before* (2021), *Mazel el kheir fi Tounes*
   (2020) and the 2015 TV series *The Dreamer Wild and Free* (step 44)?
7. **Djerba.** Is it Djerba? Which project, which year, and who took the photographs?

**National Geographic (step 3)**
8. Your YouTube descriptions say Wildlife Wonders was "produced within the framework of the National Geographic
   Explorer Project". If you want this on the site, send us **written confirmation and the exact wording**. Nothing
   appears until then, and even then it will be one factual line on the film page: no logo, no yellow frame.

**Pages**
9. **Tunisia film.** Which year? Which city is the great mosque frame ("A city from the air")? Is the homepage
   landing footage from this film (steps 13, 36)?
10. **Services.** Are the four services on the Contact page right, in your words (step 74)?
11. **Prints.** Sizes, papers, edition sizes and prices, or keep "ask us" (step 29)?
12. **Numbers.** Any figures you can document: films made, countries filmed, screenings, audiences, subscribers
    (with the date). We only show them if there are three or more real ones (steps 7, 68).
13. **Screenings and workshops.** Every one you have done, with date, place and partner, for the Impact record (step 69).
14. **Reply time.** How fast do you answer inquiries? We will only state it if you set it (step 73).
15. **Partners and logos.** Which partners may be named? If you want logos, send the files and their permission (step 75).
16. **Photo series.** Are the five series names right ("Big animals of the savannah", "Small lives", "Wings over
    water", "The coast from above", "People of the sea")? Two or three sentences for each, in your words (steps 24, 25).
17. **Field notes.** Please read the three drafts at `/stories/`. Correct anything, and tell us if they can be published (step 61).
18. **Languages.** Please read the French page at `/fr/`. Should the whole site be in French too? And Arabic (steps 89, 90)?

## 3. Files to send

| What | Why | Step |
|---|---|---|
| A portrait in the field, landscape and vertical, with the photographer’s name | About page and homepage | 18, 63 |
| Written consent from the families for the two CinémaJet photos that show children | Impact page and the Zaghouan field note | 67 |
| Photos of the community and garden screenings | Impact | 70 |
| 4–6 stills per film, exported from the masters (not YouTube screenshots) | Film pages | 34 |
| A showreel master with no text burned in | Homepage hero | 12 |
| `.srt` subtitle files for each film (or upload them to YouTube) | Accessibility | 95 |
| Press kit: short bio, 3 portraits, logo | About, download | 66 |
| A public inquiry email address, and agreement to use a form service (Formspree or similar) | Contact form | 71 |

## 4. Optional, with his agreement

- **Analytics** without cookies (Plausible or GoatCounter), to see which films and photographs people open (step 98).
- **A newsletter** for new films and screenings, with a privacy notice (step 92).
- **A short letter** from him, "Why I film Tunisia", signed, for the About page (step 60).
- **A 60-minute recorded interview** (step 51): see `interview-guide.md`. One conversation gives us most of the
  film descriptions, the "how it was made" notes and the field-note material.

## 5. What happens when the answers come back

1. Facts go into `site/src/content/films/*.md` and `site/src/data/photography.ts` (the fields already exist).
2. Each new fact gets a line in `source/CONTENT_SOURCES.md`.
3. Approved films and field notes are switched from `status: draft` to `status: published`; they then enter the
   sitemap and Google (steps 45, 86).
