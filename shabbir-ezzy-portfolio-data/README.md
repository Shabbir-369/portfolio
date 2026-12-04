# Shabbir Ezzy — Portfolio Content

This document contains the personal profile, project information, achievements, skills, links, and a filename-by-filename guide to the supplied media assets.

## About me

I’m **Shabbir Ezzy**, a developer and Information Technology student based in **Indore, Madhya Pradesh, India**. I’m studying **B.Tech in Information Technology at Medicaps University**, with an expected graduation of **May 2028**.

Driven by curiosity, I explore ideas through software, intelligent systems, and hands-on experiments. I enjoy understanding how things work—and discovering what else they could become. I like pulling ideas apart to understand what makes them work. Sometimes that curiosity leads to a web product, sometimes an intelligent workflow, and sometimes an experiment that connects software to the physical world.

I’m especially drawn to thoughtful interfaces, full-stack systems, AI-powered applications, and the engineering decisions that make products useful—not just impressive in a demo. I learn by building, testing assumptions, solving practical problems, and improving details with each iteration.

**Personal motto:** “Every ‘what if?’ deserves an experiment.”

### Personal principles

- **Ask better questions** — Start with the problem, challenge assumptions, and stay open to unexpected answers.
- **Learn by making** — Turn a concept into something testable. Understand it by working through the details.
- **Make it useful** — The best experiment leaves something clearer, more capable, or genuinely helpful behind.

## Profile details

- **Name:** Shabbir Ezzy
- **Role:** Developer · IT student · Curious by default
- **Location:** Indore, Madhya Pradesh, India
- **Degree:** B.Tech · Information Technology
- **University:** Medicaps University
- **Expected graduation:** May 2028
- **Website:** https://ezzyshabbir.xyz
- **GitHub:** https://github.com/Shabbir-369
- **LinkedIn:** https://www.linkedin.com/in/shabbir-ezzy/
- **Email:** Not provided in the supplied source content.

## Areas of interest

- Frontend engineering and thoughtful user experiences
- Full-stack application development
- AI-powered applications and intelligent workflows
- Evidence-grounded research systems, retrieval, and vector search
- Software systems, automation, and practical problem solving
- Hands-on experiments connecting software with devices and the physical world

## Technical skills

### Frontend & experience
JavaScript, TypeScript, React, Next.js, HTML & CSS, UI engineering

### Backend & data
Node.js, Express, Python, REST APIs, PostgreSQL, MySQL, MongoDB, Firebase

### AI & intelligent systems
LLM integrations, RAG, Vector search, LangGraph, Whisper, Ollama

### Tools & experiments
Git & GitHub, Linux, Docker, ESP32, Android, Arduino

## Currently exploring

- Data structures and problem solving
- Thoughtful frontend interactions and motion
- Reliable AI workflows and evidence-grounded systems
- System design and software fundamentals

## Projects

The descriptions below follow the supplied project content. Project maturity and limitations are retained so unfinished work is not mistaken for a released product.

### 1. ClaimAtlas

**Evidence intelligence workspace**  
**Category:** AI & research  
**Year:** 2026

**Summary:** A research workspace that connects claims to their sources, surfaces missing evidence and helps people see where information agrees, conflicts or needs another look.

**Problem:** Research can become a pile of tabs, PDFs and disconnected notes. The hard part is not collecting information; it is understanding how the evidence relates.

**Approach:** ClaimAtlas turns source material into traceable claims, quoted passages, relationships, potential conflicts and a verification plan. It is designed to support investigation—not to declare something universally true or false.

**Key capabilities / highlights:**
- Source-linked claim extraction and quote location
- Evidence relationships and claim graph exploration
- Scope-aware conflict and information-gap detection
- Freshness signals, verification checklist and PDF/JSON export

**Technology:** React, TypeScript, FastAPI, Python, LangGraph, Pydantic, Grok API
**Repository:** https://github.com/moviesindia/claimatlas
**Live demo:** Not provided in the supplied source content.
**Status:** Research prototype

### 2. AgriSense

**Connected agriculture platform**  
**Category:** Full-stack & IoT  
**Year:** 2026

