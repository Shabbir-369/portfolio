import { Box, Sparkles } from 'lucide-react';
import { CHAMBERS, ChamberMeta } from '../data/chambers';
import { PROFILE } from '../data/profile';

interface NavigationHudProps {
  activeChamber: ChamberMeta;
  progressPercent: number;
  enable3D: boolean;
  onToggle3D: () => void;
  onJump: (id: ChamberMeta['id']) => void;
}

const QUICK_NAV: { id: ChamberMeta['id']; label: string }[] = [
  { id: 'threshold', label: 'Overview' },
  { id: 'manifesto', label: 'About' },
  { id: 'archive', label: 'Works' },
  { id: 'systems', label: 'Skills' },
  { id: 'fieldlog', label: 'Field Log' },
  { id: 'horizon', label: 'Connect' },
];

export function NavigationHud({
  activeChamber,
  progressPercent,
  enable3D,
  onToggle3D,
  onJump,
}: NavigationHudProps) {
  const isDark = activeChamber.theme === 'dark';

  return (
    <header className="fixed top-0 left-0 right-0 z-30 pointer-events-none px-4 sm:px-6 lg:px-10 pt-4">
      <div
        className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl px-4 py-2.5 sm:px-5 flex items-center justify-between gap-3 transition-colors duration-500 ${
          isDark
            ? 'glass-panel-dark text-[#F4F1EA]'
            : 'glass-panel-light text-[#111419]'
        }`}
      >
        {/* Brand Identity + Current Spatial Chamber */}
        <button
          type="button"
          onClick={() => onJump('threshold')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-medium transition-colors ${
              isDark
                ? 'border-[#F4F1EA]/20 bg-[#F4F1EA]/5 text-[#C86432]'
                : 'border-[#111419]/15 bg-[#111419] text-[#F4F1EA]'
            }`}
          >
            SE
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight flex items-center gap-2">
              <span>{PROFILE.name}</span>
              <span
                className={`hidden sm:inline font-mono text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded ${
                  isDark
                    ? 'bg-[#F4F1EA]/10 text-[#F4F1EA]/75'
                    : 'bg-[#111419]/7 text-[#111419]/65'
                }`}
              >
                {activeChamber.index} · {activeChamber.label}
              </span>
            </div>
            <p
              className={`text-[11px] font-mono hidden md:block ${
                isDark ? 'text-[#F4F1EA]/55' : 'text-[#111419]/55'
              }`}
            >
              Indore, India · {progressPercent}% depth
            </p>
          </div>
        </button>

        {/* Center Chamber Jump Links */}
        <nav aria-label="Portfolio sections" className="hidden lg:flex items-center gap-1">
          {QUICK_NAV.map((item) => {
            const isActive = activeChamber.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJump(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? isDark
                      ? 'bg-[#F4F1EA] text-[#111419]'
                      : 'bg-[#111419] text-[#F4F1EA]'
                    : isDark
                      ? 'text-[#F4F1EA]/70 hover:text-[#F4F1EA] hover:bg-[#F4F1EA]/10'
                      : 'text-[#111419]/70 hover:text-[#111419] hover:bg-[#111419]/8'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Mobile Chamber Select + 3D Mode Toggle */}
        <div className="flex items-center gap-2">
          <div className="lg:hidden">
            <label htmlFor="chamber-jump-select" className="sr-only">
              Jump to section
            </label>
            <select
              id="chamber-jump-select"
              value={activeChamber.id}
              onChange={(e) => onJump(e.target.value as ChamberMeta['id'])}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-mono border outline-none ${
                isDark
                  ? 'bg-[#1A1F28] text-[#F4F1EA] border-[#F4F1EA]/20'
                  : 'bg-[#F4F1EA] text-[#111419] border-[#111419]/15'
              }`}
            >
              {CHAMBERS.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.index} {ch.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onToggle3D}
            title={enable3D ? 'Switch to lightweight 2D mode' : 'Enable interactive 3D space'}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-mono border transition-colors ${
              isDark
                ? 'border-[#F4F1EA]/20 hover:bg-[#F4F1EA]/10 text-[#F4F1EA]/85'
                : 'border-[#111419]/15 hover:bg-[#111419]/8 text-[#111419]/85'
            }`}
          >
            {enable3D ? <Box className="w-3.5 h-3.5 text-[#C86432]" /> : <Sparkles className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{enable3D ? '3D Live' : 'Lite Mode'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
