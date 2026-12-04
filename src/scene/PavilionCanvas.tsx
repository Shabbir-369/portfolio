import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { EnvironmentAtmosphere } from './EnvironmentAtmosphere';
import { ArchitecturalFloor } from './ArchitecturalFloor';
import { CameraRig } from './CameraRig';
import { ThresholdPrism } from './chambers/ThresholdPrism';
import { ManifestoMonolith } from './chambers/ManifestoMonolith';
import { ProjectGalleryArc } from './chambers/ProjectGalleryArc';
import { SystemsMatrixTowers } from './chambers/SystemsMatrixTowers';
import { FieldLogGallery } from './chambers/FieldLogGallery';
import { HorizonBeacon } from './chambers/HorizonBeacon';
import { SceneErrorBoundary } from './SceneErrorBoundary';

interface PavilionCanvasProps {
  enable3D: boolean;
  reducedMotion: boolean;
  onSceneReady: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectSkillGroup: (groupId: string) => void;
  onSelectMedia: (src: string, title: string) => void;
}

function LightweightBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 24%, rgba(200, 100, 50, 0.14), transparent 46%), radial-gradient(circle at 20% 78%, rgba(45, 91, 255, 0.08), transparent 45%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
    </div>
  );
}

export function PavilionCanvas({
  enable3D,
  reducedMotion,
  onSceneReady,
  onSelectProject,
  onSelectSkillGroup,
  onSelectMedia,
}: PavilionCanvasProps) {
  if (!enable3D) {
    return <LightweightBackdrop />;
  }

  return (
    <SceneErrorBoundary fallback={<LightweightBackdrop />}>
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0.4, 1.85, 7.2], fov: 42, near: 0.1, far: 140 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onCreated={() => {
            onSceneReady();
          }}
        >
          <EnvironmentAtmosphere />
          <CameraRig reducedMotion={reducedMotion} />
          <ArchitecturalFloor />

          <ThresholdPrism reducedMotion={reducedMotion} />
          <ManifestoMonolith reducedMotion={reducedMotion} />
          <ProjectGalleryArc
            onSelectProject={onSelectProject}
            reducedMotion={reducedMotion}
          />
          <SystemsMatrixTowers
            onSelectSkillGroup={onSelectSkillGroup}
            reducedMotion={reducedMotion}
          />
          <FieldLogGallery
            onSelectMedia={onSelectMedia}
            reducedMotion={reducedMotion}
          />
          <HorizonBeacon reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
