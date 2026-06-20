import { motion } from "motion/react"
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react"
import { VideoBg } from "@/components/VideoBg"
import { BRANDS } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col overflow-hidden px-3 pb-3 pt-24 sm:px-4 md:pt-28"
    >
      {/* Hero glass card holding the video */}
      <div className="relative mx-auto flex w-full max-w-[88rem] flex-1 overflow-hidden rounded-[2.25rem] border border-white/60 shadow-[0_30px_80px_-20px_rgba(30,30,80,0.35)]">
        <VideoBg className="rounded-[2.25rem]" />

        {/* Liquid-glass legibility scrim with iridescent tint */}
        <div className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-tr from-white/55 via-white/15 to-transparent" />
        <div className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-b from-white/30 via-transparent to-white/35" />

        {/* Floating iridescent rim glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[2.25rem]"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 120px rgba(124,92,255,0.12)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex w-full flex-col justify-end p-6 sm:p-10 md:p-14">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="glass mb-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-iris-violet" />
            The reward-powered digital dollar
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease }}
            className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Your wealth
            <br />
            <span className="text-iris chromatic">works.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease }}
            className="mt-5 max-w-md text-base leading-relaxed text-foreground/75 md:text-lg"
          >
            An automated, reward-powered digital dollar built for native passive
            earnings and effortless connection into DeFi.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#join"
              className="liquid-btn inline-flex cursor-pointer items-center gap-3 rounded-full bg-foreground py-2 pl-8 pr-2 text-base font-medium text-primary-foreground md:text-lg"
            >
              Join us
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                <ArrowRight className="h-5 w-5 text-foreground" />
              </span>
            </a>

            {/* Floating glass stat */}
            <div className="glass-iris flex items-center gap-3 rounded-full px-5 py-3">
              <TrendingUp className="h-5 w-5 text-iris-violet" />
              <div className="leading-tight">
                <div className="font-display text-lg font-bold text-foreground">
                  4.8% APY
                </div>
                <div className="text-[11px] text-muted-foreground">
                  streaming, native
                </div>
              </div>
            </div>
          </motion.div>

          {/* Brand marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 w-full max-w-md"
          >
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-foreground/50">
              Plugged into the ecosystem
            </p>
            <div className="glass relative overflow-hidden rounded-2xl py-3">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.6), transparent)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12"
                style={{
                  background:
                    "linear-gradient(270deg, rgba(255,255,255,0.6), transparent)",
                }}
              />
              <div className="marquee-track">
                {[...BRANDS, ...BRANDS].map((b, i) => (
                  <span
                    key={`${b.name}-${i}`}
                    className="mx-7 shrink-0 whitespace-nowrap text-foreground/60"
                    style={b.style}
                  >
                    {b.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
