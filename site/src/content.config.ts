import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Rules (see /CLAUDE.md): every fact must come from source/CONTENT_SOURCES.md or client-supplied
 * material. Unknown values stay out (optional fields) and get a TODO(client) note in the body.
 */
const credit = z.object({ role: z.string(), name: z.string() });
const still = z.object({
  src: z.string(),          // path under /assets
  alt: z.string(),
  caption: z.string().optional(), // full sentence with place + year when known
  kind: z.enum(['photo', 'film-frame']).default('photo'),
});

const films = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/films' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),         // from the film's own title card / YouTube title
    year: z.number().int().optional(),
    type: z.enum(['documentary', 'place-film', 'brand-film', 'field-story']),
    role: z.string().optional(),             // Rabii's role, only when documented
    partners: z.array(z.string()).default([]),
    runtime: z.string().optional(),          // "6 min"
    logline: z.string(),
    youtube: z.object({
      id: z.string(),
      channel: z.string(),                   // whose channel publishes it
      label: z.string().default('Watch the film'),
      poster: z.string().optional(),
    }).optional(),
    // A self-hosted copy supplied by the owner (FilmPlayer.astro): replaces the YouTube embed on the film page.
    player: z.object({ src: z.string(), poster: z.string(), label: z.string(), kind: z.enum(['Trailer', 'Full film']), by: z.string(), start: z.number().optional() }).optional(),
    hero: z.object({
      mode: z.enum(['full', 'framed']),
      image: z.string().optional(),
      imageMobile: z.string().optional(),
      alt: z.string().default(''),
      video: z.string().optional(),
      videoMobile: z.string().optional(),
      ratio: z.enum(['16x9', '4x5', 'scope']).default('16x9'),
      caption: z.string().optional(),
    }),
    card: z.object({ image: z.string(), alt: z.string(), preview: z.string().optional(), loop: z.string().optional() }).optional(),
    stills: z.array(still).default([]),
    credits: z.array(credit).default([]),
    sources: z.array(z.url()).default([]),
    // Editorial data (AUDIT-100-STEPS §4). All optional: empty rows are hidden, never guessed.
    commissioner: z.string().optional(),     // who commissioned or produced it
    filmedIn: z.array(z.string()).default([]),// place ids from src/data/places.ts (region level only)
    species: z.array(z.string()).default([]),// species ids from src/data/species.ts
    language: z.string().optional(),
    uploadDate: z.string().optional(),       // YYYY-MM-DD, the YouTube publish date (VideoObject)
    making: z.object({                       // "How it was made", only from the client's answers
      kit: z.string().optional(),
      crew: z.string().optional(),
      days: z.string().optional(),
      season: z.string().optional(),
      note: z.string().optional(),
    }).optional(),
    screenings: z.array(z.object({ date: z.string().optional(), event: z.string(), place: z.string(), href: z.url().optional() })).default([]),
    press: z.array(z.object({ outlet: z.string(), title: z.string(), date: z.string().optional(), lang: z.string().optional(), href: z.url() })).default([]),
    order: z.number().default(100),
    status: z.enum(['draft', 'published']).default('draft'),
  }),
});

/** Field notes: long-form, datelined stories (AUDIT-100-STEPS §6). Same truth rules as films. */
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    dateline: z.string(),                    // "Zaghouan, September 2026"
    date: z.coerce.date(),
    byline: z.string().default('Rabii Ben Brahim'),
    lead: still,
    film: z.string().optional(),             // film id
    places: z.array(z.string()).default([]),
    species: z.array(z.string()).default([]),
    sources: z.array(z.url()).default([]),
    status: z.enum(['draft', 'published']).default('draft'),
  }),
});

const photoSeries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/photo-series' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    images: z.array(still),
    order: z.number().default(100),
    status: z.enum(['draft', 'published']).default('draft'),
  }),
});

export const collections = { films, photoSeries, stories };
