# Launch checklist: fifty.ink v2

**Launched 3 Dec 2026**: the new site went live on fifty.ink with the films kept as drafts (`noindex`). Section A is still open: these are
the client answers needed to finish the site after launch.
Last QA pass: Phase 6 (3 Dec 2026). Screens in `redesign/screens/phase6/`.

---

## A. Blocking: needs the client before launch

These are gaps where the site currently says less rather than guess. Each one has a
`TODO(client)` comment in the source file listed next to it.

### Content and facts
- [ ] **Film facts.** Year, runtime, role, partners and place names for each film
      (`site/src/content/films/*.md`; client request items 6, 17, 20).
  - [ ] Tunisia: year. Also confirm the homepage landing footage comes from this film (`tunisia.md`, `index.astro:59`; item 14).
  - [ ] Wildlife Wonders: stills from the master, and approved wording for the CinémaJet screening (`wildlife-wonders.md`).
  - [ ] Blue Future: year and runtime, and whether the full film may be embedded or only the trailer (`blue-future.md`).
  - [ ] Defender: year, Rabii's role, and place names (`defender.md`; item 20).
  - [ ] Bizerte, El Kef: year, runtime, a short description in Rabii's words, and stills (`bizerte.md`, `el-kef.md`).
  - [ ] Torda: title ("Torda" or "Lost in the Med"), year, species, and whether the thumbnail is Rabii's own image (`torda.md`; item 18).
  - [ ] Djerba: confirm the place, the project, the year and the photographer (`djerba.md`; item 19).
- [ ] **Photography captions.** Species, place (region only for sensitive wildlife) and year for all 44 images
      (`src/data/photography.ts`, `index.astro:109`, `about.astro:48`; item 4).
- [ ] **Services list.** Confirm the four services and their wording (`src/data/site.ts`; item 16).
- [ ] **Bio and mission line.** Approve the bio, or send a preferred one (item 8).
- [ ] **Partner names.** Which partners may be named, and logo files if logos are wanted (`LogoRow.astro`; item 7).
      This includes the exact wording of any National Geographic connection. Nothing about it is on the site now (CLAUDE.md rule 2).

### People and consent
- [ ] **Children in the Impact photos.** Consent for the CinémaJet and workshop photos that show children (`impact.astro:25`; item 21).
      If consent isn't given, swap both images before launch.
- [ ] **Portrait.** An approved portrait with photographer credit, to replace the About clip (`about.astro:17`; item 5).

### Contact
- [ ] **Inquiry email and form handler.** A public inquiry email, a form handler (Formspree suggested) and a privacy notice
      (`contact.astro:19,31`, `InquiryForm.astro`; items 9, 22).
      Until then the form refuses to send and points people to Instagram. It never shows "sent".
- [ ] **Prints.** Formats, papers, editions and prices, or keep "ask us" (`photography.astro:50`; item 10).

### Publish switch
- [ ] **Flip films to published.** All 8 films are `status: draft`: they are `noindex` and left out of `sitemap.xml`.
      After the client approves a film's facts, change `status: draft` → `status: published` in its `.md` file.
- [ ] **`uploadDate` per film.** Google needs it for video rich results. Take it from each YouTube video's publish date,
      then add it to the VideoObject in `films/[slug].astro:39`.

### Raised by the research dossier (Dec 2026); details in `source/CONTENT_SOURCES.md`, Phase 7
- [ ] **National Geographic.** His own YouTube descriptions say Wildlife Wonders was "produced within the framework of
      the National Geographic Explorer Project", with grantee Zakher Bouragaoui. If the client wants this on the site,
      we need his written confirmation and the exact wording (CLAUDE.md rule 2). Until then nothing about it is shown.
- [ ] **Wildlife Wonders runtime.** 30 min (CinémaJet listing) or 26:44 (the YouTube upload)?
- [ ] **El Kef.** Was it made for the 2022 "Tounes Lik" campaign (USAID Visit Tunisia, ONTT)? Can we say so?
- [ ] **Blue Future.** Runtime (35 or 36 min), and Rabii's exact credit (co-director, or one of four filmmakers).
- [ ] **Tunisie Télécom.** Client for the "like you've never seen before" series (Bizerte, South Tunisia)? May we name them?
- [ ] **Torda.** What the film is (the razorbill, *Alca torda*?), the year, and the region.
- [ ] **More films on his channel** not yet on the site: *South Tunisia Like you've never seen before* (2021), *Mazel
      el kheir fi Tounes* (2020), and the TV series *The Dreamer Wild and Free* (2015). Add them?