**Summary:** An agriculture platform bringing together ESP32 sensor telemetry, farm dashboards and an interface for exploring crop and soil insights.

**Problem:** Useful farm signals can be scattered across hardware readings, manual observations and separate tools. AgriSense explores how those pieces can become one understandable workflow.

**Approach:** The system combines an ESP32 telemetry path with a React frontend and Node/Express backend, plus a simulator for development and testing. Some AI-facing analysis paths remain prototype or mock flows rather than a trained production model.

**Key capabilities / highlights:**
- ESP32 sensor registration and telemetry ingestion
- Farmer and expert-oriented dashboard flows
- Historic sensor readings and account management
- Simulator for generating sensor data during development

**Technology:** React, Vite, Node.js, Express, MySQL, ESP32, C++
**Repository:** https://github.com/Shabbir-369/AgriSense
**Live demo:** https://agrisense-medicaps.vercel.app/
**Status:** Prototype · backend configuration in progress

### 3. DSA Journey Tracker

**A workspace for consistent practice**  
**Category:** Product engineering  
**Year:** 2026

**Summary:** A personal DSA learning workspace for tracking study sessions, keeping a structured curriculum and seeing progress over time.

**Problem:** A list of solved problems does not explain the rhythm of learning. The project focuses on making practice, reflection and consistency visible.

**Approach:** A browser-based app with an editable curriculum, study timer, searchable session history, progress visualisations and Firebase account sync. It is built with HTML, CSS and vanilla JavaScript rather than a heavy frontend framework.

**Key capabilities / highlights:**
- Study timer with session notes and history
- Curriculum and topic progress tracking
- Streaks, activity heatmap and learning-velocity charts
- Google sign-in and Firebase Realtime Database sync

**Technology:** HTML, CSS, JavaScript, Firebase
**Repository:** https://github.com/Shabbir-369/dsa-tracker
**Live demo:** https://dsa-tracker-dev.vercel.app/
**Status:** Live project

### 4. SkillsForge

**Operator skill matrix & certification tracker**  
**Category:** Workforce intelligence  
**Year:** 2026

**Summary:** A bilingual workforce intelligence system that helps manufacturing teams understand operator skills, certification status and machine coverage.

**Problem:** On a shop floor, knowing who is qualified to operate which machine can live in spreadsheets or in a supervisor's head. Certification expiry and skill gaps make that hard to manage reliably.

**Approach:** SkillsForge brings skill levels, shift and machine coverage, certification alerts, qualification checks and scenario planning into a role-based application. Built for the CodeSprint '26 hackathon problem statement.

**Key capabilities / highlights:**
- 0–4 skill matrix and coverage heatmap
- Certification expiry alerts and assignment checks
- Resignation impact simulation and coverage forecasting
- English/Hindi interface and role-based portals

**Technology:** Next.js, TypeScript, Prisma, NextAuth, TanStack Query, Tailwind CSS
**Repository:** https://github.com/priyanshujaiswal17/skillsforge
**Live demo:** Not provided in the supplied source content.
**Status:** Hackathon project · 1st place

### 5. DualRec

**Two-device Android recording experiment**  
**Category:** Android & systems  
**Year:** 2026

**Summary:** An Android recording workflow that uses one phone for screen video and another for microphone audio, then transfers and synchronises the recordings.

**Problem:** Capturing a clean screen recording and external audio can require different devices. The challenge is coordinating them and preserving timing across the transfer.

**Approach:** The app coordinates two Android phones over Bluetooth Classic, estimates clock offset, transfers audio and muxes the tracks without re-encoding. It includes recovery considerations for long recordings and failed merges.

**Key capabilities / highlights:**
- Bluetooth RFCOMM device coordination
- Clock-offset estimation for audio/video alignment
- Audio transfer and MP4 muxing
- Long-recording and recovery considerations

**Technology:** Kotlin, Android, MediaProjection, MediaRecorder, Bluetooth
**Repository:** https://github.com/Shabbir-369/DualRec
**Live demo:** Not provided in the supplied source content.
**Status:** Android project

