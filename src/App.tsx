import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, ProjectItem } from './data/projects';
import { isWebGLSupported, useReducedMotion } from './hooks/useReducedMotion';
import { scrollRuntime, useScrollController } from './hooks/useScrollState';
import { PavilionCanvas } from './scene/PavilionCanvas';
import { Preloader } from './components/Preloader';
import { NavigationHud } from './components/NavigationHud';
import { ProgressRail } from './components/ProgressRail';
import { ThresholdSection } from './components/ThresholdSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { FieldLogSection } from './components/FieldLogSection';
import { HorizonFooter } from './components/HorizonFooter';
import { ProjectInspectorModal } from './components/ProjectInspectorModal';
import { LightboxAsset, MediaLightbox } from './components/MediaLightbox';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const reducedMotion = useReducedMotion();
  const [webglAvailable] = useState(() => isWebGLSupported());
  const [enable3D, setEnable3D] = useState(() => isWebGLSupported());
  const [sceneReady, setSceneReady] = useState(() => !isWebGLSupported());

  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const [selectedSkillGroupId, setSelectedSkillGroupId] = useState<string | null>(null);
  const [lightboxAsset, setLightboxAsset] = useState<LightboxAsset | null>(null);

  const { activeChamber, progressPercent, scrollToChamber } = useScrollController(reducedMotion);

  // Ensure preloader clears promptly if user enters in Lite Mode or WebGL takes a moment
  useEffect(() => {
    if (!enable3D) {
      setSceneReady(true);
      return;
    }
    const safetyTimer = window.setTimeout(() => {
      setSceneReady(true);
    }, 1800);
    return () => window.clearTimeout(safetyTimer);
  }, [enable3D]);

  // Subtle GSAP ScrollTrigger typography choreography
  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('section[id], footer[id]');
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.94 },
          {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 80%',
              end: 'bottom 20%',
            },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSelectProjectById = useCallback((projectId: string) => {
    document.body.style.cursor = 'auto';
    const match = PROJECTS.find((p) => p.id === projectId);
    if (match) setInspectedProject(match);
  }, []);

  const handleSelectSkillGroup = useCallback((groupId: string | null) => {
    setSelectedSkillGroupId(groupId);
    scrollRuntime.hoveredSkillGroupId = groupId;
  }, []);

  const handleSelectMediaFrom3D = useCallback((src: string, title: string) => {
    document.body.style.cursor = 'auto';
    setLightboxAsset({
      src,
      title,
      subtitle: 'Selected from 3D Field Log Gallery',
    });
  }, []);

  const handleToggle3D = useCallback(() => {
    document.body.style.cursor = 'auto';
    if (!webglAvailable) return;
    setEnable3D((prev) => !prev);
  }, [webglAvailable]);

  return (
    <div
      className="relative min-h-screen transition-colors duration-700"
      style={{
        backgroundColor: enable3D ? 'transparent' : activeChamber.bgHex,
      }}
    >
      <Preloader ready={sceneReady} />

      {/* Continuous Scroll-Driven 3D Spatial Pavilion */}
      <PavilionCanvas
        enable3D={enable3D}
        reducedMotion={reducedMotion}
        onSceneReady={() => setSceneReady(true)}
        onSelectProject={handleSelectProjectById}
        onSelectSkillGroup={(id) =>
          handleSelectSkillGroup(selectedSkillGroupId === id ? null : id)
        }
        onSelectMedia={handleSelectMediaFrom3D}
      />

      {/* Persistent HUD & Spatial Waypoints */}
      <NavigationHud
        activeChamber={activeChamber}
        progressPercent={progressPercent}
        enable3D={enable3D}
        onToggle3D={handleToggle3D}
        onJump={scrollToChamber}
      />

      <ProgressRail
        activeChamber={activeChamber}
        progressPercent={progressPercent}
        onJump={scrollToChamber}
      />

      {/* Synchronized Editorial Storyline Overlay */}
      <main className="relative z-10 pointer-events-none">
        <ThresholdSection onJump={scrollToChamber} />
        <ManifestoSection />
        <ProjectsSection onSelectProject={setInspectedProject} />
        <SkillsSection
          selectedSkillGroupId={selectedSkillGroupId}
          onSelectSkillGroup={handleSelectSkillGroup}
        />
        <FieldLogSection onOpenLightbox={setLightboxAsset} />
        <HorizonFooter onJump={scrollToChamber} />
      </main>

      {/* Modals & Lightbox */}
      <ProjectInspectorModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      <MediaLightbox
        asset={lightboxAsset}
        onClose={() => setLightboxAsset(null)}
      />
    </div>
  );
}

export default App;
