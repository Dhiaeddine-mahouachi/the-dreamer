import type { APIRoute } from 'astro';
import { allFilms, filmHref, fullTitle } from '../lib/films';
import { allStories, storyHref } from '../lib/stories';
import { printItems, printHref } from '../lib/prints';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Indexable pages only: draft film pages (noindex) stay out until the client approves them.
 *  Published films with a YouTube video also get a <video:video> entry (Phase 11, change 27). */
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://fifty.ink');
  const published = (await allFilms()).filter((f) => f.data.status === 'published');
  const videos = new Map(published.filter((f) => f.data.youtube).map((f) => [filmHref(f), f]));
  const stories = (await allStories()).filter((s) => s.data.status === 'published').map(storyHref);
  const paths = ['/', '/films/', ...published.map(filmHref), '/photography/', '/species/', '/places/', ...(stories.length ? ['/stories/', ...stories] : []),
    '/fine-art/', ...printItems.map((p) => printHref(p.id)), '/about/', '/impact/', '/collaborations/', '/speaking/', '/press/', '/contact/'];
  const entry = (p: string) => {
    const f = videos.get(p);
    if (!f) return `  <url><loc>${new URL(p, base).href}</loc></url>`;
    const y = f.data.youtube!;
    const thumb = y.poster && y.poster !== 'none' ? new URL(y.poster, base).href : `https://i.ytimg.com/vi/${y.id}/hqdefault.jpg`;
    return `  <url><loc>${new URL(p, base).href}</loc>
    <video:video>
      <video:thumbnail_loc>${esc(thumb)}</video:thumbnail_loc>
      <video:title>${esc(fullTitle(f))}</video:title>
      <video:description>${esc(f.data.logline)}</video:description>
      <video:player_loc>https://www.youtube-nocookie.com/embed/${y.id}</video:player_loc>
    </video:video>
  </url>`;
  };
  const localized = (p: string) => ['fr', 'ar'].map((locale) => `  <url><loc>${new URL(`/${locale}${p}`, base).href}</loc></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${paths.flatMap((p) => [entry(p), ...localized(p)]).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
