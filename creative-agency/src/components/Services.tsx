import { motion } from "motion/react"
import { services } from "@/data"

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-bitcoin">
            / Services
          </p>
          <h2 className="font-heading mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] tracking-tight text-white">
            Full-stack growth, <span className="text-gradient-btc">on-chain</span>.
          </h2>
        </div>
        <p className="max-w-sm text-sm text-fg-muted">
          Composable engagements that snap together like primitives. Stake one, or
          stack the entire vault.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
            className="group relative overflow-hidden rounded-card border border-bitcoin/12 bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-bitcoin/40"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: "radial-gradient(circle, rgba(247,147,26,0.22), transparent 70%)" }}
            />
            <div className="flex size-12 items-center justify-center rounded-2xl border border-bitcoin/25 bg-bitcoin/10 text-bitcoin shadow-[0_0_24px_-6px_rgba(247,147,26,0.6)]">
              <s.icon size={22} strokeWidth={2} />
            </div>
            <h3 className="font-heading mt-5 text-xl font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.desc}</p>
            <div className="mt-5 flex items-center gap-2 border-t border-white/5 pt-4">
              <span className="size-1.5 rounded-full bg-gold" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
                {s.metric}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
