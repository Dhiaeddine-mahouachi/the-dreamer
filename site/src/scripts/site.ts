// The Dreamer — small progressive-enhancement layer. Every feature works (or degrades) without it.
import './bag';
import { nav } from '../data/nav';
import { locale, localPath, ui } from '../lib/locale';
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = window.matchMedia('(max-width: 880px)').matches;
document.documentElement.classList.add('js');
const languageLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[hreflang]'));
const updateLanguageLink = (link: HTMLAnchorElement) => {
  const target = new URL(link.href);
  target.search = location.search;
  target.hash = location.hash;
  link.href = target.href;
};
languageLinks.forEach((link) => {
  updateLanguageLink(link);
  link.addEventListener('click', () => updateLanguageLink(link));
});
window.addEventListener('hashchange', () => languageLinks.forEach(updateLanguageLink));

// Reveal once on scroll
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
document.querySelectorAll('[data-reveal], [data-reveal-image]').forEach((el) => io.observe(el));
// Headlines wipe in (section titles only; the hero title has its own entrance).
// A fully clipped element never "intersects", so watch the heading's container and reveal the heading from it.
if (!reduce) {
  const wipeIo = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.querySelectorAll('[data-wipe]').forEach((h) => h.classList.add('is-in')); wipeIo.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
  document.querySelectorAll<HTMLElement>('main h2.display, main h2.h1').forEach((el) => {
    if (el.closest('[data-hero]') || !el.parentElement) return;
    el.setAttribute('data-wipe', ''); wipeIo.observe(el.parentElement);
  });
  // Safety net: anything still hidden once the page has settled is shown (never leave an empty block).
  window.addEventListener('load', () => setTimeout(() => {
    document.querySelectorAll<HTMLElement>('[data-wipe]:not(.is-in)').forEach((h) => {
      if (h.getBoundingClientRect().top < window.innerHeight) h.classList.add('is-in');
    });
  }, 1500));
}

