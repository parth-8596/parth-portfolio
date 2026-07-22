import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { experienceState } from "@/lib/three/store";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface AICoreProps {
  tier: DeviceTier;
  reducedMotion: boolean;
}

const CYAN = new THREE.Color("#00f5ff");
const PURPLE = new THREE.Color("#7c3aed");

function useNeuralNetwork(nodeCount: number, radius: number) {
  return useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const shell = radius * (0.45 + Math.random() * 0.5);
      nodes.push(
        new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(shell)
      );
    }

    const edgePositions: number[] = [];
    const edgeColors: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      let nearest: number[] = [];
      const dists = nodes
        .map((n, j) => ({ j, d: i === j ? Infinity : nodes[i].distanceTo(n) }))
        .sort((a, b) => a.d - b.d);
      nearest = dists.slice(0, 2).map((d) => d.j);
      for (const j of nearest) {
        edgePositions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
        const c = Math.random() > 0.5 ? CYAN : PURPLE;
        edgeColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
      }
    }

    return { nodes, edgePositions: new Float32Array(edgePositions), edgeColors: new Float32Array(edgeColors) };
  }, [nodeCount, radius]);
}

export default function AICore({ tier, reducedMotion }: AICoreProps) {
  const group = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<any>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);
  const light1 = useRef<THREE.PointLight>(null);
  const light2 = useRef<THREE.PointLight>(null);

  const nodeCount = tier === "low" ? 18 : tier === "medium" ? 28 : 40;
  const sparkleCount = tier === "low" ? 40 : tier === "medium" ? 90 : 160;
  const radius = 1.3;

  const { nodes, edgePositions, edgeColors } = useNeuralNetwork(nodeCount, radius);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const rippleStrength = useRef(0);
  const lastPointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { pointer } = experienceState;

    if (group.current) {
      group.current.rotation.y += delta * (reducedMotion ? 0.02 : 0.08);
      if (!reducedMotion) {
        group.current.rotation.x = THREE.MathUtils.lerp(
          group.current.rotation.x,
          pointer.y * 0.25,
          0.04
        );
        group.current.rotation.z = THREE.MathUtils.lerp(
          group.current.rotation.z,
          -pointer.x * 0.15,
          0.04
        );
      }
    }

    // Ripple on fast pointer movement
    const dx = pointer.x - lastPointer.current.x;
    const dy = pointer.y - lastPointer.current.y;
    const speed = Math.min(1, Math.hypot(dx, dy) * 12);
    lastPointer.current = { x: pointer.x, y: pointer.y };
    rippleStrength.current = THREE.MathUtils.lerp(rippleStrength.current, speed, 0.15);

    if (materialRef.current) {
      materialRef.current.emissiveIntensity = 0.08 + rippleStrength.current * 0.35 + Math.sin(t * 0.6) * 0.03;
    }

    if (sphereRef.current) {
      const s = 1 + Math.sin(t * 0.8) * 0.02;
      sphereRef.current.scale.setScalar(s);
    }

    if (nodesRef.current) {
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = 1 + Math.sin(t * 2 + i) * 0.35;
        dummy.position.set(n.x, n.y, n.z);
        dummy.scale.setScalar(0.032 * pulse);
        dummy.updateMatrix();
        nodesRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (ring1.current) ring1.current.rotation.x += delta * 0.25;
    if (ring2.current) ring2.current.rotation.y += delta * -0.18;
    if (ring3.current) ring3.current.rotation.z += delta * 0.32;

    if (light1.current) {
      light1.current.position.set(Math.cos(t * 0.4) * 2.2, Math.sin(t * 0.4) * 2.2, Math.sin(t * 0.3));
    }
    if (light2.current) {
      light2.current.position.set(Math.sin(t * 0.3) * -2.2, Math.cos(t * 0.35) * 1.6, Math.cos(t * 0.4));
    }
  });

  return (
    <group ref={group}>
      {/* Glass core — thin translucent shell, depthWrite off so the glowing
          neural net / particles inside it always read through */}
      <mesh ref={sphereRef} renderOrder={2}>
        <icosahedronGeometry args={[radius, 5]} />
        <meshPhysicalMaterial
          ref={materialRef}
          color="#0af0ff"
          transmission={0.92}
          transparent
          opacity={1}
          roughness={0.08}
          thickness={0.35}
          ior={1.3}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#0af0ff"
          emissiveIntensity={0.15}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Neural network nodes */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#9ffcff" toneMapped={false} />
      </instancedMesh>

      {/* Neural network edges */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edgePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[edgeColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.45} blending={THREE.AdditiveBlending} toneMapped={false} />
      </lineSegments>

      {/* Floating particles inside the core */}
      {!reducedMotion && (
        <Sparkles
          count={sparkleCount}
          scale={radius * 2.1}
          size={2.4}
          speed={0.25}
          noise={0.6}
          color="#00f5ff"
        />
      )}

      {/* Energy rings */}
      <mesh ref={ring1} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[radius * 1.35, 0.009, 8, 128]} />
        <meshBasicMaterial color="#00f5ff" transparent opacity={0.55} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[radius * 1.55, 0.007, 8, 128]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.45} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh ref={ring3} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[radius * 1.75, 0.006, 8, 128]} />
        <meshBasicMaterial color="#66f7ff" transparent opacity={0.35} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>

      <pointLight ref={light1} color="#00f5ff" intensity={3.5} distance={8} />
      <pointLight ref={light2} color="#7c3aed" intensity={3.5} distance={8} />
      <pointLight color="#ffffff" intensity={0.8} distance={5} position={[0, 0, 2]} />
    </group>
  );
}
