/**
 * Photography series (grouping approved in Phase 4). Captions describe only what is visible.
 * TODO(client): species, places (region only for sensitive wildlife) and years for every image.
 * Many animals here are African savannah species; no country is stated until Rabii confirms it.
 */
const p = (id: string) => `/assets/photography/${id}.jpg`;
export interface Photo { src: string; alt: string; caption: string }
export interface Series { id: string; title: string; intro: string; photos: Photo[] }

export const series: Series[] = [
  {
    id: 'savannah', title: 'Big animals of the savannah',
    intro: 'Lionesses, leopards and elephants in open grassland.',
    photos: [
      { src: p('469728961'), alt: 'Close portrait of a lioness looking straight at the camera', caption: 'A lioness.' },
      { src: p('645836414'), alt: 'Elephants walking across a plain in front of the rising sun', caption: 'Elephants at sunrise.' },
      { src: p('573570378'), alt: 'A leopard resting along a tree branch among green leaves', caption: 'A leopard in a tree.' },
      { src: p('469683747'), alt: 'A lioness lying in tall grass, mouth open in a snarl', caption: 'A lioness in the grass.' },
      { src: p('469728510'), alt: 'Black and white photograph of a lioness lying in long grass', caption: 'Lioness, in black and white.' },
      { src: p('650871801'), alt: 'An elephant facing the camera on green grassland with others behind', caption: 'An elephant on the plain.' },
      { src: p('649232440'), alt: 'An elephant silhouetted against a huge setting sun', caption: 'An elephant against the sun.' },
      { src: p('654066053'), alt: 'A baboon yawning, showing long canine teeth', caption: 'A baboon yawns.' },
      { src: p('650643519'), alt: 'A family of elephants under a heavy grey sky', caption: 'An elephant family under cloud.' },
      { src: p('653507443'), alt: 'An elephant walking in front of a snow-capped mountain', caption: 'An elephant below the mountain.' },
      { src: p('469825933'), alt: 'A lioness licking her lips in green grass', caption: 'A lioness in green grass.' },
    ],
  },
  {
    id: 'small-lives', title: 'Small lives',
    intro: 'Owls, lizards, spiders and birds, seen up close on stone, leaf and branch.',
    photos: [
      { src: p('556626056'), alt: 'A small owl perched on pale limestone', caption: 'An owl on limestone.' },
      { src: p('555826408'), alt: 'A bright green lizard basking on granite', caption: 'A green lizard on granite.' },
      { src: p('684847033'), alt: 'A jumping spider peering over the edge of a green leaf', caption: 'A jumping spider on a leaf.' },
      { src: p('556922215'), alt: 'An owl looking out from a hollow in rock', caption: 'An owl in a rock hollow.' },
      { src: p('557438021'), alt: 'A small bird with an orange breast among bare branches', caption: 'A bird among branches.' },
      { src: p('525861371'), alt: 'Two jellyfish drifting in clear blue water, seen from below', caption: 'Jellyfish in open water.' },
      { src: p('555630946'), alt: 'An owl standing on rocks under a blue sky', caption: 'An owl on the rocks.' },
      { src: p('686509758'), alt: 'A jumping spider on a curling green leaf against black', caption: 'A jumping spider against black.' },
      { src: p('526130764'), alt: 'A bird of prey perched on the edge of a tiled roof', caption: 'A raptor on a rooftop.' },
      { src: p('689096947'), alt: 'A hairy spider climbing the tip of a leaf', caption: 'A spider on a leaf tip.' },
    ],
  },
  {
    id: 'wings', title: 'Wings over water',
    intro: 'Waders and waterbirds in flight and at rest, against sky and reed.',
    photos: [
      { src: p('700708021'), alt: 'An ibis with iridescent wings in flight over green grass', caption: 'An ibis in flight.' },
      { src: p('527337330'), alt: 'A black and white wading bird with long red legs standing in water', caption: 'A stilt wading.' },
      { src: p('731158290'), alt: 'An ibis flying with wings spread against a blue sky', caption: 'An ibis against the sky.' },
      { src: p('731067983'), alt: 'A duck in flight against a pale sky', caption: 'A duck in flight.' },
      { src: p('810813870'), alt: 'A dark waterbird on a nest of reeds', caption: 'On the nest.' },
      { src: p('817329413'), alt: 'An ibis gliding with its curved bill outstretched', caption: 'An ibis gliding.' },
      { src: p('821441541'), alt: 'A duck flying across a pale grey sky', caption: 'A duck crossing the sky.' },
    ],
  },
  {
    id: 'coast', title: 'The coast from above',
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
    id: 'people-of-the-sea', title: 'People of the sea',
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
];
