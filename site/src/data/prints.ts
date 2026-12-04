/**
 * Fine art prints (client structure: "pas forcément dès le lancement, mais prévoir la structure").
 * The shop (/prints/ and /prints/<id>/) works by request: the reader picks a photograph, a preferred size and finish,
 * and sends the request; Rabii replies with paper, exact size and price. Nothing is charged online.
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

/** What a reader can ask for. Preferences only: the exact size, paper and price are confirmed by Rabii in reply.
 *  TODO(client): replace with real formats and prices when the edition is decided. */
export const sizes = [
  { key: 'small', label: 'Small', note: 'about 30 cm on the long side' },
  { key: 'medium', label: 'Medium', note: 'about 50 cm on the long side' },
  { key: 'large', label: 'Large', note: 'about 70 cm on the long side' },
] as const;
export const finishes = [
  { key: 'print', label: 'Print only' },
  { key: 'framed', label: 'Framed' },
] as const;
