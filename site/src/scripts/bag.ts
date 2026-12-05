// The Fine Art bag: kept in this browser (localStorage), shown in the bag panel (BagDrawer.astro) and on the
// checkout page (/fine-art/bag/). Nothing is paid online: the order is sent, and Rabii confirms the total.
import { locale, localPath, ui } from '../lib/locale';
export interface Line { id: string; title: string; img: string; format: string; formatLabel: string; size: string; sizeLabel: string; qty: number; price: number | null }
const KEY = 'dreamer-bag-v1';
const read = (): Line[] => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
const write = (lines: Line[]) => { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode */ } document.dispatchEvent(new CustomEvent('bag:change')); };
export const bag = {
  lines: read,
  count: () => read().reduce((n, l) => n + l.qty, 0),
  add(l: Line) {
    const lines = read(); const same = lines.find((x) => x.id === l.id && x.format === l.format && x.size === l.size);
    if (same) same.qty = Math.min(20, same.qty + l.qty); else lines.push(l);
    write(lines);
  },
  setQty(i: number, q: number) { const lines = read(); if (!lines[i]) return; if (q <= 0) lines.splice(i, 1); else lines[i].qty = Math.min(20, q); write(lines); },
  clear() { write([]); },
  total() { const lines = read(); return lines.every((l) => typeof l.price === 'number') ? lines.reduce((s, l) => s + (l.price as number) * l.qty, 0) : null; },
};
const money = (n: number) => `${n.toLocaleString(locale() === 'ar' ? 'ar-TN' : 'fr-TN')} TND`;
export const lineText = (l: Line) => `${l.qty} × ${ui(l.title)} (${l.id}), ${ui(l.formatLabel)}, ${ui(l.sizeLabel)}${l.price != null ? `, ${ui('{price} each', { price: money(l.price) })}` : ''}`;

// Render a list of lines into a container (used by the drawer and the checkout page).
export function renderLines(box: HTMLElement, editable = true) {
  const lines = bag.lines(); box.replaceChildren();
  lines.forEach((l, i) => {
    const li = document.createElement('li'); li.className = 'bl';
    const img = document.createElement('img'); img.src = l.img; img.alt = ''; img.width = 72; img.height = 90; img.loading = 'lazy';
    const txt = document.createElement('div'); txt.className = 'bl-t';
    const title = ui(l.title);
    const a = document.createElement('a'); a.href = localPath(`/fine-art/${l.id}/`); a.textContent = title;
    const meta = document.createElement('span'); meta.className = 'bl-m'; meta.textContent = `${ui(l.formatLabel)} · ${ui(l.sizeLabel)}`;
    const price = document.createElement('span'); price.className = 'bl-p'; price.textContent = l.price != null ? money(l.price * l.qty) : ui('Price on request');
    txt.append(a, meta, price);
    li.append(img, txt);
    if (editable) {
      const st = document.createElement('div'); st.className = 'bl-q';
      const mk = (t: string, lab: string, d: number) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-label', lab); b.addEventListener('click', () => bag.setQty(i, l.qty + d)); return b; };
      const n = document.createElement('span'); n.textContent = String(l.qty); n.setAttribute('aria-label', ui('Quantity {count}', { count: l.qty }));
      st.append(mk('−', ui('One fewer {title}', { title }), -1), n, mk('+', ui('One more {title}', { title }), 1));
      const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'bl-x'; rm.textContent = ui('Remove'); rm.addEventListener('click', () => bag.setQty(i, 0));
      li.append(st, rm);
    } else {
      const q = document.createElement('span'); q.className = 'bl-n'; q.textContent = `× ${l.qty}`; li.append(q);
    }
    box.append(li);
  });
  return lines.length;
}
export const totalText = () => { const t = bag.total(); return t != null ? money(t) : ui('Confirmed by Rabii'); };

// Counters, drawer, add-to-bag forms
const sync = () => {
  const n = bag.count();
  document.querySelectorAll<HTMLElement>('[data-bag-count]').forEach((el) => { el.textContent = String(n); el.hidden = n === 0; });
  const d = document.querySelector<HTMLElement>('[data-bag-drawer]');
  if (d) {
    const box = d.querySelector<HTMLElement>('[data-bag-lines]')!;
    const has = renderLines(box) > 0;
    d.querySelector<HTMLElement>('[data-bag-empty]')!.hidden = has;
    d.querySelector<HTMLElement>('[data-bag-foot]')!.hidden = !has;
    d.querySelector<HTMLElement>('[data-bag-total]')!.textContent = totalText();
  }
};
document.addEventListener('bag:change', sync);
window.addEventListener('storage', (e) => { if (e.key === KEY) sync(); });
sync();
const drawer = document.querySelector<HTMLDialogElement>('[data-bag-drawer]');
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t.closest('[data-bag-open]')) { e.preventDefault(); drawer?.showModal(); }
  if (t.closest('[data-bag-close]') || t === drawer) drawer?.close();
});
document.querySelectorAll<HTMLFormElement>('form[data-add-to-bag]').forEach((f) => {
  const prices = JSON.parse(f.dataset.prices ?? '{}') as Record<string, Record<string, number | null>>;
  const out = f.querySelector<HTMLElement>('[data-line-price]');
  const pick = (n: string) => f.querySelector<HTMLInputElement>(`input[name="${n}"]:checked`)!;
  const qty = f.querySelector<HTMLInputElement>('input[name="qty"]')!;
  const update = () => {
    const p = prices[pick('format').value]?.[pick('size').value];
    if (out) out.textContent = typeof p === 'number' ? money(p * (parseInt(qty.value, 10) || 1)) : ui('Price on request');
  };
  f.addEventListener('change', update); f.addEventListener('input', update);
  f.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => {
    qty.value = String(Math.min(20, Math.max(1, (parseInt(qty.value, 10) || 1) + Number(b.dataset.step)))); update();
  }));
  update();
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const fo = pick('format'), si = pick('size');
    const p = prices[fo.value]?.[si.value];
    bag.add({ id: f.dataset.id!, title: f.dataset.bagSource ?? f.dataset.title!, img: f.dataset.img!, format: fo.value,
      formatLabel: fo.dataset.bagSource ?? fo.dataset.label!, size: si.value, sizeLabel: si.dataset.bagSource ?? si.dataset.label!,
      qty: Math.max(1, parseInt(qty.value, 10) || 1), price: typeof p === 'number' ? p : null });
    if ((e as SubmitEvent).submitter?.hasAttribute('data-buy-now')) location.href = localPath('/fine-art/bag/');
    else drawer?.showModal();
  });
});
