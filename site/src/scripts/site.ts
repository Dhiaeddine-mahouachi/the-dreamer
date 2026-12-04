// The Dreamer — small progressive-enhancement layer. Every feature works (or degrades) without it.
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
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu]');
const mobileNav = document.getElementById('mobile-nav');
const setMenu = (open: boolean) => {
  if (!menuBtn) return;
  menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.textContent = open ? 'Close' : 'Menu';
  if (mobileNav) mobileNav.hidden = !open;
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

// Lightbox (structured caption, shareable #hash, arrow keys)
const dlg = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
if (dlg) {
  const img = dlg.querySelector<HTMLImageElement>('[data-lightbox-img]')!;
  const q = (k: string) => dlg.querySelector<HTMLElement>(`[data-lb-${k}]`)!;
  const prev = q('prev'), next = q('next');
  let items: HTMLElement[] = []; let at = -1; let opener: HTMLElement | null = null;
  const visible = () => Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox]')).filter((el) => !el.closest('[hidden]'));
  const show = (trg: HTMLElement) => {
    items = visible(); at = items.indexOf(trg);
    img.src = trg.dataset.lightbox!; img.alt = trg.querySelector('img')?.alt ?? '';
    q('what').textContent = trg.dataset.caption ?? '';
    q('latin').textContent = trg.dataset.latin ?? '';
    q('place').textContent = trg.dataset.place ?? '';
    q('story').textContent = trg.dataset.story ?? '';
    q('credit').textContent = trg.dataset.credit ?? '';
    prev.hidden = at <= 0; next.hidden = at < 0 || at >= items.length - 1;
    if (trg.dataset.lbId) history.replaceState(null, '', `#${trg.dataset.lbId}`);
    if (!dlg.open) dlg.showModal();
  };
  const step = (d: number) => { const t = items[at + d]; if (t) show(t); };
  document.addEventListener('click', (ev) => {
    const trg = (ev.target as Element).closest<HTMLElement>('[data-lightbox]'); if (!trg) return;
    opener = trg; show(trg);
  });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  dlg.addEventListener('keydown', (ev) => { if (ev.key === 'ArrowLeft') step(-1); if (ev.key === 'ArrowRight') step(1); });
  dlg.addEventListener('click', (ev) => { if (ev.target === dlg || (ev.target as Element).closest('[data-lightbox-close]')) dlg.close(); });
  dlg.addEventListener('close', () => {
    if (location.hash.startsWith('#p-')) history.replaceState(null, '', location.pathname + location.search);
    (items[at] ?? opener)?.focus();
  });
  // Deep link: /photography/#p-<file> opens that photograph.
  const h = location.hash.slice(1);
  if (h.startsWith('p-')) {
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
