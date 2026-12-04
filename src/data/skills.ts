export interface SkillGroup {
  id: 'frontend' | 'backend' | 'ai' | 'tools';
  code: string;
  title: string;
  subtitle: string;
  accentHex: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    code: 'SYS-01',
    title: 'Frontend & experience',
    subtitle: 'Interfaces, interactive motion, and typographic clarity',
    accentHex: '#C86432',
    items: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'HTML & CSS',
      'UI engineering',
    ],
  },
  {
    id: 'backend',
    code: 'SYS-02',
    title: 'Backend & data',
    subtitle: 'APIs, persistence layers, and stateful application architecture',
    accentHex: '#2D5BFF',
    items: [
      'Node.js',
      'Express',
      'Python',
      'REST APIs',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Firebase',
    ],
  },
  {
    id: 'ai',
    code: 'SYS-03',
    title: 'AI & intelligent systems',
    subtitle: 'Evidence-grounded retrieval, orchestration, and speech/LLM pipelines',
    accentHex: '#D99B26',
    items: [
      'LLM integrations',
      'RAG',
      'Vector search',
      'LangGraph',
      'Whisper',
      'Ollama',
    ],
  },
  {
    id: 'tools',
    code: 'SYS-04',
    title: 'Tools & experiments',
    subtitle: 'Physical computing, mobile hardware, containers, and version control',
    accentHex: '#2E7D5B',
    items: [
      'Git & GitHub',
      'Linux',
      'Docker',
      'ESP32',
      'Android',
      'Arduino',
    ],
  },
];
