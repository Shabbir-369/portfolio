import { ArrowDown, ArrowUpRight, Compass, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ChamberMeta } from '../data/chambers';

interface ThresholdSectionProps {
  onJump: (id: ChamberMeta['id']) => void;
}

export function ThresholdSection({ onJump }: ThresholdSectionProps) {
  return (
    <section
      id="threshold"
      className="relative min-h-[105vh] flex items-center px-5 sm:px-8 lg:px-14 pt-28 pb-20"
    >
      <div className="mx-auto w-full max-w-7xl grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Editorial Column (leaves right 5 cols open for the 3D Optical Prism) */}
        <div className="lg:col-span-7 pointer-events-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#111419]/15 bg-[#F4F1EA]/85 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#111419]/75 mb-6">
            <Compass className="w-3.5 h-3.5 text-[#C86432]" />
            <span>{PROFILE.location}</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl xl:text-[5.25rem] leading-[0.96] tracking-tight text-[#111419] mb-6">
            Shabbir Ezzy
            <span className="block italic text-[#C86432] mt-1">
              Developer in Indore.
            </span>
          </h1>

          <p className="max-w-xl text-base sm:text-lg text-[#111419]/80 leading-relaxed mb-4 bg-[#F4F1EA]/65 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-[#111419]/8">
            <span className="font-semibold text-[#111419]">Curious by default</span> — “{PROFILE.motto}”
            Software developer and B.Tech Information Technology student at{' '}
            <span className="font-semibold text-[#111419]">{PROFILE.university}</span>{' '}
            in Indore (expected graduation {PROFILE.expectedGraduation}), building full-stack
            products, evidence-grounded AI workflows, and connected hardware experiments.
          </p>

          {/* Primary Actions + Verified Profile Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onJump('archive')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#111419] hover:bg-[#C86432] text-[#F4F1EA] px-5 py-3 text-sm font-medium transition-colors shadow-lg shadow-[#111419]/10"
            >
              <span>Explore 13 Works</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onJump('fieldlog')}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#111419]/15 bg-[#F4F1EA]/85 backdrop-blur-md hover:bg-[#111419]/8 text-[#111419] px-5 py-3 text-sm font-medium transition-colors"
            >
              <span>Hackathons & Certificates</span>
            </button>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href="https://github.com/Shabbir-369"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#111419]/15 bg-[#F4F1EA]/85 backdrop-blur-md px-3 py-2.5 text-xs font-mono hover:border-[#C86432] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/shabbir-ezzy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#111419]/15 bg-[#F4F1EA]/85 backdrop-blur-md px-3 py-2.5 text-xs font-mono hover:border-[#C86432] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <a
                href="https://ezzyshabbir.xyz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Personal website"
                className="inline-flex items-center gap-1 rounded-xl border border-[#111419]/15 bg-[#F4F1EA]/85 backdrop-blur-md px-3 py-2.5 text-xs font-mono hover:border-[#C86432] transition-colors"
              >
                <span>ezzyshabbir.xyz</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#111419]/55">
            <span className="animate-scroll-cue inline-block h-5 w-[1px] bg-[#C86432]" />
            <span>Scroll to glide through the pavilion · Move pointer for optical parallax</span>
          </div>
        </div>

        {/* Right 5 columns left transparent for unobstructed 3D Optical Prism */}
        <div className="lg:col-span-5 h-56 lg:h-[420px] pointer-events-none flex items-end justify-end">
          <div className="pointer-events-auto rounded-2xl glass-panel-light px-4 py-2.5 text-right hidden sm:block">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#C86432]">
              Chamber 01 · Threshold
            </p>
            <p className="text-xs text-[#111419]/75 mt-0.5">
              B.Tech IT · {PROFILE.university}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
