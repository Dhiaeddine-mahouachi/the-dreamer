#!/usr/bin/env node
/** Performance budget (Phase 11, change 45). Fails the deploy when a page's HTML, the script bundle or a hero
 *  video grows past the size that kept the homepage LCP under 2.5 s on mobile. Usage: node check-budget.mjs ../_site */
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? '_site';
const KB = 1024, MB = KB * KB;
const budgets = [
  { test: (p) => p === 'index.html', max: 90 * KB, what: 'homepage HTML (inline CSS included)' },
  { test: (p) => p.endsWith('.html'), max: 220 * KB, what: 'page HTML' },
  { test: (p) => /^_astro\/.*\.js$/.test(p), max: 60 * KB, what: 'script bundle' },
  { test: (p) => /^media\/hero\/montage-phone-720\.(mp4|webm)$/.test(p), max: 8 * MB, what: 'mobile hero video' },
  // Desktop loop kept at high quality (Dec 2026, client request). It loads after the page, so it does not touch LCP.
  { test: (p) => /^media\/hero\/montage-1920\.(mp4|webm)$/.test(p), max: 48 * MB, what: 'desktop hero video' },
  { test: (p) => /^media\/hero\/wild-tunisia-phone-720\.(mp4|webm)$/.test(p), max: 3 * MB, what: 'Wild Tunisia mobile hero video' },
  { test: (p) => /^media\/hero\/wild-tunisia-1920\.(mp4|webm)$/.test(p), max: 7 * MB, what: 'Wild Tunisia desktop hero video' },
  { test: (p) => p === 'media/hero/wild-tunisia-1280.mp4', max: 3 * MB, what: 'Wild Tunisia lower-bandwidth hero video' },
  { test: (p) => /^media\/hero\/.*\.(mp4|webm)$/.test(p), max: 25 * MB, what: 'hero video' },
  { test: (p) => /\.(jpe?g|webp|png)$/.test(p) && !p.startsWith('media/og/'), max: 1.2 * MB, what: 'image' },
];
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
let fails = 0;
for (const f of walk(root)) {
  const p = relative(root, f).split('\\').join('/'), size = statSync(f).size;
  const b = budgets.find((x) => x.test(p));
  if (b && size > b.max) { fails++; console.error(`over budget: ${p} is ${(size / KB).toFixed(0)} KB, ${b.what} budget ${(b.max / KB).toFixed(0)} KB`); }
}
if (fails) { console.error(`${fails} file(s) over budget`); process.exit(1); }
console.log('performance budget: all files within budget');
