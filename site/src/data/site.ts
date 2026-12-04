/** Facts shared across pages. Every entry traces to source/CONTENT_SOURCES.md. */

// TODO(client): confirm the services list and wording.
export const services: [string, string][] = [
  ['Documentary films', 'Short and long-form documentaries about nature, people and place.'],
  ['Wildlife and aerial cinematography', 'Field, drone and underwater filming across Tunisia.'],
  ['Brand films', 'Campaigns shot on location, like Defender for Land Rover with YKONE.'],
  ['Talks and screenings', 'From TEDxDjerba to community screenings of the films.'],
];

export const partners = ['WWF', 'COGITO', 'Enda', 'Land Rover', 'YKONE', 'TEDxDjerba', 'CinémaJet'];

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/thedreamerwildandfree/', handle: '@thedreamerwildandfree' },
  { label: 'YouTube', href: 'https://www.youtube.com/@thedreamerwildandfree', handle: '@thedreamerwildandfree' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rabii-ben-brahim-007309141', handle: 'Rabii Ben Brahim' },
];

/** Talks, interviews and appearances (not films he made). Sources: source/CONTENT_SOURCES.md, Phase 7. */
export const talks = [
  { title: 'What I can do in Tunisia', where: 'TEDxDjerba', when: 'December 2017', kind: 'Talk',
    href: 'https://www.ted.com/talks/rabii_ben_brahim_what_i_can_do_in_tunisia' },
  { title: 'TEDxTBS', where: 'El Mourouj, Ben Arous', when: 'October 2015', kind: 'Talk',
    href: 'https://www.ted.com/tedx/events/15237' },
  { title: 'Hikmat Wehbi Podcast, episode 144', where: 'Hikmat Wehbi Podcast', kind: 'Podcast', href: 'https://www.youtube.com/watch?v=1G0s5EGNE9M' },
  { title: 'Kïff Dealer Podcast, episode 18', where: 'Kïff Dealer', kind: 'Podcast', href: 'https://youtu.be/AcNYeD8vvbw' },
  { title: 'Interview', where: 'Radio Cap FM', kind: 'Radio', href: 'https://youtu.be/5ZJtvU-VOjw' },
  { title: 'Sadeem', where: 'The Arab world’s digital creator competition', kind: 'Television', href: 'https://youtu.be/dT68BX8jonk' },
  { title: 'Where Is Diana?', where: 'Lead role in a short film by Samy Chaffaï, winner of Best Short at the Marbella International Film Festival', when: '2024', kind: 'Acting',
    href: 'https://www.marbellafilmfestival.com/film/where-is-diana/' },
];

/** Recognition. Only awards with an independent source. */
export const awards = [
  { title: 'Best tourism content on YouTube', where: 'Arab Tourism Media Awards, Salalah, Oman', when: '2023',
    href: 'https://managers.tn/2023/08/02/le-youtubeur-tunisien-the-dreamer-remporte-le-prix-du-meilleur-contenu-touristique-au-sultanat-doman/' },
];

