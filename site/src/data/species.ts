/**
 * Species seen in The Dreamer's photographs and films (AUDIT-100-STEPS step 8).
 * Rules: an entry names only what the picture itself shows at the level we are sure of (a lion is a lion; a
 * "small owl" is not given a species). Latin names and IUCN Red List categories are public reference data
 * and are given only where the identification is certain. Places are never stored here (CLAUDE.md rule 4).
 * TODO(client): confirm or refine each identification in the photo sheet (redesign/client-packet/).
 */
export type Iucn = 'LC' | 'NT' | 'VU' | 'EN' | 'CR';
export interface Species { id: string; common: string; latin?: string; iucn?: Iucn; iucnUrl?: string; group: string }

export const iucnLabel: Record<Iucn, string> = {
  LC: 'Least Concern', NT: 'Near Threatened', VU: 'Vulnerable', EN: 'Endangered', CR: 'Critically Endangered',
};

export const species: Species[] = [
  { id: 'lion', common: 'Lion', latin: 'Panthera leo', iucn: 'VU', iucnUrl: 'https://www.iucnredlist.org/species/15951/115130419', group: 'Mammals' },
  { id: 'leopard', common: 'Leopard', latin: 'Panthera pardus', iucn: 'VU', iucnUrl: 'https://www.iucnredlist.org/species/15954/215195554', group: 'Mammals' },
  { id: 'african-elephant', common: 'African savanna elephant', latin: 'Loxodonta africana', iucn: 'EN', iucnUrl: 'https://www.iucnredlist.org/species/181008073/223031019', group: 'Mammals' },
  { id: 'baboon', common: 'Baboon', latin: 'Papio sp.', group: 'Mammals' },
  { id: 'eurasian-otter', common: 'Eurasian otter', latin: 'Lutra lutra', iucn: 'NT', iucnUrl: 'https://www.iucnredlist.org/species/12419/218069689', group: 'Mammals' },
  { id: 'crocodile', common: 'Crocodile', group: 'Reptiles' },
  { id: 'lilac-breasted-roller', common: 'Lilac-breasted roller', latin: 'Coracias caudatus', iucn: 'LC', iucnUrl: 'https://www.iucnredlist.org/species/22682860/163978283', group: 'Birds' },
  { id: 'hornbill', common: 'Hornbill', group: 'Birds' },
  { id: 'agama', common: 'Blue-headed agama', latin: 'Agama sp.', group: 'Reptiles' },
  { id: 'owl', common: 'Owl', group: 'Birds' },
  { id: 'black-winged-stilt', common: 'Black-winged stilt', latin: 'Himantopus himantopus', iucn: 'LC', iucnUrl: 'https://www.iucnredlist.org/species/22727969/132068834', group: 'Birds' },
  { id: 'ibis', common: 'Ibis', group: 'Birds' },
  { id: 'duck', common: 'Duck', group: 'Birds' },
  { id: 'raptor', common: 'Bird of prey', group: 'Birds' },
  { id: 'songbird', common: 'Songbird', group: 'Birds' },
  { id: 'waterbird', common: 'Waterbird', group: 'Birds' },
  { id: 'green-lizard', common: 'Green lizard', group: 'Reptiles' },
  { id: 'jumping-spider', common: 'Jumping spider', latin: 'Salticidae (family)', group: 'Invertebrates' },
  { id: 'spider', common: 'Spider', group: 'Invertebrates' },
  { id: 'jellyfish', common: 'Jellyfish', group: 'Invertebrates' },
];

export const speciesById = Object.fromEntries(species.map((s) => [s.id, s])) as Record<string, Species>;
