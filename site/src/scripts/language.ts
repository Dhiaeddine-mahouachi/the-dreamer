// Same-page localization with checked-in translation tables; no external service at runtime.

type Lang = 'en' | 'fr' | 'ar';
type Dictionary = Record<string,string>;
const root = document.documentElement;
const controls = [...document.querySelectorAll<HTMLSelectElement>('[data-language]')];
const valid = (s: unknown): s is Lang => s === 'en' || s === 'fr' || s === 'ar';
const query = new URLSearchParams(location.search).get('lang');
let stored: string | null = null;
try { stored = localStorage.getItem('dreamer-language'); } catch {}
let current: Lang = 'en';
let dictionary: Dictionary = {};
let requestId = 0;
const textOriginal = new WeakMap<Text, {source: string; rendered: string}>();
const attrOriginal = new WeakMap<Element, Map<string,{source:string;rendered:string}>>();
const attrs = ['aria-label','title','alt','placeholder','data-label'];
const excluded = 'script,style,noscript,svg,code,pre,textarea,[translate="no"],select[data-language],.brand';
const permitted = (el: Element | null) => !!el && !el.closest(excluded);
const translated = (s: string) => {
  const key = s.trim();
  if (!key || current === 'en' || !Object.hasOwn(dictionary,key)) return s;
  const value = dictionary[key];
  return s.replace(key, () => value);
};
const localizeText = (node: Text) => {
  if (!permitted(node.parentElement)) return;
  const value = node.data;
  const old = textOriginal.get(node);
  const source = old && value === old.rendered ? old.source : value;
  const rendered = translated(source);
  textOriginal.set(node,{source,rendered});
  if (value !== rendered) node.data = rendered;
};
const localizeAttrs = (el: Element) => {
  if (!permitted(el)) return;
  let originals = attrOriginal.get(el);
  if (!originals) { originals = new Map(); attrOriginal.set(el, originals); }
  for (const key of attrs) {
    const value = el.getAttribute(key);
    if (value === null) continue;
    const old = originals.get(key);
    const source = old && value === old.rendered ? old.source : value;
    const rendered = translated(source);
    originals.set(key,{source,rendered});
    if (value !== rendered) el.setAttribute(key,rendered);
  }
};
const localizeTree = (node: Node) => {
  if (node instanceof Text) { localizeText(node); return; }
  if (!(node instanceof Element) || !permitted(node)) return;
  localizeAttrs(node);
  for (const el of node.querySelectorAll('*')) localizeAttrs(el);
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  let text: Node | null;
  while ((text=walker.nextNode())) localizeText(text as Text);
};
const observer = new MutationObserver(records => {
  if (current === 'en') return;
  for (const record of records) {
    if (record.type === 'characterData') localizeText(record.target as Text);
    else if (record.type === 'attributes') localizeAttrs(record.target as Element);
    else for (const node of record.addedNodes) localizeTree(node);
  }
});
const activate = async (lang: Lang) => {
  const id = ++requestId;
  controls.forEach(c => {c.value=lang;});
  let next: Dictionary = {};
  if (lang !== 'en') {
    try {
      const response = await fetch('/i18n/'+lang+'.json');
      if (!response.ok) throw Error('Language file unavailable');
      next = await response.json();
      if (!next || typeof next !== 'object') throw Error('Invalid language file');
    } catch (err) {
      if (id===requestId) controls.forEach(c => {c.value=current;});
      console.error('Language switch failed',err);
      return;
    }
  }
  if (id!==requestId) return;
  observer.disconnect();
  current=lang; dictionary=next;
  root.lang=lang;
  root.dir=lang==='ar'?'rtl':'ltr';
  root.dataset.language=lang;
  localizeTree(document.body);
  // Title is outside body.
  const title=document.querySelector('title');
  if(title) localizeTree(title);
  try {localStorage.setItem('dreamer-language',lang);} catch {}
  if (new URLSearchParams(location.search).has('lang')) {
    const url = new URL(location.href); url.searchParams.delete('lang'); history.replaceState(history.state,'',url);
  }
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
};
controls.forEach(c => c.addEventListener('change',()=>{if(valid(c.value)) void activate(c.value);}));
window.addEventListener('storage',e=>{if(e.key==='dreamer-language'&&valid(e.newValue)) void activate(e.newValue);});
window.addEventListener('pageshow',()=>{try {const lang=localStorage.getItem('dreamer-language'); if(valid(lang)&&lang!==current) void activate(lang);} catch {}});
void activate(valid(query)?query:valid(stored)?stored:'en');
