/** Print entries joined with their photograph, species and series (src/data/prints.ts + photography.ts). */
import { series, photoId } from '../data/photography';
import { speciesById } from '../data/species';
import { prints } from '../data/prints';

export const printItems = prints.flatMap((pr) => {
  for (const s of series) {
    const ph = s.photos.find((x) => photoId(x) === pr.photo);
    if (ph) return [{ id: pr.photo, pr, ph, sp: ph.species ? speciesById[ph.species] : undefined, series: s }];
  }
  return [];
});
export type PrintItem = (typeof printItems)[number];
export const printHref = (id: string) => `/fine-art/${id}/`;
/** Subject group for the shop filter: the series' theme, in plain words. */
export const subject = (it: PrintItem) =>
  it.series.id === 'savannah' ? 'Wildlife' : it.series.id === 'wings' ? 'Birds' : it.series.id === 'coast' ? 'Coast from above'
  : it.series.id === 'people-of-the-sea' ? 'People' : it.series.id === 'small-lives' ? 'Small lives' : it.sp ? 'Wildlife' : 'Landscape';
