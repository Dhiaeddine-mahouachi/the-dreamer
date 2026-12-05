import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, serialize } from 'parse5';

const locales = ['en', 'fr', 'ar'];
const localized = locales.slice(1);
const origin = 'https://fifty.ink';
const attributeText = new Set([
  'alt', 'title', 'placeholder', 'aria-label', 'aria-description', 'data-label', 'data-title', 'data-alt',
  'data-kind', 'data-series', 'data-common', 'data-group', 'data-iucn-label',
  'data-place', 'data-story', 'data-film', 'data-credit', 'data-yt-title', 'data-s',
]);
const metadata = new Set(['description', 'og:title', 'og:description', 'twitter:title', 'twitter:description']);
const sourceKey = (value) => value.trim().replace(/\s+/g, ' ');
const hasEnglish = (value) => /[a-z]/i.test(value) && !/^(?:https?:\/\/|mailto:|@\w+$|[\d.]+\s*(?:px|mm|cm|MP)$)/i.test(value);
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
function setAttr(node, name, value) {
  const item = node.attrs.find((item) => item.name === name);
  if (item) item.value = value;
  else node.attrs.push({ name, value });
}
function visit(node, fn) {
  fn(node);
  if (['script', 'style', 'code', 'kbd'].includes(node.tagName) || attr(node, 'translate') === 'no') return;
  node.childNodes?.forEach((child) => visit(child, fn));
}
async function pageFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    if (entry.isFile() && entry.name.endsWith('.html')) return [path];
    if (entry.isDirectory() && !['assets', 'media', 'fonts', '_astro'].includes(entry.name)) return pageFiles(path);
    return [];
  }))).flat();
}

const routeFor = (file) => '/' + file.replace(/(?:^|\/)index\.html$/, (part) => part.startsWith('/') ? '/' : '');
const pathFor = (locale, route) => locale === 'en' ? route : `/${locale}${route}`;
const documentHead = (page) => page.childNodes.find((node) => node.tagName === 'html').childNodes.find((node) => node.tagName === 'head');
const isContentPage = (head, route) => route !== '/404.html'
  && !head.childNodes.some((node) => attr(node, 'http-equiv')?.toLowerCase() === 'refresh');
const alternateUrls = (route) => [...locales, 'x-default'].map((lang) =>
  [lang, origin + pathFor(lang === 'x-default' ? 'en' : lang, route)]);
function languageLinks(head, route) {
  head.childNodes = head.childNodes.filter((node) => !attr(node, 'hreflang'));
  for (const [lang, href] of alternateUrls(route)) {
    const node = { nodeName: 'link', tagName: 'link', namespaceURI: head.namespaceURI, attrs: [], childNodes: [], parentNode: head };
    setAttr(node, 'rel', 'alternate');
    setAttr(node, 'hreflang', lang);
    setAttr(node, 'href', href);
    head.childNodes.push(node);
  }
}

function englishPage(source, route) {
  // Preserve Astro's compact markup on the English source. Only language links need new URLs.
  const page = parse(source, { sourceCodeLocationInfo: true });
  const head = documentHead(page);
  const edits = [];
  visit(page, (node) => {
    const lang = node.tagName === 'a' && attr(node, 'hreflang');
    if (!locales.includes(lang)) return;
    const href = pathFor(lang, route);
    const at = node.sourceCodeLocation?.attrs?.href;
    if (at && attr(node, 'href') !== href) edits.push([at.startOffset, at.endOffset, `href="${href}"`]);
  });
  if (isContentPage(head, route) && !head.childNodes.some((node) => attr(node, 'hreflang'))) {
    const end = head.sourceCodeLocation?.endTag?.startOffset;
    if (end !== undefined) edits.push([end, end, alternateUrls(route)
      .map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}">`).join('')]);
  }
  for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0])) {
    source = source.slice(0, start) + value + source.slice(end);
  }
  return source;
}

function rewrite(url, route, locale, pages) {
  if (!url || url.startsWith('#') || url.startsWith('//')) return url;
  const target = new URL(url, origin + route);
  if (target.origin !== origin) return url;
  const candidates = [target.pathname, target.pathname + '/'];
  const found = candidates.find((path) => pages.has(path));
  if (found) return pathFor(locale, found) + target.search + target.hash;
  return !url.startsWith('/') && !/^[a-z][a-z\d+.-]*:/i.test(url) ? target.pathname + target.search + target.hash : url;
}

