import type { APIRoute } from 'astro';
import { allFilms, filmHref } from '../lib/films';
import { allStories, storyHref } from '../lib/stories';
import { printItems, printHref } from '../lib/prints';

/** Indexable pages only: draft film pages (noindex) stay out until the client approves them. */
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://fifty.ink');
  const films = (await allFilms()).filter((f) => f.data.status === 'published').map(filmHref);
  const stories = (await allStories()).filter((s) => s.data.status === 'published').map(storyHref);
  const paths = ['/', '/films/', ...films, '/photography/', '/species/', '/places/', ...(stories.length ? ['/stories/', ...stories] : []),
    '/fine-art/', ...printItems.map((p) => printHref(p.id)), '/about/', '/impact/', '/collaborations/', '/speaking/', '/contact/'];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
