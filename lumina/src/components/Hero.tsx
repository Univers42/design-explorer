import { motion } from "motion/react"
import { ArrowRight, Sparkles, Activity, Radar, Globe2 } from "lucide-react"
import { STATS } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-36 pb-20 text-center md:pt-44"
    >
      {/* Eyebrow pill */}
      <motion.a
        href="#showcase"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="glass glass-sheen group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/80 transition-colors hover:text-white"
      >
        <Sparkles className="size-3.5 text-[var(--color-cyan)]" />
        Introducing Lumina AI briefings
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </motion.a>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.05, ease }}
        className="mt-7 max-w-4xl text-balance text-5xl font-medium leading-[1.04] tracking-tight text-white text-glow md:text-7xl"
      >
        Clarity for global events &{" "}
        <span className="gradient-text">cosmic wonders</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease }}
        className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/70 md:text-lg"
      >
        Lumina turns the world's raw signal into a single, glass-clear workspace.
        Watch events unfold in real time, query data at cosmic scale, and share
        insight your whole team can trust.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.18, ease }}
        className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
      >
        <a
          href="#pricing"
          className="glass-strong glass-sheen group inline-flex cursor-pointer items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          Start exploring free
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="#showcase"
          className="glass inline-flex cursor-pointer items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-medium text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          See it in motion
        </a>
      </motion.div>

      {/* Floating glass app preview — showpiece */}
      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.28, ease }}
        className="glass glass-sheen mt-16 w-full overflow-hidden rounded-[1.75rem] p-3 md:mt-20"
      >
        <div className="liquid-glass liquid-glass-xl rounded-[1.4rem] p-4 md:p-6">
          {/* fake window chrome */}
          <div className="mb-5 flex items-center gap-2">
            <span className="size-3 rounded-full bg-[var(--color-magenta)]/80" />
            <span className="size-3 rounded-full bg-[var(--color-amber)]/80" />
            <span className="size-3 rounded-full bg-[var(--color-aqua)]/80" />
            <span className="ml-3 text-xs text-white/50">
              lumina.app / control-room
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Radar,
                k: "Live feed",
                v: "1,284",
                s: "events / min",
              },
              {
                icon: Activity,
                k: "Sentiment",
                v: "+12.4%",
                s: "vs last hour",
              },
              {
                icon: Globe2,
                k: "Coverage",
                v: "190+",
                s: "regions online",
              },
            ].map((c) => (
              <div
                key={c.k}
                className="glass glass-sheen glass-hover rounded-2xl p-4 text-left"
              >
                <div className="flex items-center gap-2 text-white/60">
                  <c.icon className="size-4 text-[var(--color-cyan)]" />
                  <span className="text-xs">{c.k}</span>
                </div>
                <div className="mt-3 text-2xl font-medium text-white">
                  {c.v}
                </div>
                <div className="text-xs text-white/50">{c.s}</div>
              </div>
            ))}
          </div>

          {/* fake chart row */}
          <div className="mt-4 grid grid-cols-12 items-end gap-1.5 rounded-2xl glass p-4">
            {Array.from({ length: 24 }).map((_, i) => {
              const h = 18 + Math.abs(Math.sin(i * 0.7) * 64)
              return (
                <span
                  key={i}
                  className="rounded-t-sm bg-gradient-to-t from-[var(--color-violet)]/40 to-[var(--color-cyan)]/80"
                  style={{ height: `${h}px` }}
                />
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Stat strip on glass */}
      <motion.dl
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease }}
        className="glass glass-sheen mt-10 grid w-full grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-4"
      >
        {STATS.map((s) => (
          <div key={s.label} className="px-6 py-7 text-center">
            <dt className="gradient-text text-3xl font-medium md:text-4xl">
              {s.value}
            </dt>
            <dd className="mt-1 text-xs text-white/60 md:text-sm">{s.label}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}
