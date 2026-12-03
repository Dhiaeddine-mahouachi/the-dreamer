import manifest from '../data/images.json';

type Entry = { width: number; height: number; variants: { w: number; src: string }[] };
const m = manifest as Record<string, Entry>;

/** srcset/width/height for an image path. Falls back to the original when it has no derivatives. */
export function responsive(src: string) {
  const e = m[src];
  if (!e) return { src, srcset: undefined, width: undefined, height: undefined };
  return {
    src,
    srcset: e.variants.map((v) => `${v.src} ${v.w}w`).join(', '),
    width: e.width,
    height: e.height,
  };
}
