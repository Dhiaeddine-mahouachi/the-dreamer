// @ts-check
import { defineConfig } from 'astro/config';
import { localizePages } from './localization/build.mjs';

// Static build for GitHub Pages (fifty.ink). Media lives in the repo's /assets folder,
// exposed through the public/assets symlink; split videos are rebuilt by
// scripts/assemble-media.py --out _site --media-only after `astro build`.
export default defineConfig({
  site: 'https://fifty.ink',
  outDir: '../_site',
  trailingSlash: 'always',
  integrations: [{
    name: 'dreamer-localization',
    hooks: { 'astro:build:done': ({ dir }) => localizePages(dir) },
  }],
  devToolbar: { enabled: false },
  // Inline CSS: removes the render-blocking stylesheet request (the whole design system is small).
  build: { format: 'directory', inlineStylesheets: 'always' },
});
