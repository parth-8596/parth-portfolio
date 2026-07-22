import { motion } from "framer-motion";
import { FiAlertCircle, FiCheckCircle, FiTrendingUp } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import { caseStudies } from "@/data/content";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Case Studies"
          title="Real problems. Measurable outcomes."
          description="A closer look at how these engagements moved the needle for the businesses behind them."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card flex flex-col gap-6 p-8"
            >
              <h3 className="text-xl font-medium leading-snug">{cs.title}</h3>

              <div className="flex gap-3">
                <FiAlertCircle className="mt-0.5 shrink-0 text-accent-2" />
                <div>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-grey">
                    Problem
                  </p>
                  <p className="text-sm leading-relaxed text-grey">{cs.problem}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <FiCheckCircle className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-grey">
                    Solution
                  </p>
                  <p className="text-sm leading-relaxed text-grey">{cs.solution}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {cs.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-grey"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-start gap-3 rounded-2xl border border-accent/20 bg-accent/[0.05] p-4">
                <FiTrendingUp className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Business Impact
                  </p>
                  <p className="text-sm leading-relaxed text-white">{cs.impact}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
