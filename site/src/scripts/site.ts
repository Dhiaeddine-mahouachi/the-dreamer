// The Dreamer — small progressive-enhancement layer. Every feature works (or degrades) without it.
import './bag';
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = window.matchMedia('(max-width: 880px)').matches;
document.documentElement.classList.add('js');

// Reveal once on scroll
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
document.querySelectorAll('[data-reveal], [data-reveal-image]').forEach((el) => io.observe(el));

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
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu]');
const mobileNav = document.getElementById('mobile-nav');
const setMenu = (open: boolean) => {
  if (!menuBtn) return;
  menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.textContent = open ? 'Close' : 'Menu';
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
  // Hero: VP9 WebM where supported (smaller), H.264 MP4 otherwise; a portrait cut on phones.
  const webm = !!d.srcWebm && v.canPlayType('video/webm; codecs="vp9"') !== '';
  v.src = (narrow ? (webm && d.srcMobileWebm) || d.srcMobile || d.src : (webm && d.srcWebm) || d.src) ?? '';
  v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true });
};
const hero = document.querySelector<HTMLVideoElement>('[data-hero-video]');
if (hero && auto) {
  // The poster is the LCP; the film fades in once the page has finished loading.
  const later = () => setTimeout(() => { load(hero); hero.play().catch(() => {}); }, 1200);
  document.readyState === 'complete' ? later() : window.addEventListener('load', later, { once: true });
}

// Inline clips play only while visible
const vis = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { load(v); v.play().catch(() => {}); } else if (v.muted) v.pause();
  }
}, { threshold: 0.35 });
// Start clips only after the page has loaded, so they never compete with the first paint.
if (auto) {
  const watch = () => document.querySelectorAll('video[data-autoplay-visible]').forEach((v) => vis.observe(v));
  document.readyState === 'complete' ? watch() : window.addEventListener('load', () => setTimeout(watch, 600), { once: true });
}

// Sound: one voice at a time; a video that scrolls away goes quiet again.
const loud = new Set<HTMLVideoElement>();
const setSound = (v: HTMLVideoElement, on: boolean) => {
  v.muted = !on;
  const b = v.closest('[data-sv]')?.querySelector<HTMLButtonElement>('[data-sound]');
  if (b) { b.setAttribute('aria-pressed', String(on)); b.querySelector('[data-snd-label]')!.textContent = on ? 'Sound on' : 'Sound off'; }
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

// Film card hover previews (desktop pointers only)
if (!reduce && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('[data-film]').forEach((card) => {
    const v = card.querySelector<HTMLVideoElement>('video[data-preview]'); if (!v) return;
    let t: number | undefined;
    card.addEventListener('mouseenter', () => { t = window.setTimeout(() => {
      if (!v.src) v.src = v.dataset.preview!; v.play().then(() => card.classList.add('is-previewing')).catch(() => {}); }, 250); });
    card.addEventListener('mouseleave', () => { clearTimeout(t); card.classList.remove('is-previewing'); v.pause(); });
  });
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
      const dd = el('dd'); dd.append(...val); facts.append(el('dt', label), dd);
    };
    if (d.common) {
      const name = d.speciesHref ? link(d.common, d.speciesHref) : el('span', d.common);
      row('Species', name, ...(d.latin ? [el('i', d.latin)] : []));
    }
    if (d.iucn) {
      const s = el('span', '', { class: 'iucn' });
      const b = el('b', d.iucn); b.style.background = IUCN_COLOR[d.iucn] ?? '#999';
      s.append(b, el('span', d.iucnLabel ?? ''));
      row('Red List', s, ...(d.iucnUrl ? [link('IUCN assessment', d.iucnUrl)] : []));
    }
    if (d.group) row('Group', d.group);
    if (d.withheld) row('Place', 'Withheld to protect the animal');
    else if (d.place) row('Place', d.place);
    if (d.film) row('Film', d.filmHref ? link(d.film, d.filmHref) : d.film, ...(d.filmYear ? [el('span', d.filmYear)] : []));
    if (d.series && d.seriesHref) row('Series', link(d.series, d.seriesHref));
    if (d.w && d.h) {
      const w = +d.w, h = +d.h;
      row('Image', `${w.toLocaleString('en')} × ${h.toLocaleString('en')} px`, el('span', `${d.ratio}, ${w > h * 1.05 ? 'landscape' : h > w * 1.05 ? 'portrait' : 'square'} · ${((w * h) / 1e6).toFixed(1)} megapixels`));
    }
    // Colours measured from the file
    const col = q('colors'); col.replaceChildren();
    const cs = (d.colors ?? '').split(',').filter(Boolean);
    if (cs.length) {
      const sw = el('div', '', { class: 'sw', role: 'img', 'aria-label': `Main colours: ${cs.join(', ')}` });
      const hx = el('div', '', { class: 'hex', 'aria-hidden': 'true' });
      cs.forEach((c) => { const s = el('span'); s.style.background = c; sw.append(s); hx.append(el('span', c)); });
      col.append(el('p', 'Main colours', { class: 'meta' }), sw, hx);
    }
    // Actions
    const act = q('actions'); act.replaceChildren();
    if (d.printHref) { const a = link('Order a print', d.printHref); a.className = 'solid'; act.append(a); }
    if (d.moreHref && d.common && !location.search.includes(d.moreHref.split('?')[1] ?? '~')) act.append(link(`More: ${d.common}`, d.moreHref));
    const copy = el('button', 'Copy link', { type: 'button' });
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(location.href); copy.textContent = 'Link copied'; } catch { copy.textContent = location.href; }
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
  dlg.addEventListener('keydown', (ev) => { if (ev.key === 'ArrowLeft') step(-1); if (ev.key === 'ArrowRight') step(1); });
  dlg.addEventListener('click', (ev) => { if ((ev.target as Element).closest('[data-lightbox-close]')) dlg.close(); });
  // Swipe on the picture
  const stage = q('stage'); let x0 = 0, y0 = 0;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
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
    f.src = `https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0&modestbranding=1`;
    f.title = el.dataset.ytTitle ?? 'Film'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    el.replaceChildren(f);
  }, { once: true });
});

// Grid overlay: add ?grid to any URL
if (new URLSearchParams(location.search).has('grid')) {
  const o = document.createElement('div'); o.className = 'grid-overlay';
  o.innerHTML = `<div class="wrap grid">${'<div></div>'.repeat(12)}</div>`; document.body.append(o);
}
