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
    card: z.object({ image: z.string(), alt: z.string(), preview: z.string().optional() }).optional(),
    stills: z.array(still).default([]),
    credits: z.array(credit).default([]),
    sources: z.array(z.url()).default([]),
    order: z.number().default(100),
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

export const collections = { films, photoSeries };
