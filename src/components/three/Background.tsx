import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { experienceState } from "@/lib/three/store";
import type { DeviceTier } from "@/hooks/useDeviceTier";

const gridVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const gridFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  float gridLine(vec2 uv, float scale) {
    vec2 grid = abs(fract(uv * scale - 0.5) - 0.5) / fwidth(uv * scale);
    return 1.0 - min(min(grid.x, grid.y), 1.0);
  }

  void main() {
    vec2 uv = vUv;
    float dist = distance(uv, vec2(0.5));
    float fade = smoothstep(0.75, 0.05, dist);

    float g = gridLine(uv, 40.0);
    float pulse = 0.5 + 0.5 * sin(uTime * 0.6 + uv.x * 12.0 + uv.y * 12.0);
    vec3 color = mix(uColorA, uColorB, pulse);

    float alpha = g * fade * 0.35;
    gl_FragColor = vec4(color, alpha);
  }
`;

const auroraVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const auroraFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  // cheap value noise
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  void main() {
    vec2 uv = vUv;
    float n = noise(uv * 3.0 + vec2(uTime * 0.04, uTime * 0.02));
    float n2 = noise(uv * 5.0 - vec2(uTime * 0.03, 0.0));
    float band = smoothstep(0.2, 0.9, n * 0.6 + n2 * 0.4);
    float vertical = smoothstep(1.0, 0.0, uv.y * 1.4);

    vec3 color = mix(uColorA, uColorB, n2);
    float alpha = band * vertical * 0.22;
    gl_FragColor = vec4(color, alpha);
  }
`;

interface BackgroundProps {
  tier: DeviceTier;
  reducedMotion: boolean;
}

export default function Background({ tier, reducedMotion }: BackgroundProps) {
  const gridRef = useRef<THREE.ShaderMaterial>(null);
  const auroraRef = useRef<THREE.ShaderMaterial>(null);
  const fieldRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  const starCount = tier === "low" ? 800 : tier === "medium" ? 1800 : 3000;
  const fieldCount = tier === "low" ? 200 : tier === "medium" ? 450 : 700;

  const gridUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#00f5ff") },
      uColorB: { value: new THREE.Color("#7c3aed") },
    }),
    []
  );

  const auroraUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#7c3aed") },
      uColorB: { value: new THREE.Color("#00f5ff") },
    }),
    []
  );

  const fieldPositions = useMemo(() => {
    const positions = new Float32Array(fieldCount * 3);
    for (let i = 0; i < fieldCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60 - 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    return positions;
  }, [fieldCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (gridRef.current) gridRef.current.uniforms.uTime.value = t;
    if (auroraRef.current) auroraRef.current.uniforms.uTime.value = t;

    if (!reducedMotion && fieldRef.current) {
      fieldRef.current.rotation.y += delta * 0.01;
    }

    if (groupRef.current && !reducedMotion) {
      const { pointer } = experienceState;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, pointer.x * 0.3, 0.02);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -pointer.y * 0.2, 0.02);
    }
  });

  return (
    <group ref={groupRef}>
      <Stars
        radius={40}
        depth={30}
        count={starCount}
        factor={2.4}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.4}
      />

      <points ref={fieldRef} position={[0, 0, -8]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[fieldPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#8be9ff"
          transparent
          opacity={0.5}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <mesh position={[0, -3.2, -2]} rotation={[-Math.PI / 2.3, 0, 0]}>
        <planeGeometry args={[40, 40, 1, 1]} />
        <shaderMaterial
          ref={gridRef}
          vertexShader={gridVertex}
          fragmentShader={gridFragment}
          uniforms={gridUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 4, -14]}>
        <planeGeometry args={[36, 20, 1, 1]} />
        <shaderMaterial
          ref={auroraRef}
          vertexShader={auroraVertex}
          fragmentShader={auroraFragment}
          uniforms={auroraUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
