/**
 * Image data sheets: every picture on the site opens the viewer (Lightbox.astro) with what we know about it.
 * Everything here is either from the site's own records (photography.ts, species.ts, films, prints.ts) or measured
 * from the file itself (pixel size, shape, main colours, from scripts/build-images.py). Unknown fields are left
 * out, never guessed (CLAUDE.md rule 1). Sensitive species never show a place (rule 4).
 */
import manifest from '../data/images.json';
import { series, photoId, placeLine, type Photo } from '../data/photography';
import { speciesById, iucnLabel } from '../data/species';
import { prints } from '../data/prints';

type Entry = { width: number; height: number; colors?: string[] };
const m = manifest as Record<string, Entry>;

const byPhoto = new Map<string, { p: Photo; sid: string; stitle: string }>();
for (const s of series) for (const p of s.photos) byPhoto.set(p.src, { p, sid: s.id, stitle: s.title });
const printIds = new Set(prints.map((pr) => pr.photo));

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** "3:2", "16:9", "4:5" when the picture is close to a standard frame; otherwise "2.4:1". */
export function ratioLabel(w: number, h: number) {
  const r = w / h;
  const std: [number, string][] = [[1, '1:1'], [4 / 5, '4:5'], [5 / 4, '5:4'], [3 / 4, '3:4'], [4 / 3, '4:3'], [2 / 3, '2:3'],
    [3 / 2, '3:2'], [9 / 16, '9:16'], [16 / 9, '16:9'], [21 / 9, '21:9'], [5 / 8, '5:8']];
  const hit = std.find(([v]) => Math.abs(v - r) / v < 0.02);
  if (hit) return hit[1];
  const g = gcd(w, h);
  return w / g <= 20 && h / g <= 20 ? `${w / g}:${h / g}` : r >= 1 ? `${r.toFixed(1)}:1` : `1:${(1 / r).toFixed(1)}`;
}

export interface InfoOpts {
  title?: string; alt?: string; kind?: 'Photograph' | 'Film frame';
  film?: { title: string; href: string; year?: number };
  credit?: string; id?: string;
}

const stem = (src: string) => src.split('/').pop()!.replace(/\.\w+$/, '');

/** data-* attributes for a clickable picture. Spread onto the <button> that wraps the <img>. */
export function info(src: string, o: InfoOpts = {}): Record<string, string | undefined> {
  const e = m[src];
  const hit = byPhoto.get(src);
  const ph = hit?.p;
  const sp = ph?.species ? speciesById[ph.species] : undefined;
  const kind = o.kind ?? (ph ? 'Photograph' : undefined);
  const id = o.id ?? (ph ? `p-${photoId(ph)}` : `i-${stem(src)}`);
  const where = ph ? placeLine(ph) : '';
  return {
    'data-lightbox': src,
    'data-lb-id': id,
    'data-title': o.title ?? ph?.caption,
    'data-alt': o.alt ?? ph?.alt,
    'data-kind': kind,
    'data-series': hit?.stitle,
    'data-series-href': hit ? `/photography/#${hit.sid}` : undefined,
    'data-common': sp?.common,
    'data-latin': sp?.latin,
    'data-group': sp?.group,
    'data-iucn': sp?.iucn,
    'data-iucn-label': sp?.iucn ? iucnLabel[sp.iucn] : undefined,
    'data-iucn-url': sp?.iucnUrl,
    'data-more-href': sp ? `/photography/?species=${sp.id}` : undefined,
    'data-species-href': sp ? `/species/#${sp.id}` : undefined,
    'data-place': where || undefined,
    'data-withheld': ph?.sensitive ? 'true' : undefined,
    'data-story': ph?.story,
    'data-film': o.film?.title,
    'data-film-href': o.film?.href,
    'data-film-year': o.film?.year ? String(o.film.year) : undefined,
    'data-w': e ? String(e.width) : undefined,
    'data-h': e ? String(e.height) : undefined,
    'data-ratio': e ? ratioLabel(e.width, e.height) : undefined,
    'data-colors': e?.colors?.join(','),
    'data-print-href': ph && printIds.has(photoId(ph)) ? `/fine-art/${photoId(ph)}/` : undefined,
    'data-credit': o.credit ?? (kind === 'Film frame' ? 'Film frame. The Dreamer.' : ph ? 'Photograph by Rabii Ben Brahim' : 'The Dreamer'),
  };
}
