import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import GridBackground from "@/components/effects/GridBackground";
import GradientBlobs from "@/components/effects/GradientBlobs";
import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <GridBackground />
      <GradientBlobs />

      <div className="container-px relative z-10 mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gradient text-[7rem] font-medium leading-none sm:text-[10rem]"
        >
          404
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-4 text-lg text-grey"
        >
          This page drifted off into the void.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10"
        >
          <Link to="/">
            <MagneticButton className="border border-white/15 text-white hover:border-accent hover:text-accent">
              <FiArrowLeft /> Back Home
            </MagneticButton>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
