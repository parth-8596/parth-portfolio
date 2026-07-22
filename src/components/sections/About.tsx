import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { timeline } from "@/data/content";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="about" className="relative py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="From writing code to building intelligent systems."
          description="Five years of continuous evolution — from full-stack fundamentals to architecting AI products that move enterprises forward."
        />

        <div ref={ref} className="relative mx-auto max-w-3xl">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10 sm:left-[11px]" />
          <motion.div
            className="absolute left-[7px] top-2 w-px bg-gradient-to-b from-accent to-accent-2 sm:left-[11px]"
            style={{ height: lineHeight }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-[3px] h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_14px_4px_rgba(0,245,255,0.7)] sm:left-[7px]"
            style={{ top: lineHeight }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="flex flex-col gap-14">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05} y={24}>
                <div className="relative pl-10 sm:pl-14">
                  <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-bg ring-4 ring-bg sm:h-6 sm:w-6">
                    <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-accent to-accent-2 shadow-[0_0_10px_2px_rgba(0,245,255,0.6)]" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {item.year}
                  </span>
                  <h3 className="mt-2 text-2xl font-medium sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-grey">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
