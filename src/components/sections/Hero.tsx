import { motion } from "framer-motion";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { getLenis } from "@/hooks/useLenis";

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    const lenis = getLenis();
    if (el) {
      if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.4, offset: -80 });
      else el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      <div className="container-px relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-grey"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for select engagements
          </motion.div>

          <h1 className="text-4xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            <span className="block text-2xl font-normal text-grey sm:text-3xl lg:text-4xl">
              <TextReveal text="Hi, I'm" />
            </span>
            <span className="mt-1 block">
              <TextReveal text="PARTH PATEL" delay={0.1} />
            </span>
            <span className="mt-2 block text-2xl font-normal text-gradient sm:text-3xl lg:text-4xl">
              <TextReveal text="AI Solutions Engineer" delay={0.3} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-grey sm:text-xl"
          >
            Building Intelligent Software, AI Automation &amp; Enterprise
            Applications for businesses that demand precision and scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo("#projects")}
              className="group bg-gradient-to-r from-accent to-accent-2 text-bg"
            >
              View Projects
              <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo("#contact")}
              className="border border-white/15 text-white hover:border-accent hover:text-accent"
            >
              Let's Work Together
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 flex items-center gap-3 text-grey"
          >
            <FiArrowDown className="animate-bounce" />
            <span className="text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
          </motion.div>
        </div>

        {/* The AI Core lives in the persistent 3D canvas behind this section */}
        <div className="relative hidden h-[480px] items-center justify-center lg:flex" />
      </div>
    </section>
  );
}
