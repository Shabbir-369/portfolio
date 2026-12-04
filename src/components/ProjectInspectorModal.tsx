import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectInspectorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectInspectorModal({ project, onClose }: ProjectInspectorModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0D11]/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#141820] text-[#F4F1EA] border border-[#F4F1EA]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#141820]/95 backdrop-blur-md px-6 py-5 border-b border-[#F4F1EA]/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/65 mb-1.5">
              <span className="text-[#C86432]">PRJ-{project.index}</span>
              <span>·</span>
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>
            <h3 id="project-modal-title" className="font-serif text-3xl sm:text-4xl tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-[#F4F1EA]/70 mt-0.5">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="rounded-xl p-2 border border-[#F4F1EA]/15 text-[#F4F1EA]/75 hover:text-[#F4F1EA] hover:bg-[#F4F1EA]/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6">
          {/* Status + Links Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#1A202B] border border-[#F4F1EA]/10 px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: project.accentHex }}
              />
              <span className="text-[#F4F1EA]/85">{project.status}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F1EA]/10 hover:bg-[#F4F1EA]/20 px-3.5 py-1.5 text-xs font-medium transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C86432] hover:bg-[#D87442] text-[#F4F1EA] px-3.5 py-1.5 text-xs font-medium transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Genuine Screenshot or Honest Architecture Note */}
          {project.screenshot ? (
            <div className="space-y-2">
              <div className="overflow-hidden rounded-2xl border border-[#F4F1EA]/15 bg-[#0D1015]">
                <img
                  src={project.screenshot}
                  alt={`${project.title} application screenshot`}
                  className="w-full h-auto object-cover"
                />
              </div>
              {project.screenshotNote && (
                <p className="font-mono text-[11px] text-[#F4F1EA]/50">
                  {project.screenshotNote}
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#F4F1EA]/20 bg-[#10141B] p-5 flex items-start gap-3">
              <Layers className="w-5 h-5 text-[#C86432] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-wider text-[#F4F1EA]/80">
                  Architecture & specification record
                </p>
                <p className="text-xs text-[#F4F1EA]/60 leading-relaxed">
                  No UI screenshot was supplied for this repository in the portfolio archive;
                  engineering notes, capabilities, and status below reflect the verified source brief.
                </p>
              </div>
            </div>
          )}

          {/* Summary, Problem & Approach */}
          <div className="space-y-4">
            <p className="text-base text-[#F4F1EA]/90 leading-relaxed">{project.summary}</p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#181D27] border border-[#F4F1EA]/8 p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C86432] mb-2">
                  Problem
                </h4>
                <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">{project.problem}</p>
              </div>
              <div className="rounded-2xl bg-[#181D27] border border-[#F4F1EA]/8 p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#3EC6E0] mb-2">
                  Approach
                </h4>
                <p className="text-sm text-[#F4F1EA]/75 leading-relaxed">{project.approach}</p>
              </div>
            </div>
          </div>

          {/* Key Capabilities */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/60 mb-3">
              Key capabilities & highlights
            </h4>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-[#181D27]/70 border border-[#F4F1EA]/6 px-3.5 py-2.5 text-sm text-[#F4F1EA]/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#3FD07A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/60 mb-2.5">
              Technology
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technology.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#F4F1EA]/12 bg-[#1C222D] px-3 py-1 font-mono text-xs text-[#F4F1EA]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