function transform(document, route, locale, pages, lookup) {
  const head = documentHead(document);
  visit(document, (node) => {
    if (node.nodeName === '#text') {
      const key = sourceKey(node.value);
      if (locale !== 'en' && hasEnglish(key)) {
        const [start] = node.value.match(/^\s*/) ?? [''];
        const [end] = node.value.match(/\s*$/) ?? [''];
        node.value = start + lookup(key) + end;
      }
      return;
    }
    if (!node.attrs) return;
    if (node.tagName === 'html') {
      setAttr(node, 'lang', locale);
      setAttr(node, 'dir', locale === 'ar' ? 'rtl' : 'ltr');
    }
    const switchTo = node.tagName === 'a' && attr(node, 'hreflang');
    if (switchTo && locales.includes(switchTo)) {
      setAttr(node, 'href', pathFor(switchTo, route));
      if (switchTo === locale) setAttr(node, 'aria-current', 'true');
      else node.attrs = node.attrs.filter(({ name }) => name !== 'aria-current');
    } else if (node.tagName === 'link' && attr(node, 'rel') === 'canonical') {
      const href = rewrite(attr(node, 'href'), route, locale, pages);
      if (href?.startsWith('/')) setAttr(node, 'href', origin + href);
    } else if (node.tagName === 'a' && attr(node, 'href')) {
      setAttr(node, 'href', rewrite(attr(node, 'href'), route, locale, pages));
    }
    if (locale === 'en') return;
    for (const item of node.attrs) {
      const name = item.name;
      if (/^data-.*-href$/.test(name) || name === 'data-sub') {
        item.value = rewrite(item.value, route, locale, pages);
      } else if (name === 'content' && attr(node, 'http-equiv')?.toLowerCase() === 'refresh') {
        item.value = item.value.replace(/(\burl=)(.*)$/i, (_, prefix, url) => prefix + rewrite(url, route, locale, pages));
      } else if (name === 'content' && attr(node, 'property') === 'og:locale') {
        item.value = locale === 'fr' ? 'fr_FR' : 'ar_TN';
      } else if (name === 'content' && attr(node, 'property') === 'og:url') {
        item.value = origin + pathFor(locale, route);
      } else if (attributeText.has(name) || (name === 'content' && metadata.has(attr(node, 'name') ?? attr(node, 'property')))
        || (node.tagName === 'input' && name === 'value' && ['submit', 'button', 'reset'].includes(attr(node, 'type')))) {
        const key = sourceKey(item.value);
        if (hasEnglish(key)) {
          if ((name === 'data-title' && attr(node, 'data-add-to-bag') !== undefined)
            || (name === 'data-label' && ['format', 'size'].includes(attr(node, 'name')))) {
            setAttr(node, 'data-bag-source', key);
          }
          const translation = lookup(key);
          item.value = name === 'data-s' ? `${translation} ${item.value}` : translation;
        }
      }
    }
  });
  if (isContentPage(head, route)) {
    languageLinks(head, route);
  }
  return serialize(document);
}

export async function localizePages(directory, extractTo = process.env.DREAMER_LOCALE_EXTRACT) {
  const root = typeof directory === 'string' ? directory : fileURLToPath(directory);
  const files = await pageFiles(root);
  const pages = new Map();
  for (const path of files) {
    const file = relative(root, path).replaceAll('\\', '/');
    if (/^(?:fr|ar)\//.test(file)) continue;
    pages.set(routeFor(file), { file, source: await readFile(path, 'utf8') });
  }
  if (extractTo) {
    const keys = new Set();
    for (const [route, { source }] of pages) transform(parse(source), route, 'fr', pages, (key) => { keys.add(key); return key; });
    await writeFile(extractTo, JSON.stringify([...keys].sort(), null, 2) + '\n');
    return;
  }
  const readCatalog = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
  const [ui, editorial, ...tables] = await Promise.all([
    readCatalog('../src/data/ui-locales.json'), readCatalog('./editorial.json'),
    ...localized.map((lang) => readCatalog(`./${lang}.json`)),
  ]);
  const missing = new Map();
  const output = [];
  for (const [route, { file, source }] of pages) {
    output.push([join(root, file), englishPage(source, route)]);
    for (const [index, locale] of localized.entries()) {
      const table = tables[index];
      const html = transform(parse(source), route, locale, pages, (key) => {
        const reviewed = editorial[key]?.[index] ?? ui[key]?.[index];
        if (typeof reviewed === 'string' && reviewed.trim()) return reviewed;
        if (Object.hasOwn(table, key) && typeof table[key] === 'string' && table[key].trim()) return table[key];
        missing.set(`${locale}: ${key}`, route);
        return key;
      });
      output.push([join(root, locale, file), html]);
    }
  }
  if (missing.size) {
    throw new Error(`Missing ${missing.size} translations. Generate the locale catalogs before publishing.\n` +
      [...missing.entries()].slice(0, 12).map(([key, path]) => `  ${path} ${key}`).join('\n'));
  }
  await Promise.all(output.map(async ([path, html]) => {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, html);
  }));
  console.log(`Localized ${pages.size} pages in French and Arabic.`);
}
