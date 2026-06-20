import { motion } from "motion/react"
import { FEATURES } from "@/data"

export default function Features() {
  return (
    <section id="tech" className="relative border-b-[3px] border-ink bg-paper py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 halftone opacity-[0.05]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block border-[3px] border-ink bg-cyan px-3 py-1 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
            The Tech
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.25rem,6vw,4rem)] uppercase leading-[0.92] tracking-tight text-ink">
            Engineered to <span className="bg-yellow px-2">go up</span>
          </h2>
          <p className="mt-4 max-w-lg font-sans text-lg font-medium text-ink/75">
            Every layer of the shoe does a job. Here's what's working for you the
            second you step on the court.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="group border-[3px] border-ink bg-card p-6 shadow-block block-press"
              >
                <div
                  className={`mb-5 flex size-14 items-center justify-center border-[3px] border-ink ${f.color} shadow-block-sm`}
                >
                  <Icon className="size-7" />
                </div>
                <h3 className="font-display text-2xl uppercase tracking-tight text-ink">
                  {f.title}
                </h3>
                <p className="mt-2 font-sans font-medium leading-relaxed text-ink/75">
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
