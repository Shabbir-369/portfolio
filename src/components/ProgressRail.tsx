import { CHAMBERS, ChamberMeta } from '../data/chambers';

interface ProgressRailProps {
  activeChamber: ChamberMeta;
  progressPercent: number;
  onJump: (id: ChamberMeta['id']) => void;
}

export function ProgressRail({ activeChamber, progressPercent, onJump }: ProgressRailProps) {
  const isDark = activeChamber.theme === 'dark';

  return (
    <aside
      aria-label="Spatial scroll progress"
      className="fixed right-4 xl:right-7 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-end gap-3 pointer-events-none"
    >
      <div
        className={`pointer-events-auto flex flex-col items-end gap-2.5 rounded-2xl px-2.5 py-3.5 transition-colors duration-500 ${
          isDark ? 'glass-panel-dark text-[#F4F1EA]' : 'glass-panel-light text-[#111419]'
        }`}
      >
        <span className="font-mono text-[10px] tracking-widest opacity-65">
          {String(progressPercent).padStart(2, '0')}%
        </span>

        {/* Smooth track driven via CSS variable so zero react churn */}
        <div
          className={`relative w-[2px] h-28 rounded-full overflow-hidden ${
            isDark ? 'bg-[#F4F1EA]/15' : 'bg-[#111419]/15'
          }`}
        >
          <div
            className="absolute top-0 left-0 right-0 bg-[#C86432] origin-top"
            style={{
              height: '100%',
              transform: 'scaleY(var(--scroll-progress, 0))',
            }}
          />
        </div>

        <div className="flex flex-col gap-1.5 items-center pt-1">
          {CHAMBERS.map((chamber) => {
            const active = chamber.id === activeChamber.id;
            return (
              <button
                key={chamber.id}
                type="button"
                onClick={() => onJump(chamber.id)}
                title={`${chamber.index} · ${chamber.label}`}
                aria-label={`Jump to ${chamber.label}`}
                className="group relative flex items-center justify-center p-1 focus:outline-none"
              >
                <span
                  className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-mono opacity-0 group-hover:opacity-100 transition-opacity ${
                    isDark
                      ? 'bg-[#F4F1EA] text-[#111419]'
                      : 'bg-[#111419] text-[#F4F1EA]'
                  }`}
                >
                  {chamber.index} {chamber.label}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    active
                      ? 'h-2.5 w-2.5 bg-[#C86432] ring-2 ring-[#C86432]/30'
                      : isDark
                        ? 'h-1.5 w-1.5 bg-[#F4F1EA]/35 group-hover:bg-[#F4F1EA]/80'
                        : 'h-1.5 w-1.5 bg-[#111419]/30 group-hover:bg-[#111419]/80'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
