/**
 * Fine art prints (client structure: "pas forcément dès le lancement, mais prévoir la structure").
 * The Fine Art shop (/fine-art/, /fine-art/<id>/, /fine-art/bag/): posters and fine art prints of these photographs.
 * The reader fills a bag and sends the order; Rabii confirms paper, total and delivery before anything is paid.
 * To sell with fixed offers: set `open = true` and fill paper, sizes, edition and price per print from the client.
 * TODO(client): confirm the selection, and supply papers, sizes, edition sizes and prices (AUDIT step 29).
 */
export const open = false;
export interface Print {
  photo: string;        // file name in src/data/photography.ts (photoId)
  paper?: string;       // e.g. "Hahnemühle Photo Rag 308 g"
  sizes?: string[];     // e.g. ["40 × 50 cm", "60 × 75 cm"]
  edition?: number;     // edition size
  price?: string;       // shown only when `open` is true
}
/** Proposed by AuraDigital for the client to confirm: strong single images, wildlife, birds, coast and people. */
export const prints: Print[] = [
  { photo: '469728961' }, { photo: '573688673-2' }, { photo: '700708021' }, { photo: '556626056' },
  { photo: '575191913-3' }, { photo: '526294068' }, { photo: '649232440' }, { photo: '655487978' },
  { photo: '645836414' }, { photo: '469728510' }, { photo: '573570378' }, { photo: '731158290' },
  { photo: '525755603' }, { photo: '573551598-1' }, { photo: '526744379-3' }, { photo: '556799051-1' },
];

/**
 * The shop's catalogue: every photograph above comes in these formats and sizes.
 * TODO(client): confirm formats, papers and sizes, and fill in `prices` (Tunisian dinars). A price left `null` shows
 * "Price on request" and the order is still taken; Rabii confirms the total before anything is paid.
 */
export const currency = 'TND';
export const formats = [
  { key: 'poster', label: 'Poster', note: 'Printed on poster paper, unframed' },
  { key: 'fineart', label: 'Fine art print', note: 'Printed on fine art paper, unframed' },
  { key: 'framed', label: 'Framed', note: 'Fine art print, framed' },
] as const;
export const sizes = [
  { key: 'a3', label: 'A3', note: '29.7 × 42 cm' },
  { key: 'a2', label: 'A2', note: '42 × 59.4 cm' },
  { key: '50x70', label: '50 × 70', note: '50 × 70 cm' },
] as const;
export type FormatKey = (typeof formats)[number]['key'];
export type SizeKey = (typeof sizes)[number]['key'];
/** Price per format and size, the same for every photograph. null = not set yet. */
export const prices: Record<FormatKey, Record<SizeKey, number | null>> = {
  poster: { a3: null, a2: null, '50x70': null },
  fineart: { a3: null, a2: null, '50x70': null },
  framed: { a3: null, a2: null, '50x70': null },
};
/** The lowest price set, for "From …" on the shop cards; null when no price is set. */
export const fromPrice = (() => {
  const all = Object.values(prices).flatMap((r) => Object.values(r)).filter((v): v is number => typeof v === 'number');
  return all.length ? Math.min(...all) : null;
})();
export const money = (n: number) => `${n.toLocaleString('fr-TN')} ${currency}`;
/** Where orders go until the form is connected: an Instagram message with the order pasted in. */
export const orderChannel = { label: 'Instagram', handle: '@thedreamerwildandfree', href: 'https://ig.me/m/thedreamerwildandfree' };
/** TODO(client): a form endpoint (Formspree or similar) for orders. Empty = orders are sent by Instagram message. */
export const orderFormAction = '';
