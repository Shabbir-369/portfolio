export type ProjectFilterGroup =
  | 'all'
  | 'ai-research'
  | 'fullstack-iot'
  | 'product-systems'
  | 'android-experiments';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  year: string;
  status: string;
  featured: boolean;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  technology: string[];
  repository: string;
  liveDemo?: string;
  screenshot?: string;
  screenshotNote?: string;
  accentHex: string;
}

export const PROJECT_FILTERS: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: 'All works (13)' },
  { id: 'ai-research', label: 'AI & Research' },
  { id: 'fullstack-iot', label: 'Full-Stack & IoT' },
  { id: 'product-systems', label: 'Product & Automation' },
  { id: 'android-experiments', label: 'Android & In Progress' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'claimatlas',
    index: '01',
    title: 'ClaimAtlas',
    subtitle: 'Evidence intelligence workspace',
    category: 'AI & research',
    filterGroup: 'ai-research',
    year: '2026',
    status: 'Research prototype',
    featured: true,
    summary:
      'A research workspace that connects claims to their sources, surfaces missing evidence and helps people see where information agrees, conflicts or needs another look.',
    problem:
      'Research can become a pile of tabs, PDFs and disconnected notes. The hard part is not collecting information; it is understanding how the evidence relates.',
    approach:
      'ClaimAtlas turns source material into traceable claims, quoted passages, relationships, potential conflicts and a verification plan. It is designed to support investigation—not to declare something universally true or false.',
    highlights: [
      'Source-linked claim extraction and quote location',
      'Evidence relationships and claim graph exploration',
      'Scope-aware conflict and information-gap detection',
      'Freshness signals, verification checklist and PDF/JSON export',
    ],
    technology: [
      'React',
      'TypeScript',
      'FastAPI',
      'Python',
      'LangGraph',
      'Pydantic',
      'Grok API',
    ],
    repository: 'https://github.com/moviesindia/claimatlas',
    screenshot: '/media/projects/claimatlas.png',
    screenshotNote: 'Genuine application screenshot from supplied portfolio assets.',
    accentHex: '#8C9EFF',
  },
  {
    id: 'agrisense',
    index: '02',
    title: 'AgriSense',
    subtitle: 'Connected agriculture platform',
    category: 'Full-stack & IoT',
    filterGroup: 'fullstack-iot',
    year: '2026',
    status: 'Prototype · backend configuration in progress',
    featured: true,
    summary:
      'An agriculture platform bringing together ESP32 sensor telemetry, farm dashboards and an interface for exploring crop and soil insights.',
    problem:
      'Useful farm signals can be scattered across hardware readings, manual observations and separate tools. AgriSense explores how those pieces can become one understandable workflow.',
    approach:
      'The system combines an ESP32 telemetry path with a React frontend and Node/Express backend, plus a simulator for development and testing. Some AI-facing analysis paths remain prototype or mock flows rather than a trained production model.',
    highlights: [
      'ESP32 sensor registration and telemetry ingestion',
      'Farmer and expert-oriented dashboard flows',
      'Historic sensor readings and account management',
      'Simulator for generating sensor data during development',
    ],
    technology: ['React', 'Vite', 'Node.js', 'Express', 'MySQL', 'ESP32', 'C++'],
    repository: 'https://github.com/Shabbir-369/AgriSense',
    liveDemo: 'https://agrisense-medicaps.vercel.app/',
    screenshot: '/media/projects/agrisense.png',
    screenshotNote: 'Genuine application screenshot from supplied portfolio assets.',
    accentHex: '#3FD07A',
  },
  {
    id: 'dsa-journey-tracker',
    index: '03',
    title: 'DSA Journey Tracker',
    subtitle: 'A workspace for consistent practice',
    category: 'Product engineering',
    filterGroup: 'product-systems',
    year: '2026',
    status: 'Live project',
    featured: true,
    summary:
      'A personal DSA learning workspace for tracking study sessions, keeping a structured curriculum and seeing progress over time.',
    problem:
      'A list of solved problems does not explain the rhythm of learning. The project focuses on making practice, reflection and consistency visible.',
    approach:
      'A browser-based app with an editable curriculum, study timer, searchable session history, progress visualisations and Firebase account sync. It is built with HTML, CSS and vanilla JavaScript rather than a heavy frontend framework.',
    highlights: [
      'Study timer with session notes and history',
      'Curriculum and topic progress tracking',
      'Streaks, activity heatmap and learning-velocity charts',
      'Google sign-in and Firebase Realtime Database sync',
    ],
    technology: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    repository: 'https://github.com/Shabbir-369/dsa-tracker',
    liveDemo: 'https://dsa-tracker-dev.vercel.app/',
    screenshot: '/media/projects/dsa-tracker.png',
    screenshotNote: 'Genuine application screenshot from supplied portfolio assets.',
    accentHex: '#3EC6E0',
  },
  {
    id: 'voicelens',
    index: '04',
    title: 'VoiceLens',
    subtitle: 'Voice-powered web intelligence',
    category: 'AI & voice interfaces',
    filterGroup: 'ai-research',
    year: '2026',
    status: 'Hackathon project',
    featured: true,
    summary:
      'A voice-led web intelligence experience that uses retrieval-first search, evidence-aware confidence and speech generation to make answers easier to explore.',
    problem:
      'Voice interfaces can sound certain without showing the quality or breadth of the evidence behind an answer.',
    approach:
      'VoiceLens focuses on search grounded in retrieved sources, query refinement, independent-domain signals and a transparent view of search details, with Fish Audio text-to-speech in the server flow.',
    highlights: [
      'Retrieval-first search and entity/query refinement',
      'Evidence-aware confidence signals',
      'Visible query, source-domain and latency details',
      'Fish Audio text-to-speech integration',
    ],
    technology: ['JavaScript', 'Web application', 'Search APIs', 'Fish Audio'],
    repository: 'https://github.com/Shabbir-369/VoiceLens-Hackathon_build',
    screenshot: '/media/projects/voicelens-screenshot.webp',
    screenshotNote: 'Genuine application screenshot from supplied portfolio assets.',
    accentHex: '#A78BFA',
  },
  {
    id: 'skillsforge',
    index: '05',
    title: 'SkillsForge',
    subtitle: 'Operator skill matrix & certification tracker',
    category: 'Workforce intelligence',
    filterGroup: 'product-systems',
    year: '2026',
    status: 'Hackathon project · 1st place',
    featured: true,
    summary:
      'A bilingual workforce intelligence system that helps manufacturing teams understand operator skills, certification status and machine coverage.',
    problem:
      'On a shop floor, knowing who is qualified to operate which machine can live in spreadsheets or in a supervisor’s head. Certification expiry and skill gaps make that hard to manage reliably.',
    approach:
      'SkillsForge brings skill levels, shift and machine coverage, certification alerts, qualification checks and scenario planning into a role-based application. Built for the CodeSprint ’26 hackathon problem statement.',
    highlights: [
      '0–4 skill matrix and coverage heatmap',
      'Certification expiry alerts and assignment checks',
      'Resignation impact simulation and coverage forecasting',
      'English/Hindi interface and role-based portals',
    ],
    technology: [
      'Next.js',
      'TypeScript',
      'Prisma',
      'NextAuth',
      'TanStack Query',
      'Tailwind CSS',
    ],
    repository: 'https://github.com/priyanshujaiswal17/skillsforge',
    accentHex: '#D99B26',
  },
  {
    id: 'dualrec',
    index: '06',
    title: 'DualRec',
    subtitle: 'Two-device Android recording experiment',
    category: 'Android & systems',
    filterGroup: 'android-experiments',
    year: '2026',
    status: 'Android project',
    featured: false,
    summary:
      'An Android recording workflow that uses one phone for screen video and another for microphone audio, then transfers and synchronises the recordings.',
    problem:
      'Capturing a clean screen recording and external audio can require different devices. The challenge is coordinating them and preserving timing across the transfer.',
    approach:
      'The app coordinates two Android phones over Bluetooth Classic, estimates clock offset, transfers audio and muxes the tracks without re-encoding. It includes recovery considerations for long recordings and failed merges.',
    highlights: [
      'Bluetooth RFCOMM device coordination',
      'Clock-offset estimation for audio/video alignment',
      'Audio transfer and MP4 muxing',
      'Long-recording and recovery considerations',
    ],
    technology: ['Kotlin', 'Android', 'MediaProjection', 'MediaRecorder', 'Bluetooth'],
    repository: 'https://github.com/Shabbir-369/DualRec',
    accentHex: '#C86432',
  },
  {
    id: 'truthlens-ai',
    index: '07',
    title: 'TruthLens AI',
    subtitle: 'Evidence-first information gap detection',
    category: 'AI & research',
    filterGroup: 'ai-research',
    year: '2026',
    status: 'Hackathon project',
    featured: false,
    summary:
      'A research interface that examines source material, tracks claims back to evidence and highlights gaps or potential inconsistencies instead of acting as a generic summariser.',
    problem:
      'A confident-sounding summary can hide missing context. Research needs traceability: what was said, where it came from, and what still needs checking.',
    approach:
      'TruthLens combines source extraction, structured claim parsing, quote location, scope-aware conflict checks and a visual map of evidence relationships. Its output is an aid to investigation, not an automatic truth verdict.',
    highlights: [
      'Source and quote traceability',
      'Claim relationships and coverage matrix',
      'Freshness and evidence confidence breakdown',
      'Research checklist and PDF/JSON exports',
    ],
    technology: ['React', 'TypeScript', 'FastAPI', 'Python', 'Pydantic', 'LangGraph'],
    repository: 'https://github.com/moviesindia/TruthLens-AI',
    accentHex: '#2D5BFF',
  },
  {
    id: 'northstar',
    index: '08',
    title: 'Northstar',
    subtitle: 'Secure AI workforce for lead operations',
    category: 'AI agents & automation',
    filterGroup: 'product-systems',
    year: '2026',
    status: 'Hackathon MVP · outbound delivery gated',
    featured: false,
    summary:
      'A multi-agent operations concept that turns a natural-language request into coordinated lead discovery, qualification, CRM updates, follow-up drafting and insight generation.',
    problem:
      'Lead workflows often involve repeated handoffs between discovery, qualification, CRM hygiene and follow-up preparation.',
    approach:
      'Northstar orchestrates specialist agents around a shared CRM workflow, with PostgreSQL-backed records, execution history and human approval before outbound communication. External delivery is gated or simulated in the hackathon MVP.',
    highlights: [
      'Five-stage specialist-agent workflow',
      'PostgreSQL CRM updates and execution history',
      'Human approval gate for drafted outreach',
      'WhatsApp customer desk integration concept with Chintu',
    ],
    technology: ['Node.js', 'PostgreSQL', 'Gemini API', 'Agent orchestration'],
    repository: 'https://github.com/Shabbir-369/CODE-E-FIESTA',
    accentHex: '#C86432',
  },
  {
    id: 'supportmind',
    index: '09',
    title: 'SupportMind',
    subtitle: 'Document-grounded support assistant',
    category: 'AI applications',
    filterGroup: 'ai-research',
    year: '2026',
    status: 'Hackathon project',
    featured: false,
    summary:
      'A customer-support assistant that answers from company documents, cites the relevant pages and hands off when the available evidence does not support an answer.',
    problem:
      'Support answers are only useful when people can verify where they came from and when the system knows when not to answer.',
    approach:
      'The project combines keyword and vector retrieval with reciprocal-rank fusion, document parsing and multiple LLM provider options. It also includes an offline retrieval mode and evaluation workflows documented in the repository.',
    highlights: [
      'PDF, Word and text document ingestion',
      'BM25 + vector retrieval with rank fusion',
      'Page-level evidence references and handoff behaviour',
      'Provider abstraction and offline retrieval option',
    ],
    technology: ['Python', 'Streamlit', 'BM25', 'Vector search', 'LLM APIs'],
    repository: 'https://github.com/moviesindia/hacktoberfest-hackathon',
    accentHex: '#2E7D5B',
  },
  {
    id: 'chintu',
    index: '10',
    title: 'Chintu',
    subtitle: 'WhatsApp class representative assistant',
    category: 'Automation & bots',
    filterGroup: 'product-systems',
    year: '2026',
    status: 'Automation project',
    featured: false,
    summary:
      'A WhatsApp bot built around a class-representative workflow: answering group questions, surfacing academic information and helping students keep track of college updates.',
    problem:
      'Class information gets scattered across group chats, notices and repeated questions. Chintu explores how a conversational assistant can make that information easier to access.',
    approach:
      'The bot uses a queued message pipeline, a multi-stage decision flow, a Gemini-powered response layer, memory and guardrails, plus academic data integrations for items such as timetable, attendance and marks.',
    highlights: [
      'Group and direct-message handling',
      'Academic information and timetable workflows',
      'Per-chat queue, fallback and rate-limit handling',
      'Encrypted credential storage and scheduled messages',
    ],
    technology: ['Node.js', 'Baileys', 'Gemini', 'PostgreSQL', 'Pino', 'Zod'],
    repository: 'https://github.com/Shabbir-369/Chintu-Whatsapp-BOT-CR',
    accentHex: '#2E7D5B',
  },
  {
    id: 'staffsync',
    index: '11',
    title: 'StaffSync',
    subtitle: 'Role-based HR management system',
    category: 'Full-stack applications',
    filterGroup: 'fullstack-iot',
    year: '2026',
    status: 'Full-stack project',
    featured: false,
    summary:
      'A human-resource management application concept with separate experiences for HR, managers and employees.',
    problem:
      'Employee records, attendance, leave workflows and internal updates need clear permissions and a shared source of truth.',
    approach:
      'StaffSync organises employee management, attendance check-in/out, leave requests and approvals, announcements and training in a role-based application.',
    highlights: [
      'HR, manager and employee views',
      'Attendance and leave request workflows',
      'Announcements and training areas',
      'Authentication and role-based access',
    ],
    technology: ['React', 'Vite', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'],
    repository: 'https://github.com/Shabbir-369/StaffSync',
    accentHex: '#2D5BFF',
  },
  {
    id: 'syncrec',
    index: '12',
    title: 'SyncRec',
    subtitle: 'Offline Bluetooth recording experiment',
    category: 'Android experiments',
    filterGroup: 'android-experiments',
    year: '2026',
    status: 'Alpha · needs device testing',
    featured: false,
    summary:
      'An early Android exploration of coordinating screen video and external audio across two phones without internet, a server or Wi-Fi.',
    problem:
      'Two-device recording introduces timing, transfer and device-coordination challenges even before the final media file is produced.',
    approach:
      'SyncRec explores Bluetooth Classic RFCOMM, MediaProjection, microphone capture and clock-offset estimation. The repository describes it as an alpha that still needs Android SDK and real-device validation.',
    highlights: [
      'Offline two-phone workflow concept',
      'Bluetooth Classic connection and file transfer',
      'Clock-offset estimation',
      'Explicitly marked as unbuilt/untested alpha in repository notes',
    ],
    technology: ['Android', 'Kotlin', 'Bluetooth Classic', 'MediaProjection'],
    repository: 'https://github.com/Shabbir-369/SyncRec',
    accentHex: '#C86432',
  },
  {
    id: 'quran-web',
    index: '13',
    title: 'Quran Web',
    subtitle: 'A reading and listening experience in progress',
    category: 'Web experiments',
    filterGroup: 'android-experiments',
    year: 'In progress',
    status: 'Work in progress',
    featured: false,
    summary:
      'A Quran web experience being developed around reading, navigation and audio-related features.',
    problem:
      'The project is still being assembled; preparing structured JSON content and completing audio integration remain open tasks.',
    approach:
      'This is an ongoing build rather than a finished product. The repository is retained as a work-in-progress, not presented as a completed release.',
    highlights: [
      'Reading-focused web experience',
      'Structured content preparation still in progress',
      'Audio integration remains to be completed',
    ],
    technology: ['Web', 'JavaScript'],
    repository: 'https://github.com/moviesindia/Quran-WEB-development',
    accentHex: '#8B7355',
  },
];
