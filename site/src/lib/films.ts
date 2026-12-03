import { getCollection, type CollectionEntry } from 'astro:content';

export type Film = CollectionEntry<'films'>;

export const typeLabel: Record<Film['data']['type'], string> = {
  documentary: 'Documentary',
  'place-film': 'Film',
  'brand-film': 'Brand film',
  'field-story': 'Field story',
};

/** All films in editorial order. Drafts are included on this preview branch; their pages are noindex. */
export async function allFilms() {
  return (await getCollection('films')).sort((a, b) => a.data.order - b.data.order);
}

export const filmHref = (f: Film) => `/films/${f.id}/`;
export const fullTitle = (f: Film) => (f.data.subtitle ? `${f.data.title}: ${f.data.subtitle}` : f.data.title);

/** True when the markdown body has visible text (not only TODO comments). */
export const hasBody = (f: Film) => (f.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim().length > 0;
