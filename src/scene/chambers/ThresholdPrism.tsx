import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { scrollRuntime } from '../../hooks/useScrollState';

interface ThresholdPrismProps {
  reducedMotion: boolean;
}

export function ThresholdPrism({ reducedMotion }: ThresholdPrismProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const motionScale = reducedMotion ? 0 : 1;

    if (groupRef.current) {
      const targetRotY = scrollRuntime.pointerX * 0.22 * motionScale + scrollRuntime.progress * 1.4;
      const targetRotX = scrollRuntime.pointerY * 0.12 * motionScale;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 4, dt);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 4, dt);
      const targetScale = hovered ? 1.04 : 1.0;
      const nextScale = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 6, dt);
      groupRef.current.scale.setScalar(nextScale);
    }

    if (coreRef.current && !reducedMotion) {
      const boost = hovered ? 1.8 : 1.0;
      coreRef.current.rotation.y += dt * 0.42 * boost;
      coreRef.current.rotation.x += dt * 0.21 * boost;
    }

    if (!reducedMotion) {
      if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.16;
      if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.12;
      if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.14;
    }
  });

  return (
    <group position={[2.25, 0.0, 0.0]}>
      {/* Stepped Architectural Travertine Plinth */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[1.65, 1.8, 0.36, 48]} />
        <meshStandardMaterial color="#DFD9CC" roughness={0.85} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.0, 0]}>
        <cylinderGeometry args={[1.25, 1.32, 0.12, 48]} />
        <meshStandardMaterial color="#EAE4D7" roughness={0.78} metalness={0.05} />
      </mesh>
      {/* Precision Copper Datum Collar */}
      <mesh position={[0, 0.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.27, 0.018, 16, 64]} />
        <meshStandardMaterial color="#C86432" roughness={0.28} metalness={0.85} />
      </mesh>

      {/* Elevated Kinetic Optical Assembly */}
      <group
        ref={groupRef}
        position={[0, 1.65, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.08} floatIntensity={reducedMotion ? 0 : 0.25}>
          {/* Refractive Architectural Glass Octahedron */}
          <mesh>
            <octahedronGeometry args={[0.92, 0]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transmission={0.88}
              opacity={1}
              transparent
              roughness={0.08}
              ior={1.48}
              thickness={1.4}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>

          {/* Burnished Copper Mechanical Core */}
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[0.36, 0]} />
            <meshStandardMaterial
              color="#C86432"
              metalness={0.88}
              roughness={0.22}
              emissive="#8F3C14"
              emissiveIntensity={hovered ? 0.45 : 0.18}
            />
          </mesh>

          {/* Architectural Ceramic Frame Bars */}
          <RoundedBox args={[0.08, 2.35, 0.08]} radius={0.02} position={[-1.42, -0.1, -0.3]}>
            <meshStandardMaterial color="#252A32" roughness={0.45} metalness={0.4} />
          </RoundedBox>
          <RoundedBox args={[0.08, 1.95, 0.08]} radius={0.02} position={[1.45, -0.25, 0.25]}>
            <meshStandardMaterial color="#D8D2C5" roughness={0.75} metalness={0.08} />
          </RoundedBox>
        </Float>

        {/* Three Orbital Principle Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI * 0.34, 0.42, 0]}>
          <torusGeometry args={[1.38, 0.016, 16, 84]} />
          <meshStandardMaterial color="#2B3038" metalness={0.7} roughness={0.32} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-Math.PI * 0.28, -0.5, 0.3]}>
          <torusGeometry args={[1.62, 0.012, 16, 84]} />
          <meshStandardMaterial color="#C86432" metalness={0.85} roughness={0.24} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[Math.PI * 0.48, 0.1, -0.45]}>
          <torusGeometry args={[1.18, 0.01, 16, 72]} />
          <meshStandardMaterial color="#2D5BFF" metalness={0.65} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}
