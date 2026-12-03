/**
 * Fine art prints (client structure: "pas forcément dès le lancement, mais prévoir la structure").
 * To launch prints: set `open = true`, and fill paper, sizes, edition and price per print from the client.
 * Until then the page lists a proposed selection and takes inquiries; nothing is for sale and no price is shown.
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
];
