import { useEffect } from "react";
import { setActiveSection, setPointer, type SectionId } from "@/lib/three/store";

const SECTION_IDS: SectionId[] = [
  "home",
  "about",
  "skills",
  "services",
  "projects",
  "case-studies",
  "stats",
  "contact",
];

/**
 * Mounted once. Feeds the global (non-React) experience store used by the
 * persistent R3F canvas — keeps pointer/scroll updates off the React
 * render path entirely.
 */
export default function ExperienceProvider() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setPointer(x, y);
    };
    window.addEventListener("pointermove", move, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        let best: { id: SectionId; ratio: number } | null = null;
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (!SECTION_IDS.includes(id)) continue;
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.ratio)) {
            best = { id, ratio: entry.intersectionRatio };
          }
        }
        if (best) setActiveSection(best.id);
      },
      { threshold: [0.2, 0.4, 0.6, 0.8] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("pointermove", move);
      observer.disconnect();
    };
  }, []);

  return null;
}
