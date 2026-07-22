import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import CircularProgress from "@/components/ui/CircularProgress";
import { skills } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="The tools I use to ship enterprise-grade AI."
          description="A stack built for reliability at scale — from intelligent retrieval systems to production-hardened APIs."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 8) * 0.05 }}
              className="h-full"
            >
              <TiltCard
                flat
                className="glass-card group flex flex-col items-center gap-4 overflow-hidden p-6 text-center transition-colors duration-500 hover:border-accent/40 hover:shadow-[0_0_30px_-10px_rgba(0,245,255,0.4)]"
              >
                <CircularProgress value={skill.level} />
                <div>
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-accent/70">
                    {skill.category}
                  </span>
                  <h3 className="text-sm font-medium sm:text-base">{skill.name}</h3>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
