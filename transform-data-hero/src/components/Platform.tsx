import { motion } from "motion/react"
import { STEPS, STATS } from "@/data"
import { SectionHead } from "./SectionHead"

export function Platform() {
  return (
    <section
      id="platform"
      className="snap-block relative scroll-mt-24 overflow-hidden border-y-[3px] border-ink bg-[var(--color-grape)] px-4 py-24 sm:px-6"
    >
      {/* animated stripe band */}
      <div className="stripes pointer-events-none absolute inset-0 opacity-[0.08]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="font-display mb-5 inline-block rounded-lg border-[3px] border-ink bg-[var(--color-neon)] px-3 py-1 text-sm font-bold uppercase tracking-wide text-ink shadow-[4px_4px_0_0_var(--color-ink)]">
            The Platform
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-white">
            Three blocks. From upload to answer.
          </h2>
        </div>

        {/* steps */}
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="block-card flex flex-col gap-3 p-7"
              style={{ background: s.color, color: (s as { fg?: string }).fg ?? "var(--color-ink)" }}
            >
              <span className="font-display text-5xl font-bold tracking-tighter opacity-90">{s.n}</span>
              <h3 className="font-display text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="text-base font-medium leading-relaxed opacity-90">{s.body}</p>
            </motion.div>
          ))}
        </div>

        {/* stats strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((st, i) => (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="block-card flex flex-col items-center gap-1 p-5 text-center"
              style={{ background: st.color, color: (st as { fg?: string }).fg ?? "var(--color-ink)" }}
            >
              <span className="font-display text-4xl font-bold tracking-tighter sm:text-5xl">{st.value}</span>
              <span className="text-xs font-bold uppercase tracking-wide opacity-80">{st.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
