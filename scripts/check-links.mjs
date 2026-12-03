#!/usr/bin/env node
// Internal link check for the built site (AUDIT step 97). Fails the build on any broken internal link, asset or
// #anchor. External links are not fetched here (sites like YouTube and LinkedIn block bots); see LAUNCH-CHECKLIST.
//   node scripts/check-links.mjs [_site]
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = process.argv[2] ?? '_site';
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); });
walk(root);

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};
const resolve = (from, url) => {
  const [path] = url.split('#');
  let p = path.startsWith('/') ? join(root, path) : join(dirname(from), path);
  if (p.endsWith('/') || (existsSync(p) && statSync(p).isDirectory())) p = join(p, 'index.html');
  return p;
};

const bad = [];
for (const page of pages) {
  const html = readFileSync(page, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
  const urls = [
    ...[...html.matchAll(/\s(?:href|src|poster|data-src|data-lightbox|data-preview)="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0])),
  ];
  for (const raw of urls) {
    const url = raw.replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url) || url === '') continue;
    if (url.startsWith('#')) { if (url.length > 1 && !url.startsWith('#p-') && !idsOf(page).has(decodeURIComponent(url.slice(1)))) bad.push([page, url]); continue; }
    const target = resolve(page, url.split('?')[0]);
    if (!existsSync(target)) { bad.push([page, url]); continue; }
    const hash = url.split('#')[1];
    if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) bad.push([page, url]);
  }
}
const uniq = [...new Set(bad.map(([p, u]) => `${p.replace(root, '')} -> ${u}`))];
console.log(`${pages.length} pages checked, ${uniq.length} broken internal links`);
uniq.forEach((l) => console.log('  ' + l));
process.exit(uniq.length ? 1 : 0);
