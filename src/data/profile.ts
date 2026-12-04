export interface Principle {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ProfileLink {
  id: 'website' | 'github' | 'linkedin';
  label: string;
  handle: string;
  url: string;
}

export const PROFILE = {
  name: 'Shabbir Ezzy',
  role: 'Developer · IT student · Curious by default',
  location: 'Indore, Madhya Pradesh, India',
  degree: 'B.Tech · Information Technology',
  university: 'Medicaps University',
  expectedGraduation: 'May 2028',
  motto: 'Every ‘what if?’ deserves an experiment.',
  closingLine: 'Still curious. Still building.',
  emailNote:
    'No direct email address is published in the supplied portfolio archive; connect via Website, GitHub, or LinkedIn.',
  summaryParagraphs: [
    'I’m Shabbir Ezzy, a developer and Information Technology student based in Indore, Madhya Pradesh, India. I’m studying B.Tech in Information Technology at Medicaps University, with an expected graduation of May 2028.',
    'Driven by curiosity, I explore ideas through software, intelligent systems, and hands-on experiments. I enjoy understanding how things work—and discovering what else they could become. Sometimes that curiosity leads to a web product, sometimes an intelligent workflow, and sometimes an experiment that connects software to the physical world.',
    'I’m especially drawn to thoughtful interfaces, full-stack systems, AI-powered applications, and the engineering decisions that make products useful—not just impressive in a demo. I learn by building, testing assumptions, solving practical problems, and improving details with each iteration.',
  ],
  principles: [
    {
      id: 'ask',
      index: '01',
      title: 'Ask better questions',
      description:
        'Start with the problem, challenge assumptions, and stay open to unexpected answers.',
    },
    {
      id: 'make',
      index: '02',
      title: 'Learn by making',
      description:
        'Turn a concept into something testable. Understand it by working through the details.',
    },
    {
      id: 'useful',
      index: '03',
      title: 'Make it useful',
      description:
        'The best experiment leaves something clearer, more capable, or genuinely helpful behind.',
    },
  ] satisfies Principle[],
  areasOfInterest: [
    'Frontend engineering and thoughtful user experiences',
    'Full-stack application development',
    'AI-powered applications and intelligent workflows',
    'Evidence-grounded research systems, retrieval, and vector search',
    'Software systems, automation, and practical problem solving',
    'Hands-on experiments connecting software with devices and the physical world',
  ],
  currentlyExploring: [
    'Data structures and problem solving',
    'Thoughtful frontend interactions and motion',
    'Reliable AI workflows and evidence-grounded systems',
    'System design and software fundamentals',
  ],
  links: [
    {
      id: 'website',
      label: 'Website',
      handle: 'ezzyshabbir.xyz',
      url: 'https://ezzyshabbir.xyz',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/Shabbir-369',
      url: 'https://github.com/Shabbir-369',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/shabbir-ezzy',
      url: 'https://www.linkedin.com/in/shabbir-ezzy/',
    },
  ] satisfies ProfileLink[],
} as const;
