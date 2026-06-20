import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { HlsVideoBg } from "@/components/HlsVideoBg"
import { VideoChip } from "@/components/VideoChip"
import { STATS } from "@/data"

const HLS_SRC =
  "https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-16"
      style={{ background: "#000" }}
    >
      {/* HLS Mux background with animated-gradient fallback */}
      <HlsVideoBg src={HLS_SRC} />
      {/* legibility scrim — kept light so the stream still reads */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-black/30 to-[#0b0e14]" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* AI-native status pill: live + typing indicator */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="cc-glass mb-7 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs text-[var(--color-ink-dim)]"
        >
          <span className="cc-live" />
          <span className="font-[var(--font-mono)] tracking-tight">talent agent online</span>
          <span className="mx-1 h-3 w-px bg-[var(--color-line)]" />
          <span className="cc-typing" aria-hidden="true">
            <span /><span /><span />
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.05 }}
          className="font-[var(--font-display)] font-light leading-[1.04] tracking-[-0.02em]"
          style={{ fontSize: "clamp(2.2rem, 7vw, 6rem)" }}
        >
          <span className="cc-grad-text" style={{ marginBottom: "-0.16em" }}>
            The vision
          </span>
          <span className="cc-grad-text" style={{ marginBottom: "0.04em" }}>
            of engineering
          </span>
          <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-white">
            <span style={{ color: "#9aa1bd" }}>is</span>
            <VideoChip src="/human.mp4" size={104} ring="ok" label="human" />
            <span>human</span>
            <span
              style={{
                color: "#9aa1bd",
                position: "relative",
                top: "0.04em",
                marginLeft: "0.1em",
              }}
            >
              +
            </span>
            <VideoChip src="/ai.mp4" size={104} ring="ai" label="AI" />
            <span className="cc-grad-ai">AI</span>
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.18 }}
          className="mt-7 max-w-xl px-2 text-center leading-relaxed"
          style={{ color: "#cdd3e6", fontSize: "clamp(0.95rem, 2.2vw, 1.18rem)" }}
        >
          We help you map the talent you need, track the talent you have, and
          close your gaps to thrive in a GenAI world.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#contact"
            className="cc-cta inline-flex cursor-pointer items-center gap-2.5 px-7 py-3 text-sm font-medium text-white"
          >
            Join the movement
            <ArrowUpRight className="size-4 text-[var(--color-ok-soft)]" />
          </a>
          <a
            href="#console"
            className="cursor-pointer rounded-[10px] border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/10"
          >
            Watch the agent work
          </a>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.42 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-9 gap-y-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-[var(--font-display)] text-2xl font-semibold text-white">
                {s.value}
              </div>
              <div className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-mute)]">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
