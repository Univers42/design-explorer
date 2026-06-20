import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { problemSolution } from "@/data"

const EASE = [0.16, 1, 0.3, 1] as const

/* Problem -> Solution pairs (a core Feature-Rich Showcase technique) */
export function Philosophy() {
  return (
    <section id="philosophy" className="relative overflow-hidden bg-[#1a1a1a] py-20 text-white md:py-28">
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-[0.18]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-sans text-[12px] font-semibold tracking-wide text-white/80 uppercase">
            The philosophy
          </span>
          <h2 className="font-instrument mt-5 text-[40px] leading-[0.95] tracking-tight text-white md:text-[56px]">
            We removed the loud parts
          </h2>
          <p className="mt-4 font-sans text-[16px] text-white/60 md:text-[18px]">
            Most apps are designed to take. dot. is designed to give one calm
            thing back — and nothing more.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {problemSolution.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.problem}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                className="grid items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:grid-cols-[1fr_auto_1fr] md:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#EA580C]/15 text-[#EA580C]">
                    <Icon className="size-5" />
                  </span>
                  <p className="font-instrument text-[24px] leading-tight tracking-tight text-white/55 md:text-[28px]">
                    {p.problem}
                  </p>
                </div>

                <div className="mx-auto hidden size-10 place-items-center rounded-full bg-[#0871E7] text-white md:grid">
                  <ArrowRight className="size-4" />
                </div>

                <p className="font-instrument text-[24px] leading-tight tracking-tight text-white md:text-[28px] md:text-right">
                  {p.solution}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
