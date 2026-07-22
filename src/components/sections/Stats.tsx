import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { stats } from "@/data/content";

export default function Stats() {
  return (
    <section className="relative py-24">
      <div className="container-px mx-auto max-w-7xl">
        <div className="glass-card relative overflow-hidden p-10 sm:p-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 15% 30%, rgba(0,245,255,0.08), transparent 50%), radial-gradient(circle at 85% 70%, rgba(124,58,237,0.1), transparent 50%)",
            }}
          />
          <div className="relative z-10 mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Why Work With Me
            </span>
            <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
              Results-driven engineering, backed by numbers.
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="text-4xl font-medium sm:text-5xl lg:text-6xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-3 text-sm text-grey">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
