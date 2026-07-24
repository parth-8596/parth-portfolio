import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiLoader, FiAlertTriangle } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import GradientBlobs from "@/components/effects/GradientBlobs";

type Status = "idle" | "loading" | "success" | "error";

const fields = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", required: false },
  { name: "company", label: "Company", type: "text", required: false },
];

const WEB3FORMS_ACCESS_KEY = "7ca678cb-5657-4686-8ac0-16a6debaa970"

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      console.error(
        "Missing VITE_WEB3FORMS_ACCESS_KEY — the contact form has no destination to send to."
      );
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    const form = e.currentTarget;
    setStatus("loading");

    try {
      const formData = new FormData(form);
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("subject", "New message from portfolio contact form");
      formData.append("from_name", "Parth Patel Portfolio");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (!result.success) throw new Error(result.message || "Send failed");

      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 2500);
    } catch (err) {
      console.error("Contact form submission failed:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section id="contact" className="relative py-32">
      <GradientBlobs className="opacity-60" />
      <div className="container-px relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something intelligent."
          description="Have a project in mind? Tell me about it — I typically respond within 24 hours."
          align="center"
        />

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="glass-card mx-auto max-w-2xl p-8 sm:p-12"
        >
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-xs uppercase tracking-[0.2em] text-grey"
                >
                  {field.label}
                  {field.required && <span className="text-accent"> *</span>}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-white outline-none transition-colors placeholder:text-grey/50 focus:border-accent/60"
                  placeholder={field.label}
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="mb-2 block text-xs uppercase tracking-[0.2em] text-grey"
              >
                Message <span className="text-accent">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-white outline-none transition-colors placeholder:text-grey/50 focus:border-accent/60"
                placeholder="Tell me about your project..."
              />
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={status === "loading"}
            whileHover={{ scale: status === "idle" || status === "error" ? 1.02 : 1 }}
            whileTap={{ scale: status === "idle" || status === "error" ? 0.98 : 1 }}
            data-cursor="pointer"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-8 py-4 font-medium text-bg transition-opacity disabled:opacity-90"
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "idle" && (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2"
                >
                  Send Message <FiArrowUpRight />
                </motion.span>
              )}
              {status === "loading" && (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2"
                >
                  <FiLoader className="animate-spin" /> Sending...
                </motion.span>
              )}
              {status === "success" && (
                <motion.span
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2"
                >
                  <FiCheck /> Message Sent
                </motion.span>
              )}
              {status === "error" && (
                <motion.span
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2"
                >
                  <FiAlertTriangle /> Couldn't Send — Try Again
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
