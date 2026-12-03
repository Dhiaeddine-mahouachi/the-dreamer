/**
 * Photography series (grouping approved in Phase 4). Captions describe only what is visible.
 * TODO(client): species, places (region only for sensitive wildlife) and years for every image.
 * Many animals here are African savannah species; no country is stated until Rabii confirms it.
 */
const p = (id: string) => `/assets/photography/${id}.jpg`;
/**
 * Photo fields (AUDIT-100-STEPS steps 4, 5, 21): caption = what is visible; the rest comes only from the client's
 * photo sheet (redesign/client-packet/photo-sheet.csv). `sensitive` photos never show more than the country.
 */
export interface Photo {
  src: string; alt: string; caption: string;
  species?: string;      // id in src/data/species.ts
  region?: string;       // region-level place, client-supplied
  country?: string;      // client-supplied
  year?: number;         // client-supplied
  story?: string;        // one sentence in Rabii's words, client-supplied
  sensitive?: boolean;   // sensitive species: show country only
}
export interface Series { id: string; title: string; intro: string; layout: 'lead' | 'lead-right' | 'pair' | 'wide' | 'strip' | 'scope'; photos: Photo[] }

/** Stable id for deep links: the file name. */
export const photoId = (ph: Photo) => ph.src.split('/').pop()!.replace(/\.\w+$/, '');
/** "Lion, Panthera leo. Region, Country, 2019." — only the parts we know. */
export const placeLine = (ph: Photo) => {
  const where = ph.sensitive ? [ph.country] : [ph.region, ph.country];
  return [...where, ph.year].filter(Boolean).join(', ');
};

