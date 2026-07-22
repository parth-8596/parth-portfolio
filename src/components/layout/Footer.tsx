import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight } from "react-icons/fi";
import { socials } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="container-px mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="font-display text-lg tracking-tight">
          Parth<span className="text-accent">.</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
            className="text-grey transition-colors hover:text-accent"
            aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
            className="text-grey transition-colors hover:text-accent"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={`mailto:${socials.email}`}
            data-cursor="pointer"
            className="flex items-center gap-1.5 text-grey transition-colors hover:text-accent"
          >
            <FiMail size={18} />
            <span className="hidden text-sm sm:inline">{socials.email}</span>
          </a>
        </div>

        <a
          href="#contact"
          data-cursor="pointer"
          className="flex items-center gap-1 text-sm text-grey transition-colors hover:text-white"
        >
          Back to top <FiArrowUpRight />
        </a>
      </div>

      <p className="container-px mx-auto mt-8 max-w-7xl text-center text-xs text-grey/60 sm:text-left">
        © {new Date().getFullYear()} Parth Patel. Crafted with precision.
      </p>
    </footer>
  );
}
