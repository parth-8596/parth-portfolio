import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiFileText } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { projects } from "@/data/content";

const hasUrl = (url?: string) => !!url && url.trim() !== "" && url.trim() !== "#";

const gradients = [
  "from-accent/30 via-accent-2/20 to-transparent",
  "from-accent-2/30 via-accent/20 to-transparent",
  "from-accent/25 via-transparent to-accent-2/25",
  "from-accent-2/25 via-transparent to-accent/25",
  "from-accent/30 via-accent-2/15 to-transparent",
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects built for real business impact."
          description="A selection of AI and enterprise systems shipped for clients who needed more than a proof of concept."
        />

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
            >
              <TiltCard
                strength={4}
                glowColor="rgba(0,245,255,0.14)"
                className="group glass-card grid grid-cols-1 overflow-hidden transition-all duration-500 hover:border-accent/40 hover:shadow-[0_20px_60px_-15px_rgba(0,245,255,0.3)] lg:grid-cols-2"
              >
                <div
                  className={`relative flex min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br ${gradients[i % gradients.length]} lg:min-h-[340px] ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="absolute inset-0 opacity-40 mix-blend-overlay [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
                  <motion.span className="font-display text-6xl font-medium text-white/15 transition-transform duration-700 group-hover/tilt:scale-125 sm:text-8xl">
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <h3 className="text-2xl font-medium sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-4 leading-relaxed text-grey">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-grey"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {(hasUrl(project.demo) ||
                  hasUrl(project.github) ||
                  hasUrl(project.caseStudy)) && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {hasUrl(project.demo) && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="pointer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:scale-105"
                      >
                        Live Demo <FiArrowUpRight />
                      </a>
                    )}
                    {hasUrl(project.github) && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="pointer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium transition-colors hover:border-white/40"
                      >
                        <FiGithub /> Code
                      </a>
                    )}
                    {hasUrl(project.caseStudy) && (
                      <a
                        href={project.caseStudy}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="pointer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium transition-colors hover:border-white/40"
                      >
                        <FiFileText /> Case Study
                      </a>
                    )}
                  </div>
                )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
