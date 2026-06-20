import { motion } from "motion/react"
import { steps } from "@/data"

const EASE = [0.16, 1, 0.3, 1] as const

export function HowItWorks() {
  return (
    <section className="relative bg-[#e7eefb] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0871E7]/12 px-4 py-1.5 font-sans text-[12px] font-semibold tracking-wide text-[#0871E7] uppercase">
            How it works
          </span>
          <h2 className="font-instrument mt-5 text-[40px] leading-[0.95] tracking-tight text-[#1a1a1a] md:text-[56px]">
            Three calm steps
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                className="feat-card relative flex flex-col p-8"
              >
                <span className="font-instrument absolute top-6 right-7 text-[60px] leading-none text-[#0871E7]/12">
                  {s.n}
                </span>
                <span className="grid size-13 place-items-center rounded-2xl bg-[#0871E7]/12 text-[#0871E7]">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 font-instrument text-[26px] leading-tight tracking-tight text-[#1a1a1a]">
                  {s.title}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#1a1a1a]/65">
                  {s.body}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
