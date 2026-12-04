import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollRuntime } from '../hooks/useScrollState';

interface CameraRigProps {
  reducedMotion: boolean;
}

export function CameraRig({ reducedMotion }: CameraRigProps) {
  const { camera, size } = useThree();

  // 11 evenly spaced knots corresponding to progress 0.0, 0.1, ..., 1.0
  // Evaluated via curve.getPoint(t) so every DOM chamber aligns directly with its 3D stage.
  const positionSpline = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0.4, 1.85, 7.2),     // 0.0: Threshold start
          new THREE.Vector3(0.4, 1.95, 2.0),     // 0.1: Threshold -> Manifesto bridge
          new THREE.Vector3(0.25, 2.05, -6.4),   // 0.2: Manifesto Monolith view
          new THREE.Vector3(-1.2, 2.15, -23.5),  // 0.3: Works gallery entry
          new THREE.Vector3(0.1, 2.1, -27.2),    // 0.4: Works panoramic arc
          new THREE.Vector3(1.4, 2.2, -33.2),    // 0.5: Works VoiceLens & SkillsForge
          new THREE.Vector3(-0.9, 3.6, -47.2),   // 0.6: Systems Matrix entry
          new THREE.Vector3(-1.2, 3.9, -49.2),   // 0.7: Systems Matrix vantage hold
          new THREE.Vector3(0.7, 2.05, -65.8),   // 0.8: Field Log Totem & Photos
          new THREE.Vector3(0.2, 2.2, -78.2),    // 0.9: Horizon approach
          new THREE.Vector3(0.0, 2.35, -83.8),   // 1.0: Horizon Beacon finale
        ],
        false,
        'catmullrom',
        0.5,
      ),
    [],
  );

  const lookAtSpline = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(1.8, 1.45, 0.0),     // 0.0
          new THREE.Vector3(0.0, 1.45, -7.2),    // 0.1
          new THREE.Vector3(-2.1, 1.45, -14.2),  // 0.2
          new THREE.Vector3(-0.8, 1.55, -32.2),  // 0.3
          new THREE.Vector3(0.0, 1.55, -34.2),   // 0.4
          new THREE.Vector3(1.1, 1.5, -40.2),    // 0.5
          new THREE.Vector3(2.0, 1.2, -56.4),    // 0.6
          new THREE.Vector3(2.1, 1.15, -56.4),   // 0.7
          new THREE.Vector3(-2.0, 1.55, -74.5),  // 0.8
          new THREE.Vector3(0.0, 1.85, -90.0),   // 0.9
          new THREE.Vector3(0.0, 1.9, -93.5),    // 1.0
        ],
        false,
        'catmullrom',
        0.5,
      ),
    [],
  );

  const smoothedProgress = useRef(0);
  const smoothedPointerX = useRef(0);
  const smoothedPointerY = useRef(0);
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const dampSpeed = reducedMotion ? 14 : 4.8;

    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      scrollRuntime.progress,
      dampSpeed,
      dt,
    );

    const pointerScale = reducedMotion ? 0 : 1;
    smoothedPointerX.current = THREE.MathUtils.damp(
      smoothedPointerX.current,
      scrollRuntime.pointerX * pointerScale,
      4,
      dt,
    );
    smoothedPointerY.current = THREE.MathUtils.damp(
      smoothedPointerY.current,
      scrollRuntime.pointerY * pointerScale,
      4,
      dt,
    );

    const t = THREE.MathUtils.clamp(smoothedProgress.current, 0, 1);
    positionSpline.getPoint(t, targetPos);
    lookAtSpline.getPoint(t, targetLook);

    // Responsive aspect compensation: pull camera gently back on narrow viewports
    const aspect = size.width / Math.max(1, size.height);
    if (aspect < 0.95) {
      const mobilePullback = (0.95 - aspect) * 4.2;
      targetPos.z += mobilePullback;
      targetPos.y += 0.35;
      targetPos.x *= 0.45;
      targetLook.x *= 0.45;
    }

    camera.position.set(
      targetPos.x + smoothedPointerX.current * 0.38,
      targetPos.y + smoothedPointerY.current * 0.22,
      targetPos.z,
    );

    camera.lookAt(
      targetLook.x + smoothedPointerX.current * 0.18,
      targetLook.y + smoothedPointerY.current * 0.1,
      targetLook.z,
    );

    if (camera instanceof THREE.PerspectiveCamera) {
      const desiredFov =
        aspect < 0.85 ? 50 : 42 + Math.min(3, Math.abs(scrollRuntime.velocity) * 0.2);
      camera.fov = THREE.MathUtils.damp(camera.fov, desiredFov, 4, dt);
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
