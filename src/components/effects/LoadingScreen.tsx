import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  "Initializing AI Core...",
  "Loading Neural Engine...",
  "Connecting Modules...",
  "Calibrating Interface...",
  "Launching Portfolio...",
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [glitch, setGlitch] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        angle: (i / 24) * Math.PI * 2,
        distance: 120 + Math.random() * 160,
        delay: Math.random() * 0.15,
      })),
    []
  );

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;

    let raf: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setLineIndex(Math.min(BOOT_LINES.length - 1, Math.floor((pct / 100) * BOOT_LINES.length)));

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 180);
        setTimeout(() => setDone(true), 380);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-bg"
          exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* particle burst on completion */}
          <AnimatePresence>
            {glitch && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {particles.map((p, i) => (
                  <motion.span
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(0,245,255,0.8)]"
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos(p.angle) * p.distance,
                      y: Math.sin(p.angle) * p.distance,
                      opacity: 0,
                      scale: 0.4,
                    }}
                    transition={{ duration: 0.6, delay: p.delay, ease: "easeOut" }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{
              scale: glitch ? [1, 1.08, 0.98, 1.03, 1] : 1,
              opacity: 1,
              x: glitch ? [0, -4, 4, -2, 0] : 0,
            }}
            transition={{ duration: glitch ? 0.18 : 0.6 }}
            className="font-display text-2xl tracking-tight text-white sm:text-3xl"
          >
            Parth<span className="text-accent">.</span>
          </motion.div>

          <div className="mt-8 h-px w-52 overflow-hidden bg-white/10 sm:w-64">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-accent-2"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-4 font-mono text-xs text-grey">{progress}%</div>

          <div className="mt-6 h-4 font-mono text-[11px] uppercase tracking-[0.2em] text-accent/70">
            <AnimatePresence mode="wait">
              <motion.span
                key={lineIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {BOOT_LINES[lineIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
