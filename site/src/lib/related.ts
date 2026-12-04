/** "Keep exploring" (Phase 11, after National Geographic's "every story is a portal"): three related items at the end
 *  of a film or a story, chosen only from what the content already says (shared places, partners, type, a story's film). */
import type { Film } from './films';
import { typeLabel, filmHref } from './films';
import type { Story } from './stories';
import { storyHref } from './stories';

export interface Item { href: string; title: string; kicker: string; image?: string; alt: string }

export const filmItem = (f: Film): Item => {
  const d = f.data, img = d.card?.image ?? d.hero.image ?? (d.youtube?.poster && d.youtube.poster !== 'none' ? d.youtube.poster : undefined);
  return { href: filmHref(f), title: d.title, kicker: [typeLabel[d.type], d.runtime].filter(Boolean).join(' · '), image: img,
    alt: d.card?.alt ?? d.hero.alt ?? '' };
};
export const storyItem = (s: Story): Item => ({ href: storyHref(s), title: s.data.title, kicker: 'Field note', image: s.data.lead.src, alt: s.data.lead.alt });

const shared = (a: string[] = [], b: string[] = []) => a.filter((x) => b.includes(x)).length;

export function relatedForFilm(film: Film, films: Film[], stories: Story[], skip: string[] = []): Item[] {
  const own = stories.filter((s) => s.data.film === film.id).map(storyItem);
  const scored = films.filter((f) => f.id !== film.id && !skip.includes(f.id)).map((f) => ({ f,
    score: 2 * shared(f.data.filmedIn, film.data.filmedIn) + 2 * shared(f.data.partners, film.data.partners) + (f.data.type === film.data.type ? 1 : 0) - f.data.order / 100 }))
    .sort((a, b) => b.score - a.score).map(({ f }) => filmItem(f));
  return [...own, ...scored].filter((i) => i.image).slice(0, 3);
}

export function relatedForStory(story: Story, films: Film[], stories: Story[]): Item[] {
  const film = films.filter((f) => f.id === story.data.film).map(filmItem);
  const byPlace = films.filter((f) => f.id !== story.data.film && shared(f.data.filmedIn, story.data.places) > 0).map(filmItem);
  const others = stories.filter((s) => s.id !== story.id).map(storyItem);
  const rest = films.filter((f) => f.id !== story.data.film).sort((a, b) => a.data.order - b.data.order).map(filmItem);
  const seen = new Set<string>();
  return [...film, ...others.slice(0, 1), ...byPlace, ...others.slice(1), ...rest].filter((i) => i.image && !seen.has(i.href) && seen.add(i.href)).slice(0, 3);
}
