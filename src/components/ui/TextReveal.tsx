import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  wordDelay?: number;
  once?: boolean;
}

export default function TextReveal({
  text,
  className,
  delay = 0,
  wordDelay = 0.06,
  once = true,
}: TextRevealProps) {
  const words = text.split(" ");

  return (
    <span className={cn("inline-block", className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block overflow-hidden align-top mr-[0.25em]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once, amount: 0.6 }}
        >
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, visible: { y: 0 } }}
            transition={{
              duration: 0.9,
              delay: delay + i * wordDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}
