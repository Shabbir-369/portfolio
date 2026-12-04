import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HorizonBeaconProps {
  reducedMotion: boolean;
}

export function HorizonBeacon({ reducedMotion }: HorizonBeaconProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) outerRef.current.rotation.z += dt * 0.12;
    if (innerRef.current) innerRef.current.rotation.y -= dt * 0.2;
    if (coreRef.current) coreRef.current.rotation.x += dt * 0.16;
  });

  return (
    <group position={[0, 1.9, -93.5]}>
      {/* Architectural Aperture Portal Arch */}
      <mesh ref={outerRef}>
        <torusGeometry args={[2.55, 0.04, 20, 96]} />
        <meshStandardMaterial color="#252A32" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh ref={innerRef} rotation={[0.4, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.024, 16, 80]} />
        <meshStandardMaterial color="#C86432" roughness={0.24} metalness={0.86} />
      </mesh>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transmission={0.85}
          transparent
          roughness={0.08}
          ior={1.45}
          thickness={1.0}
          clearcoat={1}
        />
      </mesh>
    </group>
  );
}
