import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { credentials } from "@/data"
import { CredIcon, Shield } from "./Icons"

export function Trust() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="trust" className="relative scroll-mt-24 bg-[var(--color-navy)] py-24 text-white">
      {/* fine guilloché-style line texture for an "official" feel */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 14px), repeating-linear-gradient(-45deg, #fff 0 1px, transparent 1px 14px)",
        }}
      />
      <div ref={ref} className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4 text-[var(--color-gold-bright)]">
            Security &amp; Compliance
          </span>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-600 text-white">
            Built to pass the toughest review
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-[rgba(226,232,240,0.82)]">
            Every plan ships on the same hardened, independently audited
            infrastructure. The certifications below are verified annually by
            third-party assessors.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex items-start gap-4 rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] p-5 transition-colors hover:border-[var(--color-gold-bright)]/50 hover:bg-[rgba(255,255,255,0.07)]"
            >
              <span className="grid h-12 w-12 flex-none place-items-center rounded-lg bg-[rgba(255,255,255,0.08)] text-[var(--color-gold-bright)] ring-1 ring-[rgba(255,255,255,0.12)]">
                <CredIcon name={c.icon} width={22} height={22} />
              </span>
              <div>
                <div className="font-[var(--font-sans)] text-[1.05rem] font-600 text-white">
                  {c.title}
                </div>
                <div className="mt-0.5 text-[0.92rem] text-[rgba(226,232,240,0.7)]">
                  {c.detail}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 text-[0.92rem] text-[rgba(226,232,240,0.78)]">
          <Shield width={18} height={18} className="text-[var(--color-verify)]" />
          Trust report and audit letters available on request to security@forma.ai
        </div>
      </div>
    </section>
  )
}
