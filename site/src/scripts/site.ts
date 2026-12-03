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

// Hero video: load after first paint, never under reduced motion; pause button (WCAG 2.2.2)
const hero = document.querySelector<HTMLVideoElement>('[data-hero-video]');
const pauseBtn = document.querySelector<HTMLButtonElement>('[data-hero-pause]');
type Conn = { saveData?: boolean; effectiveType?: string };
const conn = (navigator as Navigator & { connection?: Conn }).connection;
const slow = !!conn && (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType ?? ''));
if (hero && !reduce && !slow) {
  const start = () => {
    // VP9 WebM where supported (smaller), H.264 MP4 otherwise.
    const webm = hero.canPlayType('video/webm; codecs="vp9"') !== '';
    const d = hero.dataset;
    hero.src = (narrow ? (webm && d.srcMobileWebm) || d.srcMobile : (webm && d.srcWebm) || d.src) ?? '';
    hero.addEventListener('playing', () => hero.classList.add('is-playing'), { once: true });
    hero.play().catch(() => {});
  };
  // The poster is the LCP; the film fades in once the page has finished loading.
  const later = () => setTimeout(start, 1200);
  document.readyState === 'complete' ? later() : window.addEventListener('load', later, { once: true });
  pauseBtn?.addEventListener('click', () => {
    if (hero.paused) { hero.play(); pauseBtn.textContent = 'Pause'; pauseBtn.setAttribute('aria-pressed', 'false'); }
    else { hero.pause(); pauseBtn.textContent = 'Play'; pauseBtn.setAttribute('aria-pressed', 'true'); }
  });
} else pauseBtn?.remove();

// Inline vertical clips play only while visible
const vis = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) {
      if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true }); }
      v.play().catch(() => {});
    } else v.pause();
  }
}, { threshold: 0.35 });
// Start clips only after the page has loaded, so they never compete with the first paint.
if (!reduce && !slow) {
  const watch = () => document.querySelectorAll('video[data-autoplay-visible]').forEach((v) => vis.observe(v));
  document.readyState === 'complete' ? watch() : window.addEventListener('load', () => setTimeout(watch, 600), { once: true });
}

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

// Lightbox
const dlg = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
if (dlg) {
  const img = dlg.querySelector<HTMLImageElement>('[data-lightbox-img]')!;
  const cap = dlg.querySelector<HTMLElement>('[data-lightbox-cap]')!;
  document.addEventListener('click', (ev) => {
    const trg = (ev.target as Element).closest<HTMLElement>('[data-lightbox]'); if (!trg) return;
    img.src = trg.dataset.lightbox!; img.alt = trg.querySelector('img')?.alt ?? '';
    cap.textContent = trg.dataset.caption ?? ''; dlg.showModal();
  });
  dlg.addEventListener('click', (ev) => { if (ev.target === dlg || (ev.target as Element).closest('[data-lightbox-close]')) dlg.close(); });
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
