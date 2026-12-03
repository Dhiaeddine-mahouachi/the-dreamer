// @ts-check
import { defineConfig } from 'astro/config';

// Static build for GitHub Pages (fifty.ink). Media lives in the repo's /assets folder,
// exposed through the public/assets symlink; split videos are rebuilt by
// scripts/assemble-media.py --out _site --media-only after `astro build`.
export default defineConfig({
  site: 'https://fifty.ink',
  outDir: '../_site',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
