import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CORRIDOR_LENGTH } from "@/components/three/constants";
import type { DeviceTier } from "@/hooks/useDeviceTier";

const GLOBE_Z = -CORRIDOR_LENGTH - 2;
const RADIUS = 2.2;

function fibonacciPoints(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(radius));
  }
  return points;
}

export default function Globe({ tier, reducedMotion }: { tier: DeviceTier; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const dotsRef = useRef<THREE.InstancedMesh>(null);
  const orbitRef = useRef<THREE.Points>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const dotCount = tier === "low" ? 60 : tier === "medium" ? 110 : 160;
  const points = useMemo(() => fibonacciPoints(dotCount, RADIUS), [dotCount]);

  const linePositions = useMemo(() => {
    const arr: number[] = [];
    const linkCount = Math.min(points.length, tier === "low" ? 20 : 40);
    for (let i = 0; i < linkCount; i++) {
      const a = points[Math.floor(Math.random() * points.length)];
      const b = points[Math.floor(Math.random() * points.length)];
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS * 1.15);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const pts = curve.getPoints(12);
      for (let j = 0; j < pts.length - 1; j++) {
        arr.push(pts[j].x, pts[j].y, pts[j].z, pts[j + 1].x, pts[j + 1].y, pts[j + 1].z);
      }
    }
    return new Float32Array(arr);
  }, [points, tier]);

  const orbitPositions = useMemo(() => {
    const count = tier === "low" ? 60 : 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = RADIUS * (1.3 + Math.random() * 0.6);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [tier]);

  useFrame((state, delta) => {
    if (group.current && !reducedMotion) {
      group.current.rotation.y += delta * 0.08;
    }
    if (orbitRef.current && !reducedMotion) {
      orbitRef.current.rotation.y -= delta * 0.05;
      orbitRef.current.rotation.x += delta * 0.02;
    }
    if (dotsRef.current) {
      const t = state.clock.elapsedTime;
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const pulse = 1 + Math.sin(t * 1.5 + i * 0.3) * 0.3;
        dummy.position.copy(p);
        dummy.scale.setScalar(0.035 * pulse);
        dummy.updateMatrix();
        dotsRef.current.setMatrixAt(i, dummy.matrix);
      }
      dotsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0, GLOBE_Z]} ref={group}>
      <mesh>
        <icosahedronGeometry args={[RADIUS, 3]} />
        <meshBasicMaterial color="#00f5ff" wireframe transparent opacity={0.18} />
      </mesh>

      <instancedMesh ref={dotsRef} args={[undefined, undefined, points.length]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial color="#9ffcff" toneMapped={false} />
      </instancedMesh>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7c3aed" transparent opacity={0.35} blending={THREE.AdditiveBlending} toneMapped={false} />
      </lineSegments>

      <points ref={orbitRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbitPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#00f5ff"
          transparent
          opacity={0.7}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <pointLight color="#00f5ff" intensity={3} distance={5} />
    </group>
  );
}
