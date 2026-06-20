import { motion } from "motion/react"
import { ArrowRight, Play, TrendingUp } from "lucide-react"
import { AuroraMesh } from "./AuroraMesh"
import { tickerItems } from "@/data"

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden grid-texture">
      <AuroraMesh />
      {/* readability scrim over the mesh */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-ink/40 via-ink/10 to-ink" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-5 pb-24 pt-36 text-center sm:pt-44">
        <motion.a
          href="#features"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="aurora-ring mb-7 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs font-500 text-fg-muted backdrop-blur"
        >
          <span className="pulse-soft size-1.5 rounded-full bg-aurora-cyan shadow-[0_0_10px_2px_var(--color-aurora-cyan)]" />
          Live since 2019 · 80,000+ readers ahead of the curve
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-4xl font-700 leading-[1.05] sm:text-6xl md:text-7xl"
        >
          Stay <span className="aurora-text">unmistakably ahead</span> of the AI revolution
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-base text-fg-muted sm:text-lg"
        >
          From quick daily updates to deep expert insights, Keep Ahead gives you
          every advantage in the AI revolution — one ranked brief, built for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#cta"
            className="shimmer group inline-flex cursor-pointer items-center gap-2 rounded-full aurora-fill px-7 py-3.5 text-sm font-600 text-ink shadow-[0_12px_44px_-10px_rgba(79,123,255,0.9)] transition-transform hover:scale-[1.03]"
          >
            Start free — get today's brief
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#how"
            className="aurora-ring inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/5 px-6 py-3.5 text-sm font-600 text-fg backdrop-blur transition-colors hover:bg-white/10"
          >
            <Play className="size-4 fill-current" />
            See how it works
          </a>
        </motion.div>

        {/* floating stat orbs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {[
            { k: "1,200+", v: "sources watched, around the clock" },
            { k: "5 min", v: "to be fully briefed each morning" },
            { k: "4–6 hrs", v: "saved per week, on average" },
          ].map((s, i) => (
            <div
              key={s.k}
              className="aurora-glass float-soft rounded-2xl px-5 py-6"
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <div className="aurora-text font-display text-3xl font-700">{s.k}</div>
              <div className="mt-1 text-xs text-fg-muted">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* iridescent ticker rail */}
      <div className="relative z-10 border-y border-white/10 bg-white/[0.03] py-3 backdrop-blur-sm">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="ml-3 hidden shrink-0 items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-[11px] font-600 uppercase tracking-wider text-aurora-cyan sm:flex">
            <TrendingUp className="size-3.5" /> Tracking now
          </div>
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap pr-8">
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <span key={i} className="text-sm text-fg-muted">
                <span className="mr-2 text-aurora-violet">◆</span>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
