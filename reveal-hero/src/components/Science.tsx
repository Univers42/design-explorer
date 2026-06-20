import { motion } from "motion/react"
import { SCIENCE } from "@/data"

export default function Science() {
  return (
    <section id="science" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="clay clay-xl relative overflow-hidden p-8 sm:p-12">
          {/* inner drifting blob for depth */}
          <div
            aria-hidden
            className="drift-c absolute -right-10 -top-10 h-48 w-48 rounded-full bg-clay-mint/30 blur-md"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <span className="clay-soft inline-flex px-4 py-2 text-sm font-bold text-clay-mint">
                The science
              </span>
              <h2 className="mt-5 text-4xl text-clay-ink sm:text-5xl">
                Lab-grade signals, in a band that feels like a toy.
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-clay-muted">
                A 120Hz optical heart sensor and skin-temperature array read the
                story under your skin, validated against clinical sleep studies —
                then translate it into one soft, honest number.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {SCIENCE.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.34, 1.56, 0.64, 1] }}
                  className="clay-soft p-6"
                >
                  <p className="font-display text-4xl font-black text-clay-violet">
                    {s.stat}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-snug text-clay-muted">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
