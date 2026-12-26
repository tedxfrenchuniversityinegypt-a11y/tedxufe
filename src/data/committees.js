/**
 * Committees data.
 * ---------------------------------------------------------------------------
 * Edit the name, tagline, head, summary and responsibilities below.
 * The Committees accordion and the team filter buttons read this file directly.
 *
 * Job descriptions are adapted from the uploaded "Job Descriptions" PDFs and
 * rewritten in plain language for the TEDxUFE website.
 */
export const committees = [
  {
    id: 'management-board',
    name: 'Management Board',
    tagline: 'The vision, the decisions, the direction.',
    head: 'Mohamed Hamdy',
    summary:
      'The Management Board — the President and Vice President — owns the licensed event end to end. They set the vision, steer every committee and make sure TEDxUFE stays true to the TEDx spirit.',
    responsibilities: [
      'Define the annual vision, theme, timeline and budget for TEDxUFE.',
      'Lead and coordinate all committees, resolving cross-team decisions.',
      'Act as the official point of contact with TED and the university.',
      'Oversee finances, sponsor relationships and risk management.',
      'Support, evaluate and mentor committee heads throughout the cycle.',
      'Review final deliverables and sign off on stage content.',
    ],
  },
  {
    id: 'outreach',
    name: 'Outreach',
    tagline: 'Marketing, design, video and sales — one voice.',
    head: 'Mazen AbdelHamied',
    summary:
      'Outreach combines social media marketing, graphic design, video editing and sales. The committee grows the audience, builds the visual identity, produces shareable content and drives ticket sales.',
    responsibilities: [
      'Develop the overall marketing strategy and multi-channel communication plan.',
      'Manage social media profiles and create platform-specific, shareable content.',
      'Research target audiences and trends; measure campaign results and report findings.',
      'Design graphics and publication tools that reflect the TEDxUFE brand identity.',
      'Edit video content that turns ideas into clear, engaging visual stories.',
      'Set and pursue sales goals for tickets, promotions and audience growth.',
      'Build relationships with the audience and handle inquiries and feedback.',
      'Coordinate campaigns with Coaching, PR and FR to keep every message consistent.',
    ],
  },
  {
    id: 'hr',
    name: 'HR',
    tagline: 'Keeping the team motivated, growing and on track.',
    head: 'Seif Salam',
    summary:
      'The Human Resources committee keeps the work on track, evaluates and motivates members, and manages the development of the team across every committee.',
    responsibilities: [
      'Evaluate members effectively and give detailed, constructive feedback.',
      'Recruit excellent new members when needed and onboard them into committees.',
      'Apply a motivation and reward system to keep the team engaged.',
      'Enhance team spirit and keep communication flowing across committees.',
      'Improve members’ skills through training, counseling and coaching.',
      'Resolve conflicts and handle issues between members.',
      'Develop clear policies and concise team reports.',
    ],
  },
  {
    id: 'oc',
    name: 'OC',
    tagline: 'Every detail of the event day.',
    head: 'Jumana Abdelrahman',
    summary:
      'The Organizing & Logistics committee plans and manages every aspect of the event — from theme ideas and budgets to venues, suppliers and the full event-day experience.',
    responsibilities: [
      'Plan the event and set the detailed event-day timeline.',
      'Own everything related to the audience during the event day.',
      'Prepare offline meetings, co-working spaces, catering and packages.',
      'Research and book venues and coordinate with suppliers.',
      'Prepare welcome packages and decoration, and set up the event venue.',
      'Brainstorm and implement event concepts and themes.',
      'Coordinate all logistical elements and anticipate attendee needs and risks.',
    ],
  },
  {
    id: 'coaching',
    name: 'Coaching',
    tagline: 'Helping every speaker own the stage.',
    head: 'Judy Reda',
    summary:
      'The Coaching committee trains speakers and sharpens their delivery — from tone and wording to body language — so every talk lands with clarity and confidence.',
    responsibilities: [
      'Collaborate with PR to plan the list of speakers.',
      'Help speakers reach a high level of public speaking, presentation and debating.',
      'Research speakers’ topics and understand their potential.',
      'Rehearse talks in offline meetings to improve delivery and body language.',
      'Write talk scripts when needed and review them with the speakers.',
      'Evaluate speakers and follow up with them until the day of the event.',
      'Prepare slides with speakers and support live talks and events.',
      'Care for and support speakers throughout the whole process.',
    ],
  },
  {
    id: 'pr-fr',
    name: 'PR & FR',
    tagline: 'Relationships, reputation and resources.',
    head: 'Mariam',
    summary:
      'Public Relations & Fundraising represents TEDxUFE to the outside world — supervising media coverage and community relationships while securing the sponsors and funding that make the event possible.',
    responsibilities: [
      'Supervise media coverage during and after the event.',
      'Build and maintain a positive image with organizations and the wider community.',
      'Represent TEDxUFE with partners, sponsors and speakers.',
      'Deal with speakers and coordinate all arrangements with them.',
      'Keep records of speakers, sponsors and media coverage.',
      'Research potential sponsors and design tailored benefit packages.',
      'Write funding proposals and formal press material, and support donation campaigns.',
      'Negotiate deals with partners and sponsors and keep them informed about the event.',
      'Develop the fundraising strategy, manage the budget and perform regular financial analysis.',
      'Recommend solutions to reduce expenses, increase revenue and maximize efficiency.',
    ],
  },
  {
    id: 'it',
    name: 'IT',
    tagline: 'The digital backbone of TEDxUFE.',
    head: 'Youssif Fathi',
    summary:
      'IT keeps TEDxUFE online and running — this website, registration and forms, live streaming and every digital tool the other committees rely on.',
    responsibilities: [
      'Build and maintain the TEDxUFE website and landing pages.',
      'Set up and support registration, ticketing and forms.',
      'Manage live streaming, backups and on-site tech support.',
      'Keep all digital assets organized, secure and up to date.',
    ],
  },
]

/** Ordered list of committee names used by the team filter buttons. */
export const committeeNames = committees.map((committee) => committee.name)
