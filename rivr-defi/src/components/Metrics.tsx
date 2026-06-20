import { motion } from "motion/react"
import { METRICS } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Metrics() {
  return (
    <section id="metrics" className="mx-auto w-full max-w-[1536px] px-3 py-10 md:px-5 md:py-16">
      <div className="relative border border-border-neon bg-panel/40 p-7 md:p-14 chamfer-lg">
        <div className="mb-10 flex flex-col items-start gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-neon-cyan neon-text">
              // PROTOCOL.STATE
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold uppercase text-ink md:text-3xl">
              On-chain Economics
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
            live • block #21,447,902
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px bg-border-neon md:grid-cols-4">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease }}
              className="group relative bg-void px-5 py-7 md:px-7 md:py-9"
            >
              <span className="absolute right-4 top-4 font-mono text-[10px] text-ink-faint">
                0{i + 1}
              </span>
              <p className="font-display text-3xl font-extrabold tracking-tight text-neon-cyan neon-text transition-colors group-hover:text-neon-magenta group-hover:[text-shadow:0_0_6px_rgba(255,43,214,0.6)] md:text-5xl">
                {m.value}
              </p>
              <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                {m.label}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-dim">
                {m.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
