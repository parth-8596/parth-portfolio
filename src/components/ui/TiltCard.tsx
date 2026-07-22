import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max tilt rotation in degrees */
  strength?: number;
  glowColor?: string;
  /**
   * Skip the rotateX/rotateY/perspective transform — keep only the spotlight
   * + lift. Fine-stroke SVG content (e.g. circular progress rings) renders
   * blurry and can drift off-center under a CSS 3D perspective transform
   * even at 0deg, because the browser rasterizes it through the perspective
   * matrix. Use this for cards with that kind of content.
   */
  flat?: boolean;
}

export default function TiltCard({
  children,
  className,
  strength = 10,
  glowColor = "rgba(0,245,255,0.16)",
  flat = false,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const springConfig = { stiffness: 220, damping: 20, mass: 0.4 };
  const rX = useSpring(rotateX, springConfig);
  const rY = useSpring(rotateY, springConfig);
  const sX = useSpring(spotX, { stiffness: 120, damping: 25 });
  const sY = useSpring(spotY, { stiffness: 120, damping: 25 });

  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${sX}% ${sY}%, ${glowColor}, transparent 70%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (!flat) {
      rotateY.set((px - 0.5) * strength * 2);
      rotateX.set(-(py - 0.5) * strength * 2);
    }
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        flat
          ? undefined
          : { rotateX: rX, rotateY: rY, z: 24, transformPerspective: 900 }
      }
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ scale: { duration: 0.3 }, y: { duration: 0.3 } }}
      className={cn("group/tilt relative h-full", className)}
    >
      {/* Negative z-index paints behind in-flow content automatically —
          no extra wrapper needed around children, so consumer layout
          classes (flex/gap/items-center/etc.) apply directly to them. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{ background: spotlight }}
      />
      {children}
    </motion.div>
  );
}
