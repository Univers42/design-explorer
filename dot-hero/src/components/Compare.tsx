import { motion } from "motion/react"
import { Check, X } from "lucide-react"
import { compare } from "@/data"

const EASE = [0.16, 1, 0.3, 1] as const

/* Comparison table — a signature Feature-Rich Showcase device. */
export function Compare() {
  return (
    <section id="trust" className="relative bg-[#F3F4ED] py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EA580C]/12 px-4 py-1.5 font-sans text-[12px] font-semibold tracking-wide text-[#EA580C] uppercase">
            dot. vs everything else
          </span>
          <h2 className="font-instrument mt-5 text-[40px] leading-[0.95] tracking-tight text-[#1a1a1a] md:text-[56px]">
            A different kind of app
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="feat-card mt-12 overflow-hidden p-0"
        >
          <div className="grid grid-cols-[1.4fr_1fr_1fr] items-center border-b-2 border-black/10 bg-white">
            <div className="px-5 py-5 font-sans text-[13px] font-semibold tracking-wide text-[#1a1a1a]/50 uppercase">
              Feature
            </div>
            <div className="bg-[#0871E7]/8 px-4 py-5 text-center font-instrument text-[24px] tracking-tight text-[#0871E7]">
              dot.
            </div>
            <div className="px-4 py-5 text-center font-sans text-[14px] font-semibold text-[#1a1a1a]/45">
              Other apps
            </div>
          </div>

          {compare.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1.4fr_1fr_1fr] items-center ${
                i % 2 === 1 ? "bg-[#f7f8f2]" : "bg-white"
              }`}
            >
              <div className="px-5 py-4 font-sans text-[14px] font-medium text-[#1a1a1a] md:text-[15px]">
                {row.label}
              </div>
              <div className="flex items-center justify-center gap-2 bg-[#0871E7]/[0.06] px-3 py-4 text-center font-sans text-[13px] font-semibold text-[#0871E7] md:text-[14px]">
                <Check className="size-4 shrink-0" />
                <span>{row.dot}</span>
              </div>
              <div className="flex items-center justify-center gap-2 px-3 py-4 text-center font-sans text-[13px] text-[#1a1a1a]/45 md:text-[14px]">
                <X className="size-4 shrink-0 text-[#1a1a1a]/30" />
                <span>{row.others}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
