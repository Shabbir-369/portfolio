import { Suspense, useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface FieldLogGalleryProps {
  onSelectMedia: (mediaSrc: string, title: string) => void;
  reducedMotion: boolean;
}

interface ArchivalFrameSpec {
  src: string;
  title: string;
  position: [number, number, number];
  rotationY: number;
}

const ARCHIVAL_FRAMES: ArchivalFrameSpec[] = [
  {
    src: '/media/events/codesprint-award.webp',
    title: 'CodeSprint ’26 Award Presentation — SAGE University, Indore',
    position: [-3.4, 1.65, -73.8],
    rotationY: 0.28,
  },
  {
    src: '/media/events/mlh-group.webp',
    title: 'Hacktoberfest Hack Day — PyData Indore × MLH',
    position: [-1.2, 2.05, -75.6],
    rotationY: 0.1,
  },
  {
    src: '/media/events/figma-makeathon-group.webp',
    title: 'Figma Makeathon Group',
    position: [-4.0, 1.4, -77.1],
    rotationY: 0.38,
  },
];

function ArchivalPhotoFrame({
  spec,
  onSelectMedia,
  reducedMotion,
}: {
  spec: ArchivalFrameSpec;
  onSelectMedia: (src: string, title: string) => void;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useTexture(spec.src);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!ref.current) return;
    const sway = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 0.9 + spec.position[0]) * 0.035;
    ref.current.position.y = THREE.MathUtils.damp(
      ref.current.position.y,
      spec.position[1] + sway + (hovered ? 0.12 : 0),
      6,
      dt,
    );
    const scale = THREE.MathUtils.damp(ref.current.scale.x, hovered ? 1.06 : 1.0, 7, dt);
    ref.current.scale.setScalar(scale);
  });

  return (
    <group
      ref={ref}
      position={spec.position}
      rotation={[0, spec.rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelectMedia(spec.src, spec.title);
      }}
    >
      <RoundedBox args={[1.95, 1.32, 0.07]} radius={0.025}>
        <meshStandardMaterial color="#E5DFD2" roughness={0.7} metalness={0.06} />
      </RoundedBox>
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[1.76, 1.14]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function FieldLogGallery({ onSelectMedia, reducedMotion }: FieldLogGalleryProps) {
  const totemRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (totemRef.current && !reducedMotion) {
      totemRef.current.rotation.y += Math.min(delta, 0.05) * 0.35;
    }
  });

  return (
    <group>
      {/* CodeSprint '26 1st-Place Award Totem Pedestal */}
      <group position={[-1.95, 0, -72.8]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.55, 0.65, 1.25, 32]} />
          <meshStandardMaterial color="#DFD8C8" roughness={0.8} metalness={0.05} />
        </mesh>
        <mesh ref={totemRef} position={[0, 1.32, 0]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#D99B26"
            metalness={0.9}
            roughness={0.18}
            emissive="#8B5A0B"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh position={[0, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.56, 0.015, 12, 48]} />
          <meshStandardMaterial color="#C86432" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      <Suspense fallback={null}>
        {ARCHIVAL_FRAMES.map((frame) => (
          <ArchivalPhotoFrame
            key={frame.src}
            spec={frame}
            onSelectMedia={onSelectMedia}
            reducedMotion={reducedMotion}
          />
        ))}
      </Suspense>
    </group>
  );
}