export const press = [
  { outlet: 'Arab News (French edition)', when: 'January 2022', title: 'Rabii Ben Brahim « The Dreamer » : une mission de vie au service de l’environnement',
    lang: 'In French', href: 'https://www.arabnews.fr/culture/rabii-ben-brahim-the-dreamer-une-mission-de-vie-au-service-de-lenvironnement-194521' },
  { outlet: 'Managers', when: 'February 2024', title: 'Rabii Ben Brahim : the ‘Dreamer’ au pays des merveilles',
    lang: 'In French', href: 'https://managers.tn/2024/02/24/rabii-ben-brahim-the-dreamer-au-pays-des-merveilles/' },
  { outlet: 'Managers', when: 'August 2023', title: 'Le youtubeur tunisien « The Dreamer » remporte le prix du meilleur contenu touristique au Sultanat d’Oman',
    lang: 'In French', href: 'https://managers.tn/2023/08/02/le-youtubeur-tunisien-the-dreamer-remporte-le-prix-du-meilleur-contenu-touristique-au-sultanat-doman/' },
  { outlet: 'Managers', when: 'September 2022', title: 'The Dreamer : un influenceur green made in Tunisia',
    lang: 'In French', href: 'https://managers.tn/2022/09/02/the-dreamer-un-influenceur-green-made-in-tunisia/' },
  { outlet: 'WebManagerCenter', when: 'October 2021', title: '« Blue Future », un documentaire sur l’avenir bleu durable en Méditerranée',
    lang: 'In French', href: 'https://www.webmanagercenter.com/2021/10/06/473385/blue-future-un-documentaire-sur-lavenir-bleu-durable-en-mediterranee/' },
  { outlet: 'Discover Tunisia', title: 'Success stories: Rabii Ben Brahim', lang: 'In English',
    href: 'https://www.discovertunisia.com/en/success-stories/rabii-ben-brahim' },
];

/**
 * Projects and collaborations (client structure, December 2026): organisations, institutions and brands.
 * Each line traces to source/CONTENT_SOURCES.md. Media are the client's own files; posters are labelled as posters.
 */
export interface Collab {
  partner: string; kind: 'Organisation' | 'Brand' | 'Festival' | 'Science' | 'Community' | 'Film';
  project: string; what: string; when?: string; href: string; external?: boolean;
  media?: { src: string; alt: string; caption: string; video?: string; sound?: boolean; ratio: '16x9' | '9x16' | '4x5' | '2x3' };
}
/** Stable anchor for a collaboration on /collaborations/ (used by the header menu). */
export const collabId = (c: { project: string }) =>
  c.project.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const collaborations: Collab[] = [
  { partner: 'WWF Mediterranean Marine Initiative, with the COGITO project', kind: 'Organisation', project: 'Blue Future', when: '2021',
    what: 'A collective documentary about sustainable work tied to the Mediterranean. Rabii is one of its four filmmakers.',
    href: '/films/blue-future/',
    media: { src: '/media/films/blue-future-yt.jpg', alt: 'Blue Future poster, a profile silhouette filled with sea', caption: 'Blue Future poster.', ratio: '16x9' } },
  { partner: 'Land Rover, with YKONE Tunis', kind: 'Brand', project: 'Defender',
    what: 'A road trip across Tunisia for the launch of the Land Rover Defender, from coastal dunes to desert roads and palm oases.',
    href: '/films/defender/',
    media: { src: '/media/films/defender/still-5-6.jpg', alt: 'A Defender parked on a headland above the sea at dusk', caption: 'Film frame from the campaign.', ratio: '16x9' } },
  { partner: 'Zakher Bouragaoui, wildlife ecologist, and the Tunisian Wonders initiative', kind: 'Science', project: 'Wildlife Wonders', when: '2025',
    what: 'A documentary about Tunisia’s wildlife and the people working to protect it.',
    href: '/films/wildlife-wonders/',
    media: { src: '/media/films/wildlife-wonders-otter.jpg', alt: 'An otter looks out from dark water among reeds', caption: 'Wildlife Wonders, from the film’s key art.', ratio: '4x5' } },
  { partner: 'CinémaJet festival', kind: 'Festival', project: 'Ciné-Balade, workshop and screening', when: 'September 2026',
    what: 'At the festival’s second edition in Zaghouan: a nature walk with an introduction to image-making, a photography workshop, and a screening of Wildlife Wonders.',
    href: '/stories/zaghouan-a-walk-with-a-camera/',
    media: { src: '/assets/projects/cinemajet.jpg', alt: 'CinémaJet festival poster: the festival name in Arabic and Latin letters over a dark blue background, with dates for Zaghouan and Jendouba', caption: 'The festival’s poster.', ratio: '16x9' } },
  // Source: the client's own video (assets/impact/community-coast.mp4): its subtitles and end card. TODO(client): year, credit.
  { partner: 'Enda', kind: 'Organisation', project: 'Michael Philip Cracknell Environmental Award',
    what: 'A film announcing Enda’s environmental award, in tribute to one of its founders, to help local environmental initiatives grow. Rabii speaks to camera.',
    href: 'https://www.endarabe.org.tn/prixmichael', external: true,
    media: { src: '/media/clips/enda-award.jpg', ratio: '9x16', alt: 'Plastic bottles and a bag on a beach: a frame from the award film',
      caption: 'A frame from the award film. It plays on the Impact page.' } },
  { partner: 'Jninet El Hafsia community garden', kind: 'Community', project: 'Wildlife Wonders, community screening',
    what: 'A public screening of Wildlife Wonders in a community garden.', href: 'https://jninetelhafsia.bluefish.me/', external: true },
  { partner: 'Samy Chaffaï', kind: 'Film', project: 'Where Is Diana?', when: '2024',
    what: 'Rabii plays the lead in this short film, winner of Best Short at the Marbella International Film Festival.',
    href: 'https://www.marbellafilmfestival.com/film/where-is-diana/', external: true,
    media: { src: '/assets/projects/where-is-diana.jpg', alt: 'Where Is Diana? film poster: three people crossing a stream between hills, under the title', caption: 'The film’s poster.', ratio: '2x3' } },
];

