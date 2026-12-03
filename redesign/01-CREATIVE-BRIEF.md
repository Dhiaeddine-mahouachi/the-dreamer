# 01 — Creative brief (locked decisions)

This replaces the long ChatGPT exploration with **one** direction. Decisions here are final unless the
client changes them. Anything not written here is out of scope for v1.

## The one-line idea

**A documentary studio's website, not a photographer's portfolio.**
The authority of a magazine. The atmosphere of a cinema. The voice of one filmmaker.

Tagline (keep it, it's good): **The world is still wild.**
Supporting line: *Films, photographs and field stories from Tunisia and beyond.*

## What the client asked for, translated

| They said | It means in practice |
|---|---|
| "Like Nat Geo" | Story-first structure, strong headlines + captions, credibility, sections like a publication |
| "Darker, cinematic" | ~80% near-black surfaces, film-like framing (letterbox, slow fades), footage leads |
| "Pro" | Restraint. Fewer elements, bigger media, perfect alignment, real copy, fast |
| "Wide" | Full-bleed 16:9 / 2.39:1 media on desktop — **needs wide source files, see 04-MEDIA-AUDIT** |

## References — what to take from each (and only that)

| Reference | Take | Don't take |
|---|---|---|
| nationalgeographic.com | Headline + dek + caption hierarchy, story index, "credit line" under every image | Yellow frame, ad-heavy layout, density |
| Silverback Films | Film presented as a production: title, logline, broadcaster/partner, year | Corporate tone |
| Sturgefilm / Prakash Matada | Showreel-first homepage, cinematographer credibility, client list | Generic portfolio grids |
| Paul Nicklen | Fullscreen photo viewing, story behind each image | Print-shop upsell everywhere |
| Apple TV+ title pages | Film detail page: huge key art, title, one action, metadata row | Glossy UI chrome |

Study each for 20 minutes with screenshots in `redesign/references/` (desktop + mobile) **before** designing.

## Audience (in priority order)

1. **Commissioners & partners** — NGOs (WWF-type), brands (Land Rover-type), agencies, festivals. Need: proof of craft, credits, a contact path in ≤ 2 clicks.
2. **Nature/culture audience** in Tunisia & francophone world. Need: the films and stories.
3. **Press & event organisers.** Need: bio, photos, press kit, speaking.

## Site map v1 (6 pages + film detail template)

| Page | Replaces | Purpose |
|---|---|---|
| Home | Home | Showreel opening → selected films → field story → photo excerpt → about teaser → work with us |
| Films | Documentaries + Projects | Index of every production; each opens a **film detail page** |
| Film detail (template) | modals | Title page + watch + story + stills + credits + related |
| Photography | Photography + Prints | Curated series (not one giant grid); prints as a small section at the end |
| About | About + Speaking | Rabii, mission, TEDxDjerba, speaking, press |
| Impact | Conservation | Real initiatives only (CinémaJet, workshops, Wildlife Wonders screenings…) |
| Contact / Work with us | Contact + Collaborations | Services, client logos (with permission), inquiry form |

**Deferred to v2** (don't build now): Expedition Atlas map, Field Journal blog, CMS "Dreamer Studio",
FR/AR translations, print shop checkout. They are good ideas but need content the client hasn't
produced yet. An empty journal or a map with 3 pins looks worse than no feature.

## Tech decision

- **Astro (static output) + TypeScript + plain CSS with design tokens.** Films/photo series/stories as
  Markdown content collections = a "CMS without a server" the client's team can edit via GitHub.
- Same hosting: GitHub Pages on fifty.ink, keep `scripts/assemble-media.py` in the workflow.
- Video: self-hosted MP4/WebM for short muted loops; YouTube (privacy-enhanced, click-to-load facade)
  for full films. Move to Cloudflare Stream/R2 only if hosting limits bite.
- Animation: CSS + a tiny IntersectionObserver script. GSAP only if a specific interaction needs it.
- No React unless a component truly needs state (e.g. lightbox).

## Success criteria for v1

- A commissioner landing on Home understands *who, what, proof, contact* within 10 seconds.
- Every film has a dedicated URL that can be sent to a client.
- Nothing on the site is false, borrowed or placeholder.
- Looks deliberate at 1920 wide and on a phone.