### 6. TruthLens AI

**Evidence-first information gap detection**  
**Category:** AI & research  
**Year:** 2026

**Summary:** A research interface that examines source material, tracks claims back to evidence and highlights gaps or potential inconsistencies instead of acting as a generic summariser.

**Problem:** A confident-sounding summary can hide missing context. Research needs traceability: what was said, where it came from, and what still needs checking.

**Approach:** TruthLens combines source extraction, structured claim parsing, quote location, scope-aware conflict checks and a visual map of evidence relationships. Its output is an aid to investigation, not an automatic truth verdict.

**Key capabilities / highlights:**
- Source and quote traceability
- Claim relationships and coverage matrix
- Freshness and evidence confidence breakdown
- Research checklist and PDF/JSON exports

**Technology:** React, TypeScript, FastAPI, Python, Pydantic, LangGraph
**Repository:** https://github.com/moviesindia/TruthLens-AI
**Live demo:** Not provided in the supplied source content.
**Status:** Hackathon project

### 7. Northstar

**Secure AI workforce for lead operations**  
**Category:** AI agents & automation  
**Year:** 2026

**Summary:** A multi-agent operations concept that turns a natural-language request into coordinated lead discovery, qualification, CRM updates, follow-up drafting and insight generation.

**Problem:** Lead workflows often involve repeated handoffs between discovery, qualification, CRM hygiene and follow-up preparation.

**Approach:** Northstar orchestrates specialist agents around a shared CRM workflow, with PostgreSQL-backed records, execution history and human approval before outbound communication. External delivery is gated or simulated in the hackathon MVP.

**Key capabilities / highlights:**
- Five-stage specialist-agent workflow
- PostgreSQL CRM updates and execution history
- Human approval gate for drafted outreach
- WhatsApp customer desk integration concept with Chintu

**Technology:** Node.js, PostgreSQL, Gemini API, Agent orchestration
**Repository:** https://github.com/Shabbir-369/CODE-E-FIESTA
**Live demo:** Not provided in the supplied source content.
**Status:** Hackathon MVP · outbound delivery gated

### 8. SupportMind

**Document-grounded support assistant**  
**Category:** AI applications  
**Year:** 2026

**Summary:** A customer-support assistant that answers from company documents, cites the relevant pages and hands off when the available evidence does not support an answer.

**Problem:** Support answers are only useful when people can verify where they came from and when the system knows when not to answer.

**Approach:** The project combines keyword and vector retrieval with reciprocal-rank fusion, document parsing and multiple LLM provider options. It also includes an offline retrieval mode and evaluation workflows documented in the repository.

**Key capabilities / highlights:**
- PDF, Word and text document ingestion
- BM25 + vector retrieval with rank fusion
- Page-level evidence references and handoff behaviour
- Provider abstraction and offline retrieval option

**Technology:** Python, Streamlit, BM25, Vector search, LLM APIs
**Repository:** https://github.com/moviesindia/hacktoberfest-hackathon
**Live demo:** Not provided in the supplied source content.
**Status:** Hackathon project

### 9. VoiceLens

**Voice-powered web intelligence**  
**Category:** AI & voice interfaces  
**Year:** 2026

**Summary:** A voice-led web intelligence experience that uses retrieval-first search, evidence-aware confidence and speech generation to make answers easier to explore.

**Problem:** Voice interfaces can sound certain without showing the quality or breadth of the evidence behind an answer.

**Approach:** VoiceLens focuses on search grounded in retrieved sources, query refinement, independent-domain signals and a transparent view of search details, with Fish Audio text-to-speech in the server flow.

**Key capabilities / highlights:**
- Retrieval-first search and entity/query refinement
- Evidence-aware confidence signals
- Visible query, source-domain and latency details
- Fish Audio text-to-speech integration

**Technology:** JavaScript, Web application, Search APIs, Fish Audio
**Repository:** https://github.com/Shabbir-369/VoiceLens-Hackathon_build
**Live demo:** Not provided in the supplied source content.
**Status:** Hackathon project

### 10. Chintu

**WhatsApp class representative assistant**  
**Category:** Automation & bots  
**Year:** 2026

