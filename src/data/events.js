/**
 * Events data.
 * ---------------------------------------------------------------------------
 * pastEvents: the editions already held. Point coverImage at a file in
 *             `public/images/events/`. `coverFit: 'contain'` is useful for wide
 *             banner artwork that should not be cropped.
 * gallery: optional image cards shown under the event (speaker announcements,
 *          stage photos, etc.). Each item has an image, name and role/caption.
 *
 * upcomingEvent: powers the "Stay Tuned" banner. Replace notifyUrl with your
 *                real Google Form link when it is ready.
 */
export const pastEvents = [
  {
    id: 'tedxufe-2026-shbabeek',
    theme: 'Shbabeek',
    title: 'TEDxUFE 2026 — Shbabeek',
    year: '2026',
    speakerCount: 8,
    summary:
      '“Shbabeek” — windows. Our 2026 edition opened eight of them onto very different lives: content creation, gaming, music, football, fitness and entrepreneurship. Eight voices, one stage, and a reminder that every new perspective is another way to see the world.',
    coverImage: '/images/events/shbabeek-2026-cover.jpg',
    recapLink: 'https://www.instagram.com/tedxfrenchuniversityinegypt/',
    galleryLink: 'https://www.instagram.com/tedxfrenchuniversityinegypt/',
    gallery: [
      {
        image: '/images/events/shbabeek-omnia-awad.jpg',
        name: 'Omnia Awad',
        role: 'Content Creator',
      },
      {
        image: '/images/events/shbabeek-ibrahim-salah.jpg',
        name: 'Ibrahim Salah',
        role: 'Influencer & Physiotherapist',
      },
      {
        image: '/images/events/shbabeek-captain-bahaa.jpg',
        name: 'Captain Bahaa',
        role: 'Football Content Creator',
      },
      {
        image: '/images/events/shbabeek-haidy-galal.jpg',
        name: 'Haidy Galal',
        role: 'Vocalist & Musician',
      },
      {
        image: '/images/events/shbabeek-sherry-gerges.jpg',
        name: 'Sherry Gerges',
        role: 'Speaker & Performer',
      },
      {
        image: '/images/events/shbabeek-ahmed-helal.jpg',
        name: 'Ahmed Helal',
        role: 'Founder, ConvertX',
      },
      {
        image: '/images/events/shbabeek-karim-naser.jpg',
        name: 'Karim Naser',
        role: 'Gamer & Content Creator',
      },
      {
        image: '/images/events/shbabeek-jana-magdy.jpg',
        name: 'Jana Magdy',
        role: 'Online Coach & Influencer',
      },
      {
        image: '/images/events/shbabeek-stage-omnia.jpg',
        name: 'On the red stage',
        role: 'Live talks at TEDxUFE 2026',
      },
      {
        image: '/images/events/shbabeek-group.jpg',
        name: 'The TEDxUFE team',
        role: 'Star French Partner Universities',
      },
      {
        image: '/images/events/shbabeek-stage-ahmed.jpg',
        name: 'Sharing the idea',
        role: 'A talk from TEDxUFE 2026',
      },
      {
        image: '/images/events/shbabeek-stage-gana.jpg',
        name: 'Moments from the day',
        role: 'TEDxUFE 2026 audience & speakers',
      },
    ],
  },
  {
    id: 'tedxufe-2025',
    theme: 'Puzzle',
    title: 'TEDxUFE 2025 — Puzzle',
    year: '2025',
    speakerCount: 8,
    summary:
      '“Puzzle — Uniting The Bigger Picture, One Piece At a Time.” Our 2025 edition brought eight very different voices onto one red stage: entrepreneurs, educators, creators, performers and changemakers. Each talk added another piece to a bigger picture of ideas worth spreading at UFE.',
    coverImage: '/images/events/tedxufe-2025-cover.png',
    coverFit: 'contain',
    recapLink: 'https://www.instagram.com/tedxfrenchuniversityinegypt/',
    galleryLink: 'https://www.instagram.com/tedxfrenchuniversityinegypt/',
    gallery: [
      {
        image: '/images/events/speaker-ahmed-nagy.jpg',
        name: 'Ahmed Nagy',
        role: 'CEO & Founder, HRINS Egypt',
      },
      {
        image: '/images/events/speaker-mohamed-ismail.jpg',
        name: 'Mohamed Ismail',
        role: 'Assistant Professor, Egypt University of Informatics',
      },
      {
        image: '/images/events/speaker-ezzat-essam.jpg',
        name: 'Ezzat Essam',
        role: 'Stand-up Comedian',
      },
      {
        image: '/images/events/speaker-abeer-elleithy.jpg',
        name: 'Abeer Elleithy',
        role: 'Entrepreneur',
      },
      {
        image: '/images/events/speaker-kareem-amr.jpg',
        name: 'Kareem Amr',
        role: 'Fitness Coach',
      },
      {
        image: '/images/events/speaker-hazem-tarek.jpg',
        name: 'Hazem Tarek',
        role: 'Physiotherapist',
      },
      {
        image: '/images/events/speaker-mohamed-ayman.jpg',
        name: 'Mohamed Ayman',
        role: 'Content Creator',
      },
      {
        image: '/images/events/speaker-yehia-el-araby.jpg',
        name: 'Yehia El Araby',
        role: 'Software Engineer',
      },
      {
        image: '/images/events/speaker-mahmoud-attallah.jpg',
        name: 'Mahmoud Attallah',
        role: 'Media Ambassador, Journalists’ Syndicate',
      },
      {
        image: '/images/events/event-freestyle-show.jpg',
        name: 'Freestyle Show',
        role: 'Omar & Gamey Freestyle',
      },
      {
        image: '/images/events/tedxufe-2025-stage-1.jpg',
        name: 'On the red stage',
        role: 'Live talks at TEDxUFE 2025',
      },
      {
        image: '/images/events/tedxufe-2025-stage-2.jpg',
        name: 'The 2025 stage',
        role: 'Ideas worth spreading, live at UFE',
      },
    ],
  },
]

export const upcomingEvent = {
  eyebrow: 'Next Edition',
  title: 'Stay Tuned for Our Next Event',
  teaser:
    'Our next chapter is on the way. A new theme, new voices and another red circle waiting to be filled — we will share the full announcement soon. Be the first to know when it goes live.',
  dateLabel: 'Coming Soon',
  ctaLabel: 'Get Notified',
  // Pointing to the official TEDxUFE Instagram page for now.
  notifyUrl: 'https://www.instagram.com/tedxfrenchuniversityinegypt/',
}
