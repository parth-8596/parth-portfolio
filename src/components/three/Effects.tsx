import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import type { DeviceTier } from "@/hooks/useDeviceTier";

export default function Effects({ tier }: { tier: DeviceTier }) {
  if (tier === "low") return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={tier === "high" ? 0.9 : 0.6}
        luminanceThreshold={0.15}
        luminanceSmoothing={0.35}
        mipmapBlur
      />
      <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
      <Vignette eskil={false} offset={0.25} darkness={0.9} />
    </EffectComposer>
  );
}