**Summary:** A WhatsApp bot built around a class-representative workflow: answering group questions, surfacing academic information and helping students keep track of college updates.

**Problem:** Class information gets scattered across group chats, notices and repeated questions. Chintu explores how a conversational assistant can make that information easier to access.

**Approach:** The bot uses a queued message pipeline, a multi-stage decision flow, a Gemini-powered response layer, memory and guardrails, plus academic data integrations for items such as timetable, attendance and marks.

**Key capabilities / highlights:**
- Group and direct-message handling
- Academic information and timetable workflows
- Per-chat queue, fallback and rate-limit handling
- Encrypted credential storage and scheduled messages

**Technology:** Node.js, Baileys, Gemini, PostgreSQL, Pino, Zod
**Repository:** https://github.com/Shabbir-369/Chintu-Whatsapp-BOT-CR
**Live demo:** Not provided in the supplied source content.
**Status:** Automation project

### 11. StaffSync

**Role-based HR management system**  
**Category:** Full-stack applications  
**Year:** 2026

**Summary:** A human-resource management application concept with separate experiences for HR, managers and employees.

**Problem:** Employee records, attendance, leave workflows and internal updates need clear permissions and a shared source of truth.

**Approach:** StaffSync organises employee management, attendance check-in/out, leave requests and approvals, announcements and training in a role-based application.

**Key capabilities / highlights:**
- HR, manager and employee views
- Attendance and leave request workflows
- Announcements and training areas
- Authentication and role-based access

**Technology:** React, Vite, Redux Toolkit, Node.js, Express, MongoDB
**Repository:** https://github.com/Shabbir-369/StaffSync
**Live demo:** Not provided in the supplied source content.
**Status:** Full-stack project

### 12. SyncRec

**Offline Bluetooth recording experiment**  
**Category:** Android experiments  
**Year:** 2026

**Summary:** An early Android exploration of coordinating screen video and external audio across two phones without internet, a server or Wi-Fi.

**Problem:** Two-device recording introduces timing, transfer and device-coordination challenges even before the final media file is produced.

**Approach:** SyncRec explores Bluetooth Classic RFCOMM, MediaProjection, microphone capture and clock-offset estimation. The repository describes it as an alpha that still needs Android SDK and real-device validation.

**Key capabilities / highlights:**
- Offline two-phone workflow concept
- Bluetooth Classic connection and file transfer
- Clock-offset estimation
- Explicitly marked as unbuilt/untested alpha in repository notes

**Technology:** Android, Kotlin, Bluetooth Classic, MediaProjection
**Repository:** https://github.com/Shabbir-369/SyncRec
**Live demo:** Not provided in the supplied source content.
**Status:** Alpha · needs device testing

### 13. Quran Web

**A reading and listening experience in progress**  
**Category:** Web experiments  
**Year:** In progress

**Summary:** A Quran web experience being developed around reading, navigation and audio-related features.

**Problem:** The project is still being assembled; preparing structured JSON content and completing audio integration remain open tasks.

**Approach:** This is an ongoing build rather than a finished product. The repository is retained as a work-in-progress, not presented as a completed release.

**Key capabilities / highlights:**
- Reading-focused web experience
- Structured content preparation still in progress
- Audio integration remains to be completed

**Technology:** Web, JavaScript
**Repository:** https://github.com/moviesindia/Quran-WEB-development
**Live demo:** Not provided in the supplied source content.
**Status:** Work in progress

## Achievements, hackathons, and events

### 1st place · CodeSprint ’26

**Event / organization:** CodeSprint ’26 · ARKFEST ’26 · SAGE University, Indore  
**Year:** 2026  
**Type:** Award

Awarded 1st place for SkillsForge, built around Problem Statement 22: Operator Skill Matrix & Certification Tracker.

**Related media:** `assets/photos/codesprint-award.webp`, `assets/photos/codesprint-lab.webp`

### Top 10 · HACK IT BROS ’26

**Event / organization:** SlowBros Labs · Indore  
**Year:** 2026  
**Type:** Top 10

