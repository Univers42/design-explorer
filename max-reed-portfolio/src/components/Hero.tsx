import { ArrowUpRight, Sparkles, Cpu, Activity } from "lucide-react"
import { motion } from "motion/react"
import { VideoBg } from "./VideoBg"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* ambient video wash, heavily tinted into the void */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <VideoBg src="/bg-grid.mp4" tint="cyan" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/40 via-void/70 to-void" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* top status bar — terminal HUD */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border border-line bg-panel/60 px-3 py-2 chamfer-sm font-mono text-[10px] tracking-[0.18em] text-ink-dim backdrop-blur sm:text-[11px]"
        >
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-blink bg-lime" />
            <span className="text-lime">STATUS:</span> AVAILABLE — Q3 SLOTS OPEN
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <Activity className="h-3 w-3 text-cyan" /> LONDON · 51.5074°N
          </span>
          <span className="flex items-center gap-2">
            <Cpu className="h-3 w-3 text-magenta" /> v.10.0 / CREATIVE_OS
          </span>
        </motion.div>

        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* left: glitch headline */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mb-5 inline-flex items-center gap-2 border border-cyan/30 bg-cyan/5 px-3 py-1 font-mono text-[11px] tracking-[0.22em] text-cyan"
            >
              <Sparkles className="h-3 w-3" strokeWidth={1.5} /> INDEPENDENT CREATIVE OPERATOR
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[40px] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[78px]"
            >
              HI, I&apos;M{" "}
              <span
                className="glitch glow-cyan text-cyan"
                data-text="MAX REED"
              >
                MAX REED
              </span>
              <span className="animate-blink text-magenta">_</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl font-mono text-sm leading-[1.7] text-ink-dim md:text-[15px]"
            >
              A London-based independent creator shaping sharp visual systems,
              web-ready products, and story-first campaigns. With a decade of
              craft behind me, I help ideas move with{" "}
              <span className="text-lime glow-lime">focus</span> and{" "}
              <span className="text-magenta glow-magenta">intention</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => go("#contact")}
                className="group inline-flex cursor-pointer items-center gap-2 border border-cyan bg-cyan px-6 py-3 chamfer font-mono text-[12px] font-bold tracking-[0.18em] text-[#04111a] transition-all hover:box-glow-cyan"
              >
                LET&apos;S TEAM UP TODAY
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => go("#work")}
                className="inline-flex cursor-pointer items-center gap-2 border border-line-bright bg-transparent px-6 py-3 chamfer font-mono text-[12px] font-bold tracking-[0.18em] text-ink transition-all hover:border-magenta hover:text-magenta"
              >
                VIEW THE WORK
              </button>
            </motion.div>
          </div>

          {/* right: HUD readout card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="hud scanlines relative overflow-hidden border border-cyan/25 bg-panel/70 p-6 chamfer backdrop-blur-md box-glow-cyan"
          >
            <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[10px] tracking-[0.2em] text-ink-faint">
              <span className="text-cyan">// SYSTEM_READOUT</span>
              <span>0x00FF</span>
            </div>
            <ul className="mt-4 space-y-3 font-mono text-[12px]">
              {[
                ["CLIENTS", "—", "FINTECH · MUSIC · DTC"],
                ["RAISED", "—", "10M+ FOR FOUNDERS"],
                ["SHIPPED", "—", "120+ PRODUCTS"],
                ["UPTIME", "—", "10 YEARS / CRAFT"],
              ].map(([k, , v]) => (
                <li key={k} className="flex items-center justify-between gap-3">
                  <span className="text-ink-faint">{k}</span>
                  <span className="h-px flex-1 bg-line" />
                  <span className="text-right text-cyan">{v}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink-faint">
                <span>RENDER_QUEUE</span>
                <span className="text-lime">98%</span>
              </div>
              <div className="h-2 w-full overflow-hidden bg-void">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "98%" }}
                  transition={{ duration: 1.4, delay: 0.6, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-cyan via-lime to-magenta"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
