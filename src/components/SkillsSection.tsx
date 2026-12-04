import { SKILL_GROUPS } from '../data/skills';
import { scrollRuntime } from '../hooks/useScrollState';

interface SkillsSectionProps {
  selectedSkillGroupId: string | null;
  onSelectSkillGroup: (groupId: string | null) => void;
}

export function SkillsSection({
  selectedSkillGroupId,
  onSelectSkillGroup,
}: SkillsSectionProps) {
  return (
    <section
      id="systems"
      className="relative min-h-[110vh] flex items-center px-5 sm:px-8 lg:px-14 py-24 text-[#F4F1EA]"
    >
      <div className="mx-auto w-full max-w-7xl grid lg:grid-cols-12 gap-10 items-center">
        {/* Left 7 columns: Interactive 4-Pillar Capabilities Matrix */}
        <div className="lg:col-span-7 pointer-events-auto space-y-6">
          <div className="rounded-3xl glass-panel-dark p-6 sm:p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C86432] mb-2">
              04 · Systems Matrix
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04] tracking-tight">
              Full-stack craft, retrieval pipelines, and embedded hardware.
            </h2>
            <p className="text-sm sm:text-base text-[#F4F1EA]/75 mt-3 leading-relaxed">
              Hover or select any capability cluster below—or click a tower directly in
              the 3D matrix—to synchronize focus across the four spatial discipline rigs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {SKILL_GROUPS.map((group) => {
              const active = selectedSkillGroupId === group.id;
              return (
                <article
                  key={group.id}
                  onMouseEnter={() => {
                    scrollRuntime.hoveredSkillGroupId = group.id;
                  }}
                  onMouseLeave={() => {
                    if (scrollRuntime.hoveredSkillGroupId === group.id) {
                      scrollRuntime.hoveredSkillGroupId = null;
                    }
                  }}
                  onClick={() => onSelectSkillGroup(active ? null : group.id)}
                  className={`cursor-pointer rounded-2xl glass-panel-dark p-5 transition-all duration-300 ${
                    active
                      ? 'ring-2 ring-[#C86432] border-[#C86432]/60 bg-[#1B212D]/90'
                      : 'hover:border-[#F4F1EA]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] tracking-widest text-[#F4F1EA]/60">
                      {group.code}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: group.accentHex }}
                    />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.7rem] leading-tight">
                    {group.title}
                  </h3>
                  <p className="text-xs text-[#F4F1EA]/65 mt-1 mb-4 leading-relaxed">
                    {group.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-[#F4F1EA]/8 border border-[#F4F1EA]/12 px-2.5 py-1 font-mono text-[11px] text-[#F4F1EA]/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right 5 columns left open for the 4 3D Systems Matrix Towers */}
        <div className="lg:col-span-5 h-64 lg:h-[460px] pointer-events-none flex items-end justify-end">
          <div className="pointer-events-auto rounded-2xl glass-panel-dark px-4 py-2.5 text-right hidden sm:block">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#C86432]">
              Interactive 3D Rig
            </p>
            <p className="text-xs text-[#F4F1EA]/75 mt-0.5">
              Frontend · Backend · AI · ESP32 Hardware
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
