import { motion } from "motion/react"
import { Sparkles, ArrowUpRight, Users, BookText, Activity } from "lucide-react"
import { VideoBg } from "./VideoBg"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="hero" className="flex w-full justify-center p-2 pt-20 md:p-4 md:pt-24">
      <div className="hud-corners relative flex w-full max-w-[1536px] flex-col overflow-hidden border border-border-neon chamfer-lg">
        <VideoBg src="/hero.mp4" />

        {/* scanner sweep */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 scan-line opacity-60" />

        {/* corner readout HUD */}
        <div className="absolute right-4 top-4 z-10 hidden items-center gap-2 border border-border-hot bg-void/50 px-3 py-1.5 backdrop-blur-md md:flex chamfer-sm">
          <Activity className="size-3.5 text-neon-magenta" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-magenta neon-text-magenta">
            NODE • SYNCED
          </span>
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-24 text-center md:py-40">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-7 inline-flex items-center gap-2 border border-border-neon bg-void/40 px-4 py-2 backdrop-blur-md chamfer-sm"
          >
            <Sparkles className="size-4 text-neon-cyan" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink">
              Fluid Staking
            </span>
            <span className="ml-1 inline-block size-1.5 animate-pulse rounded-full bg-neon-lime shadow-[0_0_8px_var(--color-neon-lime)]" />
          </motion.div>

          {/* Glitch headline */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="glitch font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-ink neon-text sm:text-6xl md:text-7xl lg:text-8xl"
            data-text="Fluid Asset Streams"
          >
            Fluid Asset Streams
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease }}
            className="mx-auto mt-7 max-w-2xl font-mono text-sm leading-relaxed text-ink-dim md:text-base"
          >
            Access Smart Vaults, stake RIVR and route yield through a sub-2s
            finality engine. A non-custodial DeFi trading protocol built for the
            speed of the network.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <button
              onClick={() => go("#pricing")}
              className="group inline-flex cursor-pointer items-center gap-2 bg-neon-cyan px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-void transition-all hover:shadow-[0_0_28px_rgba(0,240,255,0.65)] chamfer-sm"
            >
              Start Staking
              <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
            </button>
            <button
              onClick={() => go("#features")}
              className="inline-flex cursor-pointer items-center gap-2 border border-border-neon bg-void/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink backdrop-blur-md transition-colors hover:border-neon-magenta hover:text-neon-magenta chamfer-sm"
            >
              Explore Protocol
            </button>
          </motion.div>
        </div>

        {/* Bottom-left glass card */}
        <motion.div
          initial={{ opacity: 0, x: -24, y: 24 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="absolute bottom-4 left-4 z-10 hidden max-w-xs items-center gap-3 border border-border-neon bg-void/40 p-3 backdrop-blur-xl sm:flex chamfer-sm"
        >
          <span className="grid size-10 shrink-0 place-items-center bg-neon-magenta/15 text-neon-magenta chamfer-sm">
            <Users className="size-5" />
          </span>
          <div className="text-left">
            <p className="font-display text-base font-bold text-ink">5.2K</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-dim">
              Active Yielders
            </p>
          </div>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="ml-1 cursor-pointer bg-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-void chamfer-sm"
          >
            Join Discord
          </a>
        </motion.div>

        {/* Bottom-right documentation cutout */}
        <div className="absolute bottom-0 right-0 z-10 hidden md:block">
          <a
            href="#protocol"
            onClick={(e) => {
              e.preventDefault()
              go("#protocol")
            }}
            className="group flex cursor-pointer items-center gap-3 border-l border-t border-border-neon bg-void/70 py-5 pl-8 pr-6 backdrop-blur-xl"
            style={{ clipPath: "polygon(40px 0,100% 0,100% 100%,0 100%,0 40px)" }}
          >
            <span className="grid size-9 place-items-center rounded-full border border-border-neon text-neon-cyan transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
            <span className="flex flex-col text-left">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">
                <BookText className="size-3" /> Documentation
              </span>
              <span className="font-display text-sm font-bold text-ink">
                Developer Library
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
