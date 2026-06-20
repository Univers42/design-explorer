import { motion } from "motion/react"
import { Terminal, Cpu, GitBranch, Zap } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

const STEPS = [
  { icon: GitBranch, k: "01", t: "Connect & Stake", d: "Bond RIVR or any supported LST into a Smart Vault. Keys stay in your wallet." },
  { icon: Zap, k: "02", t: "Open a Stream", d: "Capital streams to the best venue every block while your position keeps earning." },
  { icon: Cpu, k: "03", t: "Settle in <2s", d: "The finality engine confirms trades deterministically. Harvest yield on demand." },
]

const CODE = [
  { p: "rivr@mainnet", c: "$ rivr stake --asset RIVR --amount 5000", o: "✓ 5,000 RIVR bonded → vault://core-alpha" },
  { p: "rivr@mainnet", c: "$ rivr stream open --route best --yield auto", o: "✓ stream#38204 LIVE · apy 8.5% · finality 1.74s" },
  { p: "rivr@mainnet", c: "$ rivr status", o: "● node SYNCED · tvl $2.41B · 9 chains ONLINE" },
]

export function Protocol() {
  return (
    <section id="protocol" className="mx-auto w-full max-w-[1536px] px-3 py-10 md:px-5 md:py-20">
      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {/* Left: steps */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-neon-lime neon-text-lime">
            // DEVELOPER.PIPELINE
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight text-ink md:text-4xl">
            Three calls to a live stream
          </h2>
          <p className="mt-4 max-w-md font-mono text-sm text-ink-dim">
            RIVR ships a typed SDK and a terminal-first CLI. Wire your treasury
            into fluid streams in minutes, not sprints.
          </p>

          <div className="mt-8 space-y-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.k}
                  initial={{ opacity: 0, x: -22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease }}
                  className="group flex items-center gap-4 border border-border-neon bg-panel/40 p-4 transition-colors hover:border-neon-cyan/60 chamfer-sm"
                >
                  <span className="grid size-11 shrink-0 place-items-center border border-border-neon bg-void text-neon-cyan chamfer-sm">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                      <span className="mr-2 text-neon-cyan">{s.k}</span>
                      {s.t}
                    </p>
                    <p className="mt-1 font-mono text-xs text-ink-dim">{s.d}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Right: terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease }}
          className="relative overflow-hidden border border-border-neon bg-void shadow-[0_0_40px_rgba(0,240,255,0.1)] chamfer"
        >
          <div className="flex items-center justify-between border-b border-border-neon bg-panel/60 px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
              <Terminal className="size-4 text-neon-cyan" /> rivr-cli — bash
            </div>
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-neon-magenta" />
              <span className="size-2.5 rounded-full bg-neon-amber" />
              <span className="size-2.5 rounded-full bg-neon-lime" />
            </div>
          </div>
          <div className="space-y-4 p-5 font-mono text-xs leading-relaxed md:text-sm">
            {CODE.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.25 }}
              >
                <p className="text-ink">
                  <span className="text-neon-lime">{line.p}</span>
                  <span className="text-ink-faint"> ~ </span>
                  <span className="text-ink">{line.c}</span>
                </p>
                <p className="mt-1 text-neon-cyan neon-text">{line.o}</p>
              </motion.div>
            ))}
            <p className="text-ink">
              <span className="text-neon-lime">rivr@mainnet</span>
              <span className="text-ink-faint"> ~ </span>
              <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-neon-cyan" />
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
