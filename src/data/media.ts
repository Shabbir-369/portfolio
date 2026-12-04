export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  dateOrYear: string;
  credentialId?: string;
  imageSrc: string;
  pdfSrc?: string;
  notes: string;
}

export interface EventPhotoItem {
  id: string;
  title: string;
  eventContext: string;
  confirmedEvent: boolean;
  caption: string;
  imageSrc: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-hackitbros-2026',
    title: 'HackItBros ’26 — Certificate of Participation',
    issuer: 'SlowBros Labs × Botmartz AI Solutions',
    dateOrYear: '20 September 2026',
    credentialId: 'HIB26-KPFNT-2 · Team O(WIN)',
    imageSrc: '/media/certificates/hackitbros-2026-preview.png',
    pdfSrc: '/media/certificates/hackitbros-2026.pdf',
    notes:
      'Conferred to Shabbir Ezzy as Trio Team Member of O(WIN) during HackItBros ’26.',
  },
  {
    id: 'cert-hacktoberfest',
    title: 'Hacktoberfest Hack Day 2026',
    issuer: 'PyData Indore × MLH · Walkover, Indore',
    dateOrYear: '4 October 2026',
    credentialId: 'PWLEMKJZ',
    imageSrc: '/media/certificates/hacktoberfest-certificate.webp',
    notes:
      'Certificate of participation awarded to Shabbir Ezzy at Walkover, Indore.',
  },
  {
    id: 'cert-nerds-room-ai-day',
    title: 'AI Day Indore — Certificate of Participation',
    issuer: 'Nerds Room at Orange Data Tech, Indore',
    dateOrYear: '30 August 2026',
    imageSrc: '/media/certificates/nerds-room-ai-day-indore.jpeg',
    notes:
      'Presented to Shabbir Ezzy for actively participating in AI Day Indore at Orange Data Tech.',
  },
  {
    id: 'cert-build-with-ai',
    title: 'Build with AI: Code for Communities 2.0',
    issuer: 'GDG Indore × Botmartz AI Solutions',
    dateOrYear: '2026 · Indore Edition',
    imageSrc: '/media/certificates/build-with-ai-certificate.webp',
    notes:
      'Certificate of participation for Build with AI: Code for Communities 2.0 – Indore Edition.',
  },
  {
    id: 'cert-sih-2025',
    title: 'Smart India Hackathon 2025 — Internal Round',
    issuer: 'Medicaps University, Indore · MoE’s Innovation Cell',
    dateOrYear: '18–19 September 2025',
    imageSrc: '/media/certificates/smart-india-hackathon-2025.jpeg',
    notes:
      'Participated in the Internal Hackathon for Smart India Hackathon (SIH-2025) at Medicaps University.',
  },
  {
    id: 'cert-board-infinity',
    title: 'Analytical Thinking and Logical Reasoning',
    issuer: 'Board Infinity',
    dateOrYear: '30 April 2026',
    credentialId: 'CERT-20260430-3945344',
    imageSrc: '/media/certificates/board-infinity-preview.png',
    pdfSrc: '/media/certificates/board-infinity.pdf',
    notes:
      'Certificate of completion for successfully completing the course in Analytical Thinking and Logical Reasoning.',
  },
];

export const EVENT_PHOTOS: EventPhotoItem[] = [
  {
    id: 'codesprint-award',
    title: 'CodeSprint ’26 Award Presentation',
    eventContext: 'CodeSprint ’26 · ARKFEST ’26 · SAGE University, Indore',
    confirmedEvent: true,
    caption:
      'Award presentation at SAGE University, Indore, associated with the 1st-place SkillsForge result.',
    imageSrc: '/media/events/codesprint-award.webp',
  },
  {
    id: 'codesprint-lab',
    title: 'CodeSprint ’26 Build Lab',
    eventContext: 'CodeSprint ’26 · ARKFEST ’26 · SAGE University, Indore',
    confirmedEvent: true,
    caption:
      'Students building at computers in the university lab during the CodeSprint session.',
    imageSrc: '/media/events/codesprint-lab.webp',
  },
  {
    id: 'mlh-group',
    title: 'Hacktoberfest Hack Day Cohort',
    eventContext: 'PyData Indore × MLH · Walkover, Indore (4 Oct 2026)',
    confirmedEvent: true,
    caption:
      'Group photograph at Major League Hacking / Hacktoberfest Hack Day at Walkover, Indore.',
    imageSrc: '/media/events/mlh-group.webp',
  },
  {
    id: 'mlh-workspace',
    title: 'Hacktoberfest Hack Day Workspace',
    eventContext: 'PyData Indore × MLH · Walkover, Indore (4 Oct 2026)',
    confirmedEvent: true,
    caption:
      'Participants building at shared workstations during Hacktoberfest Hack Day at Walkover, Indore.',
    imageSrc: '/media/events/mlh-workspace.webp',
  },
  {
    id: 'figma-makeathon-group',
    title: 'Figma Makeathon Group',
    eventContext: 'Figma Makeathon',
    confirmedEvent: true,
    caption: 'Group photograph from the Figma Makeathon event.',
    imageSrc: '/media/events/figma-makeathon-group.webp',
  },
  {
    id: 'figma-makeathon-workspace',
    title: 'Figma Makeathon Session',
    eventContext: 'Figma Makeathon',
    confirmedEvent: true,
    caption: 'Participants working on laptops during the Figma Makeathon session.',
    imageSrc: '/media/events/figma-makeathon-workspace.webp',
  },
  {
    id: 'community-group-orange',
    title: 'Orange Data Tech Community Group',
    eventContext: 'Technology community event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Group gathered at an Orange-branded technology workspace. Exact event name is not specified in the supplied photo index.',
    imageSrc: '/media/events/community-group-orange.webp',
  },
  {
    id: 'community-workspace-orange',
    title: 'Community Work Session',
    eventContext: 'Technology community event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Participants collaborating at a shared community workspace; exact event name unspecified.',
    imageSrc: '/media/events/community-workspace-orange.webp',
  },
  {
    id: 'event-group-warm',
    title: 'Community Evening Cohort',
    eventContext: 'Technology community event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Participants gathered for a community technology event; exact event name unspecified.',
    imageSrc: '/media/events/event-group-warm.webp',
  },
  {
    id: 'event-group-01',
    title: 'Community Moment I',
    eventContext: 'Technology event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Group photo at a technology event, captioned as a community moment in the supplied archive.',
    imageSrc: '/media/events/event-group-01.webp',
  },
  {
    id: 'event-group-selfie',
    title: 'Cohort Group Selfie',
    eventContext: 'Technology event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Participants taking a group selfie at a technology event; exact event unspecified.',
    imageSrc: '/media/events/event-group-selfie.webp',
  },
  {
    id: 'event-group-02',
    title: 'Community Moment II',
    eventContext: 'Technology event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Large group of participants at a technology event; exact event name unspecified.',
    imageSrc: '/media/events/event-group-02.webp',
  },
  {
    id: 'event-workspace-01',
    title: 'Shared Workstation Session I',
    eventContext: 'Technology event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Participants working at shared computers during a technology event; exact event unspecified.',
    imageSrc: '/media/events/event-workspace-01.webp',
  },
  {
    id: 'event-workspace-02',
    title: 'Shared Workstation Session II',
    eventContext: 'Technology event · exact event unspecified in archive',
    confirmedEvent: false,
    caption:
      'Participants coding at a shared work table; exact event unspecified.',
    imageSrc: '/media/events/event-workspace-02.webp',
  },
];
