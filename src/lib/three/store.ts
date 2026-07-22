// Plain mutable store (no React state) so pointer/scroll updates never
// trigger React re-renders. R3F components read these refs inside useFrame.

export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "services"
  | "projects"
  | "case-studies"
  | "stats"
  | "contact";

interface ExperienceState {
  /** Normalized pointer position, -1..1, origin center of viewport */
  pointer: { x: number; y: number };
  /** Smoothed/damped pointer, updated per-frame inside CameraRig */
  pointerDamped: { x: number; y: number };
  /** 0..1 progress through the full scrollable page */
  scrollProgress: number;
  /** Raw window scrollY */
  scrollY: number;
  activeSection: SectionId;
  reducedMotion: boolean;
}

export const experienceState: ExperienceState = {
  pointer: { x: 0, y: 0 },
  pointerDamped: { x: 0, y: 0 },
  scrollProgress: 0,
  scrollY: 0,
  activeSection: "home",
  reducedMotion: false,
};

export function setPointer(x: number, y: number) {
  experienceState.pointer.x = x;
  experienceState.pointer.y = y;
}

export function setScroll(scrollY: number) {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  experienceState.scrollY = scrollY;
  experienceState.scrollProgress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}

export function setActiveSection(id: SectionId) {
  experienceState.activeSection = id;
}

export function setReducedMotion(value: boolean) {
  experienceState.reducedMotion = value;
}