CareBridge reached the Top 10 at the HACK IT BROS ’26 offline hackathon.

**Related media:** No event-specific photo or certificate was explicitly linked to this entry in the supplied content.

### Smart India Hackathon · Internal Round

**Event / organization:** Medicaps University · Team The Kernel Crew  
**Year:** 2025  
**Type:** Participation

Worked on Project Pulse AI: an AI-assisted execution intelligence concept for infrastructure project management (Problem Statement 26122, Oil India Limited).

**Related media:** No event-specific photo or certificate was explicitly linked to this entry in the supplied content.

### AI Day Indore

**Event / organization:** Context.dev × Fish Audio challenge  
**Year:** 2026  
**Type:** Participation

Explored voice-powered web intelligence through the VoiceLens build.

**Related media:** No event-specific photo or certificate was explicitly linked to this entry in the supplied content.

### Hacktoberfest Hack Day

**Event / organization:** PyData Indore × MLH  
**Year:** 2026  
**Type:** Participation

Participated in Hacktoberfest Hack Day, organized by PyData Indore at Walkover, Indore, on 4 October 2026.

**Related media:** `assets/photos/mlh-group.webp`, `assets/photos/mlh-workspace.webp`, `assets/photos/hacktoberfest-certificate.webp`

### Build with AI · Code for Communities

**Event / organization:** GDG Indore  
**Year:** 2026  
**Type:** Participation

Participated in Build with AI: Code for Communities 2.0 – Indore Edition, organized by GDG Indore with Botmartz AI Solutions.

**Related media:** `assets/photos/build-with-ai-certificate.webp`

### SHINCHAN Online Hackathon

**Event / organization:** TruthLens AI  
**Year:** 2026  
**Type:** Participation

Developed an evidence-first research and information-gap detection concept.

**Related media:** No event-specific photo or certificate was explicitly linked to this entry in the supplied content.

### CODE-E-FIESTA

**Event / organization:** Northstar · Secure AI Workforce  
**Year:** 2026  
**Type:** Project showcase

Built a hackathon MVP for coordinated AI-assisted lead operations. No prize or ranking is claimed here.

**Related media:** No event-specific photo or certificate was explicitly linked to this entry in the supplied content.

## Asset folders

```text
assets/
├── photos/                  # Supplied event photographs and certificates
└── project-screenshots/    # Actual project application screenshots
```

## Photo and certificate index

All filenames below are preserved from the supplied archive. Where the supplied content does not identify the event, the entry is intentionally labelled as unspecified rather than assigned to a hackathon by guesswork.

| Filename | Event / context | What the image shows |
|---|---|---|
| `build-with-ai-certificate.webp` | Build with AI: Code for Communities 2.0 · GDG Indore | Certificate of participation for the Indore Edition, organized by GDG Indore with Botmartz AI Solutions. |
| `codesprint-award.webp` | CodeSprint ’26 · ARKFEST ’26 · SAGE University, Indore | Award presentation at SAGE University, Indore. Associated with the 1st-place SkillsForge result. |
| `codesprint-lab.webp` | CodeSprint ’26 · ARKFEST ’26 · SAGE University, Indore | Students working at computers in a university lab; the source associates this image with the CodeSprint achievement. |
| `community-group-orange.webp` | Technology community event · exact event not specified | Group gathered at an Orange-branded technology workspace. The supplied content does not identify the exact event name. |
| `community-workspace-orange.webp` | Technology community event · exact event not specified | People collaborating at a shared workspace. The supplied content describes this as a community work session but does not name the exact event. |
| `event-group-01.webp` | Technology event · exact event not specified | Group photo at a technology event; captioned as a community moment in the supplied content. |
| `event-group-02.webp` | Technology event · exact event not specified | Large group of participants at a technology event. The supplied content does not identify the exact event name. |
| `event-group-selfie.webp` | Technology event · exact event not specified | Participants taking a group selfie at a technology event; exact event not specified. |
| `event-group-warm.webp` | Technology community event · exact event not specified | Participants gathered for a community technology event. The supplied content does not identify the exact event name. |
| `event-workspace-01.webp` | Technology event · exact event not specified | Participants working at a shared computer workspace; exact event not specified. |
| `event-workspace-02.webp` | Technology event · exact event not specified | Participants coding at a shared work table; exact event not specified. |
| `figma-makeathon-group.webp` | Figma Makeathon | Group photo at a Figma Makeathon event. |
| `figma-makeathon-workspace.webp` | Figma Makeathon | Participants working on laptops during a Figma Makeathon session. |
| `hacktoberfest-certificate.webp` | Hacktoberfest Hack Day · PyData Indore | Certificate of participation awarded to Shabbir Ezzy; dated 4 October 2026. |
| `mlh-group.webp` | Hacktoberfest Hack Day · PyData Indore × MLH | Group photo at a Major League Hacking event. The source associates it with Hacktoberfest Hack Day, held at Walkover, Indore, on 4 October 2026. |
| `mlh-workspace.webp` | Hacktoberfest Hack Day · PyData Indore × MLH | Participants working at computers during a hackathon. The source associates it with Hacktoberfest Hack Day, held at Walkover, Indore, on 4 October 2026. |

