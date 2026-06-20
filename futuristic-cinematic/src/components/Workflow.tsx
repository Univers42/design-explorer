import { motion } from "motion/react"
import { STEPS } from "@/data"
import { SplitReveal } from "./Kinetic"

export function Workflow() {
  return (
    <section id="workflow" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-cyan uppercase">
            // The workflow
          </p>
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-[0.95] font-bold tracking-tight uppercase">
            <SplitReveal as="span" by="word" text="Script to screen" stagger={0.08} />
          </h2>
        </div>

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* connecting line on desktop */}
          <div
            aria-hidden
            className="absolute top-6 left-0 hidden h-px w-full bg-gradient-to-r from-cyan/0 via-cyan/40 to-cyan/0 lg:block"
          />
          {STEPS.map((s, i) => (
            <motion.div
              key={s.no}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="relative"
            >
              <div className="relative z-10 mb-5 grid h-12 w-12 place-items-center rounded-full border border-cyan/40 bg-background font-display text-sm font-bold text-cyan">
                {s.no}
              </div>
              <h3 className="mb-2 font-display text-base font-bold tracking-tight uppercase">
                {s.title}
              </h3>
              <p className="font-mono text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
