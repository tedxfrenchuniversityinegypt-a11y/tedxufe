/**
 * Site-wide copy & links.
 * ---------------------------------------------------------------------------
 * Nav labels, hero text, about copy and social links all live here so you can
 * tweak wording without touching the React components.
 */
export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Committees', href: '#committees' },
  { label: 'Team', href: '#team' },
]

export const hero = {
  badge: 'Stay Tuned • Next Edition Coming Soon',
  headlineLead: 'Ideas Worth',
  headlineAccent: 'Spreading',
  headlineTail: 'at UFE',
  subtext:
    'TEDx French University in Egypt is an independently organized event built by students, for a community hungry for ideas. We bring thinkers, makers and dreamers onto one red stage — and let the ideas do the rest.',
}

export const about = {
  eyebrow: 'About Us',
  title: 'What is TEDx?',
  paragraphs: [
    'TEDx is a program of local, self-organized events that bring people together to share a TED-like experience. At a TEDx event, TED Talks video and live speakers combine to spark deep discussion and connection in a small group.',
    'TEDxUFE is an independently organized TED event, licensed to bring ideas worth spreading to the French University in Egypt community. Everything you see — from the curation to the stage — is created by a volunteer team of UFE students.',
  ],
  facts: [
    { label: 'Independent', detail: 'Organized by students, not by TED HQ.' },
    { label: 'Licensed', detail: 'Operated under license from TED.' },
    { label: 'Volunteer-led', detail: 'Built by people who care about ideas.' },
  ],
  mission: {
    title: 'Our Mission',
    body: 'To create a space where UFE students can share original ideas, hear unfamiliar perspectives and leave the room a little more curious than they arrived.',
  },
  vision: {
    title: 'Our Vision',
    body: 'A campus culture where bold thinking is celebrated, where every voice has a stage, and where ideas worth spreading start right here at UFE.',
  },
}

/** icon keys map to lucide-react icons inside the Footer component. */
export const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/tedxfrenchuniversityinegypt/',
    icon: 'instagram',
  },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  { name: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { name: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
]

export const footer = {
  tagline: 'Ideas worth spreading, right here at UFE.',
  disclaimer: 'This independent TEDx event is operated under license from TED.',
}
