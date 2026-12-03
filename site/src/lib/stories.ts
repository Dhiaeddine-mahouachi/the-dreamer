import { getCollection, type CollectionEntry } from 'astro:content';
export type Story = CollectionEntry<'stories'>;
/** Newest first. Drafts are built (noindex) so the client can review them on the live URL. */
export const allStories = async () => (await getCollection('stories')).sort((a, b) => +b.data.date - +a.data.date);
export const storyHref = (s: Story) => `/stories/${s.id}/`;
export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** Rough reading time at 220 words a minute, from the visible text only. */
export const readingTime = (s: Story) => Math.max(1, Math.round((s.body ?? '').replace(/<!--[\s\S]*?-->/g, '').split(/\s+/).length / 220));