### Hackathon and event photo mapping

- **CodeSprint ’26 / ARKFEST ’26 / SAGE University, Indore:** `codesprint-award.webp` (award presentation) and `codesprint-lab.webp` (coding session). The source associates these with the 1st-place SkillsForge result.
- **Hacktoberfest Hack Day / PyData Indore × MLH / Walkover, Indore / 4 October 2026:** `mlh-group.webp`, `mlh-workspace.webp`, and `hacktoberfest-certificate.webp`.
- **Build with AI: Code for Communities 2.0 / GDG Indore × Botmartz AI Solutions:** `build-with-ai-certificate.webp`.
- **Figma Makeathon:** `figma-makeathon-group.webp` and `figma-makeathon-workspace.webp`.
- **Other community / technology event images with no exact event name in the supplied content:** `community-group-orange.webp`, `community-workspace-orange.webp`, `event-group-warm.webp`, `event-group-01.webp`, `event-group-selfie.webp`, `event-group-02.webp`, `event-workspace-01.webp`, and `event-workspace-02.webp`. Do not assign these to a specific hackathon unless separately confirmed.

## Project screenshots

| Filename | Project | Notes |
|---|---|---|
| `assets/project-screenshots/voicelens-screenshot.webp` | **VoiceLens** | Actual screenshot of the VoiceLens web application / voice-powered web intelligence interface. This is a genuine application screenshot from the supplied content. |

**Screenshot availability note:** The supplied archive contains one genuine project application screenshot: VoiceLens. It does not contain genuine screenshots for the other listed projects. The source archive notes that its other project preview diagrams are system sketches, not actual product screenshots; those have not been placed in this folder or represented as real screenshots.

## Important accuracy notes

- **CodeSprint ’26:** 1st place is attributed to SkillsForge, based on Problem Statement 22: Operator Skill Matrix & Certification Tracker.
- **HACK IT BROS ’26:** CareBridge reached the Top 10. The exact rank is not specified.
- **Smart India Hackathon:** The supplied entry describes participation in the Medicaps University internal round with Team The Kernel Crew, working on Project Pulse AI (Problem Statement 26122, Oil India Limited). It does not claim a national finalist position or a win.
- **CODE-E-FIESTA / Northstar:** The supplied content describes a hackathon MVP and explicitly makes no prize or ranking claim.
- **AgriSense:** Some AI-facing analysis paths are prototype or mock flows rather than a trained production model; the backend is still being configured.
- **Northstar:** External message delivery is gated or simulated in the hackathon MVP; human approval is required before outbound communication.
- **SyncRec:** The repository describes it as an alpha that is unbuilt / untested and still needs Android SDK and real-device validation.
- **Quran Web:** It is work in progress; structured content preparation and audio integration remain open tasks.
- **ClaimAtlas:** Research prototype.
- **Project repositories:** Use the exact repository links listed under each project. Some links use the `moviesindia` GitHub account; do not silently rewrite repository URLs.

## Closing line

Still curious. Still building.
