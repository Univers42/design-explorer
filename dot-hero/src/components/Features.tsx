import { motion } from "motion/react"
import { features } from "@/data"

const EASE = [0.16, 1, 0.3, 1] as const

export function Features() {
  return (
    <section id="features" className="relative bg-[#F3F4ED] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0871E7]/10 px-4 py-1.5 font-sans text-[12px] font-semibold tracking-wide text-[#0871E7] uppercase">
            Everything inside dot.
          </span>
          <h2 className="font-instrument mt-5 text-[40px] leading-[0.95] tracking-tight text-[#1a1a1a] md:text-[56px]">
            Six quiet superpowers
          </h2>
          <p className="mt-4 font-sans text-[16px] text-[#1a1a1a]/65 md:text-[18px]">
            A messenger stripped of everything that pulls at you — and stacked
            with everything that protects you.
          </p>
        </div>

        {/* Feature grid: responsive auto-fit, one accent hue per card */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                className="feat-card group flex flex-col p-8"
              >
                <motion.div
                  whileHover={{ rotate: -6, scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="grid size-13 place-items-center rounded-2xl"
                  style={{
                    width: "var(--icon-size)",
                    height: "var(--icon-size)",
                    background: `color-mix(in srgb, ${f.accent} 14%, white)`,
                    color: f.accent,
                    boxShadow: `inset 0 -3px 6px color-mix(in srgb, ${f.accent} 22%, transparent)`,
                  }}
                >
                  <Icon className="size-6" />
                </motion.div>

                <span
                  className="mt-6 font-sans text-[11px] font-bold tracking-[0.14em] uppercase"
                  style={{ color: f.accent }}
                >
                  {f.tag}
                </span>
                <h3 className="mt-1.5 font-instrument text-[26px] leading-tight tracking-tight text-[#1a1a1a]">
                  {f.title}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#1a1a1a]/65">
                  {f.body}
                </p>
                <div
                  className="mt-6 h-1 w-12 origin-left rounded-full transition-all duration-300 group-hover:w-20"
                  style={{ background: f.accent }}
                />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
