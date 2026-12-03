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

/** Talks, interviews and appearances (not films he made). */
export const talks = [
  { title: 'What I can do in Tunisia', where: 'TEDxDjerba', when: 'December 2017', kind: 'Talk',
    href: 'https://www.ted.com/talks/rabii_ben_brahim_what_i_can_do_in_tunisia' },
  { title: 'Kïff Dealer Podcast, episode 18', where: 'Kïff Dealer', kind: 'Podcast', href: 'https://youtu.be/AcNYeD8vvbw' },
  { title: 'Interview', where: 'Radio Cap FM', kind: 'Radio', href: 'https://youtu.be/5ZJtvU-VOjw' },
  { title: 'Sadeem', where: 'The Arab world’s digital creator competition', kind: 'Television', href: 'https://youtu.be/dT68BX8jonk' },
  { title: 'Where Is Diana?', where: 'Short film directed by Sami Chaffai', when: '2024', kind: 'Acting',
    href: 'https://www.imdb.com/title/tt35113069/' },
];

export const press = [
  { outlet: 'Arab News (French edition)', title: 'Rabii Ben Brahim « The Dreamer » : une mission de vie au service de l’environnement',
    lang: 'In French', href: 'https://www.arabnews.fr/culture/rabii-ben-brahim-the-dreamer-une-mission-de-vie-au-service-de-lenvironnement-194521' },
  { outlet: 'Discover Tunisia', title: 'Success stories: Rabii Ben Brahim', lang: 'In English',
    href: 'https://www.discovertunisia.com/en/success-stories/rabii-ben-brahim' },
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
  sameAs: socials.map((s) => s.href),
});