export const series: Series[] = [
  {
    id: 'savannah', layout: 'lead', title: 'Big animals of the savannah',
    intro: 'Lionesses, leopards and elephants in open grassland.',
    photos: [
      { src: p('469728961'), alt: 'Close portrait of a lioness looking straight at the camera', caption: 'A lioness.', species: 'lion' },
      { src: p('469728510'), alt: 'Black and white photograph of a lioness lying in long grass', caption: 'Lioness, in black and white.', species: 'lion' },
      { src: p('645836414'), alt: 'Elephants walking across a plain in front of the rising sun', caption: 'Elephants at sunrise.', species: 'african-elephant' },
      { src: p('573570378'), alt: 'A leopard resting along a tree branch among green leaves', caption: 'A leopard in a tree.', species: 'leopard' },
      { src: p('469683747'), alt: 'A lioness lying in tall grass, mouth open in a snarl', caption: 'A lioness in the grass.', species: 'lion' },
      { src: p('650871801'), alt: 'An elephant facing the camera on green grassland with others behind', caption: 'An elephant on the plain.', species: 'african-elephant' },
      { src: p('649232440'), alt: 'An elephant silhouetted against a huge setting sun', caption: 'An elephant against the sun.', species: 'african-elephant' },
      { src: p('654066053'), alt: 'A baboon yawning, showing long canine teeth', caption: 'A baboon yawns.', species: 'baboon' },
      { src: p('650643519'), alt: 'A family of elephants under a heavy grey sky', caption: 'An elephant family under cloud.', species: 'african-elephant' },
      { src: p('653507443'), alt: 'An elephant walking in front of a snow-capped mountain', caption: 'An elephant below the mountain.', species: 'african-elephant' },
      { src: p('469825933'), alt: 'A lioness licking her lips in green grass', caption: 'A lioness in green grass.', species: 'lion' },
    ],
  },
  {
    id: 'small-lives', layout: 'pair', title: 'Small lives',
    intro: 'Owls, lizards, spiders and birds, seen up close on stone, leaf and branch.',
    photos: [
      { src: p('556626056'), alt: 'A small owl perched on pale limestone', caption: 'An owl on limestone.', species: 'owl' },
      { src: p('555826408'), alt: 'A bright green lizard basking on granite', caption: 'A green lizard on granite.', species: 'green-lizard' },
      { src: p('684847033'), alt: 'A jumping spider peering over the edge of a green leaf', caption: 'A jumping spider on a leaf.', species: 'jumping-spider' },
      { src: p('556922215'), alt: 'An owl looking out from a hollow in rock', caption: 'An owl in a rock hollow.', species: 'owl' },
      { src: p('557438021'), alt: 'A small bird with an orange breast among bare branches', caption: 'A bird among branches.', species: 'songbird' },
      { src: p('525861371'), alt: 'Two jellyfish drifting in clear blue water, seen from below', caption: 'Jellyfish in open water.', species: 'jellyfish' },
      { src: p('555630946'), alt: 'An owl standing on rocks under a blue sky', caption: 'An owl on the rocks.', species: 'owl' },
      { src: p('686509758'), alt: 'A jumping spider on a curling green leaf against black', caption: 'A jumping spider against black.', species: 'jumping-spider' },
      { src: p('526130764'), alt: 'A bird of prey perched on the edge of a tiled roof', caption: 'A raptor on a rooftop.', species: 'raptor' },
      { src: p('689096947'), alt: 'A hairy spider climbing the tip of a leaf', caption: 'A spider on a leaf tip.', species: 'spider' },
    ],
  },
  {
    id: 'wings', layout: 'lead-right', title: 'Wings over water',
    intro: 'Waders and waterbirds in flight and at rest, against sky and reed.',
    photos: [
      { src: p('700708021'), alt: 'An ibis with iridescent wings in flight over green grass', caption: 'An ibis in flight.', species: 'ibis' },
      { src: p('527337330'), alt: 'A black and white wading bird with long red legs standing in water', caption: 'A stilt wading.', species: 'black-winged-stilt' },
      { src: p('731158290'), alt: 'An ibis flying with wings spread against a blue sky', caption: 'An ibis against the sky.', species: 'ibis' },
      { src: p('731067983'), alt: 'A duck in flight against a pale sky', caption: 'A duck in flight.', species: 'duck' },
      { src: p('810813870'), alt: 'A dark waterbird on a nest of reeds', caption: 'On the nest.', species: 'waterbird' },
      { src: p('817329413'), alt: 'An ibis gliding with its curved bill outstretched', caption: 'An ibis gliding.', species: 'ibis' },
      { src: p('821441541'), alt: 'A duck flying across a pale grey sky', caption: 'A duck crossing the sky.', species: 'duck' },
    ],
  },
  {
    id: 'coast', layout: 'wide', title: 'The coast from above',
    intro: 'Headlands, coves and open water, photographed from the air.',
    photos: [
      { src: p('526294068'), alt: 'Aerial view of a green headland and sandy bay over clear shallow water', caption: 'A headland and its bay.' },
      { src: p('525755603'), alt: 'Cliffs dropping into deep blue water along a wooded coast', caption: 'Cliffs over deep water.' },
      { src: p('526215548'), alt: 'A layered rock platform jutting into turquoise sea', caption: 'A rock platform.' },
      { src: p('526506341'), alt: 'Rocky points reaching into a dark blue bay', caption: 'Rocky points.' },
      { src: p('527055566'), alt: 'A single small boat on dark water seen from high above', caption: 'One boat.' },
      { src: p('526594784'), alt: 'Dark reefs and a boat wake seen from directly above', caption: 'Reef from above.' },
    ],
  },
  {
    id: 'people-of-the-sea', layout: 'strip', title: 'People of the sea',
    intro: 'Fishermen, craftsmen and faces from the coast.',
    photos: [
      { src: p('655081329'), alt: 'Portrait of a man in a straw hat and blue shirt by the sea', caption: 'A portrait by the sea.' },
      { src: p('653587851'), alt: 'A fisherman in a straw hat standing among nets and traps', caption: 'Among the nets.' },
      { src: p('651912908'), alt: 'A man in a hat sitting at the bow of a blue boat at sea', caption: 'At the bow.' },
      { src: p('650345189'), alt: 'A pile of freshly caught fish', caption: 'Fresh fish.' },
      { src: p('645712006'), alt: 'An older man in a red cap weaving under a tree', caption: 'Weaving in the shade.' },
      { src: p('651921257'), alt: 'A hand holding up a crab against the sea at dusk', caption: 'A crab, at dusk.' },
      { src: p('651451626'), alt: 'A man and a woman seated on a mat by a blue door, laughing', caption: 'By the blue door.' },
      { src: p('652760438'), alt: 'A man in a hat weaving palm fronds in a courtyard', caption: 'Weaving palm.' },
      { src: p('651876653'), alt: 'Fried fish with lemon and peppers on a plate', caption: 'Fried fish with lemon.' },
      { src: p('655487978'), alt: 'A man in a straw hat leaning in a blue doorway', caption: 'In the doorway.' },
    ],
  },
  {
    // Phase 9: single frames cut from the client's own collage posts (assets/photography/5…), shown at their
    // native widescreen shape. Captions describe only what is visible.
    id: 'widescreen', layout: 'scope', title: 'Widescreen',
    intro: 'Single frames from the field, kept at the wide shape they were made in.',
    photos: [
      { src: '/media/photos/573688673-2.jpg', alt: 'A leopard resting its head on a branch among green leaves, eyes half closed', caption: 'A leopard at rest.', species: 'leopard' },
      { src: '/media/photos/575191913-3.jpg', alt: 'A lilac-breasted roller perched on a thorny branch', caption: 'A lilac-breasted roller.', species: 'lilac-breasted-roller' },
      { src: '/media/photos/573551598-2.jpg', alt: 'A crocodile lying low in green grass, its jaw lined with teeth', caption: 'A crocodile in the grass.', species: 'crocodile' },
      { src: '/media/photos/575191913-2.jpg', alt: 'Close-up of a hornbill with a huge curved yellow bill and red skin around the eye', caption: 'A hornbill, close.', species: 'hornbill' },
      { src: '/media/photos/526744379-2.jpg', alt: 'A rocky island with a small sandy cove in deep blue water, seen from the air', caption: 'An island and its cove.' },
      { src: '/media/photos/573551598-1.jpg', alt: 'A lizard with a bright blue head basking on a rock', caption: 'A blue-headed agama on a rock.', species: 'agama' },
      { src: '/media/photos/573688673-1.jpg', alt: 'A leopard stretched along the fork of a tree', caption: 'A leopard in the fork of a tree.', species: 'leopard' },
      { src: '/media/photos/526763980-2.jpg', alt: 'A man rowing a small red and blue boat on dark water below a headland with wind turbines', caption: 'One rower, below the turbines.' },
      { src: '/media/photos/575191913-1.jpg', alt: 'A small brown bird perched among thin bare twigs', caption: 'A small bird among twigs.', species: 'songbird' },
      { src: '/media/photos/526744379-1.jpg', alt: 'Layered sandstone cliffs on a headland above clear green shallows', caption: 'Layered cliffs over the shallows.' },
      { src: '/media/photos/556799051-1.jpg', alt: 'A small owl standing on sunlit rocks beside a shrub, under a blue sky', caption: 'An owl in the sun.', species: 'owl' },
      { src: '/media/photos/526744379-3.jpg', alt: 'A forested headland dropping into deep blue sea', caption: 'A forested headland.' },
    ],
  },
];
