export interface AchievementEntry {
  id: string;
  title: string;
  organization: string;
  year: string;
  type: 'Award' | 'Top 10' | 'Participation' | 'Project showcase';
  description: string;
  relatedMediaIds?: string[];
}

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'codesprint-26',
    title: '1st place · CodeSprint ’26',
    organization: 'CodeSprint ’26 · ARKFEST ’26 · SAGE University, Indore',
    year: '2026',
    type: 'Award',
    description:
      'Awarded 1st place for SkillsForge, built around Problem Statement 22: Operator Skill Matrix & Certification Tracker.',
    relatedMediaIds: ['codesprint-award', 'codesprint-lab'],
  },
  {
    id: 'hack-it-bros-26',
    title: 'Top 10 · HACK IT BROS ’26',
    organization: 'SlowBros Labs × Botmartz AI Solutions · Indore',
    year: '2026',
    type: 'Top 10',
    description:
      'CareBridge reached the Top 10 at the HACK IT BROS ’26 offline hackathon (20 September 2026, Team O(WIN)). Exact rank is not specified.',
    relatedMediaIds: ['cert-hackitbros-2026'],
  },
  {
    id: 'sih-internal-2025',
    title: 'Smart India Hackathon · Internal Round',
    organization: 'Medicaps University · Team The Kernel Crew',
    year: '2025',
    type: 'Participation',
    description:
      'Participated in the SIH-2025 Internal Hackathon (18–19 September 2025) working on Project Pulse AI: an AI-assisted execution intelligence concept for infrastructure project management (Problem Statement 26122, Oil India Limited).',
    relatedMediaIds: ['cert-sih-2025'],
  },
  {
    id: 'ai-day-indore',
    title: 'AI Day Indore',
    organization: 'Context.dev × Fish Audio challenge · Nerds Room at Orange Data Tech, Indore',
    year: '2026',
    type: 'Participation',
    description:
      'Participated on 30 August 2026 and explored voice-powered web intelligence through the VoiceLens build.',
    relatedMediaIds: ['cert-nerds-room-ai-day'],
  },
  {
    id: 'hacktoberfest-hack-day',
    title: 'Hacktoberfest Hack Day',
    organization: 'PyData Indore × MLH · Walkover, Indore',
    year: '2026',
    type: 'Participation',
    description:
      'Participated in Hacktoberfest Hack Day, organized by PyData Indore at Walkover, Indore, on 4 October 2026.',
    relatedMediaIds: ['mlh-group', 'mlh-workspace', 'cert-hacktoberfest'],
  },
  {
    id: 'build-with-ai',
    title: 'Build with AI · Code for Communities',
    organization: 'GDG Indore × Botmartz AI Solutions',
    year: '2026',
    type: 'Participation',
    description:
      'Participated in Build with AI: Code for Communities 2.0 – Indore Edition, organized by GDG Indore with Botmartz AI Solutions.',
    relatedMediaIds: ['cert-build-with-ai'],
  },
  {
    id: 'shinchan-online',
    title: 'SHINCHAN Online Hackathon',
    organization: 'TruthLens AI',
    year: '2026',
    type: 'Participation',
    description:
      'Developed TruthLens AI, an evidence-first research and information-gap detection concept.',
  },
  {
    id: 'code-e-fiesta',
    title: 'CODE-E-FIESTA',
    organization: 'Northstar · Secure AI Workforce',
    year: '2026',
    type: 'Project showcase',
    description:
      'Built a hackathon MVP for coordinated AI-assisted lead operations. No prize or ranking is claimed.',
  },
];
