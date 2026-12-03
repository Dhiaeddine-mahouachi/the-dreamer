# The Dreamer v2 — Astro site

Static Astro build of the redesign. Read `/CLAUDE.md` and `/redesign/` first.

```bash
cd site && npm install
npm run dev        # http://localhost:4321  (repo /assets served via public/assets symlink)
npm run check      # type + content-schema check
npm run build      # outputs to ../_site
python3 ../scripts/assemble-media.py --out _site --media-only   # rebuild the split videos into _site
```

- Films: `src/content/films/*.md` — schema in `src/content.config.ts`. `status: draft` until the client approves.
- Photo series: `src/content/photo-series/*.md`.
- Production is still the legacy site on `main`. Switching fifty.ink to this build = replace the
  "Assemble" step in `.github/workflows/static.yml` with the four commands above, at launch (Phase 6).
