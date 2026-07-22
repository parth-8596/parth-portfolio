import { useEffect, useState } from "react";

export type DeviceTier = "low" | "medium" | "high";

function detectTier(): DeviceTier {
  if (typeof window === "undefined") return "medium";

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const narrow = window.innerWidth < 768;

  if (isCoarsePointer && (narrow || cores <= 4 || mem <= 4)) return "low";
  if (isCoarsePointer || cores <= 4) return "medium";
  return "high";
}

/** One-shot device capability tier used to scale particle counts / effects. */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("medium");

  useEffect(() => {
    setTier(detectTier());
  }, []);

  return tier;
}
