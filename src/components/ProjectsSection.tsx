import { useMemo, useState } from 'react';
import { ArrowUpRight, Eye, Github, Layers, Sparkles } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  ProjectFilterGroup,
  ProjectItem,
} from '../data/projects';
import { scrollRuntime } from '../hooks/useScrollState';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('all');

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    [],
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="archive"
      className="relative px-5 sm:px-8 lg:px-14 pt-24 pb-28 text-[#F4F1EA]"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Top Opening Spatial Gallery Window so the 5 3D Showcase Plates shine unobstructed */}
        <div className="min-h-[54vh] flex flex-col justify-between pb-10 pointer-events-none">
          <div className="pointer-events-auto max-w-2xl rounded-3xl glass-panel-dark p-6 sm:p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C86432] mb-2">
              03 · The Archive Gallery
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-tight">
              Thirteen experiments across AI, web, Android & hardware.
            </h2>
            <p className="text-sm sm:text-base text-[#F4F1EA]/75 mt-3 leading-relaxed">
              Genuine screenshots from ClaimAtlas, AgriSense, DSA Journey Tracker, and
              VoiceLens are mounted on the optical glass plates in the 3D corridor alongside
              the CodeSprint ’26 winning SkillsForge matrix rig. Hover or click any 3D plate
              or dossier card to inspect its architecture and current maturity.
            </p>
          </div>

          {/* Interactive 3D Plate Quick-Trigger Strip */}
          <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/55 mr-2">
              3D Gallery Plates:
            </span>
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => {
                  scrollRuntime.hoveredProjectId = project.id;
                }}
                onMouseLeave={() => {
                  if (scrollRuntime.hoveredProjectId === project.id) {
                    scrollRuntime.hoveredProjectId = null;
                  }
                }}
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EA]/15 bg-[#141820]/80 hover:border-[#C86432] hover:bg-[#1B202C] px-3.5 py-1.5 text-xs font-mono transition-all"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.accentHex }}
                />
                <span>{project.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Spotlight Grid */}
        <div className="pointer-events-auto space-y-6 mt-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#F4F1EA]/10 pb-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C86432]">
                Featured Works & Screenshots
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl mt-1">
                Core builds & hackathon flagship
              </h3>
            </div>
            <p className="font-mono text-xs text-[#F4F1EA]/60">
              Hover cards to elevate their 3D plates · Click to inspect
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                onMouseEnter={() => {
                  scrollRuntime.hoveredProjectId = project.id;
                }}
                onMouseLeave={() => {
                  if (scrollRuntime.hoveredProjectId === project.id) {
                    scrollRuntime.hoveredProjectId = null;
                  }
                }}
                className="group flex flex-col justify-between rounded-3xl glass-panel-dark overflow-hidden hover:border-[#C86432]/50 transition-all duration-300"
              >
                <div>
                  {/* Screenshot preview for the 4 projects with genuine screenshots, or honest spec header for SkillsForge */}
                  {project.screenshot ? (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="relative block w-full aspect-[16/10] overflow-hidden bg-[#0B0E14] text-left focus:outline-none"
                    >
                      <img
                        src={project.screenshot}
                        alt={`${project.title} application interface`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#111419]/85 backdrop-blur-md border border-[#F4F1EA]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F4F1EA]/90">
                        {project.category}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="relative flex w-full aspect-[16/10] flex-col justify-between bg-gradient-to-br from-[#1B202A] to-[#111419] p-5 text-left border-b border-[#F4F1EA]/10 focus:outline-none"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#D99B26]/15 border border-[#D99B26]/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F0C165]">
                          1st Place · CodeSprint ’26
                        </span>
                        <Sparkles className="w-4 h-4 text-[#D99B26]" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/55">
                          Workforce Intelligence · PS-22
                        </p>
                        <p className="font-serif text-2xl text-[#F4F1EA] mt-1">
                          0–4 Skill Matrix & Coverage Forecasting
                        </p>
                      </div>
                    </button>
                  )}

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#F4F1EA]/60">
                      <span>
                        PRJ-{project.index} · {project.year}
                      </span>
                      <span className="truncate text-right text-[#F4F1EA]/80">
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-serif text-2xl sm:text-3xl tracking-tight">
                        {project.title}
                      </h4>
                      <p className="text-xs font-mono text-[#C86432] mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-[#F4F1EA]/75 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technology.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#F4F1EA]/7 border border-[#F4F1EA]/10 px-2 py-0.5 font-mono text-[11px] text-[#F4F1EA]/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-[#F4F1EA]/8">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#F4F1EA] hover:text-[#C86432] transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect Dossier</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="rounded-lg border border-[#F4F1EA]/15 p-1.5 hover:bg-[#F4F1EA]/10 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#C86432]/20 border border-[#C86432]/40 px-2.5 py-1 text-[11px] font-mono text-[#F4F1EA] hover:bg-[#C86432] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Complete 13-Project Filterable Index */}
        <div className="pointer-events-auto mt-16 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#F4F1EA]/10 pb-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C86432]">
                Complete Repository Index
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl mt-1">
                All 13 documented builds & prototypes
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {PROJECT_FILTERS.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-mono transition-all ${
                      active
                        ? 'bg-[#C86432] text-[#F4F1EA]'
                        : 'bg-[#F4F1EA]/7 text-[#F4F1EA]/75 hover:bg-[#F4F1EA]/14 border border-[#F4F1EA]/10'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl glass-panel-dark p-5 flex flex-col justify-between gap-4 hover:border-[#F4F1EA]/25 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#C86432]">
                      {project.index} · {project.category} · {project.year}
                    </span>
                    <span className="rounded-full bg-[#F4F1EA]/8 border border-[#F4F1EA]/12 px-2.5 py-0.5 text-[10px] text-[#F4F1EA]/80">
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-serif text-2xl">{project.title}</h4>
                    <p className="text-xs font-mono text-[#F4F1EA]/55">{project.subtitle}</p>
                  </div>

                  <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technology.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#F4F1EA]/6 px-2 py-0.5 font-mono text-[10px] text-[#F4F1EA]/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#F4F1EA]/8">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F1EA] hover:text-[#C86432] transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Read Problem & Approach</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#F4F1EA]/15 px-2.5 py-1 text-[11px] font-mono hover:bg-[#F4F1EA]/10 transition-colors"
                    >
                      <Github className="w-3 h-3" />
                      <span>Repo</span>
                    </a>
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#C86432] px-2.5 py-1 text-[11px] font-mono text-[#F4F1EA] hover:bg-[#D87442] transition-colors"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