// Header: transparent over hero → solid after scrolling past ~60% of the viewport
const header = document.querySelector<HTMLElement>('[data-header]');
if (header?.classList.contains('is-overlay')) {
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.6);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
}
// Phone quick bar: out of the way while reading down, back when scrolling up or at the end of the page.
const mbar = document.querySelector<HTMLElement>('[data-mbar]');
if (mbar) {
  let last = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY, end = y + window.innerHeight >= document.documentElement.scrollHeight - 80;
    mbar.classList.toggle('is-hidden', y > last && y > 240 && !end);
    last = y;
  }, { passive: true });
}
// Header steps away while reading down (desktop and phone), returns on the way up or near the top.
if (header && !reduce) {
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY, busy = document.documentElement.classList.contains('menu-open') || header.matches(':hover, :focus-within');
    header.classList.toggle('is-away', !busy && y > lastY + 4 && y > window.innerHeight * 0.8);
    if (y < lastY - 4 || y < window.innerHeight * 0.8) header.classList.remove('is-away');
    lastY = y;
  }, { passive: true });
}
// Full-bleed pictures drift slower than the page.
const drift = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
if (drift.length && !reduce) {
  let ticking = false;
  const move = () => {
    ticking = false;
    for (const el of drift) {
      const r = el.parentElement!.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) continue;
      const off = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.setProperty('--py', `${(off * -9).toFixed(2)}%`);
    }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  move();
}
// Reading progress on stories.
if (/^\/stories\/[^/]+\/?$/.test(location.pathname) && !reduce) {
  const bar = document.createElement('div'); bar.className = 'read-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
  const set = () => { const h = document.documentElement.scrollHeight - window.innerHeight; bar.style.setProperty('--p', String(h > 0 ? Math.min(1, window.scrollY / h) : 0)); };
  window.addEventListener('scroll', set, { passive: true }); set();
}
// Section menus: panels and their styles are built here, once, when the browser is idle (or as soon as the reader
// reaches for the header), so every page's HTML stays light. Top links work without JS.
const MENU_CSS = `
.site-header .nav-panel{position:absolute;left:0;right:0;top:100%;background:rgb(8 10 9/.97);border-top:1px solid var(--ink-2);border-bottom:1px solid var(--ink-2);opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity 250ms var(--ease),transform 350ms var(--ease),visibility 0s linear 250ms}
.has-sub:hover .nav-panel,.has-sub:focus-within .nav-panel{opacity:1;visibility:visible;transform:none;transition-delay:0s}
.site-header .nav-panel-in{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gutter);padding-top:36px;padding-bottom:44px}
.site-header .nav-panel-t{grid-column:1/span 3;margin:0}
.site-header .nav-panel-t a{font-family:var(--serif);font-size:clamp(2rem,1.4rem + 1.6vw,3rem);line-height:1;letter-spacing:-.01em;color:var(--stone)}
.site-header .nav-panel-l{list-style:none;margin:0;padding:0;grid-column:5/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(var(--rows),auto);grid-auto-flow:column;gap:0 var(--gutter)}
.site-header .nav-panel-l li{border-top:1px solid var(--ink-2);opacity:0;transform:translateY(6px);transition:opacity 300ms var(--ease),transform 400ms var(--ease)}
.has-sub:hover .nav-panel-l li,.has-sub:focus-within .nav-panel-l li{opacity:1;transform:none;transition-delay:calc(60ms + var(--i)*25ms)}
.site-header .nav-panel-l a{display:block;padding:12px 0;font-size:1rem;color:var(--stone)}
.site-header .nav-panel-l a:hover{color:var(--olive)}
.site-header.is-overlay:has(.has-sub:hover),.site-header.is-overlay:has(.has-sub:focus-within){background:rgb(8 10 9/.97)}
#mobile-nav details>summary{list-style:none;display:flex;justify-content:space-between;align-items:center;padding:14px 0;cursor:pointer;font-family:var(--serif);font-size:clamp(1.75rem,7.5vw,2.25rem);line-height:1.1}
#mobile-nav details>summary::-webkit-details-marker{display:none}
#mobile-nav details>summary::after{content:'';width:9px;height:9px;border-right:1.5px solid var(--stone-faint);border-bottom:1.5px solid var(--stone-faint);transform:rotate(45deg);transition:transform 250ms var(--ease)}
#mobile-nav details[open]>summary::after{transform:rotate(225deg)}
#mobile-nav summary[aria-current=page]{color:var(--olive)}
#mobile-nav .m-sub{list-style:none;margin:0;padding:0 0 14px}
#mobile-nav .m-sub li{border:0}
#mobile-nav .m-sub a{display:block;padding:9px 0;font-family:var(--sans);font-size:1.0625rem;line-height:1.3;color:var(--stone)}
#mobile-nav .m-sub a::after{display:none}
@media (prefers-reduced-motion:reduce){.site-header .nav-panel,.site-header .nav-panel-l li{transition:none!important}}`;
const link = (label: string, href: string) => { const a = document.createElement('a'); a.href = localPath(href); a.textContent = ui(label); return a; };
let menusBuilt = false;
const buildMenus = () => {
  if (menusBuilt) return; menusBuilt = true;
  const st = document.createElement('style'); st.textContent = MENU_CSS; document.head.append(st);
  for (const { href, label, items } of nav) {
    const localizedHref = localPath(href);
    const li = document.querySelector(`.has-sub .top[href="${localizedHref}"]`)?.closest('.has-sub');
    if (li) {
      const panel = document.createElement('div'); panel.className = 'nav-panel';
      const inner = document.createElement('div'); inner.className = 'wrap nav-panel-in';
      const t = document.createElement('p'); t.className = 'nav-panel-t'; t.append(link(label, href));
      const ul = document.createElement('ul'); ul.className = 'nav-panel-l'; ul.style.setProperty('--rows', String(Math.ceil(items.length / 3)));
      items.forEach(([l, h], i) => { const it = document.createElement('li'); it.style.setProperty('--i', String(i)); it.append(link(l, h)); ul.append(it); });
      inner.append(t, ul); panel.append(inner); li.append(panel);
    }
    const m = document.querySelector<HTMLElement>(`#mobile-nav .m-sub[data-sub="${localizedHref}"]`);
    if (m) m.replaceChildren(...items.map(([l, h]) => { const it = document.createElement('li'); it.append(link(l, h)); return it; }));
  }
};
('requestIdleCallback' in window ? (window as any).requestIdleCallback : (f: () => void) => setTimeout(f, 300))(buildMenus);
header?.addEventListener('pointerover', buildMenus, { once: true });
header?.addEventListener('focusin', buildMenus, { once: true });
document.querySelector('[data-menu]')?.addEventListener('click', buildMenus, { once: true });
// Section menus: Escape closes the open panel.
document.querySelectorAll<HTMLElement>('.has-sub').forEach((li) => li.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { (li.querySelector('.top') as HTMLElement | null)?.focus(); (document.activeElement as HTMLElement | null)?.blur(); }
}));
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu]');
const mobileNav = document.getElementById('mobile-nav');
const setMenu = (open: boolean) => {
  if (!menuBtn) return;
  menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.textContent = ui(open ? 'Close' : 'Menu');
  if (mobileNav) mobileNav.hidden = !open;
  document.documentElement.classList.toggle('menu-open', open);
  header?.classList.toggle('is-solid', open || window.scrollY > window.innerHeight * 0.6);
};
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
});

