import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollRuntime } from '../hooks/useScrollState';
import { computeAtmosphereDarkness } from './EnvironmentAtmosphere';

const FLOOR_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FLOOR_FRAGMENT_SHADER = /* glsl */ `
  uniform float uDarkness;
  uniform float uProgress;
  varying vec3 vWorldPos;

  float gridFactor(vec2 coord, float stepSize, float lineWidth) {
    vec2 p = coord / stepSize;
    vec2 grid = abs(fract(p - 0.5) - 0.5) / fwidth(p);
    float line = min(grid.x, grid.y);
    return 1.0 - min(line / lineWidth, 1.0);
  }

  void main() {
    vec2 xz = vWorldPos.xz;

    float minorGrid = gridFactor(xz, 2.0, 1.15);
    float majorGrid = gridFactor(xz, 8.0, 1.6);

    vec3 lightBase = vec3(0.925, 0.905, 0.865);
    vec3 darkBase  = vec3(0.068, 0.078, 0.098);
    vec3 baseCol   = mix(lightBase, darkBase, uDarkness);

    vec3 lightLine = vec3(0.76, 0.72, 0.65);
    vec3 darkLine  = vec3(0.22, 0.26, 0.34);
    vec3 lineCol   = mix(lightLine, darkLine, uDarkness);

    vec3 copperAccent = vec3(0.784, 0.392, 0.196);

    // Subtle concentric chamber datum rings at key Z stations
    float stations[6];
    stations[0] = 0.0;
    stations[1] = -14.0;
    stations[2] = -34.0;
    stations[3] = -56.0;
    stations[4] = -74.0;
    stations[5] = -92.0;

    float ringGlow = 0.0;
    for (int i = 0; i < 6; i++) {
      float d = length(vec2(xz.x * 0.75, xz.y - stations[i]));
      float ring = smoothstep(0.06, 0.0, abs(d - 5.2));
      ringGlow = max(ringGlow, ring);
    }

    // Distance radial fade
    float radialDist = length(vec2(xz.x, xz.y + uProgress * 92.0));
    float fade = 1.0 - smoothstep(14.0, 42.0, radialDist);

    vec3 col = mix(baseCol, lineCol, minorGrid * 0.25 * fade);
    col = mix(col, lineCol, majorGrid * 0.45 * fade);
    col = mix(col, copperAccent, ringGlow * 0.42 * fade);

    gl_FragColor = vec4(col, fade * 0.92);
  }
`;

const PYLON_Z_POSITIONS = [
  4, -4, -10, -18, -26, -32, -38, -44, -52, -60, -68, -76, -84, -92, -98,
];

export function ArchitecturalFloor() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pylonsRef = useRef<THREE.InstancedMesh>(null);
  const smoothedProgress = useRef(0);

  const uniforms = useMemo(
    () => ({
      uDarkness: { value: 0 },
      uProgress: { value: 0 },
    }),
    [],
  );

  useEffect(() => {
    const mesh = pylonsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (const z of PYLON_Z_POSITIONS) {
      for (const side of [-1, 1]) {
        const x = side * 9.5;
        dummy.position.set(x, 2.2, z);
        dummy.scale.set(1, 1 + ((idx % 3) * 0.18), 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      scrollRuntime.progress,
      5,
      dt,
    );
    if (materialRef.current) {
      materialRef.current.uniforms.uProgress.value = smoothedProgress.current;
      materialRef.current.uniforms.uDarkness.value = computeAtmosphereDarkness(
        smoothedProgress.current,
      );
    }
  });

  return (
    <group>
      {/* Continuous GLSL architectural drafting floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, -46]}>
        <planeGeometry args={[80, 140, 1, 1]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={FLOOR_VERTEX_SHADER}
          fragmentShader={FLOOR_FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      {/* Instanced corridor perimeter datum pylons (1 draw call for all 30 pylons) */}
      <instancedMesh
        ref={pylonsRef}
        args={[undefined, undefined, PYLON_Z_POSITIONS.length * 2]}
      >
        <boxGeometry args={[0.1, 4.4, 0.1]} />
        <meshStandardMaterial
          color="#7E776B"
          metalness={0.45}
          roughness={0.45}
          transparent
          opacity={0.35}
        />
      </instancedMesh>
    </group>
  );
}
