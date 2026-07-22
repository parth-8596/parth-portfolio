import { motion } from "framer-motion";
import {
  FiZap,
  FiLayers,
  FiSearch,
  FiGitMerge,
  FiLink,
  FiDatabase,
  FiCpu,
  FiBox,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { services } from "@/data/content";

const iconMap: Record<string, IconType> = {
  Sparkles: FiZap,
  Building2: FiBox,
  Layers: FiLayers,
  FileSearch: FiSearch,
  Workflow: FiGitMerge,
  Plug: FiLink,
  Database: FiDatabase,
  Cpu: FiCpu,
};

export default function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for your business."
          description="End-to-end capability — from AI strategy to production-grade delivery."
          align="left"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? FiZap;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
                className="h-full"
              >
                <TiltCard className="glass-card group flex min-h-[260px] flex-col justify-between overflow-hidden p-8 transition-colors duration-500 hover:border-accent/40 hover:shadow-[0_0_40px_-8px_rgba(0,245,255,0.35)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-2xl text-accent transition-transform duration-500 group-hover/tilt:scale-110">
                    <Icon />
                  </div>
                  <div className="mt-8">
                    <h3 className="text-xl font-medium">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-grey">
                      {service.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