/** Dated timeline for About (AUDIT step 6). Each entry has a source in source/CONTENT_SOURCES.md. */
export const timeline: { when: string; what: string; href?: string }[] = [
  { when: '2014', what: 'His career begins; he founds The Dreamer, producing documentaries and awareness films.', href: 'https://managers.tn/2024/02/24/rabii-ben-brahim-the-dreamer-au-pays-des-merveilles/' },
  { when: 'October 2015', what: 'Speaks at TEDxTBS, El Mourouj.', href: 'https://www.ted.com/tedx/events/15237' },
  { when: 'December 2017', what: 'Speaks at TEDxDjerba: “What I can do in Tunisia”.', href: 'https://www.ted.com/talks/rabii_ben_brahim_what_i_can_do_in_tunisia' },
  { when: 'October 2021', what: 'Blue Future, the WWF documentary he co-filmed, is released.', href: '/films/blue-future/' },
  { when: 'January 2022', what: 'Interviewed by Arab News about his mission.', href: 'https://www.arabnews.fr/culture/rabii-ben-brahim-the-dreamer-une-mission-de-vie-au-service-de-lenvironnement-194521' },
  { when: '2023', what: 'Best tourism content on YouTube, Arab Tourism Media Awards, Salalah, Oman.', href: 'https://managers.tn/2023/08/02/le-youtubeur-tunisien-the-dreamer-remporte-le-prix-du-meilleur-contenu-touristique-au-sultanat-doman/' },
  { when: '2024', what: 'Plays the lead in Where Is Diana?, a short by Samy Chaffaï.', href: 'https://www.marbellafilmfestival.com/film/where-is-diana/' },
  { when: '2025', what: 'Wildlife Wonders, his documentary on Tunisia’s wildlife.', href: '/films/wildlife-wonders/' },
  { when: 'September 2026', what: 'Walk, workshop and screening at the CinémaJet festival, Zaghouan.', href: '/stories/zaghouan-a-walk-with-a-camera/' },
];

/** schema.org Person for every page. Only documented facts. */
export const personLd = (siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Rabii Ben Brahim',
  alternateName: 'The Dreamer',
  url: siteUrl,
  jobTitle: 'Filmmaker and photographer',
  homeLocation: { '@type': 'Country', name: 'Tunisia' },
  award: awards.map((a) => `${a.title}, ${a.where}, ${a.when}`),
  sameAs: socials.map((s) => s.href),
});
