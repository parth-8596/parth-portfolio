import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { experienceState } from "@/lib/three/store";
import { CORRIDOR_LENGTH } from "@/components/three/constants";

export default function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 5));
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { pointer, scrollProgress } = experienceState;

    const baseZ = 5 - scrollProgress * CORRIDOR_LENGTH;
    const float = reducedMotion ? 0 : Math.sin(t * 0.35) * 0.08;

    targetPos.current.set(
      reducedMotion ? 0 : pointer.x * 0.35,
      float + (reducedMotion ? 0 : -pointer.y * 0.2),
      baseZ
    );

    camera.position.lerp(targetPos.current, 0.06);

    lookTarget.current.set(
      reducedMotion ? 0 : pointer.x * 0.5,
      reducedMotion ? 0 : -pointer.y * 0.3,
      baseZ - 6
    );
    camera.lookAt(lookTarget.current);
  });

  return null;
}