## B. Nice to have (can follow launch)
- [ ] Showreel master without burned-in text (item 1) to replace the hero loop.
- [ ] Behind-the-scenes clips (item 3).
- [ ] Photos of the community screenings and the garden screening (`index.astro:126`, `impact.astro:46`; item 13).
- [ ] Press kit download on About (`about.astro:86`; item 23).
- [ ] Site language: English, French or both (item 11). The site is English-only for now.
- [ ] Logo treatment approval (item 15).
- [ ] Longer meta descriptions for Bizerte (32 characters) and Torda (39). They come from the loglines, so they will grow once the client sends descriptions.

## C. QA results (Phase 6)

| Check | Result |
|---|---|
| Internal links and anchors (19 pages, incl. `#talks`, `#prints`, all asset `src`/`srcset`/`poster`) | 0 broken |
| External links (17) | All resolve. LinkedIn (999), IMDb (202) and YouTube (429) block bots; all 10 YouTube IDs were confirmed via oEmbed with their real titles |
| Alt text | Every `<img>` has `alt`. Empty alt only on decorative images: the logo next to its wordmark, video posters with a figcaption, film-index previews that repeat the linked title, the facade poster behind a labelled play button, and the lightbox placeholder (filled by JS) |
| Keyboard | Skip link appears first and jumps to `#main`. Visible focus on every stop; contact inputs got a real outline in this phase. The lightbox opens on Enter, closes on Esc and returns focus. The YouTube facade plays on Enter. The mobile menu closes on Esc and returns focus to the button |
| Console errors | None on the 8 main pages |
| Old URLs | `/collaborations/` → `/films/`, `/conservation/` → `/impact/`, `/speaking/` → `/about/#talks`, `/prints/` → `/photography/#prints` (meta refresh, `noindex`, canonical to the target). `/about/`, `/contact/`, `/films/` and `/photography/` keep their URLs |
| 404 | `404.html`, `noindex`, links home, to films and to photography |
| SEO | Title, description, canonical, Open Graph and Twitter tags on every page. Open Graph image per page and per film (`/media/og/`). `sitemap.xml` (published pages only), `robots.txt`, `CNAME` |
| JSON-LD | `Person` on every page. `VideoObject` on each film with a YouTube video (all but Djerba), documented values only |
| `astro check` | 0 errors, 0 warnings |
| Build size | 98 MB. No file over 50 MB |

**Lighthouse (mobile, local preview):**

| Page | Perf | A11y | Best practices | SEO | LCP |
|---|---|---|---|---|---|
| Home | 99 | 100 | 100 | 100 | 2.3 s |
| About | 99 | 100 | 100 | 100 | 1.8 s |
| Contact | 100 | 100 | 100 | 100 | 1.6 s |
| 404 | 100 | 100 | 100 | 69* | 1.7 s |

\* SEO is below 100 on the 404 and on the draft film pages because they are `noindex`, which is intended.
Phase 5 scores for the other pages are in `screens/phase5/LIGHTHOUSE.md`. Known exception: the Djerba LCP is 2.6 s,
because the first frame of the decorative clip counts as LCP.

## D. Launch steps (for AuraDigital, after the client signs off on section A)

1. Review the branch preview and sign off.
2. Flip the approved films to `published`, and add `uploadDate` for each.
3. ~~Switch the deploy workflow~~ Done: `.github/workflows/static.yml` now builds `site/` with Astro, then rebuilds the split videos with `assemble-media.py --media-only`.
4. ~~Merge to `main`~~ Done. GitHub Pages deploys automatically. `CNAME` (`fifty.ink`) is in `site/public/`.
5. After the deploy:
   - [ ] Open the 4 old URLs and check the redirects.
   - [ ] Check the 404 on a random path.
   - [ ] Paste a film URL into the Facebook Sharing Debugger and check the Open Graph image.
   - [ ] Submit `https://fifty.ink/sitemap.xml` in Google Search Console.
   - [ ] Run Lighthouse on the live homepage.
6. Rollback: revert the merge commit. The old workflow and legacy files return with it.

Optional before step 4: a throwaway preview (Cloudflare Pages or Netlify, pointed at this branch) to share with the client.
That needs an account on one of those services; GitHub Pages can serve only one site per repository.
