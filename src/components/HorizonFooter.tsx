import { ArrowUp, ArrowUpRight, Github, Globe, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ChamberMeta } from '../data/chambers';

interface HorizonFooterProps {
  onJump: (id: ChamberMeta['id']) => void;
}

export function HorizonFooter({ onJump }: HorizonFooterProps) {
  return (
    <footer
      id="horizon"
      className="relative min-h-[82vh] flex flex-col justify-end px-5 sm:px-8 lg:px-14 pt-36 pb-16 text-[#111419]"
    >
      <div className="mx-auto w-full max-w-7xl pointer-events-auto">
        <div className="rounded-3xl glass-panel-light p-7 sm:p-10 lg:p-12 shadow-xl shadow-[#111419]/5">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C86432]">
                06 · Horizon & Connect
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl leading-[1.02] tracking-tight">
                {PROFILE.closingLine}
              </h2>
              <p className="text-sm sm:text-base text-[#111419]/75 max-w-xl leading-relaxed">
                {PROFILE.name} · {PROFILE.degree} at {PROFILE.university} ({PROFILE.expectedGraduation}) · {PROFILE.location}.
              </p>
              <p className="font-mono text-xs text-[#111419]/55">
                {PROFILE.emailNote}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              {PROFILE.links.map((link) => {
                const Icon =
                  link.id === 'github'
                    ? Github
                    : link.id === 'linkedin'
                      ? Linkedin
                      : Globe;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-[#111419]/12 bg-[#F4F1EA]/80 hover:bg-[#111419] hover:text-[#F4F1EA] px-5 py-3.5 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#C86432]" />
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider opacity-60">
                          {link.label}
                        </p>
                        <p className="text-sm font-medium">{link.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#111419]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#111419]/60">
            <span>
              © {new Date().getFullYear()} {PROFILE.name} · Built with React, Three.js & R3F
            </span>
            <button
              type="button"
              onClick={() => onJump('threshold')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#111419]/15 px-3.5 py-1.5 hover:bg-[#111419] hover:text-[#F4F1EA] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Return to Threshold</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
