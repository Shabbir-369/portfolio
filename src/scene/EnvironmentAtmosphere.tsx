import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { scrollRuntime } from '../hooks/useScrollState';

const COLOR_DAY_ALABASTER = new THREE.Color('#F4F1EA');
const COLOR_WARM_CERAMIC = new THREE.Color('#ECE7DC');
const COLOR_OBSIDIAN = new THREE.Color('#111419');
const COLOR_SLATE = new THREE.Color('#161B22');
const COLOR_TRAVERTINE = new THREE.Color('#EFEAE0');

const WORKING_BG = new THREE.Color();

export function computeAtmosphereDarkness(p: number): number {
  if (p < 0.22) return 0;
  if (p < 0.32) return THREE.MathUtils.smoothstep(p, 0.22, 0.32);
  if (p < 0.7) return 1;
  if (p < 0.8) return 1 - THREE.MathUtils.smoothstep(p, 0.7, 0.8);
  return 0;
}

function sampleAtmosphereColor(p: number, target: THREE.Color): THREE.Color {
  if (p < 0.14) {
    return target.copy(COLOR_DAY_ALABASTER).lerp(COLOR_WARM_CERAMIC, p / 0.14);
  }
  if (p < 0.32) {
    const t = THREE.MathUtils.smoothstep(p, 0.2, 0.32);
    return target.copy(COLOR_WARM_CERAMIC).lerp(COLOR_OBSIDIAN, t);
  }
  if (p < 0.58) {
    const t = THREE.MathUtils.smoothstep(p, 0.32, 0.58);
    return target.copy(COLOR_OBSIDIAN).lerp(COLOR_SLATE, t * 0.85);
  }
  if (p < 0.8) {
    const t = THREE.MathUtils.smoothstep(p, 0.68, 0.8);
    return target.copy(COLOR_SLATE).lerp(COLOR_TRAVERTINE, t);
  }
  const t = THREE.MathUtils.smoothstep(p, 0.85, 1.0);
  return target.copy(COLOR_TRAVERTINE).lerp(COLOR_DAY_ALABASTER, t);
}

export function EnvironmentAtmosphere() {
  const { scene } = useThree();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const smoothedProgress = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      scrollRuntime.progress,
      5,
      dt,
    );
    const p = smoothedProgress.current;
    const darkness = computeAtmosphereDarkness(p);

    sampleAtmosphereColor(p, WORKING_BG);

    if (scene.background instanceof THREE.Color) {
      scene.background.copy(WORKING_BG);
    } else {
      scene.background = WORKING_BG.clone();
    }

    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(WORKING_BG);
      scene.fog.near = THREE.MathUtils.lerp(14, 11, darkness);
      scene.fog.far = THREE.MathUtils.lerp(42, 36, darkness);
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(2.1, 1.45, darkness);
      keyLightRef.current.position.set(
        8 + Math.sin(p * Math.PI * 2) * 4,
        12,
        10 - p * 96,
      );
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(0.85, 0.36, darkness);
    }

    if (fillLightRef.current) {
      fillLightRef.current.position.set(0, 4.5, 2 - p * 94);
      fillLightRef.current.intensity = THREE.MathUtils.lerp(4.0, 12.0, darkness);
    }
  });

  return (
    <>
      <color attach="background" args={['#F4F1EA']} />
      <fog attach="fog" args={['#F4F1EA', 14, 42]} />

      <ambientLight ref={ambientRef} intensity={0.85} color="#FFFBF5" />
      <directionalLight
        ref={keyLightRef}
        position={[8, 12, 10]}
        intensity={2.1}
        color="#FFF5E6"
      />
      <directionalLight position={[-10, 6, -15]} intensity={0.65} color="#D8E4FF" />
      <pointLight ref={fillLightRef} position={[0, 4.5, 2]} intensity={4} distance={28} decay={1.6} color="#E69A64" />

      {/* Lightweight procedural IBL studio lights for crisp glass & ceramic specular reflections */}
      <Environment resolution={128} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#FFF4E2"
            scale={[14, 4, 1]}
            position={[0, 6, -4]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#DCE6FF"
            scale={[10, 6, 1]}
            position={[-8, 3, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#C86432"
            scale={6}
            position={[8, 2, -2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
