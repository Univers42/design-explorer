import { motion } from "motion/react"
import { FEATURES } from "@/data"
import { SplitReveal } from "./Kinetic"

export function Features() {
  return (
    <section id="engine" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-cyan uppercase">
            // The engine
          </p>
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-[0.95] font-bold tracking-tight uppercase">
            <SplitReveal as="span" by="word" text="Built to move letters" stagger={0.08} />
          </h2>
          <p className="mt-5 max-w-xl font-mono text-sm text-muted-foreground md:text-base">
            Six systems working in lockstep so every frame lands on the beat —
            from the first reveal to the final grade.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="group relative bg-card p-7 transition-colors hover:bg-secondary"
              >
                <span className="pointer-events-none absolute top-5 right-6 font-display text-5xl font-bold text-white/5 transition-colors group-hover:text-cyan/15">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan transition-all group-hover:glow-cyan">
                  <Icon className="size-5" />
                </div>
                <h3 className="mb-2 font-display text-base font-bold tracking-tight uppercase">
                  {f.title}
                </h3>
                <p className="font-mono text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
