import { Suspense, useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { scrollRuntime } from '../../hooks/useScrollState';

interface ProjectGalleryArcProps {
  onSelectProject: (projectId: string) => void;
  reducedMotion: boolean;
}

interface ScreenshotPlateSpec {
  id: string;
  screenshotUrl: string;
  accentHex: string;
  position: [number, number, number];
  rotationY: number;
}

const SCREENSHOT_PLATES: ScreenshotPlateSpec[] = [
  {
    id: 'claimatlas',
    screenshotUrl: '/media/projects/claimatlas.png',
    accentHex: '#8C9EFF',
    position: [-4.1, 1.55, -31.2],
    rotationY: 0.32,
  },
  {
    id: 'agrisense',
    screenshotUrl: '/media/projects/agrisense.png',
    accentHex: '#3FD07A',
    position: [-1.45, 1.72, -33.6],
    rotationY: 0.14,
  },
  {
    id: 'dsa-journey-tracker',
    screenshotUrl: '/media/projects/dsa-tracker.png',
    accentHex: '#3EC6E0',
    position: [1.45, 1.68, -35.8],
    rotationY: -0.14,
  },
  {
    id: 'voicelens',
    screenshotUrl: '/media/projects/voicelens-screenshot.webp',
    accentHex: '#A78BFA',
    position: [4.15, 1.55, -38.4],
    rotationY: -0.32,
  },
];

function ScreenshotGlassPlate({
  spec,
  onSelectProject,
  reducedMotion,
}: {
  spec: ScreenshotPlateSpec;
  onSelectProject: (id: string) => void;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [localHovered, setLocalHovered] = useState(false);
  const texture = useTexture(spec.screenshotUrl);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const activeHover = localHovered || scrollRuntime.hoveredProjectId === spec.id;
    if (!groupRef.current) return;

    const floatY = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 1.1 + spec.position[0]) * 0.05;
    const targetY = spec.position[1] + floatY + (activeHover ? 0.18 : 0);
    const targetScale = activeHover ? 1.07 : 1.0;

    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 6, dt);
    const s = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 7, dt);
    groupRef.current.scale.setScalar(s);
  });

  const isHighlighted = localHovered || scrollRuntime.hoveredProjectId === spec.id;

  return (
    <group
      ref={groupRef}
      position={spec.position}
      rotation={[0, spec.rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setLocalHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setLocalHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelectProject(spec.id);
      }}
    >
      {/* Anodized Obsidian Hardware Bezel */}
      <RoundedBox args={[2.56, 1.56, 0.08]} radius={0.035}>
        <meshStandardMaterial color="#181C23" roughness={0.42} metalness={0.62} />
      </RoundedBox>

      {/* Genuine Project Screenshot Screen */}
      <mesh position={[0, 0, 0.044]}>
        <planeGeometry args={[2.38, 1.38]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* Architectural Specular Glass Rim Overlay */}
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[2.44, 1.44]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={isHighlighted ? 0.12 : 0.06}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      {/* Accent Edge Indicator Bar at Bottom */}
      <mesh position={[0, -0.84, 0.02]}>
        <boxGeometry args={[1.1, 0.025, 0.04]} />
        <meshStandardMaterial
          color={spec.accentHex}
          emissive={spec.accentHex}
          emissiveIntensity={isHighlighted ? 1.8 : 0.75}
        />
      </mesh>

      {/* Support Pedestal Stem */}
      <mesh position={[0, -1.45, -0.02]}>
        <cylinderGeometry args={[0.03, 0.04, 1.25, 16]} />
        <meshStandardMaterial color="#2D333E" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}

/**
 * Honest architectural 3D representation for SkillsForge (1st Place CodeSprint '26)
 * without fabricating an unverified screenshot: a tactile 4x4 operator skill matrix rig.
 */
function SkillsForgeMatrixRig({
  onSelectProject,
  reducedMotion,
}: {
  onSelectProject: (id: string) => void;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [localHovered, setLocalHovered] = useState(false);

  const cellHeights = [
    0.18, 0.36, 0.54, 0.28,
    0.42, 0.64, 0.32, 0.58,
    0.26, 0.52, 0.72, 0.44,
    0.48, 0.34, 0.6, 0.76,
  ];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const activeHover = localHovered || scrollRuntime.hoveredProjectId === 'skillsforge';
    if (!groupRef.current) return;

    const targetY =
      1.32 +
      (reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.15) * 0.04) +
      (activeHover ? 0.16 : 0);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 6, dt);
    const s = THREE.MathUtils.damp(groupRef.current.scale.x, activeHover ? 1.07 : 1.0, 7, dt);
    groupRef.current.scale.setScalar(s);
  });

  const isHighlighted = localHovered || scrollRuntime.hoveredProjectId === 'skillsforge';

  return (
    <group
      ref={groupRef}
      position={[0.0, 1.32, -41.4]}
      rotation={[0.18, 0.12, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setLocalHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setLocalHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelectProject('skillsforge');
      }}
    >
      {/* Matrix Base Frame */}
      <RoundedBox args={[2.1, 0.12, 1.65]} radius={0.03}>
        <meshStandardMaterial color="#1D222B" roughness={0.4} metalness={0.65} />
      </RoundedBox>

      {/* 4x4 Skill Certification Matrix Columns */}
      {cellHeights.map((h, idx) => {
        const row = Math.floor(idx / 4);
        const col = idx % 4;
        const x = (col - 1.5) * 0.42;
        const z = (row - 1.5) * 0.32;
        const isHighTier = h > 0.55;
        return (
          <mesh key={idx} position={[x, h / 2 + 0.06, z]}>
            <boxGeometry args={[0.26, h, 0.2]} />
            <meshStandardMaterial
              color={isHighTier ? '#D99B26' : '#3C4657'}
              metalness={isHighTier ? 0.8 : 0.45}
              roughness={isHighTier ? 0.25 : 0.5}
              emissive={isHighTier ? '#D99B26' : '#000000'}
              emissiveIntensity={isHighlighted && isHighTier ? 0.5 : 0.12}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function ProjectGalleryArc({ onSelectProject, reducedMotion }: ProjectGalleryArcProps) {
  return (
    <group>
      <Suspense fallback={null}>
        {SCREENSHOT_PLATES.map((spec) => (
          <ScreenshotGlassPlate
            key={spec.id}
            spec={spec}
            onSelectProject={onSelectProject}
            reducedMotion={reducedMotion}
          />
        ))}
      </Suspense>

      <SkillsForgeMatrixRig
        onSelectProject={onSelectProject}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
