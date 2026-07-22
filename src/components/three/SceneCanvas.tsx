import { Canvas } from "@react-three/fiber";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Scene from "@/components/three/Scene";

/**
 * Single persistent full-viewport canvas rendered behind all page content.
 * One WebGL context for the entire experience keeps this within budget —
 * per-section canvases would multiply draw calls and tank frame rate.
 */
export default function SceneCanvas() {
  const tier = useDeviceTier();
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={tier === "high" ? [1, 1.75] : [1, 1]}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
        camera={{ position: [0, 0, 5], fov: 50, near: 0.1, far: 42 }}
      >
        <Scene tier={tier} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
