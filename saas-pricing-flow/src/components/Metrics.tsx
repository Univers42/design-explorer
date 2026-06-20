import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { metrics } from "@/data"

export function Metrics() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="auth-bg py-16">
      <div ref={ref} className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)] shadow-[var(--shadow-2)] lg:grid-cols-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[var(--color-card)] px-6 py-8 text-center"
            >
              <div className="metric-num">{m.value}</div>
              <div className="mt-2 font-[var(--font-sans)] text-[0.95rem] font-600 text-[var(--color-navy-700)]">
                {m.label}
              </div>
              <div className="mt-1.5 font-[var(--font-body)] text-[0.78rem] italic text-[var(--color-muted)]">
                Source: {m.source}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
