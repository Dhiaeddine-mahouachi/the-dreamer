/** Header menu: the sections and the pages or anchors under each. Shared by SiteHeader.astro (top links) and
 *  scripts/site.ts (the panels, built in the browser so every page's HTML stays light).
 *  Keep in step with photography.ts series ids and site.ts collaborations (anchors come from collabId()).
 *  check-links.mjs cannot see these anchors (they are added by script): re-check by hand after renaming a section. */
export type NavItem = [label: string, href: string];
export const nav: { label: string; href: string; items: NavItem[] }[] = [
  { label: "Films", href: '/films/', items: [
    ["All films", '/films/'],
    ["Tunisia", '/films/tunisia/'],
    ["Wildlife Wonders", '/films/wildlife-wonders/'],
    ["Blue Future", '/films/blue-future/'],
    ["Defender", '/films/defender/'],
    ["Bizerte", '/films/bizerte/'],
    ["El Kef", '/films/el-kef/'],
    ["Torda", '/films/torda/'],
    ["Djerba", '/films/djerba/'],
    ["Places on a map", '/places/'],
  ] },
  { label: "Photography", href: '/photography/', items: [
    ["All photographs", '/photography/'],
    ["Big animals of the savannah", '/photography/#savannah'],
    ["Small lives", '/photography/#small-lives'],
    ["Wings over water", '/photography/#wings'],
    ["The coast from above", '/photography/#coast'],
    ["People of the sea", '/photography/#people-of-the-sea'],
    ["Widescreen", '/photography/#widescreen'],
    ["Species", '/species/'],
  ] },
  { label: "Conservation", href: '/impact/', items: [
    ["Conservation & Impact", '/impact/'],
    ["Campaigns", '/impact/#camp-t'],
    ["Field notes", '/impact/#notes-t'],
    ["The record", '/impact/#rec-t'],
    ["All stories", '/stories/'],
    ["Three lives tied to the sea", '/stories/blue-future-three-lives-by-the-sea/'],
    ["A walk through Zaghouan, with a camera", '/stories/zaghouan-a-walk-with-a-camera/'],
    ["The Dreamer, since 2014", '/stories/the-dreamer-since-2014/'],
  ] },
  { label: "Collaborations", href: '/collaborations/', items: [
    ["All projects", '/collaborations/'],
    ["Blue Future", '/collaborations/#blue-future'],
    ["Defender", '/collaborations/#defender'],
    ["Wildlife Wonders", '/collaborations/#wildlife-wonders'],
    ["Ciné-Balade, workshop and screening", '/collaborations/#cine-balade-workshop-and-screening'],
    ["Michael Philip Cracknell Environmental Award", '/collaborations/#michael-philip-cracknell-environmental-award'],
    ["Wildlife Wonders, community screening", '/collaborations/#wildlife-wonders-community-screening'],
    ["Where Is Diana?", '/collaborations/#where-is-diana'],
  ] },
  { label: "Speaking", href: '/speaking/', items: [
    ["Talks and interviews", '/speaking/'],
    ["Recognition", '/speaking/#recognition'],
    ["In the press", '/speaking/#press'],
    ["Press kit", '/press/'],
  ] },
  { label: "Fine Art", href: '/fine-art/', items: [
    ["The shop", '/fine-art/#shop'],
    ["How buying works", '/fine-art/#how'],
    ["Formats and sizes", '/fine-art/#formats'],
    ["Your bag", '/fine-art/bag/'],
  ] },
  { label: "About", href: '/about/', items: [
    ["Rabii Ben Brahim", '/about/'],
    ["The mission", '/about/#mission'],
    ["Since 2014", '/about/#tl-t'],
    ["Contact", '/contact/'],
    ["En français", '/fr/'],
    ["بالعربية", '/ar/'],
    ["Search the site", '/search/'],
  ] },
];
