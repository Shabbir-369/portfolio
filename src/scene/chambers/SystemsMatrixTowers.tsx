import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { scrollRuntime } from '../../hooks/useScrollState';

interface SystemsMatrixTowersProps {
  onSelectSkillGroup: (groupId: string) => void;
  reducedMotion: boolean;
}

export function SystemsMatrixTowers({
  onSelectSkillGroup,
  reducedMotion,
}: SystemsMatrixTowersProps) {
  const [hoveredTower, setHoveredTower] = useState<string | null>(null);

  const frontendRef = useRef<THREE.Group>(null);
  const backendRef = useRef<THREE.Group>(null);
  const aiRef = useRef<THREE.Group>(null);
  const toolsRef = useRef<THREE.Group>(null);

  const animateTower = (
    ref: React.RefObject<THREE.Group | null>,
    id: string,
    baseY: number,
    dt: number,
    spinSpeed: number,
  ) => {
    if (!ref.current) return;
    const isActive = hoveredTower === id || scrollRuntime.hoveredSkillGroupId === id;
    const targetY = baseY + (isActive ? 0.35 : 0);
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, targetY, 6, dt);
    if (!reducedMotion) {
      ref.current.rotation.y += dt * spinSpeed * (isActive ? 2.1 : 1);
    }
  };

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    animateTower(frontendRef, 'frontend', 0.4, dt, 0.14);
    animateTower(backendRef, 'backend', 0.4, dt, -0.1);
    animateTower(aiRef, 'ai', 0.55, dt, 0.18);
    animateTower(toolsRef, 'tools', 0.4, dt, 0.08);
  });

  const makeHandlers = (id: string) => ({
    onPointerOver: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      setHoveredTower(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      setHoveredTower(null);
      document.body.style.cursor = 'auto';
    },
    onClick: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onSelectSkillGroup(id);
    },
  });

  return (
    <group position={[2.1, -0.2, -56.4]}>
      {/* Main Architectural Plinth Deck */}
      <RoundedBox args={[5.4, 0.28, 5.4]} radius={0.05} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1A1F28" roughness={0.55} metalness={0.45} />
      </RoundedBox>

      {/* Copper Crosshair Signal Traces Connecting the 4 Discipline Quadrants */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[4.8, 0.015, 0.04]} />
        <meshStandardMaterial color="#C86432" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[0.04, 0.015, 4.8]} />
        <meshStandardMaterial color="#2D5BFF" metalness={0.75} roughness={0.28} />
      </mesh>

      {/* SYS-01: Frontend & Experience (Layered Glass & Copper Panes) */}
      <group ref={frontendRef} position={[-1.3, 0.4, 1.3]} {...makeHandlers('frontend')}>
        {[0, 0.28, 0.56, 0.84].map((y, idx) => (
          <RoundedBox
            key={idx}
            args={[1.35 - idx * 0.12, 0.1, 1.15 - idx * 0.1]}
            radius={0.025}
            position={[idx * 0.06, y, -idx * 0.05]}
          >
            {idx % 2 === 0 ? (
              <meshStandardMaterial color="#C86432" roughness={0.28} metalness={0.78} />
            ) : (
              <meshPhysicalMaterial
                color="#FFFFFF"
                transmission={0.78}
                transparent
                roughness={0.1}
                ior={1.45}
                thickness={0.4}
              />
            )}
          </RoundedBox>
        ))}
      </group>

      {/* SYS-02: Backend & Data (Stepped Precision Cylindrical Data Cores) */}
      <group ref={backendRef} position={[1.3, 0.4, 1.3]} {...makeHandlers('backend')}>
        {[0.18, 0.58, 0.98, 1.36].map((y, idx) => (
          <group key={idx} position={[0, y, 0]}>
            <mesh>
              <cylinderGeometry args={[0.56 - idx * 0.05, 0.58 - idx * 0.05, 0.24, 32]} />
              <meshStandardMaterial color="#252C38" roughness={0.38} metalness={0.62} />
            </mesh>
            <mesh position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.55 - idx * 0.05, 0.016, 12, 48]} />
              <meshStandardMaterial
                color="#2D5BFF"
                emissive="#2D5BFF"
                emissiveIntensity={0.65}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* SYS-03: AI & Intelligent Systems (Vector Nodes & Amber Prism Lattice) */}
      <group ref={aiRef} position={[-1.3, 0.55, -1.3]} {...makeHandlers('ai')}>
        <mesh position={[0, 0.72, 0]}>
          <octahedronGeometry args={[0.58, 0]} />
          <meshStandardMaterial
            color="#D99B26"
            metalness={0.82}
            roughness={0.22}
            emissive="#8D5A0B"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <octahedronGeometry args={[0.92, 0]} />
          <meshStandardMaterial color="#E5C17B" wireframe transparent opacity={0.38} />
        </mesh>
      </group>

      {/* SYS-04: Tools & Experiments (ESP32 / Hardware Carrier Board Block) */}
      <group ref={toolsRef} position={[1.3, 0.4, -1.3]} {...makeHandlers('tools')}>
        <RoundedBox args={[1.4, 0.14, 1.1]} radius={0.02} position={[0, 0.25, 0]}>
          <meshStandardMaterial color="#1B4332" roughness={0.5} metalness={0.35} />
        </RoundedBox>
        {/* Metallic RF Shield Can */}
        <RoundedBox args={[0.55, 0.18, 0.52]} radius={0.015} position={[-0.22, 0.41, 0]}>
          <meshStandardMaterial color="#B8C0CC" roughness={0.25} metalness={0.9} />
        </RoundedBox>
        {/* Brass Header Pins */}
        {[-0.45, -0.22, 0.0, 0.22, 0.45].map((x, idx) => (
          <mesh key={idx} position={[x, 0.38, 0.42]}>
            <cylinderGeometry args={[0.022, 0.022, 0.22, 10]} />
            <meshStandardMaterial color="#D99B26" metalness={0.9} roughness={0.22} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
