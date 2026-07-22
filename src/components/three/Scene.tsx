import { Suspense } from "react";
import AICore from "@/components/three/AICore";
import Background from "@/components/three/Background";
import CameraRig from "@/components/three/CameraRig";
import Effects from "@/components/three/Effects";
import FloatingObjects from "@/components/three/FloatingObjects";
import Globe from "@/components/three/Globe";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface SceneProps {
  tier: DeviceTier;
  reducedMotion: boolean;
}

export default function Scene({ tier, reducedMotion }: SceneProps) {
  return (
    <>
      <CameraRig reducedMotion={reducedMotion} />
      <fog attach="fog" args={["#050505", 10, 34]} />
      <ambientLight intensity={0.25} />

      <Background tier={tier} reducedMotion={reducedMotion} />

      <Suspense fallback={null}>
        <group position={[2.4, -0.15, 0]} scale={0.82}>
          <AICore tier={tier} reducedMotion={reducedMotion} />
        </group>
      </Suspense>

      <FloatingObjects tier={tier} />
      <Globe tier={tier} reducedMotion={reducedMotion} />

      <Effects tier={tier} />
    </>
  );
}
