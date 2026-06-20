import { motion } from "motion/react"

const steps = [
  {
    n: "01",
    title: "Stake your brief",
    desc: "We audit your protocol, token narrative and on-chain footprint, then lock a growth thesis.",
  },
  {
    n: "02",
    title: "Mint the creative",
    desc: "Identity, motion and distribution assets engineered to compound across every Web3 channel.",
  },
  {
    n: "03",
    title: "Route the spend",
    desc: "Budgets settle in BTC and deploy across paid, owned and earned with wallet-level routing.",
  },
  {
    n: "04",
    title: "Harvest the yield",
    desc: "Reach becomes retention becomes revenue — every sat traced to measurable on-chain outcomes.",
  },
]

export function Protocol() {
  return (
    <section id="protocol" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-bitcoin">
          / The protocol
        </p>
        <h2 className="font-heading mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] tracking-tight text-white">
          A trustless pipeline from brief to{" "}
          <span className="text-gradient-btc">yield</span>.
        </h2>
        <p className="mt-4 text-fg-muted">
          Four blocks. Finality in twelve. METRX operates like a protocol, not a
          retainer — transparent, on-chain and verifiable at every step.
        </p>
      </div>

      <div className="relative mt-14 grid gap-px overflow-hidden rounded-card border border-bitcoin/15 md:grid-cols-2 lg:grid-cols-4">
        {/* vertical ledger connector glow */}
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group relative bg-surface/60 p-6"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-bitcoin">{s.n}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-bitcoin/40 to-transparent" />
              <span className="size-2 animate-pulse-dot rounded-full bg-green-400" />
            </div>
            <h3 className="font-heading mt-5 text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.desc}</p>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(60% 50% at 50% 0%, rgba(247,147,26,0.12), transparent 70%)",
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
