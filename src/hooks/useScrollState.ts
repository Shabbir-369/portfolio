import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { CHAMBERS, ChamberMeta } from '../data/chambers';

/**
 * Shared mutable store read directly inside Three.js useFrame without causing React re-renders.
 */
export const scrollRuntime = {
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  hoveredProjectId: null as string | null,
  hoveredSkillGroupId: null as string | null,
};

function computeChamberFromSections(): number {
  const viewportMid = window.scrollY + window.innerHeight * 0.42;
  let active = 0;
  for (let i = 0; i < CHAMBERS.length; i++) {
    const el = document.getElementById(CHAMBERS[i].id);
    if (el && viewportMid >= el.offsetTop) {
      active = i;
    }
  }
  return active;
}

/**
 * Maps real section DOM vertical anchors cleanly into continuous 0..1 spline progress,
 * so even when project filters expand/collapse height, each chamber aligns with its 3D stage.
 */
function computeSectionAlignedProgress(): number {
  const viewportMid = window.scrollY + window.innerHeight * 0.45;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

  if (window.scrollY <= 4) return 0;
  if (window.scrollY >= maxScroll - 4) return 1;

  for (let i = 0; i < CHAMBERS.length; i++) {
    const currentEl = document.getElementById(CHAMBERS[i].id);
    if (!currentEl) continue;

    const nextEl = i < CHAMBERS.length - 1 ? document.getElementById(CHAMBERS[i + 1].id) : null;
    const startY = i === 0 ? 0 : currentEl.offsetTop;
    const endY = nextEl ? nextEl.offsetTop : document.documentElement.scrollHeight - window.innerHeight * 0.6;

    if (viewportMid >= startY && viewportMid <= endY) {
      const localT = Math.min(1, Math.max(0, (viewportMid - startY) / Math.max(1, endY - startY)));
      const [rStart, rEnd] = CHAMBERS[i].range;
      return rStart + (rEnd - rStart) * localT;
    }
  }

  return Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

export function useScrollController(reducedMotion: boolean) {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeChamberIndex, setActiveChamberIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let lastScrollY = window.scrollY;
    let lastChamber = -1;
    let lastPercent = -1;

    const lenis = reducedMotion
      ? null
      : new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.4,
        });

    lenisRef.current = lenis;

    const syncMetrics = (velocityHint?: number) => {
      const aligned = computeSectionAlignedProgress();
      scrollRuntime.progress = aligned;
      scrollRuntime.velocity =
        velocityHint !== undefined ? velocityHint : (window.scrollY - lastScrollY) * 0.04;
      lastScrollY = window.scrollY;

      document.documentElement.style.setProperty('--scroll-progress', aligned.toFixed(4));

      const chamberIdx = computeChamberFromSections();
      if (chamberIdx !== lastChamber) {
        lastChamber = chamberIdx;
        setActiveChamberIndex(chamberIdx);
      }

      const pct = Math.round(aligned * 100);
      if (Math.abs(pct - lastPercent) >= 1) {
        lastPercent = pct;
        setProgressPercent(pct);
      }
    };

    if (lenis) {
      lenis.on('scroll', ({ velocity }: { velocity: number }) => {
        syncMetrics(velocity);
      });
    }

    const onNativeScroll = () => {
      if (!lenis) syncMetrics();
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      scrollRuntime.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollRuntime.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const loop = (time: number) => {
      if (lenis) {
        lenis.raf(time);
      }
      syncMetrics();
      rafId = requestAnimationFrame(loop);
    };
    syncMetrics(0);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('pointermove', onPointerMove);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToChamber = useCallback(
    (id: ChamberMeta['id']) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -20, duration: 1.25 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reducedMotion],
  );

  return {
    activeChamber: CHAMBERS[activeChamberIndex] ?? CHAMBERS[0],
    activeChamberIndex,
    progressPercent,
    scrollToChamber,
  };
}
