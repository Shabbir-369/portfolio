import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { scrollRuntime } from '../../hooks/useScrollState';

interface ManifestoMonolithProps {
  reducedMotion: boolean;
}

export function ManifestoMonolith({ reducedMotion }: ManifestoMonolithProps) {
  const slab1Ref = useRef<THREE.Group>(null);
  const slab2Ref = useRef<THREE.Group>(null);
  const slab3Ref = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);
  const smoothedLocal = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const localTarget = THREE.MathUtils.clamp((scrollRuntime.progress - 0.1) / 0.18, 0, 1);
    smoothedLocal.current = THREE.MathUtils.damp(smoothedLocal.current, localTarget, 5, dt);
    const s = smoothedLocal.current;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y =
        0.35 + s * 0.35 + (reducedMotion ? 0 : scrollRuntime.pointerX * 0.1);
    }

    // Exploded stepped ceramic slabs representing the 3 principles
    if (slab1Ref.current) {
      slab1Ref.current.position.y = 0.65 + s * 0.05;
      slab1Ref.current.position.x = -s * 0.32;
      slab1Ref.current.rotation.y = s * 0.18;
    }
    if (slab2Ref.current) {
      slab2Ref.current.position.y = 1.38 + s * 0.25 + Math.sin(t * 0.9) * 0.025;
      slab2Ref.current.position.x = s * 0.26;
      slab2Ref.current.rotation.y = -s * 0.22;
    }
    if (slab3Ref.current) {
      slab3Ref.current.position.y = 2.12 + s * 0.48 + Math.cos(t * 0.9) * 0.025;
      slab3Ref.current.position.x = -s * 0.18;
      slab3Ref.current.rotation.y = s * 0.12;
    }
  });

  return (
    <group position={[-2.2, 0, -14.2]}>
      {/* Ground Datum Base */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[3.1, 0.3, 3.1]} />
        <meshStandardMaterial color="#DFD9CC" roughness={0.85} metalness={0.04} />
      </mesh>

      <group ref={groupRef}>
        {/* Vertical Copper Calibration Rod running through the monoliths */}
        <mesh position={[0, 1.45, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 3.1, 20]} />
          <meshStandardMaterial color="#C86432" metalness={0.88} roughness={0.22} />
        </mesh>

        {/* Slab 01: Ask better questions */}
        <group ref={slab1Ref} position={[0, 0.65, 0]}>
          <RoundedBox args={[2.1, 0.44, 1.45]} radius={0.04}>
            <meshStandardMaterial color="#E9E4D8" roughness={0.78} metalness={0.06} />
          </RoundedBox>
          <mesh position={[0.92, 0, 0]}>
            <boxGeometry args={[0.3, 0.46, 1.47]} />
            <meshStandardMaterial color="#252930" roughness={0.45} metalness={0.35} />
          </mesh>
        </group>

        {/* Slab 02: Learn by making */}
        <group ref={slab2Ref} position={[0, 1.38, 0]}>
          <RoundedBox args={[1.95, 0.42, 1.35]} radius={0.04}>
            <meshStandardMaterial color="#DED8CA" roughness={0.75} metalness={0.06} />
          </RoundedBox>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[1.97, 0.03, 1.37]} />
            <meshStandardMaterial color="#C86432" roughness={0.26} metalness={0.85} />
          </mesh>
        </group>

        {/* Slab 03: Make it useful (Glass & Ceramic Cap) */}
        <group ref={slab3Ref} position={[0, 2.12, 0]}>
          <RoundedBox args={[1.75, 0.38, 1.25]} radius={0.04}>
            <meshPhysicalMaterial
              color="#FFFFFF"
              transmission={0.72}
              transparent
              roughness={0.12}
              ior={1.45}
              thickness={0.8}
              clearcoat={1}
            />
          </RoundedBox>
          <mesh position={[-0.65, 0.24, 0.35]}>
            <boxGeometry args={[0.26, 0.14, 0.26]} />
            <meshStandardMaterial color="#2E7D5B" roughness={0.4} metalness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
