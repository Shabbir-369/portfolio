import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

interface PreloaderProps {
  ready: boolean;
}

export function Preloader({ ready }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const t1 = window.setTimeout(() => setFading(true), 240);
    const t2 = window.setTimeout(() => setVisible(false), 780);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [ready]);

  if (!visible) return null;

  return (
    <div
      aria-hidden={fading}
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#F4F1EA] text-[#111419] p-6 md:p-12 transition-all duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] uppercase text-[#111419]/60">
        <span>{PROFILE.name}</span>
        <span>22.7196° N · 75.8577° E</span>
      </div>

      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#C86432] mb-3">
          Calibrating spatial environment
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-tight">
          “{PROFILE.motto}”
        </h2>
      </div>

      <div className="space-y-2">
        <div className="h-[2px] w-full bg-[#111419]/10 overflow-hidden rounded-full">
          <div
            className={`h-full bg-[#C86432] transition-all duration-500 ease-out ${
              ready ? 'w-full' : 'w-2/3'
            }`}
          />
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-[#111419]/55">
          <span>{PROFILE.university} · B.Tech IT</span>
          <span>{ready ? 'READY' : 'MOUNTING WEBGL'}</span>
        </div>
      </div>
    </div>
  );
}
