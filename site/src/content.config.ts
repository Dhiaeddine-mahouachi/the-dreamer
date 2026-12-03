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
    year: z.number().int().optional(),
    type: z.enum(['documentary', 'commissioned', 'short', 'series']),
    role: z.string().optional(),            // Rabii's role, e.g. "Director", "Co-filmmaker"
    partners: z.array(z.string()).default([]),
    runtime: z.string().optional(),          // "24 min"
    logline: z.string(),
    youtubeId: z.string().optional(),
    hero: still.optional(),
    preview: z.string().optional(),          // short muted loop for hover / hero
    stills: z.array(still).default([]),
    credits: z.array(credit).default([]),
    sources: z.array(z.string().url()).default([]),
    order: z.number().default(100),
    featured: z.boolean().default(false),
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
