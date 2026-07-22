import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CORRIDOR_LENGTH } from "@/components/three/constants";
import type { DeviceTier } from "@/hooks/useDeviceTier";

type Shape = "cube" | "octahedron" | "ring" | "hex" | "chip" | "panel";

interface ObjectDef {
  shape: Shape;
  position: [number, number, number];
  rotationSpeed: [number, number, number];
  bobSpeed: number;
  bobAmount: number;
  scale: number;
  color: string;
  wireframe: boolean;
}

const COLORS = ["#00f5ff", "#7c3aed", "#66f7ff", "#a78bfa"];

function buildObjects(count: number): ObjectDef[] {
  const shapes: Shape[] = ["cube", "octahedron", "ring", "hex", "chip", "panel"];
  const defs: ObjectDef[] = [];
  for (let i = 0; i < count; i++) {
    const frac = i / count;
    const nearHero = frac < 0.22;
    const x = nearHero ? 2.5 + Math.random() * 7 : (Math.random() - 0.5) * 12;
    defs.push({
      shape: shapes[i % shapes.length],
      position: [
        x,
        (Math.random() - 0.5) * 6,
        -(0.12 + frac * 0.88) * CORRIDOR_LENGTH - Math.random() * 2,
      ],
      rotationSpeed: [
        (Math.random() - 0.5) * 0.4,
        (Math.random() - 0.5) * 0.4,
        (Math.random() - 0.5) * 0.4,
      ],
      bobSpeed: 0.2 + Math.random() * 0.4,
      bobAmount: 0.2 + Math.random() * 0.3,
      scale: 0.25 + Math.random() * 0.35,
      color: COLORS[i % COLORS.length],
      wireframe: Math.random() > 0.4,
    });
  }
  return defs;
}

function FloatingObject({ def }: { def: ObjectDef }) {
  const ref = useRef<THREE.Mesh>(null);
  const basePos = useMemo(() => new THREE.Vector3(...def.position), [def.position]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x += def.rotationSpeed[0] * 0.01;
    ref.current.rotation.y += def.rotationSpeed[1] * 0.01;
    ref.current.rotation.z += def.rotationSpeed[2] * 0.01;
    ref.current.position.y = basePos.y + Math.sin(t * def.bobSpeed) * def.bobAmount;
    ref.current.position.x = basePos.x + Math.cos(t * def.bobSpeed * 0.7) * (def.bobAmount * 0.5);
  });

  const geometry = useMemo(() => {
    switch (def.shape) {
      case "cube":
        return <boxGeometry args={[1, 1, 1]} />;
      case "octahedron":
        return <octahedronGeometry args={[0.8, 0]} />;
      case "ring":
        return <torusGeometry args={[0.7, 0.06, 8, 32]} />;
      case "hex":
        return <cylinderGeometry args={[0.7, 0.7, 0.25, 6]} />;
      case "chip":
        return <boxGeometry args={[1, 0.15, 1]} />;
      case "panel":
      default:
        return <planeGeometry args={[1.1, 0.7]} />;
    }
  }, [def.shape]);

  return (
    <mesh ref={ref} position={def.position} scale={def.scale}>
      {geometry}
      <meshBasicMaterial
        color={def.color}
        wireframe={def.wireframe}
        transparent
        opacity={def.wireframe ? 0.55 : 0.12}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function FloatingObjects({ tier }: { tier: DeviceTier }) {
  const count = tier === "low" ? 10 : tier === "medium" ? 16 : 24;
  const objects = useMemo(() => buildObjects(count), [count]);

  return (
    <group>
      {objects.map((def, i) => (
        <FloatingObject key={i} def={def} />
      ))}
    </group>
  );
}
