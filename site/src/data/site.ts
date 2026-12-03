/** Facts shared across pages. Every entry traces to source/CONTENT_SOURCES.md. */

// TODO(client): confirm the services list and wording.
export const services: [string, string][] = [
  ['Documentary films', 'Short and long-form documentaries about nature, people and place.'],
  ['Wildlife and aerial cinematography', 'Field, drone and underwater filming across Tunisia.'],
  ['Brand films', 'Campaigns shot on location, like Defender for Land Rover with YKONE.'],
  ['Talks and screenings', 'From TEDxDjerba to community screenings of the films.'],
];

export const partners = ['WWF', 'COGITO', 'Land Rover', 'YKONE', 'TEDxDjerba', 'CinémaJet'];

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
