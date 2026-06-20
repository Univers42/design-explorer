import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Bitcoin, TrendingUp, Activity } from "lucide-react"
import { VIDEO_SRC, heroStats, ticker } from "@/data"

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-void">
      {/* Animated gradient fallback — covered once the video fires 'playing' */}
      <div
        aria-hidden
        className="absolute inset-0 animate-grid-drift defi-grid"
        style={{
          backgroundColor: "#030304",
          opacity: playing ? 0 : 1,
          transition: "opacity 0.8s ease",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 70% 20%, rgba(247,147,26,0.30), transparent 60%), radial-gradient(60% 50% at 15% 80%, rgba(234,88,12,0.22), transparent 60%)",
          opacity: playing ? 0 : 1,
          transition: "opacity 0.8s ease",
        }}
      />

      <video
        ref={videoRef}
        src={VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: playing ? 0.55 : 0, transition: "opacity 0.8s ease" }}
      />

      {/* Void scrim for legibility */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(3,3,4,0.82) 0%, rgba(3,3,4,0.42) 38%, rgba(3,3,4,0.86) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 pb-16 pt-32 sm:px-6 md:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left: headline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass inline-flex items-center gap-2 rounded-pill px-3 py-1.5"
            >
              <span className="relative grid size-2.5 place-items-center">
                <span className="size-2.5 animate-pulse-dot rounded-full bg-green-400" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
                Bitcoin-native growth collective
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-heading mt-6 text-[clamp(2.6rem,7vw,5.4rem)] font-bold leading-[0.95] tracking-tight text-white"
            >
              Turn attention
              <br />
              into{" "}
              <span className="text-gradient-btc">digital gold</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-md text-base leading-relaxed text-fg-muted sm:text-lg"
            >
              METRX is the on-chain creative collective for bold Web3 brands. We
              engineer growth blueprints, settle in BTC, and trace every sat of
              spend to measurable yield.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="btc-cta group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-pill px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-[0.1em] transition-transform hover:-translate-y-0.5"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1/3 animate-sheen bg-white/35 blur-md"
                />
                <Bitcoin size={17} strokeWidth={2.4} />
                Open a vault
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-pill border border-bitcoin/30 px-6 py-3.5 font-mono text-sm uppercase tracking-[0.1em] text-white transition-colors hover:bg-bitcoin/10"
              >
                Explore services <ArrowUpRight size={16} />
              </a>
            </motion.div>
          </div>

          {/* Right: glass dashboard showpiece */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="glass relative rounded-card p-5 shadow-[0_30px_90px_-30px_rgba(247,147,26,0.55)] sm:p-6"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-6 -top-6 size-28 animate-float-slow rounded-full"
              style={{ background: "radial-gradient(circle, rgba(255,214,0,0.4), transparent 70%)" }}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-bitcoin/15 text-bitcoin">
                  <Activity size={16} />
                </span>
                <div>
                  <p className="font-heading text-sm font-semibold text-white">Growth Vault</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                    Live telemetry
                  </p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-pill bg-green-400/10 px-2.5 py-1 font-mono text-[10px] font-medium text-green-400">
                <span className="size-1.5 animate-pulse-dot rounded-full bg-green-400" />
                SYNCED
              </span>
            </div>

            {/* Balance */}
            <div className="mt-5 rounded-2xl border border-bitcoin/15 bg-ledger/60 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                Portfolio yield (30d)
              </p>
              <p className="font-mono mt-1 text-[2.4rem] font-bold leading-none">
                <span className="text-gradient-btc">â¿ 4.812</span>
              </p>
              <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-green-400">
                <TrendingUp size={13} /> +18.4% vs. last cycle
              </p>
              {/* sparkline */}
              <svg viewBox="0 0 280 60" className="mt-3 h-14 w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f7931a" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#f7931a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 48 L40 40 L80 44 L120 28 L160 32 L200 16 L240 22 L280 6"
                  fill="none"
                  stroke="#f7931a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M0 48 L40 40 L80 44 L120 28 L160 32 L200 16 L240 22 L280 6 L280 60 L0 60 Z"
                  fill="url(#spark)"
                />
              </svg>
            </div>

            {/* Ledger rows */}
            <div className="mt-4 space-y-px overflow-hidden rounded-2xl border border-white/5">
              {heroStats.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between bg-surface/60 px-4 py-3"
                >
                  <span className="text-xs text-fg-muted">{s.label}</span>
                  <span className="flex items-center gap-2 font-mono text-sm font-medium text-white">
                    {s.value}
                    <span className="rounded-pill bg-green-400/10 px-1.5 py-0.5 text-[10px] text-green-400">
                      {s.delta}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ticker tape */}
      <div className="relative z-10 border-y border-bitcoin/15 bg-ledger/70 py-2.5 backdrop-blur">
        <div className="flex w-max animate-ticker whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-3 px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted"
            >
              <span className="text-bitcoin">â¿</span>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
