import { motion } from "motion/react"
import { ArrowDown } from "lucide-react"
import { STEPS } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Showcase() {
  return (
    <section id="showcase" className="px-3 py-20 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="surface-wood tex-grain relative overflow-hidden rounded-[28px] p-6 sm:p-12">
          {/* brushed metal strip header */}
          <Reveal>
            <div className="mb-12 text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-brass-300">
                On The Press
              </span>
              <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-tight text-parchment-50 emboss">
                Three pulls to a perfect send
              </h2>
            </div>
          </Reveal>

          <div className="mx-auto grid max-w-4xl gap-5">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="flex items-stretch gap-5">
                  {/* engraved brass number plate */}
                  <div className="brass-plate flex w-16 shrink-0 items-center justify-center rounded-2xl sm:w-24">
                    <span className="font-display text-3xl font-bold leading-none text-leather-900 sm:text-5xl">
                      {s.n}
                    </span>
                  </div>
                  {/* parchment slip */}
                  <div className="surface-parchment tex-grain flex-1 rounded-2xl p-5 sm:p-6">
                    <h3 className="font-display text-2xl font-bold text-leather-800 engrave">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-leather-700/90">
                      {s.body}
                    </p>
                  </div>
                </div>

                {i < STEPS.length - 1 && (
                  <motion.div
                    aria-hidden
                    className="flex justify-center py-1"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    <ArrowDown className="h-5 w-5 text-brass-300/70" />
                  </motion.div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