// Videos: every film plays muted by itself, and the only control is sound (SoundButton.astro). Never under reduced
// motion or on a slow connection, unless the reader turns the sound on.
type Conn = { saveData?: boolean; effectiveType?: string };
const conn = (navigator as Navigator & { connection?: Conn }).connection;
const slow = !!conn && (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType ?? ''));
const auto = !reduce && !slow;
const load = (v: HTMLVideoElement) => {
  if (v.src) return;
  const d = v.dataset;
  // Hero: H.264 MP4 first (hardware-decoded almost everywhere, so the 1080p film does not stutter); VP9 WebM only
  // where MP4 cannot play. A portrait cut on phones.
  const webm = !!d.srcWebm && v.canPlayType('video/mp4; codecs="avc1.640028"') === '' && v.canPlayType('video/webm; codecs="vp9"') !== '';
  v.src = (narrow ? (webm && d.srcMobileWebm) || d.srcMobile || d.src : (webm && d.srcWebm) || d.src) ?? '';
  v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true });
};
const hero = document.querySelector<HTMLVideoElement>('[data-hero-video]');
const motionButton = hero?.closest('[data-hero]')?.querySelector<HTMLButtonElement>('[data-hero-motion]');
if (hero && auto) {
  // Starts at once; the poster (its first frame) stays until the film is really playing, so there is no jump.
  load(hero); hero.preload = 'auto'; hero.play().catch(() => {});
}
if (hero && motionButton) {
  let wantsMotion = auto;
  let visible = true;
  const updateLabel = () => {
    motionButton.textContent = ui(hero.paused ? 'Play background video' : 'Pause background video');
  };
  const syncPlayback = () => {
    if (wantsMotion && visible && !document.hidden) {
      load(hero);
      hero.play().catch(updateLabel);
    } else {
      hero.pause();
    }
  };
  motionButton.hidden = false;
  motionButton.addEventListener('click', () => {
    wantsMotion = hero.paused;
    if (wantsMotion) delete hero.dataset.userPaused;
    else hero.dataset.userPaused = '1';
    syncPlayback();
  });
  hero.addEventListener('play', updateLabel);
  hero.addEventListener('pause', () => {
    hero.closest('[data-hero]')?.classList.remove('is-starting', 'is-waiting');
    updateLabel();
  });
  hero.addEventListener('volumechange', () => {
    if (!hero.muted) wantsMotion = true;
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .2;
    syncPlayback();
  }, { threshold: .2 }).observe(hero);
  document.addEventListener('visibilitychange', syncPlayback);
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', ({ matches }) => {
    if (matches) {
      wantsMotion = false;
      syncPlayback();
    }
  });
  updateLabel();
}

// Inline clips play only while visible
const vis = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { if (v.paused && !v.dataset.userPaused) { load(v); v.play().catch(() => {}); } }
    else if ((v.muted || v.controls) && !v.paused) { v.dataset.autoPause = '1'; v.pause(); }
  }
}, { threshold: 0.35 });
// Films with controls (FilmPlayer.astro) get their source at once, so play works even when nothing autoplays;
// preload="none" keeps the browser from downloading until it plays. A reader's own pause is respected.
document.querySelectorAll<HTMLVideoElement>('video[controls][data-src]').forEach((v) => {
  load(v);
  v.addEventListener('pause', () => { if (v.dataset.autoPause) delete v.dataset.autoPause; else if (!v.ended) v.dataset.userPaused = '1'; });
  v.addEventListener('play', () => { delete v.dataset.userPaused; });
});
// Start clips only after the page has loaded, so they never compete with the first paint.
if (auto) {
  const watch = () => document.querySelectorAll<HTMLVideoElement>('video[data-autoplay-visible]').forEach((v) => { if (!(narrow && v.dataset.wideOnly !== undefined)) vis.observe(v); });
  document.readyState === 'complete' ? watch() : window.addEventListener('load', () => setTimeout(watch, 600), { once: true });
}

// Sound: one voice at a time; a video that scrolls away goes quiet again.
const loud = new Set<HTMLVideoElement>();
const setSound = (v: HTMLVideoElement, on: boolean) => {
  v.muted = !on;
  const b = v.closest('[data-sv]')?.querySelector<HTMLButtonElement>('[data-sound]');
  if (b) { b.setAttribute('aria-pressed', String(on)); b.querySelector('[data-snd-label]')!.textContent = ui(on ? 'Sound on' : 'Sound off'); }
  if (on) loud.add(v); else { loud.delete(v); if (!auto) v.pause(); }
};
const away = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const v = e.target as HTMLVideoElement;
    if (!e.isIntersecting && loud.has(v)) { setSound(v, false); if (!v.hasAttribute('data-hero-video')) v.pause(); }
  }
}, { threshold: 0.15 });
document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('[data-sound]'); if (!b) return;
  const v = b.closest('[data-sv]')?.querySelector<HTMLVideoElement>('video'); if (!v) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  if (on) {
    loud.forEach((o) => o !== v && setSound(o, false));
    load(v); v.muted = false; v.play().catch(() => setSound(v, false));
    away.observe(v);
  }
  setSound(v, on);
});

// Film card previews play (silent) while the card is well in view, on every device, so a "Preview" card is never
// still; each pauses again when its card leaves the screen.
if (!reduce && auto) {
  const start = (card: HTMLElement, v: HTMLVideoElement) => {
    if (!v.src) v.src = v.dataset.preview!;
    v.play().then(() => card.classList.add('is-previewing')).catch(() => {});
  };
  const stop = (card: HTMLElement, v: HTMLVideoElement) => { card.classList.remove('is-previewing'); v.pause(); };
  const inView = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target as HTMLVideoElement; const card = v.closest<HTMLElement>('[data-film]')!;
      if (e.isIntersecting) start(card, v); else stop(card, v);
    }
  }, { threshold: 0.6 });
  document.querySelectorAll<HTMLElement>('[data-film]').forEach((card) => {
    const v = card.querySelector<HTMLVideoElement>('video[data-preview]'); if (!v) return;
    v.loop = true;
    inView.observe(v);
  });
}

// Where the browser refuses to autoplay (battery or data saver), start the silent clips in view at the first touch.
if (auto) {
  const nudge = () => document.querySelectorAll<HTMLVideoElement>('video[data-autoplay-visible]').forEach((v) => {
    const r = v.getBoundingClientRect();
    if (v.paused && !v.dataset.userPaused && r.bottom > 0 && r.top < innerHeight) { load(v); v.play().catch(() => {}); }
  });
  ['pointerdown', 'touchstart', 'keydown'].forEach((e) => addEventListener(e, nudge, { once: true, passive: true }));
}

// Image viewer with data sheet (Lightbox.astro + src/lib/info.ts). DOM built with textContent only.
const IUCN_COLOR: Record<string, string> = { LC: '#60c659', NT: '#cce226', VU: '#f9e814', EN: '#fc7f3f', CR: '#d81e05' };
const dlg = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
if (dlg) {
  const img = dlg.querySelector<HTMLImageElement>('[data-lightbox-img]')!;
  const q = (k: string) => dlg.querySelector<HTMLElement>(`[data-lb-${k}]`)!;
  const prev = q('prev'), next = q('next');
  let items: HTMLElement[] = []; let at = -1; let opener: HTMLElement | null = null;
  const visible = () => Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox]')).filter((el) => !el.closest('[hidden]'));
  const el = (tag: string, text?: string, attrs: Record<string, string> = {}) => {
    const n = document.createElement(tag); if (text) n.textContent = text;
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  };
  const link = (text: string, href: string) => {
    const a = el('a', text, { href }) as HTMLAnchorElement;
    if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; a.textContent = `${text} ↗`; }
    return a;
  };
  const show = (trg: HTMLElement) => {
    const d = trg.dataset;
    items = visible(); at = items.indexOf(trg);
    img.src = d.lightbox!; img.alt = d.alt ?? trg.querySelector('img')?.alt ?? '';
    q('kicker').textContent = [d.kind, d.series].filter(Boolean).join(' · ');
    q('count').textContent = items.length > 1 ? `${at + 1} / ${items.length}` : '';
    q('title').textContent = d.title ?? '';
    q('alt').textContent = d.alt && d.alt !== d.title ? d.alt : '';
    q('story').textContent = d.story ?? '';
    // Facts
    const facts = q('facts'); facts.replaceChildren();
    const row = (label: string, ...val: (Node | string)[]) => {
      const dd = el('dd'); dd.append(...val); facts.append(el('dt', ui(label)), dd);
    };
    if (d.common) {
      const name = d.speciesHref ? link(d.common, d.speciesHref) : el('span', d.common);
      row('Species', name, ...(d.latin ? [el('i', d.latin)] : []));
    }
    if (d.iucn) {
      const s = el('span', '', { class: 'iucn' });
      const b = el('b', d.iucn); b.style.background = IUCN_COLOR[d.iucn] ?? '#999';
      s.append(b, el('span', d.iucnLabel ?? ''));
      row('Red List', s, ...(d.iucnUrl ? [link(ui('IUCN assessment'), d.iucnUrl)] : []));
    }
    if (d.group) row('Group', d.group);
    if (d.withheld) row('Place', ui('Withheld to protect the animal'));
    else if (d.place) row('Place', d.place);
    if (d.film) row('Film', d.filmHref ? link(d.film, d.filmHref) : d.film, ...(d.filmYear ? [el('span', d.filmYear)] : []));
    if (d.series && d.seriesHref) row('Series', link(d.series, d.seriesHref));
    if (d.w && d.h) {
      const w = +d.w, h = +d.h;
      const orientation = ui(w > h * 1.05 ? 'landscape' : h > w * 1.05 ? 'portrait' : 'square');
      const megapixels = ui('{count} megapixels', { count: ((w * h) / 1e6).toFixed(1) });
      row('Image', `${w.toLocaleString(locale())} × ${h.toLocaleString(locale())} px`, el('span', `${d.ratio}, ${orientation} · ${megapixels}`));
    }
    // Colours measured from the file
    const col = q('colors'); col.replaceChildren();
    const cs = (d.colors ?? '').split(',').filter(Boolean);
    if (cs.length) {
      const sw = el('div', '', { class: 'sw', role: 'img', 'aria-label': ui('Main colours: {colours}', { colours: cs.join(', ') }) });
      const hx = el('div', '', { class: 'hex', 'aria-hidden': 'true' });
      cs.forEach((c) => { const s = el('span'); s.style.background = c; sw.append(s); hx.append(el('span', c)); });
      col.append(el('p', ui('Main colours'), { class: 'meta' }), sw, hx);
    }
    // Actions
    const act = q('actions'); act.replaceChildren();
    if (d.printHref) { const a = link(ui('Order a print'), d.printHref); a.className = 'solid'; act.append(a); }
    if (d.moreHref && d.common && !location.search.includes(d.moreHref.split('?')[1] ?? '~')) act.append(link(ui('More: {name}', { name: d.common }), d.moreHref));
    const copy = el('button', ui('Copy link'), { type: 'button' });
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(location.href); copy.textContent = ui('Link copied'); } catch { copy.textContent = location.href; }
    });
    act.append(copy);
    q('credit').textContent = d.credit ? `${d.credit}. © The Dreamer — Wild & Free.`.replace('..', '.') : '';
    prev.hidden = at <= 0; next.hidden = at < 0 || at >= items.length - 1;
    if (d.lbId) history.replaceState(null, '', `${location.pathname}${location.search}#${d.lbId}`);
    if (!dlg.open) { dlg.showModal(); dlg.querySelector<HTMLElement>('[data-lightbox-close]')?.focus({ preventScroll: true }); }
    dlg.scrollTo(0, 0); dlg.querySelector('.lb-panel')?.scrollTo(0, 0);
  };
  const step = (n: number) => { const t = items[at + n]; if (t) show(t); };
  document.addEventListener('click', (ev) => {
    const trg = (ev.target as Element).closest<HTMLElement>('[data-lightbox]'); if (!trg) return;
    opener = trg; show(trg);
  });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  const direction = locale() === 'ar' ? -1 : 1;
  dlg.addEventListener('keydown', (ev) => { if (ev.key === 'ArrowLeft') step(-direction); if (ev.key === 'ArrowRight') step(direction); });
  dlg.addEventListener('click', (ev) => { if ((ev.target as Element).closest('[data-lightbox-close]')) dlg.close(); });
  // Swipe on the picture
  const stage = q('stage'); let x0 = 0, y0 = 0;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? direction : -direction);
  }, { passive: true });
  dlg.addEventListener('close', () => {
    if (/^#[pi]-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    (items[at] ?? opener)?.focus();
  });
  // Deep link: any page at #p-<file> or #i-<file> opens that picture.
  const h = location.hash.slice(1);
  if (/^[pi]-/.test(h)) {
    const trg = document.querySelector<HTMLElement>(`[data-lb-id="${CSS.escape(h)}"]`);
    if (trg) { trg.closest('li')?.scrollIntoView({ block: 'center' }); show(trg); }
  }
}

// YouTube facade
document.querySelectorAll<HTMLElement>('[data-yt]').forEach((el) => {
  el.querySelector('button')?.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0&modestbranding=1&hl=${locale()}&cc_lang_pref=${locale()}`;
    f.title = el.dataset.ytTitle ?? ui('Film'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    el.replaceChildren(f);
  }, { once: true });
});

// Grid overlay: add ?grid to any URL
if (new URLSearchParams(location.search).has('grid')) {
  const o = document.createElement('div'); o.className = 'grid-overlay';
  o.innerHTML = `<div class="wrap grid">${'<div></div>'.repeat(12)}</div>`; document.body.append(o);
}
